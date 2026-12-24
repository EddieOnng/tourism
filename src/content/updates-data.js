/**
 * Clinical Updates registry (language-neutral).
 *
 * A low-frequency, source-verified sub-column under Guides — new drug
 * approvals, therapy breakthroughs and access-policy changes. Only slugs,
 * dates, reading time, verticals, tags and the contact-form category live
 * here; every piece of visible copy (title, standfirst, comparison table,
 * sources, CTA, ...) lives in src/content/{en,zh,es}.js under `updates`.
 *
 * Adding an article:
 *   1. push an entry here (slug = URL segment, route = unique route key),
 *   2. add `updates.articles[slug]` in all three content files,
 *   3. add a short card label under `updates.cardTitles[slug]` if the full
 *      title is too long for cards (optional — falls back to `crumb`).
 * The route is registered automatically in src/site.config.mjs (ROUTES), so
 * canonical, hreflang, sitemap, breadcrumbs and llms.txt pick it up.
 */

/** Editorial verticals used by the list-view filter chips (labels in content). */
export const UPDATE_VERTICALS = ['drugs', 'therapy', 'policy'];

/** Cross-cutting topic tags shown on cards and articles (labels in content). */
export const UPDATE_TAGS = ['oncology', 'drug-access', 'cell-gene', 'neuro', 'policy-access'];

/**
 * Published Clinical Updates, newest first.
 * - vertical: one of UPDATE_VERTICALS (drives the filter chip)
 * - tags: subset of UPDATE_TAGS (drives the category labels on the card/article)
 * - category: FORM_CATEGORY_IDS slug used to pre-select the contact form
 * - published / verified: ISO dates (datePublished / dateModified in JSON-LD)
 * - minutes: reading time used on cards and in the article header
 */
export const GUIDE_UPDATES = [
  {
    slug: 'pancreatic-cancer-drug-approval',
    route: 'update-pancreatic-drug',
    vertical: 'drugs',
    tags: ['oncology', 'drug-access'],
    category: 'oncology',
    published: '2026-12-18',
    verified: '2026-12-23',
    minutes: 8
  }
];

export function updateByRoute(route) {
  return GUIDE_UPDATES.find((u) => u.route === route) || null;
}

export function updateBySlug(slug) {
  return GUIDE_UPDATES.find((u) => u.slug === slug) || null;
}

/** Language-neutral public path of an article (prefix /zh or /es in routePath). */
export function updatePath(slug) {
  return `/guides/updates/${slug}/`;
}
