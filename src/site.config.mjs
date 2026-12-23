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
  // Used for <time datetime> and sitemap <lastmod>
  lastmod: '2026-12-21',
  lastmodHuman: 'December 21, 2026'
};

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
  { key: 'guide-costs', path: '/guides/china-medical-tourism-costs/' },
  { key: 'guide-visa', path: '/guides/china-medical-visa-and-payment/' },
  { key: 'city-shanghai', path: '/cities/shanghai/' },
  { key: 'city-beijing', path: '/cities/beijing/' },
  { key: 'city-guangzhou', path: '/cities/guangzhou/' },
  { key: 'independence', path: '/independence-and-pricing/' },
  { key: 'about', path: '/about-us/' },
  { key: 'contact', path: '/contact-us/' },
  { key: 'privacy', path: '/privacy/' },
  { key: 'terms', path: '/terms/' },
  { key: 'disclaimer', path: '/disclaimer/' },
  { key: 'cookies', path: '/cookies/' }
];

/** Build the localized URL path for a route key. */
export function routePath(key, lang) {
  const r = ROUTES.find((x) => x.key === key);
  if (!r) throw new Error(`Unknown route: ${key}`);
  if (lang === DEFAULT_LANG) return r.path;
  if (r.path === '/') return `/${lang}/`;
  return `/${lang}${r.path}`;
}

export function routeUrl(key, lang) {
  return SITE.origin + routePath(key, lang);
}
