/**
 * Page shell: <head>, header, footer, cookie banner, floating WhatsApp.
 */
import { SITE, LANGS, LANG_META, DEFAULT_LANG, routePath, routeUrl } from '../site.config.mjs';
import { esc, jsonLd } from './html.mjs';

/**
 * @param {object} o
 * @param {string} o.lang        current language code
 * @param {string} o.routeKey    route key used for hreflang + canonical
 * @param {string} o.title       <title>
 * @param {string} o.description meta description
 * @param {object} o.content     full content object for this language
 * @param {string} o.body        page body HTML (inside <main>)
 * @param {object[]} o.schema    array of JSON-LD objects
 * @param {string} [o.bodyClass]
 * @param {boolean} [o.noindex]
 * @param {string} [o.ogType]
 */
export function layout(o) {
  const {
    lang,
    routeKey,
    title,
    description,
    content,
    body,
    schema = [],
    bodyClass = '',
    noindex = false,
    ogType = 'website'
  } = o;

  const lm = LANG_META[lang];
  const canonical = routeUrl(routeKey, lang);
  const c = content.common;
  const n = content.nav;

  const alternates = [
    ...LANGS.map((l) => {
      const hreflang = l === 'zh' ? 'zh-Hans' : l;
      return `  <link rel="alternate" hreflang="${hreflang}" href="${routeUrl(routeKey, l)}">`;
    }),
    `  <link rel="alternate" hreflang="x-default" href="${routeUrl(routeKey, DEFAULT_LANG)}">`
  ].join('\n');

  const langLinks = LANGS.map((l) => {
    const active = l === lang;
    return `<a class="lang-link${active ? ' is-active' : ''}" href="${routePath(routeKey, l)}" lang="${
      LANG_META[l].htmlLang
    }" hreflang="${l === 'zh' ? 'zh-Hans' : l}"${active ? ' aria-current="page"' : ''}>${
      LANG_META[l].short
    }</a>`;
  }).join('');

  const waHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(c.whatsappMsg)}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE.origin}/#organization`,
    name: SITE.name,
    url: SITE.origin,
    email: SITE.email,
    telephone: SITE.whatsappDisplay,
    description:
      'Independent medical travel coordination service for international patients seeking treatment at top-tier hospitals in China. Not a healthcare provider.',
    medicalSpecialty: [
      'Oncologic',
      'Cardiovascular',
      'Orthopedic',
      'Gynecologic',
      'Neurologic',
      'Ophthalmologic',
      'Dentistry'
    ],
    areaServed: 'Worldwide',
    availableLanguage: ['en', 'zh-Hans', 'es'],
    priceRange: '$$',
    knowsAbout: [
      'medical travel coordination',
      'hospital pre-review',
      'medical record translation',
      'China medical visa'
    ]
  };

  const schemaTags = [orgSchema, ...schema]
    .filter(Boolean)
    .map((s) => jsonLd(s))
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="${lm.htmlLang}" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
${alternates}
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : ''}  <meta name="theme-color" content="${SITE.themeColor}">

  <!-- Open Graph -->
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${lm.ogLocale}">
${LANGS.filter((l) => l !== lang)
    .map(
      (l) =>
        `  <meta property="og:locale:alternate" content="${LANG_META[l].ogLocale}">`
    )
    .join('\n')}
  <meta property="og:image" content="${SITE.origin}/assets/img/og-cover.svg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE.origin}/assets/img/og-cover.svg">

  <!-- Webmaster verification placeholders — replace the tokens in src/site.config.mjs -->
  <meta name="google-site-verification" content="${SITE.gscVerification}">
  <meta name="msvalidate.01" content="${SITE.bingVerification}">

  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/styles.css">

  <!--
    Google Analytics 4 — consent-gated.
    Nothing is loaded until the visitor chooses "Accept all" in the cookie banner.
    The measurement ID lives in src/site.config.mjs (ga4Id).
  -->
  <script>
  (function () {
    var GA_ID = ${JSON.stringify(SITE.ga4Id)};
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.__loadGA4 = function () {
      if (window.__ga4Loaded || GA_ID.indexOf('XXXX') !== -1) return;
      window.__ga4Loaded = true;
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(s);
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { anonymize_ip: true });
    };
    try {
      if (localStorage.getItem('cmn_cookie_consent') === 'all') window.__loadGA4();
    } catch (e) {}
  })();
  </script>

  ${schemaTags}
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">${esc(n.skip)}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${routePath('home', lang)}" aria-label="${SITE.name}">
        <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <rect width="32" height="32" rx="8" fill="${SITE.brand.primary}"/>
          <path d="M16 7v18M7 16h18" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
        </svg>
        <span class="brand-text">${SITE.name}</span>
      </a>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="sr-only">${esc(n.menu)}</span>
        <span class="nav-toggle-bars" aria-hidden="true"></span>
      </button>

      <nav class="primary-nav" id="primary-nav" aria-label="${esc(n.menu)}">
        <ul class="nav-list">
          <li><a href="${routePath('home', lang)}">${esc(n.home)}</a></li>
          <li><a href="${routePath('guide-costs', lang)}">${esc(n.guides)}</a></li>
          <li><a href="${routePath('city-shanghai', lang)}">${esc(n.cities)}</a></li>
          <li><a href="${routePath('independence', lang)}">${esc(n.pricing)}</a></li>
          <li><a href="${routePath('about', lang)}">${esc(n.about)}</a></li>
          <li><a href="${routePath('contact', lang)}">${esc(n.contact)}</a></li>
        </ul>
        <div class="nav-cta">
          <div class="lang-switch" role="group" aria-label="${esc(c.languageSwitch)}">
            ${langLinks}
          </div>
          <a class="btn btn-primary btn-sm" href="${routePath('home', lang)}#evaluation">${esc(n.freeEval)}</a>
        </div>
      </nav>
    </div>
  </header>

  <main id="main">
${body}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand">
            <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <rect width="32" height="32" rx="8" fill="#ffffff"/>
              <path d="M16 7v18M7 16h18" stroke="${SITE.brand.primary}" stroke-width="3.2" stroke-linecap="round"/>
            </svg>
            <span class="brand-text">${SITE.name}</span>
          </div>
          <p class="footer-tagline">${esc(content.footer.tagline)}</p>
          <p class="footer-disclaimer">${esc(content.footer.notProvider)}</p>
          <p class="footer-disclaimer">${esc(content.footer.noGuarantee)}</p>
        </div>

        <nav class="footer-col" aria-label="${esc(content.footer.colGuides)}">
          <h2 class="footer-heading">${esc(content.footer.colGuides)}</h2>
          <ul>
            <li><a href="${routePath('guide-costs', lang)}">${esc(content.meta['guide-costs'].title.split(':')[0])}</a></li>
            <li><a href="${routePath('guide-visa', lang)}">${esc(content.meta['guide-visa'].title.split(':')[0])}</a></li>
            <li><a href="${routePath('independence', lang)}">${esc(n.pricing)}</a></li>
          </ul>
        </nav>

        <nav class="footer-col" aria-label="${esc(content.footer.colCities)}">
          <h2 class="footer-heading">${esc(content.footer.colCities)}</h2>
          <ul>
            <li><a href="${routePath('city-shanghai', lang)}">${esc(content.home.cities.items[0].name)}</a></li>
            <li><a href="${routePath('city-beijing', lang)}">${esc(content.home.cities.items[1].name)}</a></li>
            <li><a href="${routePath('city-guangzhou', lang)}">${esc(content.home.cities.items[2].name)}</a></li>
          </ul>
        </nav>

        <nav class="footer-col" aria-label="${esc(content.footer.colCompany)}">
          <h2 class="footer-heading">${esc(content.footer.colCompany)}</h2>
          <ul>
            <li><a href="${routePath('about', lang)}">${esc(n.about)}</a></li>
            <li><a href="${routePath('contact', lang)}">${esc(n.contact)}</a></li>
            <li><a href="${routePath('privacy', lang)}">${esc(n.privacy)}</a></li>
            <li><a href="${routePath('terms', lang)}">${esc(n.terms)}</a></li>
            <li><a href="${routePath('disclaimer', lang)}">${esc(n.disclaimer)}</a></li>
            <li><a href="${routePath('cookies', lang)}">${esc(n.cookies)}</a></li>
            <li><button type="button" class="link-btn" data-cookie-open>${esc(content.consent.settings)}</button></li>
          </ul>
        </nav>

        <div class="footer-col">
          <h2 class="footer-heading">${esc(content.footer.colContact)}</h2>
          <ul>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><a href="${waHref}" rel="noopener noreferrer" target="_blank">WhatsApp ${SITE.whatsappDisplay}</a></li>
          </ul>
          <div class="footer-lang" role="group" aria-label="${esc(c.languageSwitch)}">
            ${langLinks}
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} ${SITE.name}. ${esc(content.footer.rights)}</p>
        <p class="footer-note">${esc(c.notMedicalAdvice)}</p>
      </div>
    </div>
  </footer>

  <a class="wa-float" href="${waHref}" rel="noopener noreferrer" target="_blank" aria-label="${esc(c.whatsapp)}">
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8c1.9 1 4 1.6 6.2 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm7.6 18.2c-.3.9-1.8 1.7-2.5 1.8-.6.1-1.4.2-2.3-.1-.5-.2-1.2-.4-2.1-.8-3.7-1.6-6.1-5.3-6.3-5.6-.2-.3-1.5-2-1.5-3.8s.9-2.7 1.3-3.1c.3-.3.8-.4 1-.4h.7c.2 0 .6-.1.9.7.3.8 1.1 2.7 1.2 2.9.1.2.2.4 0 .7-.2.3-.3.5-.6.7-.3.3-.5.5-.2.9.3.4 1.2 2 2.6 3.2 1.8 1.6 3.3 2.1 3.7 2.3.4.2.7.2.9-.1.3-.3.9-1.1 1.2-1.5.3-.4.5-.3.9-.2.4.1 2.4 1.1 2.8 1.3.4.2.7.3.8.5.1.2.1.9-.2 1.8z"/></svg>
    <span>${esc(c.whatsapp)}</span>
  </a>

  <!-- Cookie consent banner -->
  <div class="consent" id="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title" hidden>
    <div class="consent-inner">
      <div class="consent-text">
        <h2 id="consent-title">${esc(content.consent.title)}</h2>
        <p>${esc(content.consent.body)}</p>
        <a href="${routePath('cookies', lang)}">${esc(content.consent.learnMore)}</a>
      </div>
      <div class="consent-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-consent="essential">${esc(content.consent.essential)}</button>
        <button type="button" class="btn btn-primary btn-sm" data-consent="all">${esc(content.consent.accept)}</button>
      </div>
    </div>
  </div>

  <script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}

/** BreadcrumbList JSON-LD. */
export function breadcrumbSchema(lang, crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: routeUrl(c.key, lang)
    }))
  };
}

/** Visible breadcrumb nav. */
export function breadcrumbNav(lang, crumbs) {
  const items = crumbs
    .map((c, i) => {
      const last = i === crumbs.length - 1;
      return last
        ? `<li><span aria-current="page">${esc(c.name)}</span></li>`
        : `<li><a href="${routePath(c.key, lang)}">${esc(c.name)}</a></li>`;
    })
    .join('\n          ');
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
        <ol>
          ${items}
        </ol>
      </nav>`;
}
