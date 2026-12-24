/**
 * Case Notes / Patient Journeys registry (language-neutral).
 *
 * De-identified, anonymised coordination case notes published under Guides —
 * a sibling sub-column to Clinical Updates. Every case note is either an
 * authorised, de-identified real coordination (`status: 'authorized'`) or a
 * launch-phase workflow example (`status: 'sample'`). No entry may ever carry
 * personal identifiers, and no case note may promise a clinical outcome.
 *
 * Only language-neutral facts live here; every piece of visible copy
 * (titles, anonymised profile, actions, timeline, fee boundaries, boundary
 * notes, disclaimer and CTA) lives in src/content/{en,zh,es}.js under `cases`.
 *
 * Adding a case note:
 *   1. push an entry here (slug = URL segment, route = unique route key),
 *   2. add `cases.articles[slug]` in all three content files,
 *   3. keep the anonymised profile to region, age band and diagnosis category
 *      only — never a name, ID number, exact address or a re-identifiable
 *      combination of dates and institutions.
 * Routes are registered automatically in src/site.config.mjs (ROUTES), so
 * canonical, hreflang, sitemap, breadcrumbs and llms.txt pick them up.
 */

/** Specialty tags used by the list-view filter chips (labels in content). */
export const CASE_SPECIALTIES = ['oncology', 'orthopedics', 'neuro', 'fertility', 'screening'];

/** Coordination-city tags used by the second filter row (labels from home.cities). */
export const CASE_CITIES = ['shanghai', 'beijing', 'guangzhou'];

/**
 * Published case notes, newest first.
 * - specialty: one of CASE_SPECIALTIES (drives the specialty chip)
 * - city: one of CASE_CITIES (gateway city where pre-review was coordinated)
 * - category: FORM_CATEGORY_IDS slug used to pre-select the contact form
 * - status: 'authorized' (authorised, de-identified real coordination) or
 *   'sample' (launch-phase workflow example — NOT a real patient record)
 * - published / updated: ISO dates (datePublished / dateModified in JSON-LD)
 * - minutes: reading time used on cards and in the case header
 */
export const GUIDE_CASES = [
  {
    slug: 'car-t-lymphoma-china-review',
    route: 'case-car-t-review',
    specialty: 'oncology',
    city: 'shanghai',
    category: 'oncology',
    status: 'sample',
    published: '2026-12-22',
    updated: '2026-12-24',
    minutes: 6
  },
  {
    slug: 'als-neurology-assessment-decline',
    route: 'case-als-decline',
    specialty: 'neuro',
    city: 'beijing',
    category: 'neuro',
    status: 'sample',
    published: '2026-12-20',
    updated: '2026-12-24',
    minutes: 6
  },
  {
    slug: 'knee-replacement-referral-review',
    route: 'case-knee-referral',
    specialty: 'orthopedics',
    city: 'beijing',
    category: 'orthopedics',
    status: 'sample',
    published: '2026-12-18',
    updated: '2026-12-24',
    minutes: 5
  },
  {
    slug: 'ivf-fertility-documentation-review',
    route: 'case-ivf-docs',
    specialty: 'fertility',
    city: 'guangzhou',
    category: 'fertility',
    status: 'sample',
    published: '2026-12-16',
    updated: '2026-12-24',
    minutes: 5
  },
  {
    slug: 'executive-screening-family-review',
    route: 'case-screening-family',
    specialty: 'screening',
    city: 'guangzhou',
    category: 'screening',
    status: 'sample',
    published: '2026-12-14',
    updated: '2026-12-24',
    minutes: 5
  }
];

export function caseByRoute(route) {
  return GUIDE_CASES.find((u) => u.route === route) || null;
}

export function caseBySlug(slug) {
  return GUIDE_CASES.find((u) => u.slug === slug) || null;
}

/** Language-neutral public path of a case note (prefix /zh or /es in routePath). */
export function casePath(slug) {
  return `/guides/cases/${slug}/`;
}
