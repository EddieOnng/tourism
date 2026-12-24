import { GUIDE_UPDATES, updatePath } from './content/updates-data.js';
import { GUIDE_CASES, casePath } from './content/cases-data.js';
import { LEGAL_ROUTES } from './content/legal-docs.js';
import { CITY_HUB } from './content/cities-data.js';

/**
 * Legal / compliance placeholders. Counsel must review these before launch and
 * replace each empty string with the real operating entity, registered address,
 * governing law and contact details. They are also listed visibly on every
 * legal page (see LEGAL_PLACEHOLDERS in src/content/legal-docs.js), so a
 * missing value can never be silently implied.
 */
export const LEGAL = {
  entity: '',
  registeredAddress: '',
  registrationNo: '',
  governingLaw: '',
  disputeChannel: 'contact@sinomeddesk.com',
  dataController: '',
  dpoContact: '',
  retentionPeriod: '',
  transferMechanism: '',
  lastVerified: '2026-12-24'
};

/**
 * Global site configuration.
 * Change the placeholder values below before going live, then re-run `npm run build`.
 */

export const SITE = {
  name: 'SinoMedDesk',
  legalName: 'SinoMedDesk Medical Travel Coordination',
  // Canonical origin, NO trailing slash
  origin: 'https://www.sinomeddesk.com',
  email: 'contact@sinomeddesk.com',
  whatsappDisplay: '+86-000-0000-0000',
  // Digits only, used to build wa.me links
  whatsappNumber: '860000000000',
  // Default WhatsApp pre-filled message (per-language versions live in content files)
  themeColor: '#007F66',
  // "Emerald + Charcoal + Mint Mist" palette, calibrated to the Raffles Medical
  // Group look — zero blue, zero yellow / amber, zero pure black. The full
  // token set lives in public/assets/css/styles.css (:root). These values are
  // only used for the inline SVG brand mark, favicon, OG cover and the email
  // template.
  brand: {
    primary: '#007F66',
    secondary: '#289B82',
    accent: '#007F66', // main CTAs only — never used in the logo mark
    surface: '#F6FAF8'
  },
  // Analytics / webmaster placeholders — replace after creating the accounts
  ga4Id: 'G-XXXXXXXXXX',
  gscVerification: 'REPLACE_WITH_GOOGLE_SITE_VERIFICATION_TOKEN',
  bingVerification: 'REPLACE_WITH_BING_MSVALIDATE_TOKEN',
  // Cloudflare Turnstile site key (public). Leave empty to disable the widget.
  turnstileSiteKey: '',
  /**
   * Social profiles shown as small monochrome icon links in the footer contact
   * column (and mirrored into Organization JSON-LD `sameAs`).
   * Leave a value empty to omit that icon completely — no placeholder, no dead
   * link, no empty `sameAs` entry. Each value must be a full http(s) URL.
   * Values can be set here, or overridden at build time with the environment
   * variables SITE_SOCIAL_YOUTUBE / SITE_SOCIAL_TIKTOK / SITE_SOCIAL_INSTAGRAM.
   */
  social: {
    youtube: (process.env.SITE_SOCIAL_YOUTUBE || '').trim(),
    tiktok: (process.env.SITE_SOCIAL_TIKTOK || '').trim(),
    instagram: (process.env.SITE_SOCIAL_INSTAGRAM || '').trim()
  },
  // Used for <time datetime> and sitemap <lastmod>
  lastmod: '2026-12-24',
  lastmodHuman: 'December 24, 2026',
  // Cache-busting stamp appended to CSS/JS asset URLs (`?v=`). Bump it whenever
  // styles.css, main.js or any static asset changes. Combined with the
  // `_headers` rule (`/assets/*` immutable), old hashes stay cached while the
  // new build gets fresh URLs immediately after a Cloudflare deploy.
  assetVersion: '2026-12-24'
};

/**
 * Enabled social profiles, in display order. Only entries whose configured
 * value is a valid http(s) URL survive, so an empty string, a `#` placeholder
 * or a disabled flag never produces an icon or a `sameAs` entry.
 */
export const SOCIAL_KEYS = ['youtube', 'tiktok', 'instagram'];

export function socialLinks() {
  const out = [];
  for (const key of SOCIAL_KEYS) {
    const raw = SITE.social && SITE.social[key];
    const url = typeof raw === 'string' ? raw.trim() : '';
    if (/^https?:\/\/[^\s"'<>]+$/i.test(url)) out.push({ key, url });
  }
  return out;
}

export const LANGS = ['en', 'zh', 'es'];
export const DEFAULT_LANG = 'en';

export const LANG_META = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  zh: { label: '简体中文', short: '中文', htmlLang: 'zh-Hans', ogLocale: 'zh_CN' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_ES' }
};

/** Short UI labels that appear in city / hospital cards. */
export const UI_LABELS = {
  en: {
    strengths: 'Key specialties',
    international: 'International services',
    accreditation: 'Accreditation',
    cityStrengths: 'Strengths',
    cityInternational: 'International care',
    cityAccreditation: 'Accreditation'
  },
  zh: {
    strengths: '优势专科',
    international: '国际部服务',
    accreditation: '认证情况',
    cityStrengths: '优势领域',
    cityInternational: '国际医疗',
    cityAccreditation: '认证情况'
  },
  es: {
    strengths: 'Especialidades clave',
    international: 'Servicios internacionales',
    accreditation: 'Acreditación',
    cityStrengths: 'Puntos fuertes',
    cityInternational: 'Atención internacional',
    cityAccreditation: 'Acreditación'
  }
};

/**
 * Route table. `path` is the language-neutral path; the builder prefixes
 * /zh/ and /es/ for non-default languages.
 */
export const ROUTES = [
  { key: 'home', path: '/' },
  { key: 'treatments', path: '/treatments/' },
  { key: 'guides', path: '/guides/' },
  { key: 'guide-costs', path: '/guides/china-medical-tourism-costs/' },
  { key: 'guide-visa', path: '/guides/china-medical-visa-and-payment/' },
  // Clinical Updates sub-column: list/filter view + one route per published article.
  { key: 'updates', path: '/guides/updates/' },
  ...GUIDE_UPDATES.map((u) => ({ key: u.route, path: updatePath(u.slug) })),
  // Case Notes sub-column: list/filter view + one route per published case note.
  { key: 'cases', path: '/guides/cases/' },
  ...GUIDE_CASES.map((u) => ({ key: u.route, path: casePath(u.slug) })),
  { key: 'cities', path: '/cities/' },
  // City guides — one per gateway city in CITY_HUB (all ten hubs).
  ...CITY_HUB.map((c) => ({ key: c.guide, path: `/cities/${c.id}/` })),
  { key: 'guide-visa-entry', path: '/guides/visa-entry/' },
  { key: 'independence', path: '/independence/' },
  { key: 'about', path: '/about/' },
  { key: 'contact', path: '/contact/' },
  // Legal & compliance documents (three languages each). The old flat URLs
  // /privacy/, /terms/, /disclaimer/, /cookies/ and /hospital-network/ are
  // kept as 301 aliases in buildRedirects() / src/worker.js.
  ...LEGAL_ROUTES.map((r) => ({ key: r.routeKey, path: r.path }))
];

/**
 * Retired route keys that still appear in content files, footer data, related
 * links and historical URLs. Resolving them here keeps every existing
 * `routePath('privacy')` call working while the canonical URL moves to
 * /legal/privacy/. The hospital-network directory was retired in favour of
 * shortlists on the city and specialty pages.
 */
export const ROUTE_ALIASES = {
  privacy: 'legal-privacy',
  terms: 'legal-terms',
  disclaimer: 'legal-disclaimer',
  cookies: 'legal-cookies',
  network: 'cities'
};

/** Build the localized URL path for a route key. */
export function routePath(key, lang) {
  const r = ROUTES.find((x) => x.key === (ROUTE_ALIASES[key] || key));
  if (!r) throw new Error(`Unknown route: ${key}`);
  if (lang === DEFAULT_LANG) return r.path;
  if (r.path === '/') return `/${lang}/`;
  return `/${lang}${r.path}`;
}

export function routeUrl(key, lang) {
  return SITE.origin + routePath(key, lang);
}
