# Space Recovery — Base44 → Cloudflare De-coupling Design

**Date:** 2026-07-09
**App:** Space Recovery PRD (Base44 app id `692c780a967ac9ebd28b7a0e`, live at `space-recovery-d28b7a0e.base44.app`)
**Goal:** Pull the site to a local repo and remove every Base44 dependency so it self-hosts on Cloudflare Pages.

## 1. Overview

The site is a Vite + React 18 + Tailwind marketing website for a data-recovery business in Oman
(bilingual EN/AR, city landing pages, blog, FAQ, reviews, gallery, service pages, a contact/eval
form, a diagnostic wizard, a price estimator, and an AI chatbot). It currently runs on **Base44**, a
Backend-as-a-Service that supplies three things a static host does not: a **database**
(`base44.entities.*`), **auth** (`base44.auth.*`), and **server-side integrations**
(`SendEmail`, `SendSMS`, `InvokeLLM`, `UploadFile`, `GenerateImage`, `ExtractDataFromUploadedFile`).
The `@base44/vite-plugin` injects app credentials at build time.

"Removing the Base44 dependency" therefore means **replacing a backend**, not just deleting imports.

## 2. Current Base44 coupling surface

| Layer | Files | Base44 mechanism |
|---|---|---|
| Build/SDK | `vite.config.js`, `src/api/{base44Client,entities,integrations}.js`, `src/lib/app-params.js`, `src/lib/VisualEditAgent.jsx`, `src/lib/NavigationTracker.jsx`, `src/lib/analytics.js` | `@base44/sdk`, `@base44/vite-plugin` |
| Auth | `src/lib/AuthContext.jsx`, `src/components/UserNotRegisteredError.jsx`, gating in `src/App.jsx` | `base44.auth.*` |
| Public reads | `Blog`, `BlogPost`, `FAQ`, `Gallery`, `home/RecentBlogPosts`, `reviews/FeaturedReviewsCarousel`, `hdd/HDDRelatedPosts` | `base44.entities.*` |
| Public writes | `Contact`, `hdd/HDDEvalForm` | `ContactInquiry.create` + `UploadFile` + `SendEmail` + `InvokeLLM` |
| AI features | `DiagnosticWizard(+Modal)`, `Pricing`/`PriceEstimatorModal`, `chat/AIChatBot`, `admin/AiPanel` | `InvokeLLM` |
| Admin CMS | `src/pages/admin/*` (15), `src/pages/ReviewsAdmin.jsx`, `src/components/admin/*`, `src/lib/admin/*` | `base44.auth` + entity CRUD + `users.inviteUser` |
| Media | ~30 references to `media.base44.com/images/public/692c780a.../*.png` | Base44 CDN |
| Entity defs | `base44/config.jsonc`, `base44/entities/*.jsonc` | Base44 config |

### Data volumes (snapshotted 2026-07-09)
BlogPost 10 · FAQ 21 · Review 5 · Testimonial 3 · GalleryItem 0 · ContactInquiry 0 → **~39 content records total.**
Small enough to bundle into the repo as static data; no hosted database required.

## 3. Decisions (owner-approved)

1. **Content / CMS** — *Static now, add CMS later.* Snapshot the 39 records to JSON in the repo; route
   all reads through one content module with async accessors so a headless/git CMS can be added later
   without touching page components. The admin CMS is unrouted (kept in git history for future reference).
2. **AI features** — *Rule-based, no LLM.* Replace the price estimator and diagnostic wizard with
   deterministic logic (pricing table + decision tree). Reduce the chatbot to a guided FAQ + contact CTA.
   No API keys, no per-request cost, no public LLM abuse surface.
3. **Forms** — *Email via Resend.* One Cloudflare Pages Function (`functions/api/contact.js`) validates
   the submission, applies simple honeypot/rate-limit spam checks, and emails it. Attachments dropped for v1.

## 4. Target architecture

```
Browser
  └─► Cloudflare Pages  (static Vite build: HTML/JS/CSS + bundled JSON content + local /images)
        └─ functions/api/contact.js  ──►  Resend API  ──►  info@spacedatarecovery.com
```

No database, no auth service, no external CDN. Deploy unit = one repo (static build + `/functions`).

## 5. Data layer — the "static now, CMS later" seam

```
src/content/
  blogPosts.json  faqs.json  reviews.json  testimonials.json  gallery.json
  index.js   →  getBlogPosts(), getBlogPostBySlug(slug), getFAQs(),
                getReviews({featuredOnly}), getTestimonials(), getGalleryItems()
```

- Accessors keep **async signatures** (return Promises) so pages need no logic change now, and the
  internals can later `fetch()` a CMS/API without changing a single consumer.
- Every `base44.entities.X.{list,filter,get}` call in a public component is replaced by the matching
  accessor.
- Blog content is reconciled: the 10 DB `BlogPost` records + the existing hardcoded
  `src/data/blogPostsData.js` are merged into one canonical `blogPosts.json` (dedup by slug). Exact merge
  rule finalized after reading `Blog.jsx` / `BlogPost.jsx` locally.

## 6. De-coupling plan

| Base44 thing | Action |
|---|---|
| `@base44/sdk`, `@base44/vite-plugin` | Remove from `package.json`; drop the plugin from `vite.config.js` |
| `src/api/{base44Client,entities,integrations}.js` | Delete |
| `src/lib/{app-params,VisualEditAgent,NavigationTracker,analytics}.js(x)` | Delete (visual editor + Base44 telemetry are dev-only) |
| `src/lib/AuthContext.jsx`, `components/UserNotRegisteredError.jsx`, auth gating in `App.jsx` | Delete; render the app directly (public site) |
| Entity reads | Replace with `src/content` accessors |
| `InvokeLLM` usages | Replace with rule-based logic (§7) |
| `UploadFile` + `SendEmail` + `ContactInquiry.create` | Replace with contact Pages Function (§8) |
| `src/pages/admin/*`, `ReviewsAdmin.jsx`, `components/admin/*`, `lib/admin/*`, `/admin` + admin routes | Remove routes and files (recoverable via git history) |
| `media.base44.com` images | Download into `public/images/`, rewrite URLs (§9) |
| `base44/` dir | Delete |

## 7. AI features → rule-based

- **Price Estimator** (`Pricing.jsx`, `PriceEstimatorModal.jsx`): deterministic pricing matrix keyed on
  device type × failure type × capacity/tier, returning a price range + turnaround. Encodes the intent of
  the old LLM prompt as data.
- **Diagnostic Wizard** (`DiagnosticWizard.jsx`, `DiagnosticWizardModal.jsx`): decision tree mapping
  symptom answers → likely diagnosis + recommended service + severity, replacing the two `InvokeLLM` calls.
- **AI Chatbot** (`chat/AIChatBot.jsx`): reduced to a guided FAQ matcher over `faqs.json` + a "contact us /
  WhatsApp" CTA. (Or removed — low cost either way.)

## 8. Contact form → Cloudflare Pages Function

`functions/api/contact.js`:
- Accepts `POST` JSON from `Contact.jsx` and `HDDEvalForm.jsx`.
- Validates required fields (name, email, message); honeypot field + naive per-IP rate limit for spam.
- Sends email via **Resend** to `CONTACT_TO_EMAIL`.
- Returns `{ ok: true }` / `{ ok: false, error }`. Client shows the existing success/error toasts.
- Env (Cloudflare Pages project settings): `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (default
  `info@spacedatarecovery.com`), `CONTACT_FROM_EMAIL` (a verified Resend sender/domain).
- Attachments dropped for v1 (no `UploadFile`); form copy asks users to describe the device instead.

## 9. Media assets

Download the ~30 `media.base44.com/.../692c780a.../*.png` images into `public/images/` and rewrite all
references to root-relative `/images/...`. Severs the last runtime tie to Base44. (Filenames preserved
from the CDN hash where practical.)

## 10. Deployment (Cloudflare Pages)

- Build: `npm run build` → `dist/`.
- `public/_redirects`: `/*  /index.html  200` (SPA deep-link routing for React Router).
- Keep existing `public/_headers`.
- Rewrite domain in `public/sitemap.xml`, `public/robots.txt`, and SEO canonical/OG tags
  (`src/hooks/useSEO.js`, `index.html`) from the `base44.app` host to the production domain, via a single
  `SITE_URL` config constant (default placeholder `https://spacedatarecovery.com`).
- Ship a `README`/deploy guide: connect repo to Cloudflare Pages, set env vars, set custom domain.

## 11. Verification

- `npm install` && `npm run build` succeeds with zero `@base44/*` in `package.json` and zero `base44`
  references in `src/` (grep gate).
- App boots with no auth gate; public pages render from `src/content`.
- Contact function returns success against a test Resend key; diagnostic wizard + price estimator produce
  deterministic output; no network calls to `base44.com` at runtime (images included).

## 12. Out of scope / future

- Real headless/git CMS behind the `src/content` accessors (the seam is built for it).
- Persisting contact submissions to a store (D1) + an admin inbox view.
- Restoring the AI chatbot with a server-side LLM proxy if desired later.
- Attachment upload via R2.

## 13. Open inputs (defaults applied unless overridden)

1. **Production domain** — default placeholder `https://spacedatarecovery.com` as a single config constant.
2. **Contact destination email** — default `info@spacedatarecovery.com`.
3. **Attachments** — dropped for v1.
