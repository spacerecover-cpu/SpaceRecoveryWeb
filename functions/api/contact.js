// Cloudflare Pages Function — POST /api/contact
//
// Receives contact-form and HDD-evaluation submissions and emails them to the
// business via Resend. Replaces the old Base44 flow (ContactInquiry.create +
// InvokeLLM spam scoring + SendEmail).
//
// Configure these in the Cloudflare Pages project (Settings -> Environment variables):
//   RESEND_API_KEY     — Resend API key (required)
//   CONTACT_TO_EMAIL   — inbox that receives inquiries (default: info@spacedatarecovery.com)
//   CONTACT_FROM_EMAIL — a Resend-verified sender, e.g. "Space Data Recovery <noreply@spacedatarecovery.com>"

const JSON_HEADERS = { 'Content-Type': 'application/json' };
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request body' }, 400);
  }

  // Honeypot — silently accept (so bots think they succeeded) and drop.
  if (data.website) return json({ ok: true });

  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const message = String(data.message || '').trim();

  if (!name || !email || !message) {
    return json({ ok: false, error: 'Missing required fields' }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'Invalid email address' }, 400);
  }
  if (!env.RESEND_API_KEY) {
    return json({ ok: false, error: 'Email service is not configured' }, 500);
  }

  const to = env.CONTACT_TO_EMAIL || 'info@spacedatarecovery.com';
  const from = env.CONTACT_FROM_EMAIL || 'Space Data Recovery <onboarding@resend.dev>';
  const isEmergency = data.is_emergency === true || data.is_emergency === 'true';
  const source = String(data.source || 'contact');

  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone', data.phone],
    ['Service', data.service_type],
    ['Device', data.device_type],
    ['Emergency', isEmergency ? 'YES' : 'No'],
    ['Source', source],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 14px 4px 0;font-weight:600;color:#334155">${esc(k)}</td>` +
        `<td style="padding:4px 0;color:#0f172a">${esc(v)}</td></tr>`,
    )
    .join('');

  const notifyHtml =
    `<h2 style="margin:0 0 12px">New ${isEmergency ? '🚨 EMERGENCY ' : ''}inquiry — ${esc(source)}</h2>` +
    `<table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">${rows}</table>` +
    `<h3 style="margin:18px 0 6px">Message</h3>` +
    `<p style="white-space:pre-wrap;font-family:system-ui,sans-serif;font-size:14px;color:#0f172a">${esc(message)}</p>`;

  const subject =
    `${isEmergency ? '🚨 EMERGENCY — ' : ''}New inquiry from ${name}` +
    `${data.service_type ? ` (${data.service_type})` : ''}`;

  const send = (payload) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

  try {
    const res = await send({ from, to, reply_to: email, subject, html: notifyHtml });
    if (!res.ok) {
      return json({ ok: false, error: 'Email delivery failed' }, 502);
    }

    // Best-effort confirmation to the sender; never fail the request over it.
    try {
      await send({
        from,
        to: email,
        subject: 'Thank you for contacting Space Data Recovery',
        html:
          `<p>Dear ${esc(name)},</p>` +
          `<p>Thank you for reaching out to Space Data Recovery. Our team will review your ` +
          `request and get back to you shortly.</p>` +
          `<p>For urgent cases, call <strong>+968 963 12346</strong> (24/7 emergency line).</p>` +
          `<p>— Space Data Recovery · Azaiba Mall, Muscat, Oman</p>`,
      });
    } catch {
      /* confirmation email is best-effort */
    }

    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'Email delivery failed' }, 502);
  }
}
