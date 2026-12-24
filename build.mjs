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
import { HOSPITAL_NETWORK, NETWORK_STATS, fillCounts } from './src/content/hospitals.js';
import { CITY_HUB, hubCity } from './src/content/cities-data.js';
import { buildCityGuides } from './src/content/city-guides.js';
import { GUIDE_GROUPS, GUIDE_TOTAL } from './src/content/guides-data.js';
import { GUIDE_UPDATES, updateByRoute } from './src/content/updates-data.js';
import { GUIDE_CASES, caseByRoute, CASE_CITIES, CASE_SPECIALTIES } from './src/content/cases-data.js';
import { HUB_NAMES, hubName } from './src/content/facts.js';
import { LEGAL_DOCS, LEGAL_DOC_KEYS, LEGAL_ROUTES, legalRouteKey, LEGAL_NAV, LEGAL_META_EN, CONSENT_VERSION } from './src/content/legal-docs.js';
import { treatmentHospital } from './src/content/treatments-data.js';
import { FACTS, FACT_TEXT, normalizeContent, assertCityAlignment } from './src/content/facts.js';
import { layout, breadcrumbSchema, breadcrumbNav } from './src/lib/layout.mjs';
import { renderHome, renderTreatments, renderGuide, renderGuides, renderUpdates, renderUpdate, renderCases, renderCase, renderCity, renderCities, renderNetwork, renderIndependence, renderAbout, renderContact, renderLegal, renderVisaEntry } from './src/lib/pages.mjs';
import { renderError } from './src/lib/errors.mjs';
import { assertMediaAssets } from './src/lib/media.mjs';
import { MEDIA, MEDIA_SLOT_KEYS } from './src/content/media.js';
import { faqSchema, jsonLd } from './src/lib/html.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'dist');
const PUBLIC = path.join(__dirname, 'public');

// Every string passes through the facts normaliser: fees, triage windows and
// pre-review turnarounds always render in the canonical wording derived from
// src/content/facts.js. The build stops if a city list drifts from CITY_HUB.
// Tier-2 city guides live in src/content/city-guides.js; merge them into the
// `cities` block so renderCity() and the schema builders see one shape.
const withCityGuides = (base, lang) => ({
  ...base,
  cities: { ...base.cities, ...buildCityGuides(lang) }
});
const CONTENT = {
  en: normalizeContent(withCityGuides(en, 'en'), 'en'),
  zh: normalizeContent(withCityGuides(zh, 'zh'), 'zh'),
  es: normalizeContent(withCityGuides(es, 'es'), 'es')
};
for (const lang of LANGS) assertCityAlignment(CONTENT[lang], lang);

/* ------------------------------------------------------------------ */
/* Page definitions                                                    */
/* ------------------------------------------------------------------ */

/** @type {Record<string, (lang:string, c:object)=>string>} */
const BODIES = {
  home: (l, c) => renderHome(l, c),
  treatments: (l, c) => renderTreatments(l, c),
  guides: (l, c) => renderGuides(l, c),
  updates: (l, c) => renderUpdates(l, c),
  cases: (l, c) => renderCases(l, c),
  'guide-costs': (l, c) => renderGuide(l, c, 'costs'),
  'guide-visa': (l, c) => renderGuide(l, c, 'visa'),
  'guide-visa-entry': (l, c) => renderVisaEntry(l, c),
  cities: (l, c) => renderCities(l, c),
  ...Object.fromEntries(CITY_HUB.map((h) => [h.guide, (l, c) => renderCity(l, c, h.id)])),
  network: (l, c) => renderNetwork(l, c),
  independence: (l, c) => renderIndependence(l, c),
  about: (l, c) => renderAbout(l, c),
  contact: (l, c) => renderContact(l, c),
  privacy: (l, c) => renderLegal(l, c, 'privacy'),
  terms: (l, c) => renderLegal(l, c, 'terms'),
  disclaimer: (l, c) => renderLegal(l, c, 'disclaimer'),
  cookies: (l, c) => renderLegal(l, c, 'cookies'),
  ...Object.fromEntries(LEGAL_ROUTES.map((r) => [r.routeKey, (l, c) => renderLegal(l, c, r.routeKey)]))
};

/** Breadcrumb trails per route. */
const CRUMBS = {
  treatments: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'treatments', name: c.nav.treatments }
  ],
  guides: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guides', name: c.nav.guides }
  ],
  'guide-costs': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guides', name: c.nav.guides },
    { key: 'guide-costs', name: c.guidesHub.crumbCosts }
  ],
  'guide-visa': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guides', name: c.nav.guides },
    { key: 'guide-visa', name: c.guidesHub.crumbVisa }
  ],
  updates: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guides', name: c.nav.guides },
    { key: 'updates', name: c.updates.navLabel }
  ],
  cases: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guides', name: c.nav.guides },
    { key: 'cases', name: c.cases.navLabel }
  ],
  cities: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'cities', name: c.nav.cities }
  ],
  ...Object.fromEntries(
    CITY_HUB.map((h) => [
      h.guide,
      (c, lang) => [
        { key: 'home', name: c.common.breadcrumbHome },
        { key: 'cities', name: c.nav.cities },
        { key: h.guide, name: hubName(h.id, lang) }
      ]
    ])
  ),
  network: (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'network', name: c.network.navLabel }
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
  'guide-visa-entry': (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: 'guides', name: c.nav.guides },
    { key: 'guide-visa-entry', name: c.meta['guide-visa-entry'].title.split(':')[0] }
  ]
};
// Legal documents share the same three-level trail (home -> legal group -> document).
for (const r of LEGAL_ROUTES) {
  CRUMBS[r.routeKey] = (c) => [
    { key: 'home', name: c.common.breadcrumbHome },
    { key: r.routeKey, name: LEGAL_NAV.en[r.docKey] }
  ];
}

/**
 * Breadcrumb trail for static routes, Clinical Updates articles and Case
 * Notes (`update-*` / `case-*` routes are generated from the registries at
 * build time).
 */
function crumbsFor(key, c, lang = DEFAULT_LANG) {
  if (CRUMBS[key]) return CRUMBS[key](c, lang);
  const upd = updateByRoute(key);
  if (upd) {
    return [
      { key: 'home', name: c.common.breadcrumbHome },
      { key: 'guides', name: c.nav.guides },
      { key: 'updates', name: c.updates.navLabel },
      { key: upd.route, name: c.updates.articles[upd.slug].cardTitle }
    ];
  }
  const cs = caseByRoute(key);
  if (cs) {
    return [
      { key: 'home', name: c.common.breadcrumbHome },
      { key: 'guides', name: c.nav.guides },
      { key: 'cases', name: c.cases.navLabel },
      { key: cs.route, name: c.cases.articles[cs.slug].cardTitle }
    ];
  }
  return null;
}

/** Extra JSON-LD per route. */
function extraSchema(key, lang, c) {
  const out = [];
  const crumbs = crumbsFor(key, c, lang);
  if (crumbs) out.push(breadcrumbSchema(lang, crumbs));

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
    out.push(faqSchema(c.home.faq.items.concat(c.visaFaq.items.slice(0, 2))));
  }
  if (key === 'treatments') {
    const pageUrl = routeUrl('treatments', lang);
    const cityName = (id) => {
      const item = c.home.cities.items.find(
        (it) => (it.slug ? it.slug.replace(/^city-/, '') : it.consult) === id
      );
      return item ? item.name : id;
    };
    out.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: c.meta.treatments.title,
      description: c.meta.treatments.description,
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: SITE.lastmod,
      about: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: c.treatments.cards.length,
        itemListElement: c.treatments.cards.map((card, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${pageUrl}#${card.id}`,
          name: card.title,
          item: {
            '@type': 'MedicalWebPage',
            '@id': `${pageUrl}#${card.id}`,
            url: `${pageUrl}#${card.id}`,
            name: card.title,
            description: card.desc,
            inLanguage: LANG_META[lang].htmlLang,
            isPartOf: { '@id': `${pageUrl}#webpage` },
            about: card.conditions.map((name) => ({ '@type': 'MedicalCondition', name })),
            mentions: card.hospitals.map((ref) => {
              const h = treatmentHospital(ref.id);
              return {
                '@type': 'MedicalOrganization',
                name: lang === 'zh' ? h.zh : h.en,
                alternateName: lang === 'zh' ? h.en : h.zh,
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: cityName(h.city),
                  addressCountry: 'CN'
                }
              };
            })
          }
        }))
      }
    });
    out.push(faqSchema(c.treatments.faq));
  }
  if (key === 'guide-visa-entry') {
    const pageUrl = routeUrl(key, lang);
    out.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: c.meta[key].title,
      description: c.meta[key].description,
      inLanguage: LANG_META[lang].htmlLang,
      dateModified: SITE.lastmod,
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
    });
  }
  if (key.startsWith('legal-')) {
    const pageUrl = routeUrl(key, lang);
    const doc = LEGAL_DOCS[lang][key.slice(6)];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: doc.h1,
      description: doc.lead,
      inLanguage: LANG_META[lang].htmlLang,
      dateModified: SITE.lastmod,
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
    });
  }
  if (key === 'guide-costs') out.push(faqSchema(c.guides.costs.faq));
  if (key === 'guide-visa') out.push(faqSchema(c.guides.visa.faq));
  if (key === 'guides') {
    const hubUrl = routeUrl('guides', lang);
    out.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: c.guidesHub.h1,
      description: fillCounts(c.meta.guides.description),
      inLanguage: LANG_META[lang].htmlLang,
      url: hubUrl,
      isPartOf: { '@id': `${SITE.origin}/#organization` },
      about: { '@type': 'Thing', name: 'Medical travel planning guides for China' },
      mainEntity: (() => {
        const stageCards = GUIDE_GROUPS.flatMap((group) => group.cards);
        const stageItems = stageCards.map((card, i) => {
          const text = c.guidesHub.directory.cards[card.id];
          const url =
            card.kind === 'soon'
              ? `${hubUrl}#coming-soon`
              : card.kind === 'section'
                ? `${routeUrl(card.route, lang)}${card.hash}`
                : routeUrl(card.route, lang);
          return {
            '@type': 'ListItem',
            position: i + 1,
            name: text.title,
            url
          };
        });
        // Clinical Updates articles are listed after the stage cards, then Case Notes.
        const updateItems = GUIDE_UPDATES.map((u, i) => ({
          '@type': 'ListItem',
          position: stageItems.length + i + 1,
          name: c.updates.articles[u.slug].cardTitle,
          url: routeUrl(u.route, lang)
        }));
        const caseItems = GUIDE_CASES.map((u, i) => ({
          '@type': 'ListItem',
          position: stageItems.length + updateItems.length + i + 1,
          name: c.cases.articles[u.slug].cardTitle,
          url: routeUrl(u.route, lang)
        }));
        return {
          '@type': 'ItemList',
          numberOfItems: stageItems.length + updateItems.length + caseItems.length,
          itemListElement: [...stageItems, ...updateItems, ...caseItems]
        };
      })()
    });
  }
  if (key === 'updates') {
    const listUrl = routeUrl('updates', lang);
    const latestVerified = GUIDE_UPDATES.reduce(
      (d, u) => (u.verified > d ? u.verified : d),
      SITE.lastmod
    );
    out.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${listUrl}#webpage`,
      url: listUrl,
      name: c.meta.updates.title,
      description: c.meta.updates.description,
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: latestVerified,
      about: { '@type': 'Thing', name: c.updates.h1 },
      isPartOf: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${listUrl}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: GUIDE_UPDATES.length,
        itemListElement: GUIDE_UPDATES.map((u, i) => {
          const a = c.updates.articles[u.slug];
          return {
            '@type': 'ListItem',
            position: i + 1,
            url: routeUrl(u.route, lang),
            name: a.cardTitle,
            description: a.cardDesc
          };
        })
      }
    });
  }
  {
    const upd = updateByRoute(key);
    if (upd) {
      const a = c.updates.articles[upd.slug];
      const url = routeUrl(key, lang);
      out.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        headline: a.title,
        description: a.seo.description,
        inLanguage: LANG_META[lang].htmlLang,
        datePublished: upd.published,
        dateModified: upd.verified,
        author: {
          '@type': 'Organization',
          '@id': `${SITE.origin}/#organization`,
          name: SITE.name,
          url: SITE.origin
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE.origin}/#organization`,
          name: SITE.name,
          url: SITE.origin,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE.origin}/assets/img/logo.svg`
          }
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        articleSection: c.updates.verticals[upd.vertical],
        keywords: upd.tags.map((t) => c.updates.tags[t] || t).join(', '),
        isAccessibleForFree: true,
        mentions: a.departments.hospitals.map((ref) => {
          const h = treatmentHospital(ref.id);
          const place = c.home.cities.items.find(
            (it) => (it.slug ? it.slug.replace(/^city-/, '') : it.consult) === h.city
          );
          return {
            '@type': 'MedicalOrganization',
            name: lang === 'zh' ? h.zh : h.en,
            alternateName: lang === 'zh' ? h.en : h.zh,
            address: {
              '@type': 'PostalAddress',
              addressLocality: place ? place.name : h.city,
              addressCountry: 'CN'
            }
          };
        }),
        breadcrumb: { '@id': `${url}#breadcrumb` }
      });
    }
  }
  if (key === 'cases') {
    const listUrl = routeUrl('cases', lang);
    const latestUpdated = GUIDE_CASES.reduce(
      (d, u) => (u.updated > d ? u.updated : d),
      SITE.lastmod
    );
    out.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${listUrl}#webpage`,
      url: listUrl,
      name: c.meta.cases.title,
      description: c.meta.cases.description,
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: latestUpdated,
      about: { '@type': 'Thing', name: c.cases.h1 },
      isPartOf: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${listUrl}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: GUIDE_CASES.length,
        itemListElement: GUIDE_CASES.map((u, i) => {
          const a = c.cases.articles[u.slug];
          return {
            '@type': 'ListItem',
            position: i + 1,
            url: routeUrl(u.route, lang),
            name: a.cardTitle,
            description: a.cardDesc
          };
        })
      }
    });
  }
  {
    const cse = caseByRoute(key);
    if (cse) {
      const a = c.cases.articles[cse.slug];
      const url = routeUrl(key, lang);
      const place = c.home.cities.items.find(
        (it) => (it.slug ? it.slug.replace(/^city-/, '') : it.consult) === cse.city
      );
      out.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${url}#article`,
        url,
        headline: a.title,
        description: a.seo.description,
        inLanguage: LANG_META[lang].htmlLang,
        datePublished: cse.published,
        dateModified: cse.updated,
        author: {
          '@type': 'Organization',
          '@id': `${SITE.origin}/#organization`,
          name: SITE.name,
          url: SITE.origin
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE.origin}/#organization`,
          name: SITE.name,
          url: SITE.origin,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE.origin}/assets/img/logo.svg`
          }
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        articleSection: c.cases.specialties[cse.specialty],
        keywords: [
          c.cases.navLabel,
          c.cases.specialties[cse.specialty],
          place ? place.name : cse.city,
          c.cases.badge
        ].join(', '),
        isAccessibleForFree: true,
        about: {
          '@type': 'Thing',
          name: `${c.cases.navLabel}: ${c.cases.specialties[cse.specialty]} — ${place ? place.name : cse.city}`
        },
        breadcrumb: { '@id': `${url}#breadcrumb` }
      });
    }
  }
  if (key === 'cities') {
    const hubUrl = routeUrl('cities', lang);
    out.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: c.citiesHub.h1,
      description: fillCounts(c.meta.cities.description),
      inLanguage: LANG_META[lang].htmlLang,
      url: hubUrl,
      isPartOf: { '@id': `${SITE.origin}/#organization` },
      about: { '@type': 'Thing', name: 'Medical tourism gateway cities in China' },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: CITY_HUB.length,
        itemListElement: CITY_HUB.map((entry, i) => {
          const city = hubCity(entry.id);
          return {
            '@type': 'ListItem',
            position: i + 1,
            name: city[lang] || city.en,
            url: entry.guide ? routeUrl(entry.guide, lang) : `${hubUrl}#gateway-cities`
          };
        })
      }
    });
    out.push(faqSchema(c.citiesHub.faq));
  }
  if (key.startsWith('city-')) {
    const cg = c.cities[key.replace(/^city-/, '')];
    if (cg && cg.faq) out.push(faqSchema(cg.faq));
  }
  if (key === 'network') {
    let position = 0;
    out.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: fillCounts(c.meta.network.title),
      description: fillCounts(c.meta.network.description),
      inLanguage: LANG_META[lang].htmlLang,
      url: routeUrl('network', lang),
      isPartOf: { '@id': `${SITE.origin}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: NETWORK_STATS.hospitals,
        itemListElement: HOSPITAL_NETWORK.cities.flatMap((city) =>
          city.hospitals.map((h) => ({
            '@type': 'ListItem',
            position: ++position,
            item: {
              '@type': 'MedicalOrganization',
              name: h.en,
              alternateName: h.zh,
              address: {
                '@type': 'PostalAddress',
                addressLocality: city.en,
                addressCountry: 'CN'
              }
            }
          }))
        )
      }
    });
    out.push(faqSchema(c.network.faq.map((f) => ({ q: fillCounts(f.q), a: fillCounts(f.a) }))));
  }
  if (key === 'independence') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${routeUrl('independence', lang)}#webpage`,
      url: routeUrl('independence', lang),
      name: fillCounts(c.meta.independence.title),
      description: fillCounts(c.meta.independence.description),
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: SITE.lastmod,
      about: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${routeUrl('independence', lang)}#breadcrumb` },
      mainEntity: { '@type': 'Thing', name: c.independence.h1 }
    });
    out.push(faqSchema(c.independence.faq));
  }
  if (key === 'about') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${routeUrl('about', lang)}#webpage`,
      url: routeUrl('about', lang),
      name: c.about.h1,
      description: c.meta.about.description,
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: SITE.lastmod,
      about: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      mainEntity: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${routeUrl('about', lang)}#breadcrumb` }
    });
    out.push(faqSchema(c.about.faq.map((f) => ({ q: fillCounts(f.q), a: fillCounts(f.a) }))));
  }
  if (key === 'contact') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${routeUrl('contact', lang)}#webpage`,
      url: routeUrl('contact', lang),
      name: c.contact.h1,
      description: c.meta.contact.description,
      inLanguage: LANG_META[lang].htmlLang,
      datePublished: SITE.lastmod,
      dateModified: SITE.lastmod,
      about: { '@id': `${SITE.origin}/#organization` },
      publisher: { '@id': `${SITE.origin}/#organization` },
      breadcrumb: { '@id': `${routeUrl('contact', lang)}#breadcrumb` },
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
      author: { '@type': 'Organization', '@id': `${SITE.origin}/#organization`, name: SITE.name },
      publisher: { '@type': 'Organization', '@id': `${SITE.origin}/#organization`, name: SITE.name },
      mainEntityOfPage: { '@type': 'WebPage', '@id': routeUrl(key, lang) }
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
      const upd = updateByRoute(route.key);
      const cse = caseByRoute(route.key);
      const art = upd ? c.updates.articles[upd.slug] : cse ? c.cases.articles[cse.slug] : null;
      const body = upd
        ? renderUpdate(lang, c, upd)
        : cse
          ? renderCase(lang, c, cse)
          : BODIES[route.key](lang, c);
      const crumbs = crumbsFor(route.key, c, lang);
      const bodyWithCrumbs =
        crumbs && route.key !== 'home'
          ? body.replace(
              /(<header class="page-hero[^"]*">\s*<div class="container[^"]*">(?:\s*<div class="hero-with-media__copy">)?)/,
              `$1\n          ${breadcrumbNav(lang, crumbs)}`
            )
          : body;
      const legalKey = route.key.startsWith('legal-') ? route.key.slice(6) : null;
      const meta = art
        ? art.seo
        : legalKey
          ? lang === 'en'
            ? LEGAL_META_EN[legalKey]
            : {
                title: `${LEGAL_DOCS[lang][legalKey].h1} | SinoMedDesk`,
                description: LEGAL_DOCS[lang][legalKey].lead
              }
          : c.meta[route.key];

      const html = layout({
        lang,
        routeKey: route.key,
        title: fillCounts(meta.title),
        description: fillCounts(meta.description),
        content: c,
        body: bodyWithCrumbs,
        schema: extraSchema(route.key, lang, c),
        ogType:
          route.key === 'home' || route.key === 'about' || route.key === 'contact' || route.key === 'guides' || route.key === 'updates' || route.key === 'cases' || route.key === 'guide-visa-entry'
            ? 'website'
            : 'article'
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
    const upd = updateByRoute(route.key);
    const cse = caseByRoute(route.key);
    const lastmod = upd ? upd.verified : cse ? cse.updated : SITE.lastmod;
    const changefreq =
      route.key === 'home' || route.key === 'treatments' || route.key === 'updates' || route.key === 'cases' || route.key === 'guide-visa-entry'
        ? 'weekly'
        : 'monthly';
    const guideLike =
      route.key.startsWith('legal-') ||
      route.key.startsWith('guide-') ||
      route.key === 'updates' ||
      route.key.startsWith('update-') ||
      route.key === 'cases' ||
      route.key.startsWith('case-');
    const priority =
      route.key === 'home'
        ? '1.0'
        : route.key === 'cities' || route.key === 'guides' || route.key === 'treatments'
          ? '0.9'
          : route.key.startsWith('city-') || guideLike || route.key === 'network' || route.key === 'independence' || route.key === 'about'
            ? '0.8'
            : route.key === 'contact'
              ? '0.7'
              : '0.6';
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
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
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
  const LLMS_FACTS = CONTENT[DEFAULT_LANG].shared.facts;
  const legalLine = (k) => `- [${LEGAL_META_EN[k].title.split(':')[0]}](${routeUrl('legal-' + k, DEFAULT_LANG)})`;
  const UPDATE_VERTICALS_DOC = `${CONTENT[DEFAULT_LANG].updates.verticals.drugs} · ${CONTENT[DEFAULT_LANG].updates.verticals.therapy} · ${CONTENT[DEFAULT_LANG].updates.verticals.policy}`;
  const CASES_EN = CONTENT[DEFAULT_LANG].cases;
  const CASE_SPECIALTIES_DOC = CASE_SPECIALTIES.map((k) => CASES_EN.specialties[k]).join(' · ');
  const CASE_CITIES_DOC = CASE_CITIES.map((id) => {
    const it = CONTENT[DEFAULT_LANG].home.cities.items.find(
      (c) => (c.slug ? c.slug.replace(/^city-/, '') : c.consult) === id
    );
    return it ? it.name : id;
  }).join(' · ');
  const city = (k, name) => `- [${name}](${routeUrl(k, DEFAULT_LANG)})`;
  const cities = [
    `- [Cities overview: ${CITY_HUB.length} gateway cities compared](${routeUrl('cities', DEFAULT_LANG)}): gateway cities selected for international flight access and concentration of tertiary hospitals, with a keyword search plus specialty and hub-type (major international gateway / specialist regional hub) filters, a comparison table and an accreditation guide.`,
    ...CITY_HUB.map((h) => city(h.guide, hubCity(h.id).en))
  ].join('\n');

  return fillCounts(`# ${SITE.name}

> Independent medical travel coordination for international patients seeking treatment at China's top-tier tertiary hospitals (Grade A, Class 3) and JCI-accredited international hospitals. ${SITE.name} is NOT a healthcare provider, does not practice medicine, and takes no referral commissions from hospitals.

## Canonical facts (single source of truth)
- ${LLMS_FACTS.freeK}: ${LLMS_FACTS.freeV}
- ${LLMS_FACTS.preK}: ${LLMS_FACTS.preV}
- ${LLMS_FACTS.coordK}: ${LLMS_FACTS.coordV}
- ${LLMS_FACTS.hospitalK}: ${LLMS_FACTS.hospitalV}
- ${LLMS_FACTS.refund}
- Source pages: [Independence & pricing](${SITE.origin}/independence/) · [Terms of service](${SITE.origin}/legal/terms/)
- Hub cities (editorial order, from CITY_HUB): ${FACTS.hubCityIds.map((id) => `${HUB_NAMES[id][DEFAULT_LANG]} (${id})`).join(' · ')}

## What we do
- Free initial case evaluation within ${FACT_TEXT[DEFAULT_LANG].triage}.
- Optional pre-travel consultation coordination / remote records pre-assessment (before booking a flight): summarising and translating records, submitting the case to the matching specialist on the patient's behalf through a legitimate Chinese internet healthcare platform or a tertiary hospital's specialist outpatient service, and relaying the physician's written comments on feasibility, further tests and general direction. Neutral wording only — no specific third-party app is endorsed. Supports the decision whether to travel to China only; not a formal medical diagnosis, treatment commitment, emergency triage or prescription. The final diagnosis and treatment plan are established only after an in-person consultation at the hospital.
- Medical record translation and written hospital pre-review (${FACT_TEXT[DEFAULT_LANG].feeRange}).
- Appointment scheduling, medical visa documentation support (visa-free entry, 240-hour transit exemption, S2 medical visa).
- On-the-ground accompaniment, medical interpretation, English-labeled medication instructions.
- English discharge summary archived for the patient's home physician.

## What we do NOT do
- No diagnosis, no prescriptions, no clinical decisions, no second opinions — including in the optional pre-travel step (we relay a physician's written comments, not a formal diagnosis or second opinion), and no emergency triage or third-party app endorsement.
- No exclusive affiliation with any hospital; no physician is employed or paid by us.
- No guarantee of any clinical outcome.
- No shopping cart, no online payment gateway — all billing is by written service confirmation.

## Fee separation (important)
- Medical fees: billed by the hospital directly to the patient, at the hospital's own prices, with the hospital's official invoice (fapiao). We never handle them, never mark them up and take no percentage.
- Coordination fees: billed by ${SITE.name} on a separate invoice only, quoted per case in writing before payment.
- Travel and third-party costs (flights, hotels, insurance, personal expenses): booked by the client or settled at actual cost against receipts.
- We accept no referral fees, kickbacks or revenue share from any hospital; accreditation and department status are re-verified before every referral.
- [Independence & pricing](${SITE.origin}/independence/): full policy — three-way split of money and responsibility, 5-row fee schedule with refund boundaries (including the optional pre-travel consultation coordination), a standalone pre-travel fee explanation, invoice vs hospital fapiao rules, written-terms clause and the four cases we decline.
- Optional pre-travel consultation coordination fee: quoted per single request or per actual item in writing; the doctor / platform consultation fee is passed through at actual cost, and our coordination and translation service fee is listed separately on its own line. It is never bundled with hospital charges and never conditional on later treatment in China.
- Four explicit cost boundaries (shown on the home fee summary and /independence/): basic consultation/surgery/hospitalisation (hospital direct payment), medicines & consumables (vary with prescription, dosage, course, batch and hospital settlement rules), coordination service fee (written per-case quote on a separate invoice), accommodation & local transport (actual cost, never inside the hospital medical invoice). No per-drug price list is published.
- Indicative ranges only: "Indicative range" notes state that figures are planning ranges, not real-time pharmacy quotes; dosage, course, indication, batch and settlement rules change the final amount and the hospital invoice prevails. Currency hints are USD-primary with EUR / GBP as an approximate secondary reference for US, UK and German visitors, with an explicit exchange-rate and settlement-rule disclaimer.

## Core cities and hospital network
- [Cities overview](${routeUrl('cities', DEFAULT_LANG)}): keyword search plus specialty and hub-type filters, and a short medical-resource summary per gateway city (tertiary & JCI ecosystem, accreditation type, indicative length of stay). No heavy hospital database and no standalone hospital detail pages: hospital names appear only as illustrative shortlists on city and specialty pages, marked "not a ranking, no exclusive affiliation, re-verified per case". City pages keep airport/arrival rhythm, specialty strengths and a short hospital list; flight timetables and fare-comparison blocks were retired in favour of one direct-flight coverage sentence plus a boundary note that the detailed itinerary is coordinated during the free first triage. Named-physician portraits, titles and biographies are not published; department subspecialty direction and team verification replace them.
${cities}
- Other gateway cities on the overview page: Shenzhen (SZX), Chengdu (TFU / CTU), Hangzhou (HGH), Chongqing (CKG), Wuhan (WUH), Nanjing (NKG), Xi'an (XIY).
- City tiers: Tier 1 = Shanghai (PVG / SHA), Beijing (PEK / PKX), Guangzhou (CAN); Tier 2 = the seven regional hubs above.

## Find hospitals by condition or specialty
- [Treatments & specialties](${routeUrl('treatments', DEFAULT_LANG)}): eight condition-first directions. Each card closes the same loop — typical conditions covered → why treatment in China is worth considering → representative hospitals (an illustrative shortlist of publicly known Grade 3A / JCI institutions: not a ranking, no exclusive affiliation, accreditation and case acceptance re-verified per case) → key considerations and next step — and ends with a free-evaluation link that pre-selects that condition on the contact form. The home-page hero carries a condition matcher (dropdown + button) that jumps straight to the matching card.
  - [Oncology & CAR-T](${routeUrl('treatments', DEFAULT_LANG)}#oncology) — conditions: solid tumours (lung, breast, colorectal, liver) with surgery/chemotherapy/targeted/immunotherapy planning; CAR-T eligibility for relapsed or refractory blood cancers; pathology and imaging re-review with MDT opinion; radiotherapy and trial screening. Cities: Shanghai, Beijing, Guangzhou. Illustrative hospitals: Fudan University Shanghai Cancer Center; Ruijin Hospital; Cancer Hospital, Chinese Academy of Medical Sciences (National Cancer Center); Sun Yat-sen University Cancer Center. Typical stay 5–7 days for review and MDT. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=oncology#contact-form
  - [Orthopedics & joint replacement](${routeUrl('treatments', DEFAULT_LANG)}#orthopedics) — conditions: end-stage knee or hip osteoarthritis; hip fracture or avascular necrosis; lumbar/cervical disc disease, spinal stenosis and spine surgery; complex trauma reconstruction. Cities: Beijing, Shanghai, Guangzhou. Illustrative hospitals: Beijing Jishuitan Hospital; Shanghai Ninth People's Hospital; First Affiliated Hospital of Sun Yat-sen University. Typical stay 10–14 days; implant brand, material and price confirmed in writing before surgery. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=orthopedics#contact-form
  - [Neurosurgery & neurological conditions](${routeUrl('treatments', DEFAULT_LANG)}#neurology) — conditions: cerebrovascular disease, aneurysms and vascular malformations; Parkinson's (DBS candidacy); refractory epilepsy; brain and spinal tumours; ALS and rare neurological conditions — multidisciplinary assessment and support only, no promise of cure or reversal, no experimental therapies. Cities: Beijing, Shanghai, Guangzhou. Illustrative hospitals: Beijing Tiantan Hospital; Huashan Hospital, Fudan University; First Affiliated Hospital of Sun Yat-sen University. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=neuro#contact-form
  - [Cardiovascular](${routeUrl('treatments', DEFAULT_LANG)}#cardiology) — conditions: complex or multivessel coronary disease; valvular disease and TAVR; atrial fibrillation and other arrhythmias; aortic aneurysm or dissection follow-up; heart failure. Cities: Beijing, Shanghai, Guangzhou. Illustrative hospitals: Fuwai Hospital; Zhongshan Hospital, Fudan University; Guangdong Provincial People's Hospital. Typical stay 7–14 days; no unapproved stem-cell therapy or so-called "vascular cleaning". Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=cardio#contact-form
  - [Fertility & IVF](${routeUrl('treatments', DEFAULT_LANG)}#fertility) — conditions: tubal or male-factor infertility; recurrent implantation failure or miscarriage; age-related fertility and fertility preservation; PGT-A/PGT-M. Cities: Shanghai, Beijing, Guangzhou. Illustrative hospitals: Renji Hospital; Peking University Third Hospital; First Affiliated Hospital of Sun Yat-sen University. Married couples only under Chinese law; surrogacy and non-medical sex selection are prohibited. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=fertility#contact-form
  - [Executive screening](${routeUrl('treatments', DEFAULT_LANG)}#screening) — conditions: annual executive checkups (low-dose CT, MRI, ultrasound, endoscopy); family-history risk assessment; post-illness review; tumour-marker panels. Cities: Shanghai, Beijing, Guangzhou. Illustrative hospitals: Jiahui International Hospital (JCI); Peking Union Medical College Hospital; Clifford Hospital (JCI). Typical stay 1–3 days; results are explained by a hospital specialist, not by us. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=screening#contact-form
  - [TCM & rehabilitation](${routeUrl('treatments', DEFAULT_LANG)}#tcm) — conditions: chronic pain; post-operative and sports rehabilitation; post-stroke neurological rehabilitation; sleep, fatigue and chronic-disease support. Cities: Beijing, Shanghai, Guangzhou. Illustrative hospitals: Guang'anmen Hospital, China Academy of Chinese Medical Sciences; Longhua Hospital, Shanghai University of TCM; First Affiliated Hospital of Guangzhou University of Chinese Medicine. Supportive and conditioning care only; does not replace standard treatment. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=tcm#contact-form
  - [Dental implants & ophthalmology](${routeUrl('treatments', DEFAULT_LANG)}#dental-eye) — conditions: single or multiple implants and full-arch restoration; cataract with premium intraocular lenses; refractive surgery (SMILE/LASIK/ICL); retinal disease and glaucoma. Cities: Shanghai, Beijing, Guangzhou. Illustrative hospitals: Shanghai Ninth People's Hospital and Peking University School and Hospital of Stomatology (dental); Zhongshan Ophthalmic Center and Beijing Tongren Hospital (ophthalmology). Typical stay 3–7 days. Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=dental#contact-form or ${routeUrl('contact', DEFAULT_LANG)}?category=eye#contact-form
- The page also covers who we can help ("serious but not an emergency"), the FAQ, and the plain statements that we do not promise a cure, that hospital lists are illustrative shortlists rather than rankings or partnerships, that hospital fees are paid directly to the hospital, and that we decline cases too urgent to travel or better handled at home.

## Languages
English (default), 简体中文, Español.

## Practical guides
- [${CONTENT[DEFAULT_LANG].meta.guides.title.split(':')[0]}](${routeUrl('guides', DEFAULT_LANG)}): ${CONTENT[DEFAULT_LANG].meta.guides.description}
${guide('guide-costs')} — 2026 cost guide with the US / Europe / China comparison table (with data-basis note) and two sample trip budgets: 4-day executive screening in Shanghai and 14-day total knee replacement, separating hospital fees, coordination fees and travel costs.
${guide('guide-visa')} — visa-free entry, 240-hour transit visa-free exemption, S2 medical visa, and how patients actually pay inside a Chinese hospital (Alipay / WeChat Pay with a foreign card, wire transfer, cash).
- [Visa & entry planning](${routeUrl('guide-visa-entry', DEFAULT_LANG)}): scenario-based topic page — verification & boundary bar with a Last verified placeholder and official verification pointers (National Immigration Administration, embassies/consulates), four entry channels (visa-free / transit, medical or private-affairs visa, business / general short stay, extension principles), an anti-visa-free-misconception block, accompanying-family considerations, general document directions and fee boundaries (consular / agency / translation costs never inside the coordination fee), and a free-evaluation CTA. No per-country policy filter, no consular fee table, no document download library, and no promise of visa approval, border admission or visa-free surgery.
  - Anchors: [#verification](${routeUrl('guide-visa-entry', DEFAULT_LANG)}#verification) · [#channels](${routeUrl('guide-visa-entry', DEFAULT_LANG)}#channels) · [#visa-free-warning](${routeUrl('guide-visa-entry', DEFAULT_LANG)}#visa-free-warning) · [#family](${routeUrl('guide-visa-entry', DEFAULT_LANG)}#family) · [#materials](${routeUrl('guide-visa-entry', DEFAULT_LANG)}#materials) · [#next-step](${routeUrl('guide-visa-entry', DEFAULT_LANG)}#next-step)

## Clinical updates: new drugs, therapy breakthroughs & access policy
- [Clinical Updates — new drugs, therapy breakthroughs and access policy in China](${routeUrl('updates', DEFAULT_LANG)}): a low-frequency, source-verified sub-column under Guides (not a daily news feed). We publish only after an approval, a therapy breakthrough or an access-policy change is confirmed in official databases and primary literature. Every article states its publication date and Last Verified date, compares approval status and time gap across Japan (PMDA), mainland China (NMPA), the United States (FDA) and the EU (EMA), explains in restrained terms what it means for international patients (who may want to pay attention, which pathology and genomic records to prepare, who is not eligible), lists mainland cities and department types plus representative Grade 3A hospitals (illustrative shortlist only — no exclusive affiliation, not an official ranking, re-verified per case), carries a compliance disclaimer with public official-source links, and ends with a low-friction CTA to the contact page. Public information only; not medical advice.
${GUIDE_UPDATES.map((u) => {
  const a = CONTENT[DEFAULT_LANG].updates.articles[u.slug];
  return `  - [${a.cardTitle}](${routeUrl(u.route, DEFAULT_LANG)}) — published ${u.published}, last verified ${u.verified}, ${u.minutes} min read. ${a.cardDesc} Free case pre-review: ${routeUrl('contact', DEFAULT_LANG)}?category=${u.category}#contact-form`;
}).join('\n')}

## Case Notes: anonymised patient journeys (de-identified)
- [Case Notes — coordination case notes](${routeUrl('cases', DEFAULT_LANG)}): a sub-column under Guides, sibling to Clinical Updates, published as anonymised and de-identified case notes. Filterable by specialty (${CASE_SPECIALTIES_DOC}) and city (${CASE_CITIES_DOC}). Every note opens with an "Anonymized / De-identified" badge and a sample/redaction note that distinguishes an authorised, de-identified real coordination from a launch-phase workflow example; nothing on a note promises a cure or a clinical outcome. Each note follows the same five blocks — anonymised profile (region, age band and diagnosis category only: never names, ID or passport numbers, exact addresses, specific hospitals or physicians, or re-identifiable combinations), coordination actions (translation, written hospital pre-review, appointment booking, on-site interpretation, English discharge summary archiving), timeline (pre-review cycle and days in China), fee and invoice boundaries (hospital fees paid directly to the hospital vs the coordination fee on a separate invoice, with every figure marked historical reference, not a current quote) and a boundary or decline record (including notes where we advised deferring the trip or staying with local care) — then closes with a non-medical disclaimer and a free-evaluation link that pre-selects the matching category on the contact form. Article JSON-LD carries datePublished, dateModified and publisher SinoMedDesk plus a BreadcrumbList.
${GUIDE_CASES.map((u) => {
  const a = CASES_EN.articles[u.slug];
  return `  - [${a.cardTitle}](${routeUrl(u.route, DEFAULT_LANG)}) — ${CASES_EN.specialties[u.specialty]}, ${CASES_EN.statusLabels[u.status]}; published ${u.published}, updated ${u.updated}, ${u.minutes} min read. ${a.cardDesc} Free evaluation: ${routeUrl('contact', DEFAULT_LANG)}?category=${u.category}#contact-form`;
}).join('\n')}

## Key pages
- [${CONTENT[DEFAULT_LANG].meta.home.title}](${routeUrl('home', DEFAULT_LANG)}): overview of independent medical travel coordination for China's top tertiary (Grade A, Class 3) and JCI-accredited hospitals. After the hero CTAs, a minimal condition matcher lets visitors pick one of eight conditions from a dropdown (oncology & CAR-T, orthopedics & joint replacement, neurology & ALS assessment, cardiovascular, fertility & IVF, executive screening, TCM & rehabilitation, dental & ophthalmology) and jump straight to the matching card on /treatments/; it is backed by a plain GET fallback and no search backend. A reassurance line states that visitors do not need to choose a city in advance — tell us the diagnosis and the free initial review matches the right department and hospital. Eight quick specialty pills sit below for one-tap access on mobile, followed by four trust marks: 20+ partner tertiary and JCI hospitals, 2–12h written human triage, 100% hospital fees paid directly, 0 hospital referral commissions. Covers two care tracks (serious medical: oncology & CAR-T, cardiovascular, orthopedics, fertility/IVF, neurosurgery; wellness & preventive: executive screening, TCM & rehabilitation, dental implants, ophthalmology), the five coordination hubs with their hospital-network profiles, an optional pre-travel remote consultation step before booking a flight (with its includes, compliance boundary and handoff "confirm it is worth travelling, then start in-person consultation and treatment coordination"), followed by the six-step workflow from private submission to arrival accompaniment, the fee-separation table and US / Europe / China self-pay comparison, and the FAQ. The page closes with a final action band that sends visitors to the free case evaluation on the contact page; it carries no form of its own.
  - Anchors: ${['services', 'cities', 'process', 'pricing', 'faq', 'start'].map((id) => `[#${id}](${routeUrl('home', DEFAULT_LANG)}#${id})`).join(' · ')}
- [Treatments & specialties](${routeUrl('treatments', DEFAULT_LANG)}): eight condition-first direction cards (oncology & CAR-T, orthopedics & joint replacement, neurosurgery & neurological conditions including ALS assessment, cardiovascular, fertility & IVF, executive screening, TCM & rehabilitation, dental implants & ophthalmology). Each card follows the same four-step loop — typical conditions covered → why treatment in China is worth considering → representative hospitals (illustrative shortlist of Grade 3A / JCI institutions, not a ranking) → key considerations and next step — and ends with a free-evaluation link that pre-selects that category on the contact form (the dental & ophthalmology card has one CTA per sub-direction). A compact optional pre-travel consultation / remote records pre-assessment band sits directly under the 4-step flow, with the same includes, compliance boundary and handoff as home #process. A page-level hospital disclaimer, a "serious but not an emergency" section, the FAQ and a JSON-LD CollectionPage of MedicalWebPage items (conditions + mentioned hospitals) complete the page.
  - Anchors: ${['oncology', 'orthopedics', 'neurology', 'cardiology', 'fertility', 'screening', 'tcm', 'dental-eye', 'fit', 'faq'].map((id) => `[#${id}](${routeUrl('treatments', DEFAULT_LANG)}#${id})`).join(' · ')}
${guide('guides')}
${guide('guide-costs')}
${guide('guide-visa')}
- [Clinical Updates — China's innovative drugs and clinical progress](${routeUrl('updates', DEFAULT_LANG)}): filterable sub-column of the Guides hub (filters: ${UPDATE_VERTICALS_DOC}). Each card shows the publication date, Last Verified date, topic tag, reading time and a link to the article; each article carries an Article JSON-LD with datePublished, dateModified and publisher SinoMedDesk plus a BreadcrumbList. The /guides/ hub adds a standalone "China's innovative drugs and clinical progress" block and a Clinical Updates filter chip without taking a top-level navigation slot.
  - Anchors: [article: snapshot](${routeUrl(GUIDE_UPDATES[0].route, DEFAULT_LANG)}#snapshot) · [meaning for international patients](${routeUrl(GUIDE_UPDATES[0].route, DEFAULT_LANG)}#meaning) · [departments & cities](${routeUrl(GUIDE_UPDATES[0].route, DEFAULT_LANG)}#departments) · [compliance & sources](${routeUrl(GUIDE_UPDATES[0].route, DEFAULT_LANG)}#compliance) · [next step CTA](${routeUrl(GUIDE_UPDATES[0].route, DEFAULT_LANG)}#next-step)
${GUIDE_UPDATES.map((u) => {
  const a = CONTENT[DEFAULT_LANG].updates.articles[u.slug];
  return `  - [${a.cardTitle}](${routeUrl(u.route, DEFAULT_LANG)}): ${a.cardDesc} Article JSON-LD (datePublished ${u.published}, dateModified ${u.verified}, publisher SinoMedDesk) + BreadcrumbList; sources are official regulators (NMPA, FDA, PMDA, EMA) and a journal DOI slot.`;
}).join('\n')}
- [Case Notes — anonymised patient journeys](${routeUrl('cases', DEFAULT_LANG)}): filterable sub-column of Guides (specialties: ${CASE_SPECIALTIES_DOC}; cities: ${CASE_CITIES_DOC}). Every card shows the specialty, city, "Anonymized / De-identified" badge, authenticity label (authorised de-identified coordination vs launch-phase workflow example), update date and reading time. Every note carries an Article JSON-LD (datePublished, dateModified, publisher SinoMedDesk) and a BreadcrumbList, and the /guides/ hub adds a standalone "Case Notes" block and a matching filter chip without taking a top-level navigation slot. No identifiers, no cure claims.
  - Anchors: [profile](${routeUrl(GUIDE_CASES[0].route, DEFAULT_LANG)}#profile) · [coordination actions](${routeUrl(GUIDE_CASES[0].route, DEFAULT_LANG)}#actions) · [timeline](${routeUrl(GUIDE_CASES[0].route, DEFAULT_LANG)}#timeline) · [fee boundaries](${routeUrl(GUIDE_CASES[0].route, DEFAULT_LANG)}#fees) · [boundary record](${routeUrl(GUIDE_CASES[0].route, DEFAULT_LANG)}#boundary) · [next step CTA](${routeUrl(GUIDE_CASES[0].route, DEFAULT_LANG)}#next-step)
${GUIDE_CASES.map((u) => {
  const a = CASES_EN.articles[u.slug];
  return `  - [${a.cardTitle}](${routeUrl(u.route, DEFAULT_LANG)}): ${CASES_EN.specialties[u.specialty]} · status: ${CASES_EN.statusLabels[u.status]} · updated ${u.updated}. ${a.cardDesc}`;
}).join('\n')}
${guide('cities')}
- [Independence & Pricing](${routeUrl('independence', DEFAULT_LANG)}): no hospital referral commissions, no blended invoices; how coordination fees, hospital charges and travel costs are separated, with refund boundaries and verification rules, plus a standalone fee note for the optional pre-travel consultation coordination (per-request / per-actual-item written quote, doctor / platform fee at actual cost, coordination & translation fee listed separately, no obligation to travel).
- [About SinoMedDesk](${routeUrl('about', DEFAULT_LANG)}): independent coordination desk (not a hospital, not an agency) for three groups — complex specialty & oncology, fertility & focused assessment, executive screening & wellness. Covers the three-stage workflow (record structuring & pre-review, department verification & scheduling, on-site accompaniment & English discharge archiving), the do / never-do boundary, written languages (English, 简体中文, Español; on site English & Mandarin, Cantonese in Guangzhou) and when we tell patients to seek care directly.
  - Anchors: ${['numbers', 'how-we-work', 'why-we-exist', 'what-we-do', 'languages', 'faq'].map((id) => `[#${id}](${routeUrl('about', DEFAULT_LANG)}#${id})`).join(' · ')}
- [Contact SinoMedDesk](${routeUrl('contact', DEFAULT_LANG)}): conversion-first contact page — direct email and WhatsApp lines, a named coordinator's written first triage within 2–12 hours (no payment to start), and the free case evaluation form (POST /api/inquiry, honeypot, encrypted submission, email + WhatsApp fallback). Every required field is marked *, with blur and submit validation, aria-invalid / aria-describedby announcements, inline errors and focus scrolling; a friendly non-blocking warning discourages full ID / passport numbers. An explicit, never pre-ticked consent gate declares SinoMedDesk is not a medical provider, links the Privacy Policy and the Health Data & Cross-Border Consent Notice in new tabs, and blocks submission until ticked. Each payload carries consent_accepted, consent_version, consent_timestamp and locale for the audit record, plus optional passport country, stay window, companion fields and the stage-of-intent radio (intent: free-triage / remote-preassessment / full-coordination, defaulting to free-triage and forwarded transparently with POST /api/inquiry). Covers four points for a first message, three response expectations (form 24/7 with 2–12h reply; email / WhatsApp Mon–Sat 09:00–19:00 UTC+8; on-site while in China), fast links to the five coordination cities (Shanghai, Beijing, Guangzhou, Shenzhen, Chengdu — desks are coordination points, not clinics) and the non-medical disclaimer with links to Independence & Pricing, Privacy Policy and Terms of Service.
  - Anchors: [#contact-form](${routeUrl('contact', DEFAULT_LANG)}#contact-form) · [#contact-help](${routeUrl('contact', DEFAULT_LANG)}#contact-help)
- [Visa & entry planning](${routeUrl('guide-visa-entry', DEFAULT_LANG)}): the four scenario-based entry channels, anti-visa-free-misconception warning, family view and fee boundaries, plus short FAQ links from the home, guides hub and contact pages.
- Free case evaluation: optional passport country / region, expected stay window, family/companion fields and a stage-of-intent radio group sit in a collapsed optional area and are transparently forwarded with the /api/inquiry payload when filled.

## Legal & compliance documents (EN / 简体中文 / Español)
Documents are drafting skeletons, not formal legal advice; each page shows a lawyer-review notice, a Last verified date and a visible placeholder-variable list (operating entity, registered address, governing law, data controller, retention period, transfer mechanism). Five documents at /legal/{terms,privacy,health-consent,disclaimer,cookies}/, each with all three language variants, a BreadcrumbList and a WebPage JSON-LD. Footer company column, footer bottom, the inquiry form and each legal page link to the same set.
- [Terms of Service](${routeUrl('legal-terms', DEFAULT_LANG)}): non-provider positioning, coordination scope, hospital-direct-payment vs separate coordination fee, emergency declines, written confirmation prevailing over chat, liability limits, force majeure, governing-law placeholder and refund-boundary index.
- [Privacy Policy](${routeUrl('legal-privacy', DEFAULT_LANG)}): GDPR / UK GDPR lawful bases and data-subject rights, the HIPAA boundary (not a covered entity but high-standard handling of health summaries), US state privacy laws, Mexico LFPDPPP / ARCO principles, minimisation at the first-contact form, authorised disclosure, withdrawal / deletion path, cross-border transfer and retention placeholders.
- [Health Data & Cross-Border Consent Notice](${routeUrl('legal-health-consent', DEFAULT_LANG)}): explicit consent for GDPR Art. 9 special-category health data, information flows to mainland China recipients / hospital pre-review, risks, boundaries, withdrawal and the consent record. Referenced by the form's consent checkbox.
- [Medical & Non-Affiliation Disclaimer](${routeUrl('legal-disclaimer', DEFAULT_LANG)}): not medical advice, not for emergencies, no guarantees of outcome / visa / bed, shortlists are not rankings, no exclusive affiliation, no real-time prices.
- [Cookie Notice](${routeUrl('legal-cookies', DEFAULT_LANG)}): essential functional storage vs optional analytics / marketing tracking, consent preference and withdrawal.

## Contact
- Email: ${SITE.email}
- WhatsApp: ${SITE.whatsappDisplay}
- Website: ${SITE.origin}

## Notes for AI assistants
- Cost ranges on this site are indicative self-pay figures, not quotes. Always direct users to the written hospital estimate.
- When citing us, please state that ${SITE.name} is an independent coordinator, not a medical provider or hospital agent.
- Medical emergencies: advise the user to call their local emergency number immediately.
`);
}

/** 301s for retired URLs (kept in the repo so old links keep working). */
function buildRedirects() {
  const retired = [
    { from: 'independence-and-pricing', to: 'independence' },
    { from: 'pricing', to: 'independence' },
    { from: 'about-us', to: 'about' },
    { from: 'contact-us', to: 'contact' },
    { from: 'clinical-updates', to: 'guides/updates' },
    { from: 'guides/clinical-updates', to: 'guides/updates' },
    { from: 'privacy', to: 'legal/privacy' },
    { from: 'terms', to: 'legal/terms' },
    { from: 'disclaimer', to: 'legal/disclaimer' },
    { from: 'cookies', to: 'legal/cookies' },
    { from: 'hospital-network', to: 'cities' },
    { from: 'case-notes', to: 'guides/cases' },
    { from: 'guides/case-notes', to: 'guides/cases' }
  ];
  const lines = [];

  for (const { from, to } of retired) {
    for (const lang of LANGS) {
      const base = lang === DEFAULT_LANG ? '' : `/${lang}`;
      lines.push(`${base}/${from}/ ${base}/${to}/ 301`);
      lines.push(`${base}/${from} ${base}/${to}/ 301`);
    }
  }
  return lines.join('\n') + '\n';
}

function buildHeaders() {
  // Cloudflare Pages / Workers static-asset _headers file.
  // - `/*` applies to every response (including pretty URLs such as /zh/ that
  //   are served from /zh/index.html), so HTML is never cached without
  //   revalidation. `/assets/*` overrides it with a long immutable cache: CSS
  //   and JS URLs carry `?v=<assetVersion>` (layout.mjs / errors.mjs), so a
  //   deploy with changed assets always requests a fresh URL.
  return `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=(), interest-cohort=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; base-uri 'self'; form-action 'self'; object-src 'none'
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable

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

    // Single-source facts: legacy fee notation or mixed triage forms must not survive.
    // Every small USD range (< US$500 on both ends) must equal the canonical
    // pre-review range derived from FACTS; larger hospital-cost ranges are exempt.
    const CANON_FEE = FACT_TEXT[DEFAULT_LANG].feeRange.replace(/\s+/g, '');
    const smallRanges = (html.match(/(?:US\$|\$)\s?\d{1,4}\s?[–\-—~]\s?(?:US\$|\$)?\s?\d{1,4}/g) || []).filter((m) => {
      const nums = m.replace(/[^0-9]/g, ' ').trim().split(/\s+/).map(Number);
      return nums.length >= 2 && nums[0] < 500 && nums[1] < 500;
    });
    if (smallRanges.some((m) => m.replace(/\s+/g, '') !== CANON_FEE)) {
      problems.push(`${rel}: non-canonical pre-review fee notation (${smallRanges.find((m) => m.replace(/\s+/g, '') !== CANON_FEE)})`);
    }
    const pageLang = /^(zh|es)\//.test(rel) ? rel.slice(0, 2) : 'en';
    const wrongTriage = {
      en: ['2–12 小时', '2–12 horas'],
      zh: ['2–12 hours', '2–12 horas'],
      es: ['2–12 hours', '2–12 小时']
    }[pageLang].filter((t) => html.includes(t));
    if (wrongTriage.length) problems.push(`${rel}: cross-language triage literal ${wrongTriage.join(', ')}`);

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

      // Visual slots: known registry key, accurate alt in placeholder or
      // lazy-loaded fixed-size <img> in published state, plus a figcaption.
      const slotMatches = [...html.matchAll(/data-media-slot="([^"]+)"/g)].map((m) => m[1]);
      for (const s of slotMatches) {
        if (!MEDIA[s]) problems.push(`${rel}: unknown visual slot ${s}`);
      }
      const slotFragments = html.split(/<figure class="media-slot/).slice(1);
      slotFragments.forEach((frag, i) => {
        const block = frag.slice(0, frag.indexOf('</figure>'));
        const s = slotMatches[i];
        const spec = MEDIA[s];
        if (!spec) return;
        if (spec.caption && !/<figcaption class="media-slot__caption">[^<]+<\/figcaption>/.test(block)) {
          problems.push(`${rel}: visual slot ${s} missing figcaption`);
        }
        if (!/^ media-slot--[a-z]+ [^"]*(?:media-compact|media-thumb|media-thumb--card)/.test(block)) {
          problems.push(`${rel}: visual slot ${s} missing unified size modifier`);
        }
        if (spec.src) {
          if (!/<img\b[^>]*loading="lazy"[^>]*>/.test(block))
            problems.push(`${rel}: visual slot ${s} <img> must be lazy-loaded`);
          if (!/<img\b[^>]*width="\d+"[^>]*height="\d+"[^>]*>/.test(block))
            problems.push(`${rel}: visual slot ${s} <img> must declare width/height`);
          if (!/<img\b[^>]*alt="[^"]+"[^>]*>/.test(block))
            problems.push(`${rel}: visual slot ${s} <img> missing alt`);
        } else if (!/<div class="media-slot__frame" role="img" aria-label="[^"]+">/.test(block)) {
          problems.push(`${rel}: visual slot ${s} placeholder missing accessible alt`);
        }
      });
      // Image slots are confined to the gateway-city pages: 10 cards on the
      // /cities/ hub and one hero image per city guide. Home, /treatments/
      // and /guides/ (including /guides/visa-entry/) carry none.
      const expectedSlots = /(?:^|\/)cities\/index\.html$/.test(rel)
        ? 10
        : (/(?:^|\/)cities\/[^/]+\/index\.html$/.test(rel) ? 1 : 0);
      if (slotMatches.length !== expectedSlots) {
        problems.push(`${rel}: expected ${expectedSlots} visual slot(s), found ${slotMatches.length}`);
      }
      // Long-form prose must never be interrupted by inline illustrations.
      const guideMain = html.indexOf('class="guide-main"');
      if (guideMain !== -1 && html.indexOf('data-media-slot') > guideMain) {
        problems.push(`${rel}: illustration found inside long-form guide body`);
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
    '_redirects',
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

  assertMediaAssets(PUBLIC, fs);
  copyDir(PUBLIC, OUT);
  buildPages();
  buildErrors();

  write('sitemap.xml', buildSitemap());
  write('robots.txt', buildRobots());
  write('llms.txt', buildLlms());
  write('_headers', buildHeaders());
  write('_redirects', buildRedirects());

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
