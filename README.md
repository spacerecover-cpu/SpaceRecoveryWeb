# Space Data Recovery — Website

Marketing website for Space Data Recovery (Muscat, Oman). Vite + React 18 + Tailwind,
bilingual (English / Arabic). Originally built on **Base44**; this repo has been fully
decoupled from Base44 and is designed to **self-host on Cloudflare Pages**.

## Stack

- **Vite 6** + **React 18** + **React Router 6**
- **Tailwind CSS** + Radix UI (shadcn-style components in `src/components/ui`)
- **Static content layer** (`src/content`) — no database
- **One Cloudflare Pages Function** (`functions/api/contact.js`) for the contact form

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

## How content works

There is **no CMS / database**. All dynamic content is bundled JSON under `src/content/`,
read through the accessors in `src/content/index.js`:

| File | Feeds |
|------|-------|
| `blogPosts.json` | Blog list + post pages |
| `faqs.json` | FAQ page + chatbot |
| `reviews.json` | Featured reviews carousel |
| `testimonials.json` | Testimonials section |
| `gallery.json` | Gallery page |

**To edit content:** change the relevant JSON file and redeploy. Blog posts use Markdown in
the `content` / `content_ar` fields; `id` must equal `slug`.

> The accessors (`getBlogPosts`, `getFAQs`, …) are async on purpose. To add a real
> headless/git CMS later, change only the internals of `src/content/index.js` (swap the JSON
> imports for `fetch()` calls) — no page component needs to change.

## Contact form (Resend)

`functions/api/contact.js` emails contact + HDD-evaluation submissions via
[Resend](https://resend.com). Set these environment variables in the Cloudflare Pages
project (**Settings → Environment variables**); see `.env.example`:

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key (required) |
| `CONTACT_TO_EMAIL` | Inbox that receives inquiries (default `info@spacedatarecovery.com`) |
| `CONTACT_FROM_EMAIL` | A Resend-verified sender (until your domain is verified, `onboarding@resend.dev` works) |

## Deploy to Cloudflare Pages

1. Push this repo to GitHub/GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**, pick this repo.
3. Build settings:
   - **Framework preset:** None / Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add the environment variables above.
5. Deploy. The `/functions` folder is auto-detected — `POST /api/contact` goes live with the site.
6. Add your custom domain (**Custom domains** tab) and point DNS at Cloudflare.

`public/_redirects` provides the SPA fallback so client-side routes (and deep links) resolve.
`public/_headers` sets security headers (HSTS, CSP, etc.).

CLI alternative: `npx wrangler pages deploy dist` (see `wrangler.toml`).

## What changed vs. the Base44 version

- Removed `@base44/sdk` + `@base44/vite-plugin`; the `@ → /src` alias now lives in `vite.config.js`.
- Base44 entities → static JSON snapshots (`src/content`).
- Auth + the admin CMS were removed (recoverable from the first git commit — the faithful
  Base44 import — if a CMS is rebuilt later).
- `InvokeLLM` features (diagnostic wizard, price estimator, chatbot) → deterministic logic in
  `src/lib/diagnosis.js` and `src/lib/faqBot.js`.
- All `media.base44.com` / Supabase `base44-prod` images downloaded to `public/images/`.
- Contact form → the Resend-backed Pages Function.

The de-coupling design notes live in `docs/superpowers/specs/`.
