import { useEffect } from 'react';

export const BASE_URL = 'https://www.spacedatarecovery.com';
export const SITE_NAME = 'Space Data Recovery';
export const DEFAULT_OG_IMAGE = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png';

export function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id, data) {
  document.getElementById(id)?.remove();
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

/**
 * useSEO — Reusable SEO hook for ALL pages.
 *
 * Future pages MUST use this hook to ensure consistent:
 *   - Meta titles & descriptions
 *   - Open Graph (Facebook) tags
 *   - Twitter Card tags
 *   - Canonical URLs (no query-param duplication)
 *   - JSON-LD structured data (schema.org)
 *   - BreadcrumbList schema
 *
 * Usage:
 *   useSEO({
 *     title: 'HDD Recovery in Oman',
 *     description: 'Expert HDD data recovery in Muscat...',
 *     path: 'HDDRecovery',
 *     ogImage: 'https://...',           // optional
 *     ogType: 'website',                // or 'article' for blog posts
 *     schema: { "@context": "https://schema.org", "@type": "Service", ... },
 *     breadcrumbs: [{ name: 'Data Recovery', path: 'DataRecovery' }]
 *   });
 */
export function useSEO({ title, description, path = '', ogImage, ogType = 'website', schema, breadcrumbs }) {
  const schemaKey = JSON.stringify(schema);
  const bcKey = JSON.stringify(breadcrumbs);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const canonicalUrl = `${BASE_URL}${path ? '/' + path.replace(/^\//, '') : ''}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', 'index, follow');

    // Open Graph
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', ogImage || DEFAULT_OG_IMAGE);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:locale', 'en_OM');
    setMeta('property', 'og:site_name', SITE_NAME);

    // Twitter Cards
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', ogImage || DEFAULT_OG_IMAGE);

    // Canonical
    setCanonical(canonicalUrl);

    // Structured Data
    document.getElementById('page-schema')?.remove();
    document.getElementById('breadcrumb-schema')?.remove();

    if (schema) setJsonLd('page-schema', schema);

    if (breadcrumbs && breadcrumbs.length > 0) {
      setJsonLd('breadcrumb-schema', {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          ...breadcrumbs.map((b, i) => ({
            "@type": "ListItem",
            "position": i + 2,
            "name": b.name,
            "item": `${BASE_URL}/${b.path}`
          }))
        ]
      });
    }

    return () => {
      document.getElementById('page-schema')?.remove();
      document.getElementById('breadcrumb-schema')?.remove();
    };
  }, [title, description, path, ogImage, ogType, schemaKey, bcKey]);
}