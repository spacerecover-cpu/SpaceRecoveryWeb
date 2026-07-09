// Rule-based chat responder — the local replacement for the Base44 `InvokeLLM`
// chatbot. It matches the visitor's message against the FAQ snapshot and returns
// a Markdown answer, falling back to a services overview + contact CTA.

import faqs from '@/content/faqs.json';

const CONTACT_EN =
  '\n\n📞 **+968 963 12346** · ✉️ info@spacedatarecovery.com\n📍 Azaiba Mall, 2nd Floor #204, Muscat · Emergency support 24/7';
const CONTACT_AR =
  '\n\n📞 **+968 963 12346** · ✉️ info@spacedatarecovery.com\n📍 عزيبة مول، الطابق الثاني #204، مسقط · دعم الطوارئ 24/7';

const STOP = new Set([
  'the', 'a', 'an', 'is', 'are', 'do', 'does', 'can', 'you', 'your', 'my', 'i', 'we', 'to',
  'of', 'and', 'or', 'for', 'in', 'on', 'it', 'how', 'what', 'why', 'when', 'from', 'with',
  'me', 'have', 'has', 'get', 'be', 'will', 'about',
]);

const tokenize = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w));

function scoreFaq(faq, tokens, isRTL) {
  const haystack = `${faq.question} ${faq.answer} ${faq.question_ar || ''} ${faq.category || ''}`.toLowerCase();
  let score = 0;
  for (const t of tokens) if (haystack.includes(t)) score += 1;
  return score;
}

export function getBotReply(text, { isRTL = false } = {}) {
  const raw = String(text || '').trim();
  const lower = raw.toLowerCase();
  const contact = isRTL ? CONTACT_AR : CONTACT_EN;

  if (!raw) {
    return isRTL
      ? 'كيف يمكنني مساعدتك اليوم؟ يمكنك أن تسألني عن الأسعار، وقت الاسترداد، أنواع الأجهزة، أو الخصوصية.'
      : 'How can I help you today? Ask me about pricing, recovery time, device types, or data privacy.';
  }

  // Greeting
  if (/^(hi|hello|hey|salam|salaam|مرحبا|السلام|هلا)/i.test(lower)) {
    return isRTL
      ? 'مرحباً بك في Space Data Recovery! 👋 كيف يمكنني مساعدتك؟ اسألني عن خدماتنا أو الأسعار أو أرسل استفسارك.'
      : 'Welcome to Space Data Recovery! 👋 How can I help? Ask about our services, pricing, or turnaround — or send us your case.';
  }

  // Intent: location / hours / contact
  if (/(location|address|where|hours|open|contact|phone|call|reach|موقع|عنوان|أين|ساعات|اتصال|هاتف)/i.test(lower)) {
    return (isRTL
      ? 'نحن في عزيبة مول، الطابق الثاني، مكتب #204، مسقط. ساعات العمل: الأحد–الخميس ٩ص–٨م، السبت ١٠ص–٨م. للطوارئ متاحون على مدار الساعة.'
      : 'We’re at Azaiba Mall, 2nd Floor, Office #204, Muscat. Hours: Sun–Thu 9AM–8PM, Sat 10AM–8PM. Emergency support is available 24/7.') + contact;
  }

  // Intent: pricing
  if (/(price|pricing|cost|quote|how much|fee|charge|سعر|تكلفة|كم|رسوم)/i.test(lower)) {
    return (isRTL
      ? 'تعتمد التكلفة على نوع الجهاز ومستوى الضرر والتعقيد. نعمل بسياسة **لا بيانات - لا رسوم** في كثير من الحالات. استخدم أداة "تقدير السعر" أو تواصل معنا للحصول على تقييم دقيق.'
      : 'Cost depends on the device, damage level, and complexity. Many cases run on our **No Data – No Fee** policy. Use the Price Estimator on the site or contact us for an accurate evaluation.') + contact;
  }

  // FAQ match
  const tokens = tokenize(raw);
  if (tokens.length) {
    let best = null;
    let bestScore = 0;
    for (const faq of faqs) {
      const s = scoreFaq(faq, tokens, isRTL);
      if (s > bestScore) {
        bestScore = s;
        best = faq;
      }
    }
    if (best && bestScore >= 2) {
      const q = isRTL ? best.question_ar || best.question : best.question;
      const a = isRTL ? best.answer_ar || best.answer : best.answer;
      return `**${q}**\n\n${a}${contact}`;
    }
  }

  // Fallback
  return (isRTL
    ? 'يمكنني مساعدتك في: استعادة البيانات (HDD، SSD، RAID، الهواتف، بطاقات الذاكرة)، الطب الشرعي الرقمي، إتلاف البيانات، والأمن السيبراني. لأي حالة محددة، يرجى التواصل مع فريقنا مباشرة.'
    : 'I can help with: data recovery (HDD, SSD, RAID, phones, memory cards), digital forensics, data destruction, and cyber security. For a specific case, please reach our team directly.') + contact;
}
