/**
 * Analytics tracking utility.
 *
 * Pushes events into the browser `dataLayer` (Google Tag Manager / GA4) when it
 * is present, and no-ops otherwise. The Base44 analytics backend was removed
 * during the Cloudflare migration — to enable analytics, add GTM/GA to index.html
 * so `window.dataLayer` exists.
 *
 * Usage:
 *   import { events } from '@/lib/analytics';
 *   events.whatsappClick('Contact');
 *   events.formSubmit('contact');
 */

export function track(eventName, properties = {}) {
  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...properties, timestamp: new Date().toISOString() });
  }
}

export const events = {
  whatsappClick: (page = '') => track('whatsapp_click', { page }),
  phoneClick: (page = '') => track('phone_click', { page }),
  emailClick: (page = '') => track('email_click', { page }),
  formSubmit: (formType) => track('form_submit', { form_type: formType }),
  formError: (formType) => track('form_error', { form_type: formType }),
  diagnosticWizardStart: () => track('diagnostic_wizard_start'),
  diagnosticWizardComplete: () => track('diagnostic_wizard_complete'),
  priceEstimatorStart: () => track('price_estimator_start'),
  priceEstimatorComplete: () => track('price_estimator_complete'),
  ctaClick: (ctaText, page = '') => track('cta_click', { cta_text: ctaText, page }),
  blogView: (postId, title) => track('blog_view', { post_id: postId, title }),
  page404: (path) => track('404_view', { path }),
  languageToggle: (newLang) => track('language_toggle', { new_language: newLang }),
  externalLink: (url) => track('external_link_click', { url }),
  fileDownload: (fileName) => track('file_download', { file_name: fileName }),
  search: (query) => track('search', { query }),
};
