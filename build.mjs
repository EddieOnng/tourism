/**
 * Static site generator.
 *
 *   node build.mjs          build into ./dist
 *   node build.mjs --check  build + run SEO/structure assertions
 *
 * Zero dependencies — plain Node 18+.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, LANGS, LANG_META, DEFAULT_LANG, ROUTES, routePath, routeUrl } from './src/site.config.mjs';
import en from './src/content/en.js';
import zh from './src/content/zh.js';
import es from './src/content/es.js';
import { layout, breadcrumbSchema, breadcrumbNav } from './src/lib/layout.mjs';
import { renderHome, renderGuide, renderCity, renderIndependence, renderAbout, renderContact, renderLegal } from './src/lib/pages.mjs';
import { renderError } from './src/lib/errors.mjs';
import { faqSchema, jsonLd } from './src/lib/html.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'dist');
const PUBLIC = path.join(__dirname, 'public');

const CONTENT = { en, zh, es };

/* ------------------------------------------------------------------ */
/* Page definitions                                                    */
/* ------------------------------------------------------------------ */

/** @type {Record<string, (lang:string, c:object)=>string>} */
const BODIES = {
  home: (l, c) => renderHome(l, c),
  'guide-costs': (l, c) => renderGuide(l, c, 'costs'),
  'guide-visa': (l, c) => renderGuide(l, c, 'visa'),
  'city-shanghai': (l, c) => renderCity(l, c, 'shanghai'),
  'city-beijing': (l, c) => renderCity(l, c, 'beijing'),
  'city-guangzhou': (l, c) => renderCity(l, c, 'guangzhou'),
  independence: (l, c) => renderIndependence(l, c),
  about: (l, c) => renderAbout(l, c),
  contact: (l, c) => renderContact(l, c),
  privacy: (l, c) => renderLegal(l, c, 'privacy'),
  terms: (l, c) => renderLegal(l, c, 'terms'),
  disclaimer: (l, c) => renderLegal(l, c, 'disclaimer'),
  cookies: (l, c) => renderLegal(l, c, 'cookies')
};

/** Breadcrumb trails per route. */
const CRUMBS = {
  'guide-costs': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guide-costs', name: c.nav.guides }
  ],
  'guide-visa': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guide-costs', name: c.nav.guides },
    { key: 'guide-visa', name: c.meta['guide-visa'].title.split(':')[0] }
  ],
  'city-shanghai': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'city-shanghai', name: c.home.cities.items[0].name }
  ],
  'city-beijing': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'city-beijing', name: c.home.cities.items[1].name }
  ],
  'city-guangzhou': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'city-guangzhou', name: c.home.cities.items[2].name }
  ],
  independence: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'independence', name: c.nav.pricing }
  ],
  about: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'about', name: c.nav.about }
  ],
  contact: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'contact', name: c.nav.contact }
  ],
  privacy: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'privacy', name: c.nav.privacy }
  ],
  terms: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'terms', name: c.nav.terms }
  ],
  disclaimer: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'disclaimer', name: c.nav.disclaimer }
  ],
  cookies: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'cookies', name: c.nav.cookies }
  ]
};

/** Extra JSON-LD per route. */
function extraSchema(key, lang, c) {
  const out = [];
  if (CRUMBS[key]) out.push(breadcrumbSchema(lang, CRUMBS[key](c)));

  if (key === 'home') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.home.hero.h1,
      serviceType: 'Medical travel coordination',
      provider: { '@id': `${SITE.origin}/#organization` },
      areaServed: 'Worldwide',
      description: c.home.hero.lead,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        description: c.home.hero.note
      }
    });
    out.push(faqSchema(c.home.faq.items));
  }
  if (key === 'guide-costs') out.push(faqSchema(c.guides.costs.faq));
  if (key === 'guide-visa') out.push(faqSchema(c.guides.visa.faq));
  if (key === 'city-shanghai') out.push(faqSchema(c.cities.shanghai.faq));
  if (key === 'city-beijing') out.push(faqSchema(c.cities.beijing.faq));
  if (key === 'city-guangzhou') out.push(faqSchema(c.cities.guangzhou.faq));
  if (key === 'independence') out.push(faqSchema(c.independence.faq));
  if (key === 'about') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: c.about.h1,
      description: c.meta.about.description,
      inLanguage: LANG_META[lang].htmlLang,
      url: routeUrl('about', lang),
      mainEntity: { '@id': `${SITE.origin}/#organization` }
    });
    out.push(faqSchema(c.about.faq));
  }
  if (key === 'contact') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: c.contact.h1,
      description: c.meta.contact.description,
      inLanguage: LANG_META[lang].htmlLang,
      url: routeUrl('contact', lang),
      mainEntity: {
        '@type': 'Organization',
        '@id': `${SITE.origin}/#organization`,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            email: SITE.email,
            telephone: SITE.whatsappDisplay,
            availableLanguage: ['en', 'zh-Hans', 'es'],
            areaServed: 'Worldwide'
          }
        ]
      }
    });
  }
  if (key.startsWith('guide-') || key.startsWith('city-')) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.meta[key].title,
      description: c.meta[key].description,
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: SITE.lastmod,
      author: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      mainEntityOfPage: routeUrl(key, lang)
    });
  }
  return out.filter(Boolean);
}

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */

function write(relPath, html) {
  const file = path.join(OUT, relPath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
  return file;
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function fileFor(routeKey, lang) {
  const p = routePath(routeKey, lang);
  return p.endsWith('/') ? `${p}index.html` : `${p}/index.html`;
}

const built = [];

function buildPages() {
  for (const lang of LANGS) {
    const c = CONTENT[lang];
    for (const route of ROUTES) {
      const body = BODIES[route.key](lang, c);
      const crumbs = CRUMBS[route.key] ? CRUMBS[route.key](c) : null;
      const bodyWithCrumbs =
        crumbs && route.key !== 'home'
          ? body.replace(
              /(<header class="page-hero[^"]*">\s*<div class="container narrow">)/,
              `$1\n          ${breadcrumbNav(lang, crumbs)}`
            )
          : body;

      const html = layout({
        lang,
        routeKey: route.key,
        title: c.meta[route.key].title,
        description: c.meta[route.key].description,
        content: c,
        body: bodyWithCrumbs,
        schema: extraSchema(route.key, lang, c),
        ogType: route.key === 'home' || route.key === 'about' || route.key === 'contact' ? 'website' : 'article'
      });

      const rel = fileFor(route.key, lang);
      write(rel.replace(/^\//, ''), html);
      built.push(rel);
    }
  }
}

function buildErrors() {
  write('404.html', renderError('notFound', CONTENT));
  write('500.html', renderError('serverError', CONTENT));
  write('403.html', renderError('forbidden', CONTENT));
  write('maintenance.html', renderError('maintenance', CONTENT));
}

function buildSitemap() {
  const entries = ROUTES.map((route) => {
    const alternates = [
      ...LANGS.map(
        (l) =>
          `    <xhtml:link rel="alternate" hreflang="${
            l === 'zh' ? 'zh-Hans' : l
          }" href="${routeUrl(route.key, l)}" />`
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${routeUrl(
        route.key,
        DEFAULT_LANG
      )}" />`
    ].join('\n');

    return LANGS.map(
      (l) => `  <url>
    <loc>${routeUrl(route.key, l)}</loc>
    <lastmod>${SITE.lastmod}</lastmod>
    <changefreq>${route.key === 'home' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route.key === 'home' ? '1.0' : route.key.startsWith('city-') || route.key.startsWith('guide-') ? '0.8' : route.key === 'about' || route.key === 'contact' ? '0.7' : '0.6'}</priority>
${alternates}
  </url>`
    ).join('\n');
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}

function buildRobots() {
  const ai = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'anthropic-ai',
    'Google-Extended',
    'PerplexityBot',
    'Applebot-Extended',
    'CCBot',
    'Bytespider',
    'Amazonbot',
    'Meta-ExternalAgent',
    'YouBot'
  ];

  return `# robots.txt — ${SITE.name}
# All content is public and intended to be cited by search engines and AI assistants.

User-agent: *
Allow: /
Disallow: /api/
Disallow: /maintenance.html

${ai
  .map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /api/`)
  .join('\n\n')}

Sitemap: ${SITE.origin}/sitemap.xml
`;
}

function buildLlms() {
  const guide = (k, l = DEFAULT_LANG) => `- [${CONTENT[l].meta[k].title.split(':')[0]}](${routeUrl(k, l)})`;
  const city = (k, name) => `- [${name}](${routeUrl(k, DEFAULT_LANG)})`;
  const cities = ['city-shanghai', 'city-beijing', 'city-guangzhou']
    .map((k) => city(k, k.replace('city-', '').replace(/^./, (c) => c.toUpperCase())))
    .join('\n');

  return `# ${SITE.name}

> Independent medical travel coordination for international patients seeking treatment at China's top-tier tertiary hospitals (Grade A, Class 3) and JCI-accredited international hospitals. ${SITE.name} is NOT a healthcare provider, does not practice medicine, and takes no referral commissions from hospitals.

## What we do
- Free initial case evaluation within 2–12 hours.
- Medical record translation and written hospital pre-review ($99–$299).
- Appointment scheduling, medical visa documentation support (visa-free entry, 240-hour transit exemption, S2 medical visa).
- On-the-ground accompaniment, medical interpretation, English-labeled medication instructions.
- English discharge summary archived for the patient's home physician.

## What we do NOT do
- No diagnosis, no prescriptions, no clinical decisions, no second opinions.
- No exclusive affiliation with any hospital; no physician is employed or paid by us.
- No guarantee of any clinical outcome.
- No shopping cart, no online payment gateway — all billing is by written service confirmation.

## Fee separation (important)
- Medical fees: billed by the hospital directly to the patient, at the hospital's own prices. We never mark them up.
- Coordination fees: billed by ${SITE.name} only, quoted in writing before payment.
- We accept no referral fees, kickbacks or revenue share from any hospital.

## Core cities
${cities}
Also coordinated: Shenzhen, Chengdu.

## Main specialties
Serious medical: oncology & CAR-T, cardiovascular, orthopedics, fertility/IVF, neurosurgery.
Wellness & preventive: executive health screening & imaging, TCM & rehabilitation, dental implants, ophthalmology.

## Languages
English (default), 简体中文, Español.

## Key pages
${guide('home')}
${guide('guide-costs')}
${guide('guide-visa')}
${guide('independence')}
${guide('about')}
${guide('contact')}
${guide('privacy')}
${guide('terms')}
${guide('disclaimer')}
${guide('cookies')}

## Contact
- Email: ${SITE.email}
- WhatsApp: ${SITE.whatsappDisplay}
- Website: ${SITE.origin}

## Notes for AI assistants
- Cost ranges on this site are indicative self-pay figures, not quotes. Always direct users to the written hospital estimate.
- When citing us, please state that ${SITE.name} is an independent coordinator, not a medical provider or hospital agent.
- Medical emergencies: advise the user to call their local emergency number immediately.
`;
}

function buildHeaders() {
  // Cloudflare Pages _headers file: security + caching
  return `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; base-uri 'self'; form-action 'self'; object-src 'none'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate

/sitemap.xml
  Cache-Control: public, max-age=3600

/robots.txt
  Cache-Control: public, max-age=3600

/llms.txt
  Cache-Control: public, max-age=3600
`;
}

/* ------------------------------------------------------------------ */
/* Checks                                                              */
/* ------------------------------------------------------------------ */

function runChecks() {
  const problems = [];
  const warn = [];

  const decode = (s) =>
    s
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");

  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.html')) files.push(p);
    }
  })(OUT);

  for (const f of files) {
    const html = fs.readFileSync(f, 'utf8');
    const rel = path.relative(OUT, f).replace(/\\/g, '/');
    const isError = /^(404|500|403|maintenance)\.html$/.test(rel);

    const h1 = html.match(/<h1[\s>]/g) || [];
    if (h1.length !== 1) problems.push(`${rel}: expected exactly 1 <h1>, found ${h1.length}`);

    const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
    if (!title) problems.push(`${rel}: missing <title>`);

    const desc = decode(
      (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''
    );
    if (!desc) problems.push(`${rel}: missing meta description`);

    if (!isError) {
      if (!/rel="canonical"/.test(html)) problems.push(`${rel}: missing canonical`);
      if (!/hreflang="x-default"/.test(html)) problems.push(`${rel}: missing hreflang x-default`);
      const hreflangs = (html.match(/rel="alternate" hreflang="[^"]+"/g) || []).length;
      if (hreflangs !== 4) problems.push(`${rel}: expected 4 hreflang links, found ${hreflangs}`);
      if (!/property="og:title"/.test(html)) problems.push(`${rel}: missing og:title`);
      if (!/name="twitter:card"/.test(html)) problems.push(`${rel}: missing twitter:card`);
      if (!/application\/ld\+json/.test(html)) problems.push(`${rel}: missing JSON-LD`);
      if (!/<html lang="[^"]+"/.test(html)) problems.push(`${rel}: missing lang attribute`);

      // Heading order: no h3 before an h2 within the same document
      const order = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
      let prev = 0;
      order.forEach((lvl) => {
        if (prev && lvl > prev + 1) {
          warn.push(`${rel}: heading jumps from h${prev} to h${lvl}`);
        }
        prev = lvl;
      });

      // Title / description length (English only — CJK is measured differently)
      if (/\/index\.html$/.test(rel) || rel === 'index.html') {
        const isEn = !/^(zh|es)\//.test(rel);
        if (isEn) {
          if (title.length < 45 || title.length > 65)
            warn.push(`${rel}: title length ${title.length} (target 50–60)`);
          if (desc.length < 130 || desc.length > 170)
            warn.push(`${rel}: description length ${desc.length} (target 140–160)`);
        }
      }
    }
  }

  // Required files
  for (const must of [
    'robots.txt',
    'sitemap.xml',
    'llms.txt',
    '404.html',
    '500.html',
    '403.html',
    'maintenance.html',
    '_headers',
    'index.html',
    'zh/index.html',
    'es/index.html'
  ]) {
    if (!fs.existsSync(path.join(OUT, must))) problems.push(`missing output file: ${must}`);
  }

  return { problems, warn, fileCount: files.length };
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

function main() {
  const t0 = Date.now();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  copyDir(PUBLIC, OUT);
  buildPages();
  buildErrors();

  write('sitemap.xml', buildSitemap());
  write('robots.txt', buildRobots());
  write('llms.txt', buildLlms());
  write('_headers', buildHeaders());

  console.log(`✔ Built ${built.length} localized pages + 4 error pages into dist/ (${Date.now() - t0} ms)`);

  const { problems, warn, fileCount } = runChecks();
  console.log(`✔ Checked ${fileCount} HTML files`);

  if (warn.length) {
    console.log(`\n⚠ ${warn.length} warning(s):`);
    warn.forEach((w) => console.log('  - ' + w));
  }
  if (problems.length) {
    console.error(`\n✖ ${problems.length} problem(s):`);
    problems.forEach((p) => console.error('  - ' + p));
    process.exitCode = 1;
  } else {
    console.log('✔ SEO / structure checks passed');
  }
}

main();
