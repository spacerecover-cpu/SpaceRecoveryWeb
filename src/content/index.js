// Static content layer.
//
// These accessors read bundled JSON snapshots of the content that used to live in
// the Base44 database. Every accessor is async on purpose: it preserves the same
// Promise-returning contract the page components already `await`, so a future
// headless / git-based CMS can be dropped in behind this module (swap the JSON
// imports for `fetch()` calls) WITHOUT changing any consumer.
//
// Data is deep-cloned on the way out so a component cannot mutate the shared
// imported module.

import blogPosts from './blogPosts.json';
import faqs from './faqs.json';
import reviews from './reviews.json';
import testimonials from './testimonials.json';
import gallery from './gallery.json';

const clone = (value) => JSON.parse(JSON.stringify(value));
const byDateDesc = (key) => (a, b) => new Date(b?.[key] || 0) - new Date(a?.[key] || 0);

// ---------------------------------------------------------------- Blog posts ---
export async function getBlogPosts({ publishedOnly = true, category, limit } = {}) {
  let posts = blogPosts.slice();
  if (publishedOnly) posts = posts.filter((p) => p.published !== false);
  if (category) posts = posts.filter((p) => p.category === category);
  posts.sort(byDateDesc('created_date'));
  if (limit) posts = posts.slice(0, limit);
  return clone(posts);
}

// Resolve a post by its slug (the canonical routing id) or by its `id` field.
export async function getBlogPostBySlug(slugOrId) {
  if (!slugOrId) return null;
  const key = String(slugOrId).toLowerCase();
  const post = blogPosts.find(
    (p) => p.slug?.toLowerCase() === key || String(p.id).toLowerCase() === key,
  );
  return post ? clone(post) : null;
}

// ---------------------------------------------------------------------- FAQ ----
export async function getFAQs({ category } = {}) {
  let items = faqs.slice();
  if (category) items = items.filter((f) => f.category === category);
  items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return clone(items);
}

// ------------------------------------------------------------------ Reviews ----
export async function getReviews({ featuredOnly = false, limit } = {}) {
  let items = reviews.slice();
  if (featuredOnly) items = items.filter((r) => r.is_featured);
  items.sort(byDateDesc('review_date'));
  if (limit) items = items.slice(0, limit);
  return clone(items);
}

// ------------------------------------------------------------- Testimonials ----
export async function getTestimonials({ featuredOnly = false } = {}) {
  let items = testimonials.slice();
  if (featuredOnly) items = items.filter((t) => t.featured);
  return clone(items);
}

// ---------------------------------------------------------------- Gallery ------
export async function getGalleryItems({ category } = {}) {
  let items = gallery.slice();
  if (category) items = items.filter((g) => g.category === category);
  return clone(items);
}
