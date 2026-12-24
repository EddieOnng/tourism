/**
 * Page body renderers.
 */
import { SITE, LEGAL, UI_LABELS, routePath } from '../site.config.mjs';
import { HOSPITAL_NETWORK, NETWORK_STATS, fillCounts } from '../content/hospitals.js';
import { CITY_HUB, HUB_SPECIALTY_KEYS, HUB_KIND_KEYS, HUB_KIND_BY_TIER, CITY_HOSPITALS, CITY_TRAVEL, hubCity } from '../content/cities-data.js';
import { GUIDE_FEATURED, GUIDE_GROUPS, GUIDE_CATEGORY_KEYS, GUIDE_UPDATES_TOPIC, GUIDE_CASES_TOPIC } from '../content/guides-data.js';
import { GUIDE_UPDATES, UPDATE_VERTICALS } from '../content/updates-data.js';
import { GUIDE_CASES, CASE_SPECIALTIES, CASE_CITIES } from '../content/cases-data.js';
import { treatmentHospital } from '../content/treatments-data.js';
import { HUB_CITIES, hubName } from '../content/facts.js';
import { LEGAL_DOC_KEYS, LEGAL_DOCS, LEGAL_DRAFT_NOTICE, LEGAL_PLACEHOLDERS, LEGAL_NAV, LEGAL_ROUTES, legalRouteKey, CONSENT_VERSION } from '../content/legal-docs.js';
import { VISA_ENTRY } from '../content/visa-entry.js';
import { PRETRAVEL } from '../content/pretravel.js';
import { esc, paragraphs, bullets, table, faqBlock, slugify } from './html.mjs';
import { mediaSlot } from './media.mjs';

/**
 * Localised "last updated" date for the <time> element. English keeps the
 * editorial string from SITE.lastmodHuman; Chinese and Spanish derive from the
 * ISO `lastmod` so the date never appears in English on /zh/ or /es/ pages.
 */
const ES_MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function lastUpdatedHuman(lang) {
  if (lang === 'en') return SITE.lastmodHuman;
  const [y, m, d] = SITE.lastmod.split('-').map(Number);
  if (lang === 'zh') return `${y} 年 ${m} 月 ${d} 日`;
  return `${d} de ${ES_MONTHS[m - 1]} de ${y}`;
}

/** Order of the city <select> options in the inquiry form (matches content files). */
const FORM_CITY_IDS = [
  '',
  'shanghai',
  'beijing',
  'guangzhou',
  'shenzhen',
  'chengdu',
  'hangzhou',
  'chongqing',
  'wuhan',
  'nanjing',
  'xian'
];

/**
 * Stable category slugs for the `?category=` deep links used by the home
 * specialty pills and the /treatments/ cards. Order matches form.options.category.
 */
const FORM_CATEGORY_IDS = [
  '',
  'oncology',
  'cardio',
  'orthopedics',
  'fertility',
  'neuro',
  'screening',
  'tcm',
  'dental',
  'eye',
  'other'
];

const waHref = (content) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(content.common.whatsappMsg)}`;

/* ------------------------------------------------------------------ */
/* Shared section helpers                                              */
/* ------------------------------------------------------------------ */

/** Render one content "section" object from a guide / city / legal page. */
function renderSection(s) {
  const id = s.id || slugify(s.h2);
  let html = `      <section class="prose-section" id="${esc(id)}">
        <h2>${esc(s.h2)}</h2>
`;

  if (s.h3 && s.h3.length) {
    // Sections that contain sub-headings instead of flat paragraphs
    for (const sub of s.h3) {
      html += `        <h3>${esc(sub.h)}</h3>\n`;
      html += paragraphs(sub.p, 'prose-p')
        .split('\n')
        .map((l) => '        ' + l)
        .join('\n');
      if (sub.ul) html += '\n' + bullets(sub.ul).split('\n').map((l) => '        ' + l).join('\n');
      if (sub.table) html += '\n' + table(sub.table).split('\n').map((l) => '        ' + l).join('\n');
      html += '\n';
    }
  } else {
    if (s.p) {
      html += paragraphs(s.p, 'prose-p')
        .split('\n')
        .map((l) => '        ' + l)
        .join('\n');
      html += '\n';
    }
    if (s.ul) {
      html += bullets(s.ul).split('\n').map((l) => '        ' + l).join('\n') + '\n';
    }
    if (s.table) {
      html += table(s.table).split('\n').map((l) => '        ' + l).join('\n') + '\n';
    }
    if (s.scope) {
      html += `        <p class="table-scope">${esc(s.scope)}</p>\n`;
    }
    if (s.note) {
      html += `        <p class="callout">${esc(s.note)}</p>\n`;
    }
  }

  html += '      </section>\n';
  return html;
}

/** Table of contents from an array of section headings (independence page). */
function renderToc(sections, label) {
  const items = sections
    .map((s) => {
      const id = s.id || slugify(s.h2);
      return `            <li><a href="#${esc(id)}">${esc(s.h2)}</a></li>`;
    })
    .join('\n');
  return `      <nav class="toc" aria-label="${esc(label)}">
        <h2 class="toc-title">${esc(label)}</h2>
        <ul>
${items}
        </ul>
      </nav>
`;
}

/** Sticky table of contents (collapsible on small screens via <details>). */
function renderGuideToc(sections, label) {
  const items = sections
    .map((s) => {
      const id = s.id || slugify(s.h2);
      return `              <li><a href="#${esc(id)}">${esc(s.h2)}</a></li>`;
    })
    .join('\n');
  return `            <details class="toc toc-sticky" data-toc open>
              <summary class="toc-summary">
                <span class="toc-summary-label">${esc(label)}</span>
                <span class="toc-chevron" aria-hidden="true"></span>
              </summary>
              <nav aria-label="${esc(label)}">
                <p class="toc-title">${esc(label)}</p>
                <ul>
${items}
                </ul>
              </nav>
            </details>`;
}

/** Two real trip budgets (Scenario A / B) used on the cost guide. */
function renderBudgets(s) {
  const id = s.id || slugify(s.h2);
  const cards = s.scenarios
    .map((sc) => {
      const rows = sc.rows
        .map(
          (r) => `              <div class="budget-row">
                <div class="budget-row-head">
                  <span class="budget-label">${esc(r.label)}</span>
                  <span class="budget-amount">${esc(r.amount)}</span>
                </div>
                <p class="budget-note">${esc(r.note)}</p>
              </div>`
        )
        .join('\n');
      return `            <article class="card budget-card">
              <p class="card-kicker">${esc(sc.tag)}</p>
              <h3>${esc(sc.title)}</h3>
              <div class="budget-rows">
${rows}
              </div>
              <div class="budget-total">
                <span class="budget-total-label">${esc(sc.total.label)}</span>
                <strong>${esc(sc.total.value)}</strong>
                <span class="budget-total-note">${esc(sc.total.note)}</span>
              </div>
              <p class="budget-settle">${esc(sc.settle)}</p>
            </article>`;
    })
    .join('\n');
  return `      <section class="prose-section" id="${esc(id)}">
        <h2>${esc(s.h2)}</h2>
        <p class="prose-p">${esc(s.lead)}</p>
        <div class="budget-grid">
${cards}
        </div>
        <p class="callout">${esc(s.foot)}</p>
      </section>`;
}

/** Low-friction conversion card used inline and at the end of a guide. */
function guideCtaCard(lang, content, card) {
  return `        <aside class="guide-cta" aria-label="${esc(card.title)}">
          <div class="guide-cta-text">
            <p class="card-kicker">${esc(card.kicker)}</p>
            <h3>${esc(card.title)}</h3>
            <p>${esc(card.body)}</p>
          </div>
          <div class="guide-cta-actions">
            <a class="btn btn-primary" href="${routePath('contact', lang)}#contact-form">${esc(card.primary)}</a>
            <a class="btn btn-outline" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">${esc(content.common.whatsapp)}</a>
          </div>
        </aside>`;
}

/** Closing CTA band used on every non-home page. */
function ctaBand(lang, content) {
  const c = content.common;
  return `    <section class="cta-band">
      <div class="container cta-inner">
        <h2>${esc(c.freeEval)}</h2>
        <p>${esc(content.form.sub)}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="${routePath('contact', lang)}#contact-form">${esc(c.freeEval)}</a>
          <a class="btn btn-outline" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">${esc(c.whatsapp)}</a>
        </div>
      </div>
    </section>`;
}

/**
 * One-line "what you get back" preview shown next to conversion points.
 * Copy lives in content.shared.deliverable; `is-dark` switches the palette
 * for the emerald hero / final CTA band.
 */
function deliverableLine(lang, content, cls = '') {
  const d = content.shared.deliverable;
  return `<p class="deliverable${cls ? ` ${cls}` : ''}"><strong>${esc(d.label)}</strong><span>${esc(d.text)}</span></p>`;
}

/**
 * Fee & boundary strip rendered from content.shared.facts (numbers governed by
 * src/content/facts.js). Pages show this summary and link to /independence/
 * for the full policy instead of restating fee rules in page-specific prose.
 */
function factStrip(lang, content) {
  const f = content.shared.facts;
  const rows = [
    [f.freeK, f.freeV],
    [f.preK, f.preV],
    [f.coordK, f.coordV],
    [f.hospitalK, f.hospitalV]
  ]
    .map(
      ([k, v]) =>
        `            <li><span class="fact-strip-k">${esc(k)}</span><span class="fact-strip-v">${esc(v)}</span></li>`
    )
    .join('\n');
  return `        <div class="fact-strip-wrap">
          <p class="fact-strip-title">${esc(f.title)}</p>
          <ul class="fact-strip" role="list">
${rows}
          </ul>
          <p class="fact-strip-note">${esc(f.refund)} <a href="${routePath('independence', lang)}">${esc(f.source)}<span class="arrow" aria-hidden="true">→</span></a></p>
        </div>`;
}


/**
 * Four-boundary cost strip: hospital direct payment, medicines/consumables,
 * coordination fee, and accommodation/local transport. Driven entirely by
 * content.shared.costBoundaries so /independence/ and the home fee summary
 * cannot diverge. No per-drug price list is produced anywhere.
 */
function costBoundaryStrip(lang, content) {
  const b = content.shared.costBoundaries;
  const items = b.items
    .map((it, i) => `            <li><span class="cost-boundary-num" aria-hidden="true">${i + 1}</span><strong>${esc(it[0])}</strong><span>${esc(it[1])}</span></li>`)
    .join('\n');
  return `        <section class="cost-boundaries" aria-labelledby="cost-boundaries-title">
          <h3 id="cost-boundaries-title">${esc(b.title)}</h3>
          <p class="cost-boundaries-lead">${esc(b.lead)}</p>
          <ol class="cost-boundary-list">
${items}
          </ol>
          <p class="cost-boundaries-note">${esc(b.note)}</p>
        </section>`;
}

/** "Indicative range, not a real-time pharmacy quote" note next to fee tables. */
function indicativeNote(lang, content, cls = '') {
  const d = content.shared.indicative;
  return `<p class="indicative-note${cls ? ` ${cls}` : ''}"><strong>${esc(d.label)}</strong><span>${esc(d.text)}</span></p>`;
}

/** USD-primary / EUR-GBP-secondary reference note with the rate disclaimer. */
function currencyHint(lang, content, cls = '') {
  const d = content.shared.currency;
  return `<div class="currency-hint${cls ? ` ${cls}` : ''}">
            <p class="currency-hint-title">${esc(d.title)}</p>
            <p class="currency-hint-text">${esc(d.text)}</p>
            <p class="currency-hint-disclaimer">${esc(d.disclaimer)}</p>
          </div>`;
}


/**
 * Optional pre-travel consultation coordination module (one trilingual source).
 * Home #process uses the 'step' variant, /treatments/ uses 'compact'; both show
 * the same includes list, compliance boundary and handoff sentence.
 */
export function pretravelBlock(lang, variant = 'step') {
  const p = PRETRAVEL[lang];
  const href = `${routePath('contact', lang)}?intent=remote-preassessment#contact-form`;
  const includes = p.includes.map((x) => `                <li>${esc(x)}</li>`).join('\n');
  if (variant === 'compact') {
    return `          <aside class="pretravel-inline" id="pretravel" aria-labelledby="pretravel-inline-title">
            <p class="pretravel-tag">${esc(p.optionalTag)}</p>
            <h2 id="pretravel-inline-title">${esc(p.title)}</h2>
            <p class="pretravel-lead">${esc(p.lead)}</p>
            <p class="pretravel-includes-label">${esc(p.includesLabel)}</p>
            <ul class="pretravel-includes">
${includes}
            </ul>
            <p class="pretravel-handoff"><span aria-hidden="true">→</span> ${esc(p.handoff)}</p>
            <p class="pretravel-boundary"><strong>${esc(p.boundaryLabel)}:</strong> ${esc(p.boundary)}</p>
            <p class="pretravel-cta"><a class="btn btn-outline btn-sm" href="${href}">${esc(p.cta)}<span class="arrow" aria-hidden="true">→</span></a></p>
          </aside>`;
  }
  return `        <aside class="pretravel-step" id="pretravel" aria-labelledby="pretravel-title">
          <div class="pretravel-step-head">
            <p class="pretravel-tag">${esc(p.optionalTag)}</p>
            <h3 id="pretravel-title">${esc(p.title)}</h3>
            <p class="pretravel-lead">${esc(p.lead)}</p>
          </div>
          <div class="pretravel-step-body">
            <p class="pretravel-includes-label">${esc(p.includesLabel)}</p>
            <ul class="pretravel-includes">
${includes}
            </ul>
            <p class="pretravel-handoff"><span class="pretravel-handoff-arrow" aria-hidden="true">→</span> ${esc(p.handoff)}</p>
            <p class="pretravel-boundary"><strong>${esc(p.boundaryLabel)}:</strong> ${esc(p.boundary)}</p>
            <p class="pretravel-cta"><a class="btn btn-outline" href="${href}">${esc(p.cta)}<span class="arrow" aria-hidden="true">→</span></a></p>
          </div>
        </aside>`;
}

/** Short visa FAQ items that link to the /guides/visa-entry/ topic page. */
function visaFaqItems(lang, content, limit) {
  const href = routePath('guide-visa-entry', lang);
  return content.visaFaq.items.slice(0, limit || 3).map((it) => ({ ...it, linkHref: href }));
}

/** Related links row. */
function relatedLinks(lang, content, keys) {
  if (!keys || !keys.length) return '';
  const label = content.common.popularGuides;
  const items = keys
    .map((k) => `<li><a href="${routePath(k, lang)}">${esc(content.meta[k].title.split(':')[0])}</a></li>`)
    .join('\n            ');
  return `      <nav class="related" aria-label="${esc(label)}">
        <h2 class="related-title">${esc(label)}</h2>
        <ul>
            ${items}
        </ul>
      </nav>
`;
}

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

/** The inquiry <form> itself — shared by the home page, city pages and the contact page. */
function inquiryFormHtml(lang, content) {
  const f = content.form;
  const catOpts = f.options.category
    .map((o, i) => {
      const id = FORM_CATEGORY_IDS[i] ? ` data-category-id="${FORM_CATEGORY_IDS[i]}"` : '';
      return `<option value="${i === 0 ? '' : esc(o)}"${i === 0 ? ' disabled selected' : ''}${id}>${esc(o)}</option>`;
    })
    .join('\n              ');
  const cityOpts = f.options.city
    .map((o, i) => {
      const id = FORM_CITY_IDS[i] ? ` data-city-id="${FORM_CITY_IDS[i]}"` : '';
      return `<option value="${i === 0 ? '' : esc(o)}"${i === 0 ? ' selected' : ''}${id}>${esc(o)}</option>`;
    })
    .join('\n              ');

  const turnstile = SITE.turnstileSiteKey
    ? `          <div class="field">
            <div class="cf-turnstile" data-sitekey="${SITE.turnstileSiteKey}" data-theme="light"></div>
          </div>
`
    : '          <!-- Turnstile hook: set SITE.turnstileSiteKey in src/site.config.mjs to enable -->\n';

  // Consent gate: never pre-ticked, never hidden, never replaced by plain text.
  // The three statements (non-provider, privacy processing, cross-border
  // transfer) each carry a clickable legal link in a new tab.
  const cp = f.consentParts;
  const privacyHref = routePath('legal-privacy', lang);
  const consentHref = routePath('legal-health-consent', lang);
  const consentText = `${esc(cp.lead)} ${esc(cp.privacy)} <a href="${privacyHref}" target="_blank" rel="noopener noreferrer">${esc(cp.privacyLink)} <span class="update-ext" aria-hidden="true">↗</span></a> ${esc(cp.transfer)} <a href="${consentHref}" target="_blank" rel="noopener noreferrer">${esc(cp.transferLink)} <span class="update-ext" aria-hidden="true">↗</span></a>${esc(cp.end)}`;

  return `          <form id="inquiry-form" novalidate
                data-endpoint="/api/inquiry"
                data-lang="${lang}"
                data-consent-version="${esc(CONSENT_VERSION)}"
                data-msg-sensitive="${esc(f.sensitiveWarning)}"
                data-label="${esc(f.submit)}"
                data-msg-submitting="${esc(f.submitting)}"
                data-msg-success-title="${esc(f.success.title)}"
                data-msg-success-body="${esc(f.success.body)}"
                data-msg-again="${esc(f.success.again)}"
                data-msg-fail-title="${esc(f.failure.title)}"
                data-msg-fail-body="${esc(f.failure.body)}"
                data-msg-email="${esc(f.failure.emailCta)}"
                data-msg-whatsapp="${esc(f.failure.whatsappCta)}"
                data-wa-href="${waHref(content)}"
                data-mail-href="mailto:${SITE.email}"
                data-errors="${esc(JSON.stringify(f.errors))}">
            <p class="form-required-note">${esc(f.requiredNote)}</p>
            <div class="field">
              <label for="f-name">${esc(f.fields.name)} <span class="req" aria-hidden="true">*</span></label>
              <input id="f-name" name="name" type="text" autocomplete="name" required
                     placeholder="${esc(f.placeholders.name)}" aria-describedby="e-name">
              <p class="field-error" id="e-name" hidden></p>
            </div>

            <div class="field-row">
              <div class="field">
                <label for="f-email">${esc(f.fields.email)} <span class="req" aria-hidden="true">*</span></label>
                <input id="f-email" name="email" type="email" autocomplete="email" required
                       placeholder="${esc(f.placeholders.email)}" aria-describedby="e-email">
                <p class="field-error" id="e-email" hidden></p>
              </div>
              <div class="field">
                <label for="f-phone">${esc(f.fields.phone)} <span class="req" aria-hidden="true">*</span></label>
                <input id="f-phone" name="phone" type="tel" autocomplete="tel" required
                       placeholder="${esc(f.placeholders.phone)}" aria-describedby="e-phone">
                <p class="field-error" id="e-phone" hidden></p>
              </div>
            </div>

            <div class="field-row">
              <div class="field">
                <label for="f-country">${esc(f.fields.country)} <span class="req" aria-hidden="true">*</span></label>
                <input id="f-country" name="country" type="text" autocomplete="country-name" required
                       placeholder="${esc(f.placeholders.country)}" aria-describedby="e-country">
                <p class="field-error" id="e-country" hidden></p>
              </div>
              <div class="field">
                <label for="f-category">${esc(f.fields.category)} <span class="req" aria-hidden="true">*</span></label>
                <select id="f-category" name="category" required aria-describedby="e-category">
              ${catOpts}
                </select>
                <p class="field-error" id="e-category" hidden></p>
              </div>
            </div>

            <div class="field">
              <label for="f-city">${esc(f.fields.city)}</label>
              <select id="f-city" name="city">
              ${cityOpts}
              </select>
            </div>

            <div class="field">
              <label for="f-inquiry">${esc(f.fields.inquiry)} <span class="req" aria-hidden="true">*</span></label>
              <textarea id="f-inquiry" name="inquiry" rows="5" required
                        placeholder="${esc(f.placeholders.inquiry)}" aria-describedby="e-inquiry w-inquiry d-inquiry"></textarea>
              <p class="field-error" id="e-inquiry" hidden></p>
              <p class="field-warning" id="w-inquiry" role="status" aria-live="polite" hidden></p>
              <p class="form-data-safety" id="d-inquiry">${esc(content.shared.dataSafety)}</p>
            </div>

            <details class="form-optional">
              <summary>${esc(f.optionalLabel)}</summary>
              <fieldset class="field intent-field">
                <legend>${esc(f.intentLabel)}</legend>
                <div class="intent-options">
${PRETRAVEL[lang].form.options.map((o, i) => `                  <label class="intent-option"><input type="radio" name="intent" value="${esc(o.value)}"${i === 0 ? ' checked' : ''}> <span>${esc(o.label)}</span></label>`).join('\n')}
                </div>
                <p class="intent-hint">${esc(f.intentHint)}</p>
              </fieldset>
              <div class="field-row">
                <div class="field">
                  <label for="f-passport-country">${esc(f.optionalPassport)}</label>
                  <input id="f-passport-country" name="passport_country" type="text" autocomplete="country-name"
                         placeholder="${esc(f.optionalPassportPlaceholder)}">
                </div>
                <div class="field">
                  <label for="f-stay-window">${esc(f.optionalStay)}</label>
                  <input id="f-stay-window" name="stay_window" type="text"
                         placeholder="${esc(f.optionalStayPlaceholder)}">
                </div>
              </div>
              <div class="field">
                <label for="f-family">${esc(f.optionalFamily)}</label>
                <input id="f-family" name="family_companion" type="text"
                       placeholder="${esc(f.optionalFamilyPlaceholder)}">
              </div>
            </details>

            <!-- Honeypot: hidden from humans, catches automated submissions -->
            <div class="hp" aria-hidden="true">
              <label for="f-website">${esc(f.honeypot)}</label>
              <input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off">
            </div>

            <div class="field field-consent" data-consent-gate>
              <label class="checkbox" for="f-consent">
                <input id="f-consent" name="consent" type="checkbox" required aria-describedby="e-consent consent-note">
                <span>${consentText} <span class="req" aria-hidden="true">*</span></span>
              </label>
              <p class="consent-note" id="consent-note" data-consent-gate-note>${esc(f.consentGateNote)}</p>
              <p class="field-error" id="e-consent" hidden></p>
            </div>

${turnstile}            <p class="form-policy"><span class="form-policy-mark" aria-hidden="true">✓</span><span>${esc(content.shared.written)}</span></p>
            <button class="btn btn-primary btn-block" type="submit" id="f-submit" aria-disabled="false">
              <span class="btn-label">${esc(f.submit)}</span>
              <span class="spinner" aria-hidden="true"></span>
            </button>

            <p class="form-note">${esc(f.privacyNote)}</p>
${legalLinksRow(lang, content, 'form-legal')}
            <div class="form-status" id="form-status" role="status" aria-live="polite" hidden></div>
          </form>`;
}

export function renderForm(lang, content, id = 'evaluation') {
  const f = content.form;
  return `    <section class="section section-form" id="${esc(id)}">
      <div class="container form-grid">
        <div class="form-intro">
          <h2>${esc(f.heading)}</h2>
          <p class="lead">${esc(f.sub)}</p>
          ${deliverableLine(lang, content)}
          <ul class="checklist">
            <li>${esc(content.trust.response)}</li>
            <li>${esc(content.trust.billing)}</li>
            <li>${esc(content.home.hero.note)}</li>
          </ul>
          <div class="form-alt">
            <p class="form-alt-label">${esc(content.common.contactCoordinator)}</p>
            <a class="btn btn-outline" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">${esc(content.common.whatsapp)}</a>
            <a class="form-email" href="mailto:${SITE.email}">${SITE.email}</a>
          </div>
        </div>

        <div class="form-card">
${inquiryFormHtml(lang, content)}
        </div>
      </div>
    </section>`;
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

/**
 * Home closing CTA band. Replaces the old embedded evaluation form: a single
 * high-whitespace charcoal band that hands visitors to /contact/#contact-form.
 * `#evaluation` stays as an alias anchor so older links still land here.
 */
function homeFinalCta(lang, content) {
  const f = content.home.finalCta;
  const trust = f.trust.map((t) => `<li>${esc(t)}</li>`).join('\n          ');
  return `    <section class="home-cta" id="start" aria-labelledby="home-cta-title">
      <span class="anchor-alias" id="evaluation" aria-hidden="true"></span>
      <div class="container home-cta-inner">
        <p class="home-cta-eyebrow">${esc(f.eyebrow)}</p>
        <h2 id="home-cta-title">${esc(f.heading)}</h2>
        <p class="home-cta-lead">${esc(f.lead)}</p>
        <div class="btn-row home-cta-actions">
          <a class="btn btn-primary btn-lg" href="${routePath('contact', lang)}#contact-form">${esc(content.common.freeEval)}<span class="arrow" aria-hidden="true">→</span></a>
          <a class="btn btn-outline btn-lg" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">${esc(content.common.whatsapp)}</a>
        </div>
        ${deliverableLine(lang, content, 'home-cta-deliverable is-dark')}
        <p class="home-cta-policy">${esc(content.shared.written)}</p>
        <ul class="home-cta-trust" role="list">
          ${trust}
        </ul>
        <p class="home-cta-email">${esc(f.emailPrefix)} <a href="mailto:${SITE.email}">${SITE.email}</a></p>
      </div>
    </section>`;
}

export function renderHome(lang, content) {
  const h = content.home;
  const c = content.common;
  const L = UI_LABELS[lang];

  const tabItems = (items) =>
    items
      .map(
        (it) => `            <article class="card service-card">
              <h3>${esc(it.name)}</h3>
              <p>${esc(it.desc)}</p>
              <ul class="tag-list">
${it.tags.map((t) => `                <li>${esc(t)}</li>`).join('\n')}
              </ul>
            </article>`
      )
      .join('\n');

  const cityCards = HUB_CITIES.map((hub, i) => {
      const it = h.cities.items[i] || {};
      // Order, display names and routes come from the hub list in facts.js
      // (first five entries of CITY_HUB); the content bundle only supplies the
      // editorial blurb, strengths and accreditation lines.
      // Every hub in CITY_HUB has its own city guide, so all five cards use the
      // same link and the same label ("Read the full guide").
      const href = routePath(hub.guide, lang);
      const label = c.readMore;
      return `          <article class="card city-card">
            <h3>${esc(hubName(hub.id, lang))}</h3>
            <p class="city-blurb">${esc(it.blurb)}</p>
            <dl class="city-meta">
              <div><dt>${esc(L.cityStrengths)}</dt><dd>${esc(it.strength)}</dd></div>
              <div><dt>${esc(L.cityInternational)}</dt><dd>${esc(it.intl)}</dd></div>
              <div><dt>${esc(L.cityAccreditation)}</dt><dd>${esc(it.cert)}</dd></div>
            </dl>
            <a class="card-link" href="${href}">${esc(label)}<span class="arrow" aria-hidden="true">→</span></a>
          </article>`;
    })
    .join('\n');

  const steps = h.process.steps
    .map(
      (s) => `          <li class="timeline-step">
            <div class="step-num" aria-hidden="true">${esc(s.n)}</div>
            <div class="step-body">
              <h3>${esc(s.title)}</h3>
              <p class="step-time">${esc(s.time)}</p>
              <p>${esc(s.desc)}</p>
            </div>
          </li>`
    )
    .join('\n');

  // Compact specialty chips live in the second screen (under #services), not
  // in the hero: the condition selector in the hero card already covers all of
  // them, so repeating the same eight items above the fold was pure density.
  const specialtyChips = content.treatments.cards
    .map(
      (card) =>
        `            <li><a class="specialty-chip" href="${routePath('treatments', lang)}#${card.id}">${esc(card.short)}<span class="arrow" aria-hidden="true">→</span></a></li>`
    )
    .join('\n');

  // Minimal "find by condition" bar. Pure front-end: with JS the button jumps
  // to <treatments>#<card-id>; without JS the form falls back to
  // GET <treatments>?need=<card-id>, which the treatments page resolves to the
  // matching card. Options come from the same card list as the pills and chips.
  const needOptions = content.treatments.cards
    .map((card) => `                <option value="${esc(card.id)}">${esc(card.short)}</option>`)
    .join('\n');

  return `    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">${esc(h.hero.eyebrow)}</p>
          <h1>${esc(h.hero.h1)}</h1>
          <p class="hero-lead">${esc(h.hero.lead)}</p>
          <div class="btn-row">
            <a class="btn btn-primary btn-lg" href="${routePath('contact', lang)}#contact-form">${esc(h.hero.primary)}</a>
            <a class="btn btn-outline btn-lg" href="#process">${esc(h.hero.secondary)}</a>
          </div>
          <ul class="trust-bar" aria-label="Key facts">
            <li><strong>${esc(fillCounts(content.trust.hospitals))}</strong></li>
            <li><strong>${esc(content.trust.response)}</strong></li>
            <li><strong>${esc(content.trust.billing)}</strong></li>
            <li><strong>${esc(content.trust.commission)}</strong></li>
          </ul>
        </div>

        <aside class="hero-card" aria-labelledby="hero-match-title">
          <h2 class="hero-card-title" id="hero-match-title">${esc(h.hero.matcher.title)}</h2>
          <form class="hero-matcher" action="${routePath('treatments', lang)}" method="get" data-hero-matcher>
            <label class="sr-only" for="hero-need">${esc(h.hero.matcher.label)}</label>
            <div class="hero-matcher-row">
              <select class="hero-matcher-select" id="hero-need" name="need" required>
                <option value="" disabled selected>${esc(h.hero.matcher.placeholder)}</option>
${needOptions}
              </select>
              <button class="hero-matcher-btn" type="submit">${esc(h.hero.matcher.button)}<span class="arrow" aria-hidden="true">→</span></button>
            </div>
          </form>
          <p class="deliverable hero-deliverable hero-card-deliverable">${esc(h.hero.matcher.note)}</p>
        </aside>
      </div>
    </section>

    <section class="section" id="services">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.tabs.heading)}</h2>
          <p class="lead">${esc(h.tabs.sub)}</p>
        </header>

        <nav class="specialty-chips" aria-label="${esc(h.hero.pillsLabel)}">
          <p class="specialty-chips-label">${esc(h.hero.pillsLabel)}</p>
          <ul class="specialty-chips-list" role="list">
${specialtyChips}
          </ul>
        </nav>

        <div class="tabs" data-tabs>
          <div class="tab-list" role="tablist" aria-label="${esc(h.tabs.heading)}">
            <button class="tab" role="tab" id="tab-serious" aria-controls="panel-serious" aria-selected="true" type="button">${esc(h.tabs.serious.label)}</button>
            <button class="tab" role="tab" id="tab-wellness" aria-controls="panel-wellness" aria-selected="false" tabindex="-1" type="button">${esc(h.tabs.wellness.label)}</button>
          </div>

          <div class="tab-panel" role="tabpanel" id="panel-serious" aria-labelledby="tab-serious" tabindex="0">
            <p class="tab-intro">${esc(h.tabs.serious.intro)}</p>
            <div class="card-grid">
${tabItems(h.tabs.serious.items)}
            </div>
          </div>

          <div class="tab-panel" role="tabpanel" id="panel-wellness" aria-labelledby="tab-wellness" tabindex="0" hidden>
            <p class="tab-intro">${esc(h.tabs.wellness.intro)}</p>
            <div class="card-grid">
${tabItems(h.tabs.wellness.items)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" id="cities">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.cities.heading)}</h2>
          <p class="lead">${esc(fillCounts(h.cities.sub))}</p>
        </header>
        <div class="card-grid card-grid-3 city-grid">
${cityCards}
        </div>
        <p class="section-foot section-foot-links"><a class="card-link" href="${routePath('cities', lang)}">${esc(content.citiesHub.linkLabel)}<span class="arrow" aria-hidden="true">→</span></a><a class="card-link" href="${routePath('network', lang)}">${esc(fillCounts(content.network.linkLabel))}<span class="arrow" aria-hidden="true">→</span></a></p>
        <p class="callout">${esc(h.cities.note)}</p>
      </div>
    </section>

    <section class="section" id="process">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.process.heading)}</h2>
          <p class="lead">${esc(h.process.sub)}</p>
        </header>
        <div class="process-grid">
          <div class="process-grid__copy">
${pretravelBlock(lang, 'step')}
            <ol class="timeline">
${steps}
            </ol>
          </div>
          <div class="process-grid__visual">
${mediaSlot('home-workbench', lang, 'media-slot--wide media-compact')}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" id="pricing">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.pricing.heading)}</h2>
          <p class="lead">${esc(h.pricing.sub)}</p>
        </header>
        ${factStrip(lang, content)}
${costBoundaryStrip(lang, content)}
        ${table(h.pricing.table)}
        <h3 class="compare-heading">${esc(h.pricing.compare.caption)}</h3>
        ${table(h.pricing.compare, 'data-table compare-table')}
        <p class="callout">${esc(h.pricing.compare.note)}</p>
        ${indicativeNote(lang, content, 'home-indicative')}
        ${currencyHint(lang, content, 'home-currency')}
        <p class="section-foot"><a class="card-link" href="${routePath('guide-costs', lang)}">${esc(c.readMore)}<span class="arrow" aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container narrow">
        <header class="section-head">
          <h2>${esc(h.faq.heading)}</h2>
          <p class="lead">${esc(h.faq.sub)}</p>
        </header>
        ${faqBlock(h.faq.items.concat(visaFaqItems(lang, content, 2)))}
      </div>
    </section>

${homeFinalCta(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Treatments & specialties                                            */
/* ------------------------------------------------------------------ */

/**
 * The treatments hub: eight direction cards. Each card closes the same loop —
 * typical conditions → why treatment in China is worth considering →
 * representative hospitals (illustrative shortlist, never a ranking) → key
 * considerations and next step — and ends with a free-evaluation link that
 * pre-selects the matching category on the contact form.
 */
/**
 * Treatment card id -> /cities/ specialty filter key. Lets each card's
 * "compare cities and hospitals" link open the city hub already filtered to
 * the cities that list this specialty as a flagship.
 */
const CITY_SPECIALTY_FOR_CARD = {
  oncology: 'oncology',
  orthopedics: 'orthopedics',
  neurology: 'neurosurgery',
  cardiology: 'cardiology',
  fertility: 'fertility',
  screening: 'screening',
  tcm: 'tcm',
  'dental-eye': 'dental'
};

export function renderTreatments(lang, content) {
  const p = content.treatments;
  const c = content.common;

  // Localised city names + guide links (Shanghai, Beijing and Guangzhou have guides).
  const cityMap = {};
  for (const it of content.home.cities.items) {
    const id = it.slug ? it.slug.replace(/^city-/, '') : it.consult;
    if (id) cityMap[id] = { name: it.name, href: it.slug ? routePath(it.slug, lang) : null };
  }

  const jumpChips = p.cards
    .map((card) => `              <a class="chip" href="#${card.id}">${esc(card.short)}</a>`)
    .join('\n');

  const flowItems = p.flow.items.map((it) => `            <li>${esc(it)}</li>`).join('\n');

  const cards = p.cards
    .map((card) => {
      const conditions = card.conditions
        .map((x) => `                  <li>${esc(x)}</li>`)
        .join('\n');

      const why = card.why.map((x) => `                  <li>${esc(x)}</li>`).join('\n');

      const hospitals = card.hospitals
        .map((ref) => {
          const h = treatmentHospital(ref.id);
          const city = cityMap[h.city] || { name: h.city, href: null };
          const cityHtml = city.href
            ? `<a href="${city.href}">${esc(city.name)}</a>`
            : `<span>${esc(city.name)}</span>`;
          const tagsHtml = h.tags
            .map((t) => `<span class="treatment-hosp-tag">${esc(p.labels.tags[t] || t)}</span>`)
            .join('');
          const fieldHtml = ref.field
            ? `<span class="treatment-hosp-field">${esc(ref.field)}</span>`
            : '';
          // Official names in both languages: the localised one first, the other as a sub-line.
          const primaryName = lang === 'zh' ? h.zh : h.en;
          const altName = lang === 'zh' ? h.en : h.zh;
          const altLang = lang === 'zh' ? 'en' : 'zh-Hans';
          return `                <li>
                  <p class="treatment-hosp-head"><span class="treatment-hosp-city">${cityHtml}</span>${fieldHtml}${tagsHtml}</p>
                  <p class="treatment-hosp-name">${esc(primaryName)}</p>
                  <p class="treatment-hosp-alt" lang="${altLang}">${esc(altName)}</p>
                  <p class="treatment-hosp-note">${esc(ref.note)}</p>
                </li>`;
        })
        .join('\n');

      const focus = card.focus
        .map((f) => `                  <div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`)
        .join('\n');

      // Two exits, in this order: (1) consult us about this condition — the
      // primary, form-prefilled action; (2) keep researching — compare the
      // cities and hospitals that concentrate this specialty, which deep-links
      // to the city hub with the specialty filter pre-applied. Viewing the
      // specialist list should never force a form submission.
      const exploreKey = CITY_SPECIALTY_FOR_CARD[card.id] || '';
      const exploreHref = `${routePath('cities', lang)}${exploreKey ? `?specialty=${exploreKey}` : ''}#gateway-cities`;
      const exploreBtn = `                <a class="btn btn-outline treatment-cta-secondary" href="${exploreHref}">${esc(p.labels.ctaExplore)}<span class="arrow" aria-hidden="true">→</span></a>`;
      let ctaHtml;
      if (card.categories && card.categories.length) {
        // Combined dental + eye card: one consult CTA per sub-direction.
        const links = card.categories
          .map(
            (ct) =>
              `                <a class="btn btn-primary treatment-cta" href="${routePath('contact', lang)}?category=${esc(ct.category)}#contact-form"><span class="treatment-cta-label">${esc(ct.label)}<span class="arrow" aria-hidden="true">→</span></span></a>`
          )
          .join('\n');
        ctaHtml = `              <div class="treatment-cta-row">
${links}
${exploreBtn}
              </div>
              <p class="treatment-cta-note">${esc(p.labels.ctaNote)}</p>`;
      } else {
        ctaHtml = `              <div class="treatment-cta-row">
                <a class="btn btn-primary treatment-cta" href="${routePath('contact', lang)}?category=${esc(card.category)}#contact-form">${esc(p.labels.cta)}<span class="arrow" aria-hidden="true">→</span></a>
${exploreBtn}
              </div>
              <p class="treatment-cta-note">${esc(p.labels.ctaNote)}</p>`;
      }

      return `            <article class="card treatment-card" id="${esc(card.id)}">
              <p class="card-kicker">${esc(card.kicker)}</p>
              <h3>${esc(card.title)}</h3>
              <p class="treatment-desc">${esc(card.desc)}</p>

              <div class="treatment-block">
                <h4 class="treatment-block-title">${esc(p.labels.conditions)}</h4>
                <ul class="treatment-list treatment-conditions">
${conditions}
                </ul>
              </div>

              <div class="treatment-block">
                <h4 class="treatment-block-title">${esc(p.labels.why)}</h4>
                <ul class="treatment-list treatment-why">
${why}
                </ul>
              </div>

              <div class="treatment-block">
                <h4 class="treatment-block-title">${esc(p.labels.hospitals)}</h4>
                <ul class="treatment-hospitals">
${hospitals}
                </ul>
                <p class="treatment-hosp-foot">${esc(p.labels.hospitalsNote)}</p>
              </div>

              <div class="treatment-block">
                <h4 class="treatment-block-title">${esc(p.labels.focus)}</h4>
                <dl class="treatment-focus">
${focus}
                </dl>
              </div>

              <p class="treatment-note"><strong>${esc(p.labels.note)}</strong>${esc(card.note)}</p>
${ctaHtml}
            </article>`;
    })
    .join('\n');

  const fitCards = p.fit.items
    .map(
      (it, i) => `            <article class="card treatment-fit-card">
              <span class="treatment-fit-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
              <h3>${esc(it.title)}</h3>
              <p>${esc(it.body)}</p>
            </article>`
    )
    .join('\n');

  const related = p.related
    .map((r) => {
      const href = routePath(r.key, lang) + (r.hash ? `#${r.hash}` : '');
      return `<li><a href="${href}">${esc(r.label)}</a></li>`;
    })
    .join('\n            ');

  return `    <article class="page treatments-page">
      <header class="page-hero">
        <div class="container hero-with-media">
          <div class="hero-with-media__copy">
            <p class="eyebrow">${esc(p.eyebrow)}</p>
            <h1>${esc(p.h1)}</h1>
            <p class="hero-lead">${esc(p.lead)}</p>
            <p class="treatment-flow-label">${esc(p.flow.label)}</p>
            <ol class="treatment-flow">
${flowItems}
            </ol>
${pretravelBlock(lang, 'compact')}
            <nav class="treatment-jump" aria-label="${esc(p.jumpLabel)}">
              <p class="treatment-jump-label">${esc(p.jumpLabel)}</p>
              <div class="city-chips">
${jumpChips}
              </div>
            </nav>
          </div>
          <div class="hero-with-media__visual">
${mediaSlot('treatments-flow', lang, 'media-slot--hero')}
          </div>
        </div>
      </header>

      <section class="section" id="directions">
        <div class="container">
          <header class="section-head">
            <h2>${esc(p.directions.heading)}</h2>
            <p class="lead">${esc(p.directions.lead)}</p>
          </header>
          <p class="treatment-disclaimer"><strong>${esc(p.labels.disclaimerTitle)}</strong> ${esc(p.labels.disclaimer)}</p>
          <div class="treatment-grid">
${cards}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="fit">
        <div class="container">
          <header class="section-head">
            <h2>${esc(p.fit.heading)}</h2>
            <p class="lead">${esc(p.fit.lead)}</p>
          </header>
          <div class="card-grid card-grid-3 treatment-fit">
${fitCards}
          </div>
          <p class="callout">${esc(c.emergencyNote)}</p>
        </div>
      </section>

      <section class="section" id="faq">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(p.faq)}
          <nav class="related" aria-label="${esc(p.relatedTitle)}">
            <h2 class="related-title">${esc(p.relatedTitle)}</h2>
            <ul>
            ${related}
            </ul>
          </nav>
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Guide pages                                                         */
/* ------------------------------------------------------------------ */

export function renderGuide(lang, content, key) {
  const g = content.guides[key];
  const c = content.common;
  const ctaCard = g.ctaCard;
  const ctaHtml = ctaCard ? guideCtaCard(lang, content, ctaCard) : '';

  const sections = g.sections
    .map((s) => {
      const html = s.type === 'budgets' ? renderBudgets(s) : renderSection(s);
      return s.ctaAfter && ctaHtml ? `${html}\n${ctaHtml}` : html;
    })
    .join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(g.eyebrow)}</p>
          <h1>${esc(g.h1)}</h1>
          <p class="hero-lead">${esc(g.lead)}</p>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(lastUpdatedHuman(lang))}</time></p>
        </div>
      </header>

      <div class="container page-body">
        <div class="guide-layout">
          <aside class="guide-aside">
${renderGuideToc(g.sections, c.onThisPage)}
          </aside>
          <div class="guide-main">
${sections}
${indicativeNote(lang, content, 'guide-indicative')}
${currencyHint(lang, content, 'guide-currency')}
          </div>
        </div>
      </div>

      <section class="section section-alt">
        <div class="container narrow">
          <h2>${esc(h_faqTitle(content))}</h2>
          ${faqBlock(g.faq)}
${relatedLinks(lang, content, g.related)}${ctaHtml ? `\n${ctaHtml}` : ''}
        </div>
      </section>
    </article>
${ctaCard ? '' : ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Guides overview hub                                                 */
/* ------------------------------------------------------------------ */

export function renderGuides(lang, content) {
  const hub = content.guidesHub;
  const f = hub.featured;
  const d = hub.directory;
  const c = content.common;

  const featuredCards = GUIDE_FEATURED.map((entry) => {
    const item = f.items[entry.key];
    const href = routePath(entry.route, lang);
    return `            <article class="card featured-card">
              <p class="card-kicker">${esc(f.badge)}</p>
              <h3><a href="${href}">${esc(item.title)}</a></h3>
              <p>${esc(item.desc)}</p>
              <p class="guide-meta">${esc(item.meta)}</p>
              <a class="card-link" href="${href}">${esc(f.read)}<span class="arrow" aria-hidden="true">→</span></a>
            </article>`;
  }).join('\n');

  const filterChips = [
    `              <button type="button" class="chip is-active" data-guide-filter="all" aria-pressed="true">${esc(hub.filters.all)}</button>`,
    ...GUIDE_CATEGORY_KEYS.map(
      (k) =>
        `              <button type="button" class="chip" data-guide-filter="${k}" aria-pressed="false">${esc(hub.filters[k])}</button>`
    )
  ].join('\n');

  const card = (item) => {
    const text = d.cards[item.id];
    const href =
      item.kind === 'soon'
        ? '#coming-soon'
        : item.kind === 'section'
          ? `${routePath(item.route, lang)}${item.hash}`
          : routePath(item.route, lang);
    const linkText = item.kind === 'soon' ? d.readSoon : item.kind === 'section' ? d.readSection : text.link || d.readGuide;
    const minutes = d.minutes.replace('{n}', String(item.minutes));
    const badge =
      item.kind === 'soon' ? `<span class="guide-status">${esc(d.inPreparation)}</span>` : '';
    const search = `${text.title} ${text.desc} ${minutes}`.toLowerCase();
    return `                <article class="card guide-card${item.kind === 'soon' ? ' is-soon' : ''}" data-guide-card data-category="${item.category}" data-search="${esc(search)}">
                  <div class="guide-card-top">
                    <span class="guide-min">${esc(minutes)}</span>
                    ${badge}
                  </div>
                  <h3>${esc(text.title)}</h3>
                  <p>${esc(text.desc)}</p>
                  <a class="card-link" href="${esc(href)}">${esc(linkText)}<span class="arrow" aria-hidden="true">→</span></a>
                </article>`;
  };

  const groups = GUIDE_GROUPS.map((group) => {
    const meta = d.groups[group.topic];
    return `          <div class="guide-group" data-guide-group="${group.topic}">
            <header class="guide-group-head">
              <p class="tier-label">${esc(meta.label)}</p>
              <h3>${esc(meta.title)}</h3>
              <p class="tier-desc">${esc(meta.desc)}</p>
            </header>
            <div class="card-grid">
${group.cards.map(card).join('\n')}
            </div>
          </div>`;
  }).join('\n');

  return `    <article class="page guides-hub">
      <header class="page-hero">
        <div class="container hero-with-media">
          <div class="hero-with-media__copy">
            <p class="eyebrow">${esc(hub.eyebrow)}</p>
            <h1>${esc(hub.h1)}</h1>
            <p class="hero-lead">${esc(hub.lead)}</p>
            <div class="guide-tools" data-guide-tools>
              <div class="filter-row">
                <label class="filter-label" for="guide-search">${esc(hub.searchLabel)}</label>
                <div class="network-search guide-search">
                  <input id="guide-search" type="search" data-guide-search placeholder="${esc(hub.searchPlaceholder)}" autocomplete="off">
                </div>
              </div>
              <div class="filter-row">
                <span class="filter-label" id="guide-filter-label">${esc(hub.filterLabel)}</span>
                <div class="city-chips" role="group" aria-labelledby="guide-filter-label">
${filterChips}
                </div>
              </div>
            </div>
          </div>
          <div class="hero-with-media__visual">
${mediaSlot('guides-cover', lang, 'media-slot--hero')}
          </div>
        </div>
      </header>

      <section class="section" id="featured-guides">
        <div class="container">
          <header class="section-head">
            <h2>${esc(f.heading)}</h2>
            <p class="lead">${esc(f.lead)}</p>
          </header>
          <div class="card-grid featured-grid">
${featuredCards}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="guides-directory">
        <div class="container">
          <header class="section-head">
            <h2>${esc(d.heading)}</h2>
            <p class="lead">${esc(d.lead)}</p>
          </header>

          <p class="network-noresults guide-noresults" data-guide-noresults hidden>${esc(hub.noResults)}</p>

          <div class="guide-groups">
${groups}
          </div>

          <div class="guide-soon" id="coming-soon">
            <h3>${esc(hub.comingSoon.heading)}</h3>
            <p>${esc(hub.comingSoon.body)}</p>
            <div class="btn-row">
              <a class="btn btn-primary" href="${routePath('contact', lang)}#contact-form">${esc(hub.comingSoon.cta)}</a>
              <a class="btn btn-outline" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">${esc(c.whatsapp)}</a>
            </div>
          </div>
        </div>
      </section>

${clinicalUpdatesTeaser(lang, content)}
${caseNotesTeaser(lang, content)}

      <section class="section" id="visa-faq">
        <div class="container narrow">
          <h2>${esc(content.visaFaq.heading)}</h2>
          ${faqBlock(visaFaqItems(lang, content, 3))}
          <p class="section-foot"><a class="card-link" href="${routePath('guide-visa-entry', lang)}">${esc(VISA_ENTRY[lang].cta.primary)}<span class="arrow" aria-hidden="true">→</span></a></p>
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Clinical Updates (low-frequency, source-verified sub-column)        */
/* ------------------------------------------------------------------ */

/** Localised city names + guide links (Shanghai, Beijing, Guangzhou have guides). */
function updateCityMap(lang, content) {
  const map = {};
  for (const it of content.home.cities.items) {
    const id = it.slug ? it.slug.replace(/^city-/, '') : it.consult;
    if (id) map[id] = { name: it.name, href: it.slug ? routePath(it.slug, lang) : null };
  }
  return map;
}

/** One article card — shared by the /guides/ teaser and the /guides/updates/ list. */
function updateCard(lang, content, u, mode = 'list') {
  const up = content.updates;
  const a = up.articles[u.slug];
  const href = routePath(u.route, lang);
  const minutes = up.readingTime.replace('{n}', String(u.minutes));
  const tagLabels = u.tags.map((t) => up.tags[t] || t);
  const search = `${a.cardTitle} ${a.cardDesc} ${tagLabels.join(' ')} ${up.verticals[u.vertical]}`.toLowerCase();
  const attrs =
    mode === 'hub'
      ? ` data-guide-card data-category="${GUIDE_UPDATES_TOPIC}" data-search="${esc(search)}"`
      : ` data-update-card data-vertical="${esc(u.vertical)}" data-search="${esc(search)}"`;
  return `            <article class="card update-card${mode === 'hub' ? ' guide-card' : ''}"${attrs}>
              <div class="update-card-top">
                <span class="update-card-vertical">${esc(up.verticals[u.vertical])}</span>
                <time class="update-card-date" datetime="${esc(u.published)}">${esc(a.dates.published)}</time>
              </div>
              <h3><a href="${href}">${esc(a.cardTitle)}</a></h3>
              <p class="update-card-desc">${esc(a.cardDesc)}</p>
              <ul class="tag-list update-tags">
                ${tagLabels.map((t) => `<li>${esc(t)}</li>`).join('')}
              </ul>
              <p class="update-card-verified">${esc(up.metaVerified)}: <time datetime="${esc(u.verified)}">${esc(a.dates.verified)}</time> · ${esc(minutes)}</p>
              <a class="card-link" href="${href}">${esc(up.readLabel)}<span class="arrow" aria-hidden="true">→</span></a>
            </article>`;
}

/** Standalone block on the /guides/ hub (filters as a `guides` card category). */
function clinicalUpdatesTeaser(lang, content) {
  const up = content.updates;
  const cu = content.guidesHub.clinicalUpdates;
  const cards = GUIDE_UPDATES.map((u) => updateCard(lang, content, u, 'hub')).join('\n');
  const bullets = up.principles.map((x) => `                  <li>${esc(x)}</li>`).join('\n');
  return `      <section class="section updates-section" id="clinical-updates">
        <div class="container">
          <p class="network-noresults guide-noresults" data-guide-noresults="updates" hidden>${esc(up.noResults)}</p>
          <div class="updates-teaser-inner" data-guide-group="${GUIDE_UPDATES_TOPIC}">
            <header class="section-head">
              <p class="tier-label">${esc(cu.label)}</p>
              <h2>${esc(cu.heading)}</h2>
              <p class="lead">${esc(cu.lead)}</p>
            </header>
            <div class="updates-teaser-grid">
${cards}
              <aside class="updates-side">
                <h3>${esc(cu.sideTitle)}</h3>
                <ul class="updates-principles">
${bullets}
                </ul>
                <a class="btn btn-outline updates-side-link" href="${routePath('updates', lang)}">${esc(cu.all)}<span class="arrow" aria-hidden="true">→</span></a>
              </aside>
            </div>
          </div>
        </div>
      </section>`;
}

/* ------------------------------------------------------------------ */
/* Clinical Updates: list / filter view (/guides/updates/)             */
/* ------------------------------------------------------------------ */

export function renderUpdates(lang, content) {
  const up = content.updates;

  const chips = [
    `              <button type="button" class="chip is-active" data-update-filter="all" aria-pressed="true">${esc(up.tools.all)}</button>`,
    ...UPDATE_VERTICALS.map(
      (v) =>
        `              <button type="button" class="chip" data-update-filter="${v}" aria-pressed="false">${esc(up.verticals[v])}</button>`
    )
  ].join('\n');

  const cards = GUIDE_UPDATES.map((u) => updateCard(lang, content, u, 'list')).join('\n');

  const topicCards = UPDATE_VERTICALS.map(
    (v) => `            <article class="card update-topic-card">
              <h3>${esc(up.verticals[v])}</h3>
              <p>${esc(up.verticalNotes[v])}</p>
            </article>`
  ).join('\n');

  return `    <article class="page updates-hub">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(up.eyebrow)}</p>
          <h1>${esc(up.h1)}</h1>
          <p class="hero-lead">${esc(up.lead)}</p>
          <ul class="updates-principles updates-principles-hero">
${up.principles.map((x) => `            <li>${esc(x)}</li>`).join('\n')}
          </ul>
        </div>
      </header>

      <section class="section" id="updates-list">
        <div class="container">
          <header class="section-head">
            <h2>${esc(up.listHeading)}</h2>
            <p class="lead">${esc(up.listLead)}</p>
          </header>
          <div class="guide-tools updates-tools" data-updates-tools>
            <div class="filter-row">
              <label class="filter-label" for="update-search">${esc(up.tools.searchLabel)}</label>
              <div class="network-search guide-search">
                <input id="update-search" type="search" data-update-search placeholder="${esc(up.tools.searchPlaceholder)}" autocomplete="off">
              </div>
            </div>
            <div class="filter-row">
              <span class="filter-label" id="update-filter-label">${esc(up.tools.filterLabel)}</span>
              <div class="city-chips" role="group" aria-labelledby="update-filter-label">
${chips}
              </div>
            </div>
          </div>

          <p class="network-noresults guide-noresults" data-update-noresults hidden>${esc(up.noResults)}</p>

          <div class="card-grid updates-grid" id="updates-grid">
${cards}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="updates-topics">
        <div class="container">
          <header class="section-head">
            <h2>${esc(up.topicsHeading)}</h2>
            <p class="lead">${esc(up.topicsLead)}</p>
          </header>
          <div class="card-grid card-grid-3 updates-topics">
${topicCards}
          </div>
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Clinical Updates: article template (/guides/updates/[slug]/)        */
/* ------------------------------------------------------------------ */

export function renderUpdate(lang, content, u) {
  const up = content.updates;
  const c = content.common;
  const a = up.articles[u.slug];
  const cityMap = updateCityMap(lang, content);

  // 1 · top metadata
  const metaItems = [
    `<li><span class="update-meta-label">${esc(up.metaPublished)}</span><time datetime="${esc(u.published)}">${esc(a.dates.published)}</time></li>`,
    `<li><span class="update-meta-label">${esc(up.metaVerified)}</span><time class="update-meta-verified" datetime="${esc(u.verified)}">${esc(a.dates.verified)}</time></li>`,
    `<li><span class="update-meta-label">${esc(up.metaCategory)}</span><span class="update-meta-tags">${u.tags
      .map((t) => `<span class="update-tag">${esc(up.tags[t] || t)}</span>`)
      .join('')}</span></li>`,
    `<li><span class="update-meta-label">${esc(up.metaReading)}</span><span>${esc(up.readingTime.replace('{n}', String(u.minutes)))}</span></li>`
  ].join('\n');

  const tocSections = [
    { id: 'snapshot', h2: a.snapshot.h2 },
    { id: 'meaning', h2: a.meaning.h2 },
    { id: 'departments', h2: a.departments.h2 },
    { id: 'compliance', h2: a.compliance.h2 }
  ];

  // 2 · core fact snapshot: regulator comparison table
  const t = a.snapshot.table;
  const headCells = t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('');
  const bodyRows = t.rows
    .map((r) => {
      const pill = `<span class="status-pill is-${esc(r.statusKey || 'verify')}"><span class="status-dot" aria-hidden="true"></span>${esc(r.status)}</span>`;
      return `                <tr${r.home ? ' class="is-home"' : ''}>
                  <th scope="row"><span class="update-region">${esc(r.region)}</span><span class="update-agency">${esc(r.agency)}</span></th>
                  <td>${pill}</td>
                  <td class="update-date">${esc(r.date)}</td>
                  <td>${esc(r.indication)}</td>
                  <td class="update-gap-cell">${esc(r.gap)}</td>
                </tr>`;
    })
    .join('\n');
  const gaps = a.snapshot.gaps
    .map((g) => `              <li><strong>${esc(g.v)}</strong><span>${esc(g.k)}</span></li>`)
    .join('\n');

  // 3 · meaning for international patients
  const panelList = (list) => list.map((x) => `                  <li>${esc(x)}</li>`).join('\n');

  // 4 · departments, cities and representative hospitals
  const cityChips = a.departments.cities
    .map((id) => {
      const city = cityMap[id] || { name: id, href: null };
      return city.href
        ? `<li><a class="chip" href="${city.href}">${esc(city.name)}</a></li>`
        : `<li><span class="chip">${esc(city.name)}</span></li>`;
    })
    .join('\n                ');
  const deptRows = a.departments.depts
    .map((d) => `                <div><dt>${esc(d.k)}</dt><dd>${esc(d.v)}</dd></div>`)
    .join('\n');
  const hospitalItems = a.departments.hospitals
    .map((ref) => {
      const h = treatmentHospital(ref.id);
      const city = cityMap[h.city] || { name: h.city, href: null };
      const cityHtml = city.href
        ? `<a href="${city.href}">${esc(city.name)}</a>`
        : `<span>${esc(city.name)}</span>`;
      const tagsHtml = h.tags
        .map((tg) => `<span class="treatment-hosp-tag">${esc(content.treatments.labels.tags[tg] || tg)}</span>`)
        .join('');
      const fieldHtml = ref.field ? `<span class="treatment-hosp-field">${esc(ref.field)}</span>` : '';
      const primaryName = lang === 'zh' ? h.zh : h.en;
      const altName = lang === 'zh' ? h.en : h.zh;
      const altLang = lang === 'zh' ? 'en' : 'zh-Hans';
      return `                <li>
                  <p class="treatment-hosp-head"><span class="treatment-hosp-city">${cityHtml}</span>${fieldHtml}${tagsHtml}</p>
                  <p class="treatment-hosp-name">${esc(primaryName)}</p>
                  <p class="treatment-hosp-alt" lang="${altLang}">${esc(altName)}</p>
                  <p class="treatment-hosp-note">${esc(ref.note)}</p>
                </li>`;
    })
    .join('\n');

  // 5 · compliance sources
  const sources = a.compliance.sources
    .map((s) => {
      const pending = s.status === 'placeholder';
      return `              <li>
                <div class="update-source-main">
                  <a class="update-source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}<span class="update-ext" aria-hidden="true">↗</span></a>
                  <span class="update-source-org">${esc(s.org)}</span>
                  <span class="update-source-note">${esc(s.note)}</span>
                </div>
                <span class="update-source-status ${pending ? 'is-pending' : 'is-official'}">${esc(pending ? a.compliance.pendingLabel : a.compliance.officialLabel)}</span>
              </li>`;
    })
    .join('\n');

  // related reading
  const relatedItems = (a.related || [])
    .map((r) => `<li><a href="${routePath(r.key, lang)}${r.hash || ''}">${esc(r.label)}</a></li>`)
    .join('\n            ');

  const ctaHref = `${routePath('contact', lang)}?category=${esc(u.category)}#contact-form`;

  return `    <article class="page update-article">
      <header class="page-hero update-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(up.navLabel)} · ${esc(up.verticals[u.vertical])}</p>
          <h1>${esc(a.title)}</h1>
          <p class="hero-lead">${esc(a.standfirst)}</p>
          <ul class="update-meta">
${metaItems}
          </ul>
        </div>
      </header>

      <div class="container page-body">
        <div class="guide-layout">
          <aside class="guide-aside">
${renderGuideToc(tocSections, c.onThisPage)}
          </aside>
          <div class="guide-main">
            <p class="update-notice" role="note"><strong>${esc(a.templateNotice.label)}</strong>${esc(a.templateNotice.text)}</p>

            <section class="prose-section update-section" id="snapshot">
              <h2>${esc(a.snapshot.h2)}</h2>
              <p class="prose-p">${esc(a.snapshot.lead)}</p>
              <div class="table-wrap update-table-wrap">
                <table class="data-table update-compare">
                  <caption>${esc(t.caption)}</caption>
                  <thead><tr>${headCells}</tr></thead>
                  <tbody>
${bodyRows}
                  </tbody>
                </table>
              </div>
              <p class="table-scope">${esc(a.snapshot.tableNote)}</p>
              <ul class="update-gaps">
${gaps}
              </ul>
            </section>

            <section class="prose-section update-section" id="meaning">
              <h2>${esc(a.meaning.h2)}</h2>
              <p class="prose-p">${esc(a.meaning.lead)}</p>
              <div class="update-panels">
                <div class="update-panel">
                  <h3>${esc(a.meaning.who.title)}</h3>
                  <ul class="treatment-list">
${panelList(a.meaning.who.items)}
                  </ul>
                </div>
                <div class="update-panel">
                  <h3>${esc(a.meaning.prepare.title)}</h3>
                  <ul class="treatment-list">
${panelList(a.meaning.prepare.items)}
                  </ul>
                </div>
              </div>
              <div class="update-limit">
                <strong>${esc(a.meaning.limit.title)}</strong>
                <p>${esc(a.meaning.limit.text)}</p>
              </div>
            </section>

            <section class="prose-section update-section" id="departments">
              <h2>${esc(a.departments.h2)}</h2>
              <p class="prose-p">${esc(a.departments.lead)}</p>

              <p class="update-subhead">${esc(a.departments.citiesLabel)}</p>
              <ul class="update-cities">
                ${cityChips}
              </ul>

              <p class="update-subhead">${esc(a.departments.deptsLabel)}</p>
              <dl class="update-depts">
${deptRows}
              </dl>

              <p class="update-subhead">${esc(a.departments.hospitalsLabel)}</p>
              <ul class="treatment-hospitals update-hospitals">
${hospitalItems}
              </ul>
              <p class="treatment-hosp-foot">${esc(a.departments.hospitalsNote)}</p>
            </section>

            <section class="prose-section update-section" id="compliance">
              <h2>${esc(a.compliance.h2)}</h2>
${paragraphs(a.compliance.paras, 'prose-p')
  .split('\n')
  .map((l) => '              ' + l)
  .join('\n')}
              <p class="update-callout">${esc(a.compliance.callout)}</p>
              <h3 class="update-sources-title">${esc(a.compliance.sourcesTitle)}</h3>
              <ol class="update-sources">
${sources}
              </ol>
            </section>
          </div>
        </div>
      </div>

      <section class="section section-alt update-next" id="next-step">
        <div class="container narrow">
          <aside class="update-cta" aria-label="${esc(a.cta.title)}">
            <p class="card-kicker">${esc(a.cta.kicker)}</p>
            <h2>${esc(a.cta.title)}</h2>
            <p class="update-cta-body">${esc(a.cta.body)}</p>
            ${deliverableLine(lang, content, 'update-deliverable')}
            <a class="btn btn-primary update-cta-btn" href="${ctaHref}">${esc(a.cta.primary)}<span class="arrow" aria-hidden="true">→</span></a>
            <p class="update-cta-small">${esc(a.cta.small)}</p>
          </aside>
          <nav class="related update-related" aria-label="${esc(up.relatedLabel)}">
            <h2 class="related-title">${esc(up.relatedLabel)}</h2>
            <ul>
            ${relatedItems}
            </ul>
          </nav>
        </div>
      </section>
    </article>
`;
}

/* ------------------------------------------------------------------ */
/* Case Notes / Patient Journeys (anonymised coordination notes)       */
/* ------------------------------------------------------------------ */

/** Localised gateway-city name for a case note's coordination city. */
function caseCityName(lang, content, id) {
  const map = updateCityMap(lang, content);
  return (map[id] && map[id].name) || id;
}

/** "Anonymized / De-identified" + authenticity badge row (on every case note). */
function caseBadges(content, u) {
  const cs = content.cases;
  return `          <ul class="case-badges">
            <li class="case-badge case-badge-anon">${esc(cs.badge)}</li>
            <li class="case-badge case-badge-status is-${esc(u.status)}">${esc(cs.statusLabels[u.status])}</li>
          </ul>`;
}

/** One case card — shared by the /guides/ teaser and the /guides/cases/ list. */
function caseCard(lang, content, u, mode = 'list') {
  const cs = content.cases;
  const a = cs.articles[u.slug];
  const href = routePath(u.route, lang);
  const minutes = cs.readingTime.replace('{n}', String(u.minutes));
  const city = caseCityName(lang, content, u.city);
  const spec = cs.specialties[u.specialty];
  const search = `${a.cardTitle} ${a.cardDesc} ${spec} ${city} ${cs.statusLabels[u.status]} ${cs.badge}`.toLowerCase();
  const attrs =
    mode === 'hub'
      ? ` data-guide-card data-category="${GUIDE_CASES_TOPIC}" data-search="${esc(search)}"`
      : ` data-case-card data-specialty="${esc(u.specialty)}" data-city="${esc(u.city)}" data-search="${esc(search)}"`;
  return `            <article class="card update-card case-card${mode === 'hub' ? ' guide-card' : ''}"${attrs}>
              <div class="update-card-top">
                <span class="update-card-vertical">${esc(spec)}</span>
                <span class="case-card-city">${esc(city)}</span>
              </div>
              <h3><a href="${href}">${esc(a.cardTitle)}</a></h3>
              <p class="update-card-desc">${esc(a.cardDesc)}</p>
              <ul class="tag-list update-tags case-tags">
                <li class="case-tag-anon">${esc(cs.badge)}</li>
                <li class="case-tag-status is-${esc(u.status)}">${esc(cs.statusLabels[u.status])}</li>
              </ul>
              <p class="update-card-verified">${esc(cs.metaUpdated)}: <time datetime="${esc(u.updated)}">${esc(a.dates.updated)}</time> · ${esc(minutes)}</p>
              <a class="card-link" href="${href}">${esc(cs.readLabel)}<span class="arrow" aria-hidden="true">→</span></a>
            </article>`;
}

/** Standalone block on the /guides/ hub (filters as a `guides` card category). */
function caseNotesTeaser(lang, content) {
  const cs = content.cases;
  const cn = cs.teaser;
  const cards = GUIDE_CASES.slice(0, 2)
    .map((u) => caseCard(lang, content, u, 'hub'))
    .join('\n');
  const bullets = cs.principles.map((x) => `                  <li>${esc(x)}</li>`).join('\n');
  return `      <section class="section cases-section" id="case-notes">
        <div class="container">
          <p class="network-noresults guide-noresults" data-guide-noresults="cases" hidden>${esc(cs.noResults)}</p>
          <div class="cases-teaser-inner" data-guide-group="${GUIDE_CASES_TOPIC}">
            <header class="section-head">
              <p class="tier-label">${esc(cn.label)}</p>
              <h2>${esc(cn.heading)}</h2>
              <p class="lead">${esc(cn.lead)}</p>
            </header>
            <div class="updates-teaser-grid cases-teaser-grid">
              <div class="cases-teaser-cards">
${cards}
              </div>
              <aside class="updates-side">
                <h3>${esc(cn.sideTitle)}</h3>
                <ul class="updates-principles">
${bullets}
                </ul>
                <a class="btn btn-outline updates-side-link" href="${routePath('cases', lang)}">${esc(cn.all)}<span class="arrow" aria-hidden="true">→</span></a>
              </aside>
            </div>
          </div>
        </div>
      </section>`;
}

/* ------------------------------------------------------------------ */
/* Case Notes: list / filter view (/guides/cases/)                     */
/* ------------------------------------------------------------------ */

export function renderCases(lang, content) {
  const cs = content.cases;
  const cityMap = updateCityMap(lang, content);

  const specChips = [
    `                <button type="button" class="chip is-active" data-case-specialty="all" aria-pressed="true">${esc(cs.tools.allSpecialties)}</button>`,
    ...CASE_SPECIALTIES.map(
      (k) =>
        `                <button type="button" class="chip" data-case-specialty="${k}" aria-pressed="false">${esc(cs.specialties[k])}</button>`
    )
  ].join('\n');

  const cityChips = [
    `                <button type="button" class="chip is-active" data-case-city="all" aria-pressed="true">${esc(cs.tools.allCities)}</button>`,
    ...CASE_CITIES.map((id) => {
      const name = (cityMap[id] && cityMap[id].name) || id;
      return `                <button type="button" class="chip" data-case-city="${id}" aria-pressed="false">${esc(name)}</button>`;
    })
  ].join('\n');

  const cards = GUIDE_CASES.map((u) => caseCard(lang, content, u, 'list')).join('\n');

  const guardrails = cs.howWePublish.items
    .map(
      (it) => `            <article class="card update-topic-card case-guardrail-card">
              <h3>${esc(it.k)}</h3>
              <p>${esc(it.v)}</p>
            </article>`
    )
    .join('\n');

  return `    <article class="page cases-hub">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(cs.eyebrow)}</p>
          <h1>${esc(cs.h1)}</h1>
          <p class="hero-lead">${esc(cs.lead)}</p>
          <ul class="updates-principles updates-principles-hero">
${cs.principles.map((x) => `            <li>${esc(x)}</li>`).join('\n')}
          </ul>
        </div>
      </header>

      <section class="section" id="cases-list">
        <div class="container">
          <header class="section-head">
            <h2>${esc(cs.listHeading)}</h2>
            <p class="lead">${esc(cs.listLead)}</p>
          </header>
          <div class="guide-tools updates-tools" data-cases-tools>
            <div class="filter-row">
              <label class="filter-label" for="case-search">${esc(cs.tools.searchLabel)}</label>
              <div class="network-search guide-search">
                <input id="case-search" type="search" data-case-search placeholder="${esc(cs.tools.searchPlaceholder)}" autocomplete="off">
              </div>
            </div>
            <div class="filter-row">
              <span class="filter-label" id="case-specialty-label">${esc(cs.tools.specialtyLabel)}</span>
              <div class="city-chips" role="group" aria-labelledby="case-specialty-label">
${specChips}
              </div>
            </div>
            <div class="filter-row">
              <span class="filter-label" id="case-city-label">${esc(cs.tools.cityLabel)}</span>
              <div class="city-chips" role="group" aria-labelledby="case-city-label">
${cityChips}
              </div>
            </div>
          </div>

          <p class="network-noresults guide-noresults" data-case-noresults hidden>${esc(cs.noResults)}</p>

          <div class="card-grid updates-grid" id="cases-grid">
${cards}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="cases-how">
        <div class="container">
          <header class="section-head">
            <h2>${esc(cs.howWePublish.heading)}</h2>
            <p class="lead">${esc(cs.howWePublish.lead)}</p>
          </header>
          <div class="card-grid card-grid-3 updates-topics">
${guardrails}
          </div>
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Case Notes: detail template (/guides/cases/[slug]/)                 */
/* ------------------------------------------------------------------ */

export function renderCase(lang, content, u) {
  const cs = content.cases;
  const c = content.common;
  const a = cs.articles[u.slug];
  const cityName = caseCityName(lang, content, u.city);
  const spec = cs.specialties[u.specialty];
  const minutes = cs.readingTime.replace('{n}', String(u.minutes));
  const notice = a.notice || cs.statusNotice[u.status];

  // 1 · top metadata (published / last updated / specialty + city / reading time)
  const metaItems = [
    `<li><span class="update-meta-label">${esc(cs.metaPublished)}</span><time datetime="${esc(u.published)}">${esc(a.dates.published)}</time></li>`,
    `<li><span class="update-meta-label">${esc(cs.metaUpdated)}</span><time class="update-meta-verified" datetime="${esc(u.updated)}">${esc(a.dates.updated)}</time></li>`,
    `<li><span class="update-meta-label">${esc(cs.metaSpecialty)}</span><span class="update-meta-tags"><span class="update-tag">${esc(spec)}</span><span class="update-tag">${esc(cityName)}</span></span></li>`,
    `<li><span class="update-meta-label">${esc(cs.metaReading)}</span><span>${esc(minutes)}</span></li>`
  ].join('\n');

  const tocSections = [
    { id: 'profile', h2: a.profile.h2 },
    { id: 'actions', h2: a.actions.h2 },
    { id: 'timeline', h2: a.timeline.h2 },
    { id: 'fees', h2: a.fees.h2 },
    { id: 'boundary', h2: a.boundary.h2 }
  ];

  // 2 · anonymised profile (region / age band / diagnosis category only)
  const profileItems = a.profile.items
    .map((it) => `                <div><dt>${esc(it.k)}</dt><dd>${esc(it.v)}</dd></div>`)
    .join('\n');

  // 3 · coordination actions
  const actionItems = a.actions.items
    .map((it) => `                <li><div><h3>${esc(it.k)}</h3><p>${esc(it.v)}</p></div></li>`)
    .join('\n');

  // 4 · timeline (pre-review cycle, days in China) + two summary figures
  const tlItems = a.timeline.items
    .map(
      (it) =>
        `                <li><span class="case-tl-when">${esc(it.when)}</span><div><strong>${esc(it.k)}</strong><p>${esc(it.v)}</p></div></li>`
    )
    .join('\n');
  const statItems = a.timeline.stats
    .map((s) => `              <li><strong>${esc(s.v)}</strong><span>${esc(s.k)}</span></li>`)
    .join('\n');

  // 5 · fee boundaries: hospital direct-pay vs coordination fee (historical reference only)
  const feeOrder = ['hospital', 'coordination', 'thirdParty'];
  const feeRows = feeOrder
    .map((key) => {
      const cat = cs.fees.categories[key];
      return `                  <tr>
                    <th scope="row">${esc(cat.k)}</th>
                    <td>${esc(cat.flow)}</td>
                    <td>${esc(a.fees.caseNotes[key])}</td>
                  </tr>`;
    })
    .join('\n');
  const feeRefs = a.fees.refs
    .map((r) => `                <li><span>${esc(r.k)}</span><strong>${esc(r.v)}</strong></li>`)
    .join('\n');

  // 6 · boundary / decline record (why we would advise against travelling)
  const reasonItems = a.boundary.reasons.map((x) => `                  <li>${esc(x)}</li>`).join('\n');

  // related reading
  const relatedItems = (a.related || [])
    .map((r) => `<li><a href="${routePath(r.key, lang)}${r.hash || ''}">${esc(r.label)}</a></li>`)
    .join('\n            ');

  const ctaHref = `${routePath('contact', lang)}?category=${esc(u.category)}#contact-form`;

  return `    <article class="page update-article case-article">
      <header class="page-hero update-hero case-hero">
        <div class="container narrow">
${caseBadges(content, u)}
          <p class="eyebrow">${esc(cs.navLabel)} · ${esc(spec)}</p>
          <h1>${esc(a.title)}</h1>
          <p class="hero-lead">${esc(a.standfirst)}</p>
          <ul class="update-meta">
${metaItems}
          </ul>
        </div>
      </header>

      <div class="container page-body">
        <div class="guide-layout">
          <aside class="guide-aside">
${renderGuideToc(tocSections, c.onThisPage)}
          </aside>
          <div class="guide-main">
            <p class="update-notice case-notice" role="note"><strong>${esc(notice.label)}</strong>${esc(notice.text)}</p>

            <section class="prose-section update-section" id="profile">
              <h2>${esc(a.profile.h2)}</h2>
              <p class="prose-p">${esc(a.profile.lead)}</p>
              <dl class="case-profile">
${profileItems}
              </dl>
              <p class="case-omitted"><strong>${esc(cs.profile.omittedLabel)}</strong>${esc(cs.profile.omitted)}</p>
            </section>

            <section class="prose-section update-section" id="actions">
              <h2>${esc(a.actions.h2)}</h2>
              <p class="prose-p">${esc(a.actions.lead)}</p>
              <ol class="case-actions">
${actionItems}
              </ol>
            </section>

            <section class="prose-section update-section" id="timeline">
              <h2>${esc(a.timeline.h2)}</h2>
              <p class="prose-p">${esc(a.timeline.lead)}</p>
              <ul class="update-gaps case-stats">
${statItems}
              </ul>
              <ol class="case-timeline">
${tlItems}
              </ol>
            </section>

            <section class="prose-section update-section" id="fees">
              <h2>${esc(a.fees.h2)}</h2>
              <p class="prose-p">${esc(a.fees.lead)}</p>
              <div class="table-wrap update-table-wrap">
                <table class="data-table update-compare case-fee-table">
                  <thead><tr><th scope="col">${esc(cs.fees.colCategory)}</th><th scope="col">${esc(cs.fees.colFlow)}</th><th scope="col">${esc(cs.fees.colThisCase)}</th></tr></thead>
                  <tbody>
${feeRows}
                  </tbody>
                </table>
              </div>
              <div class="case-ref">
                <p class="case-ref-label">${esc(cs.fees.refLabel)}</p>
                <ul class="case-ref-list">
${feeRefs}
                </ul>
                <p class="case-ref-note">${esc(a.fees.refNote)}</p>
              </div>
            </section>

            <section class="prose-section update-section" id="boundary">
              <h2>${esc(a.boundary.h2)}</h2>
              <p class="prose-p">${esc(a.boundary.lead)}</p>
              <div class="case-verdict is-${esc(a.boundary.verdict.kind)}">
                <span class="case-verdict-label">${esc(a.boundary.verdict.label)}</span>
                <strong class="case-verdict-title">${esc(a.boundary.verdict.title)}</strong>
                <p>${esc(a.boundary.verdict.text)}</p>
              </div>
              <p class="update-subhead">${esc(a.boundary.reasonsTitle)}</p>
              <ul class="treatment-list case-reasons">
${reasonItems}
              </ul>
              <div class="update-limit">
                <strong>${esc(a.boundary.change.title)}</strong>
                <p>${esc(a.boundary.change.text)}</p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <section class="section section-alt update-next case-next" id="next-step">
        <div class="container narrow">
          <aside class="case-disclaimer" role="note">
            <strong>${esc(cs.disclaimerTitle)}</strong>
            <p>${esc(cs.disclaimer)}</p>
          </aside>
          <aside class="update-cta case-cta" aria-label="${esc(a.cta.title)}">
            <p class="card-kicker">${esc(cs.ctaKicker)}</p>
            <h2>${esc(a.cta.title)}</h2>
            <p class="update-cta-body">${esc(a.cta.body)}</p>
            ${deliverableLine(lang, content, 'update-deliverable')}
            <a class="btn btn-primary update-cta-btn" href="${ctaHref}">${esc(cs.ctaPrimary)}<span class="arrow" aria-hidden="true">→</span></a>
            <p class="update-cta-small">${esc(cs.ctaSmall)}</p>
          </aside>
          <nav class="related update-related" aria-label="${esc(cs.relatedLabel)}">
            <h2 class="related-title">${esc(cs.relatedLabel)}</h2>
            <ul>
            ${relatedItems}
            </ul>
          </nav>
        </div>
      </section>
    </article>
`;
}

function h_faqTitle(content) {
  return content.home.faq.heading;
}

/**
 * "Direct-flight coverage & stamina check" — lightweight module for city guide
 * pages, rendered after the hospital shortlist and before the practical-
 * logistics / FAQ blocks. Per-city facts come from CITY_TRAVEL[cityId]; shared
 * labels, stamina note, boundary sentence and CTA label come from
 * content.cities.travel. Nothing here is a timetable: no flight numbers, fares
 * or live frequencies. The CTA pre-selects the city on the contact form.
 */
function renderCityTravel(lang, content, cityId, travel) {
  const t = content.cities.travel;
  const loc = (v) => (v && typeof v === 'object' ? v[lang] || v.en : v) || '';
  const regionLine = (travel.regions || []).map(loc).join(' · ');
  const ctaHref = `${routePath('contact', lang)}?city=${encodeURIComponent(cityId)}#contact-form`;
  return `            <section class="prose-section travel-section" id="travel" aria-labelledby="travel-title">
              <header class="travel-head">
                <p class="eyebrow">${esc(t.eyebrow)}</p>
                <h2 id="travel-title">${esc(t.h2)}</h2>
                <p class="travel-lead">${esc(t.lead)}</p>
              </header>
              <div class="travel-card">
                <p class="travel-coverage"><span class="travel-code">${esc(travel.airport.code)}</span> ${esc(t.coverageTitle)}${regionLine ? `: ${esc(regionLine)}` : ''}. ${esc(t.coverageNote)}</p>
                <p class="travel-boundary">${esc(t.boundary)}</p>
                <p class="travel-action"><a class="btn btn-primary travel-cta" href="${esc(ctaHref)}">${esc(t.cta)} <span class="arrow" aria-hidden="true">→</span></a></p>
              </div>
            </section>

`;
}

/* ------------------------------------------------------------------ */
/* City pages                                                          */
/* ------------------------------------------------------------------ */

export function renderCity(lang, content, key) {
  const city = content.cities[key];
  const c = content.common;
  const L = UI_LABELS[lang];
  const isZh = lang === 'zh';
  const altLang = isZh ? 'en' : 'zh-Hans';
  const types = content.cities.hospitalTypes;

  const stats = city.stats
    .map((s) => `            <li><strong>${esc(fillCounts(s.v))}</strong><span>${esc(fillCounts(s.k))}</span></li>`)
    .join('\n');

  const hospitals = (CITY_HOSPITALS[key] || [])
    .map((h) => {
      const name = isZh ? h.zh : h.en;
      const alt = isZh ? h.en : h.zh;
      const tags = h.tags.map((t) => `<li>${esc(t)}</li>`).join('');
      return `            <article class="card hospital-card">
              <h3>${esc(name)}</h3>
              <p class="hospital-official" lang="${altLang}">${esc(alt)}</p>
              <p class="hospital-type">${esc(types[h.type] || '')}</p>
              <ul class="tag-list">
                ${tags}
              </ul>
              <dl class="hospital-meta">
                <div><dt>${esc(L.strengths)}</dt><dd>${esc(h.strength[lang])}</dd></div>
                <div><dt>${esc(L.international)}</dt><dd>${esc(h.intl[lang])}</dd></div>
              </dl>
            </article>`;
    })
    .join('\n');

  const travel = CITY_TRAVEL[key];
  const arrival = travel ? renderCityTravel(lang, content, key, travel) : '';

  return `    <article class="page city-page">
      <header class="page-hero">
        <div class="container city-hero-inner hero-with-media">
          <div class="hero-with-media__copy">
            <p class="eyebrow">${esc(city.eyebrow)}</p>
            <h1>${esc(city.h1)}</h1>
            <p class="hero-lead">${esc(city.lead)}</p>
            <ul class="stat-row">
${stats}
            </ul>
          </div>
          <div class="hero-with-media__visual">
${mediaSlot(`hub-city-${key}`, lang, 'media-slot--hero media-compact')}
          </div>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
            <section class="prose-section" id="${esc(slugify(city.strengths.h2))}">
              <h2>${esc(city.strengths.h2)}</h2>
              ${bullets(city.strengths.ul)}
            </section>

            <section class="prose-section" id="hospitals">
              <h2>${esc(city.hospitals.h2)}</h2>
              <p class="callout">${esc(city.hospitals.note)}</p>
              <p class="hospital-shortlist-note">${esc(content.shared.hospitalShortlistNote)} <a href="${routePath('legal-disclaimer', lang)}">${esc(LEGAL_NAV[lang].disclaimer)}<span class="arrow" aria-hidden="true">→</span></a></p>
              <div class="card-grid">
${hospitals}
              </div>
              <p class="section-foot"><a class="card-link" href="${routePath('cities', lang)}">${esc(content.citiesHub.navLabel)}<span class="arrow" aria-hidden="true">→</span></a></p>
            </section>

${arrival}            <section class="prose-section" id="${esc(slugify(city.practical.h2))}">
              <h2>${esc(city.practical.h2)}</h2>
              ${bullets(city.practical.ul)}
            </section>
          </div>
        </div>
      </div>

      <section class="section section-alt">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(city.faq)}
${relatedLinks(lang, content, city.related)}
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Cities hub                                                          */
/* ------------------------------------------------------------------ */

export function renderCities(lang, content) {
  const hub = content.citiesHub;
  const c = content.common;
  const d = hub.directory;
  const isZh = lang === 'zh';
  const altLang = isZh ? 'en' : 'zh-Hans';
  const cityName = (city) => city[lang] || city.en;
  const cityAlt = (city) => (isZh ? city.en : city.zh);

  const stats = hub.stats
    .map((s) => `            <li><strong>${esc(fillCounts(s.v))}</strong><span>${esc(s.k)}</span></li>`)
    .join('\n');

  // Hub-kind chips replace the old administrative-region filter: visitors pick
  // by international access (Major gateway vs specialist regional hub) instead
  // of guessing which Chinese province a city belongs to.
  const kindChips = [
    `              <button type="button" class="chip is-active" data-hub-kind="all" aria-pressed="true">${esc(d.allKinds)}</button>`,
    ...HUB_KIND_KEYS.map(
      (k) =>
        `              <button type="button" class="chip" data-hub-kind="${k}" aria-pressed="false">${esc(d.kinds[k])}</button>`
    )
  ].join('\n');

  const specialtyChips = [
    `              <button type="button" class="chip is-active" data-hub-specialty="all" aria-pressed="true">${esc(d.allSpecialties)}</button>`,
    ...HUB_SPECIALTY_KEYS.map(
      (s) =>
        `              <button type="button" class="chip" data-hub-specialty="${s}" aria-pressed="false">${esc(d.specialties[s])}</button>`
    )
  ].join('\n');

  const card = (entry) => {
    const city = hubCity(entry.id);
    const count = city.hospitals.length;
    // All ten hubs have a guide page: one link label, one destination pattern.
    const href = routePath(entry.guide, lang);
    const linkText = d.card.cityGuide;
    const kind = HUB_KIND_BY_TIER[entry.tier];
    // Keyword haystack: names in all three languages + id + airport codes, so
    // typing "Chengdu", "成都", "Chengdú" or "TFU" all find the card.
    const searchKey = [city.en, city.zh, city.es, entry.id, entry.airports]
      .join(' ')
      .toLowerCase();
    const tags = entry.specialties
      .slice(0, 3)
      .map((s) => `<li>${esc(d.specialties[s])}</li>`)
      .join('\n                  ');
    return `              <article class="card hub-city-card" data-hub-card data-city="${entry.id}" data-kind="${kind}" data-specialties="${entry.specialties.join(' ')}" data-search="${esc(searchKey)}">
${mediaSlot(`hub-city-${entry.id}`, lang, 'media-slot--hub-card')}
                <header class="hub-card-head">
                  <div class="hub-card-title">
                    <h4 class="hub-city-name">${esc(cityName(city))} <span class="city-alt" lang="${altLang}">${esc(cityAlt(city))}</span></h4>
                    <p class="hub-position">${esc(entry.position[lang] || entry.position.en)}</p>
                  </div>
                  <span class="hub-airport">
                    <span class="hub-airport-label">${esc(d.card.airports)}</span>
                    <span class="hub-airport-code">${esc(entry.airports)}</span>
                  </span>
                </header>
                <dl class="city-meta">
                  <div><dt>${esc(d.card.hospitals)}</dt><dd>${count} ${esc(count === 1 ? d.card.hospitalsUnitOne : d.card.hospitalsUnit)}</dd></div>
                  <div><dt>${esc(d.card.firstVisit)}</dt><dd>${esc(entry.firstVisit[lang] || entry.firstVisit.en)}</dd></div>
                </dl>
                <ul class="tag-list">
                  ${tags}
                </ul>
                <a class="card-link" href="${href}">${esc(linkText)}<span class="arrow" aria-hidden="true">→</span></a>
              </article>`;
  };

  const tier = (n) => {
    const t = d.tiers[n];
    const entries = CITY_HUB.filter((x) => x.tier === n);
    return `        <div class="tier-group" data-tier-group="${n}">
          <header class="tier-head">
            <p class="tier-label">${esc(t.label)}</p>
            <h3>${esc(t.title)}</h3>
            <p class="tier-desc">${esc(t.desc)}</p>
          </header>
          <div class="card-grid card-grid-3">
${entries.map(card).join('\n')}
          </div>
        </div>`;
  };

  const accredCards = hub.accreditation.cards
    .map(
      (it) => `            <article class="card accred-card">
              <p class="card-kicker">${esc(it.kicker)}</p>
              <h3>${esc(it.title)}</h3>
              <p>${esc(it.desc)}</p>
            </article>`
    )
    .join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(hub.eyebrow)}</p>
          <h1>${esc(hub.h1)}</h1>
          <p class="hero-lead">${esc(hub.lead)}</p>
          <ul class="stat-row">
${stats}
          </ul>
        </div>
      </header>

      <section class="section cities-hub" id="gateway-cities">
        <div class="container">
          <header class="section-head">
            <h2>${esc(d.h2)}</h2>
            <p class="lead">${esc(d.lead)}</p>
          </header>

          <div class="network-tools hub-tools" data-hub-tools>
            <div class="filter-row">
              <label class="filter-label" for="hub-search">${esc(d.searchLabel)}</label>
              <div class="network-search guide-search">
                <input id="hub-search" type="search" data-hub-search placeholder="${esc(d.searchPlaceholder)}" autocomplete="off">
              </div>
            </div>
            <div class="filter-row">
              <span class="filter-label" id="hub-spec-label">${esc(d.specialtyLabel)}</span>
              <div class="city-chips" role="group" aria-labelledby="hub-spec-label">
${specialtyChips}
              </div>
            </div>
            <div class="filter-row">
              <span class="filter-label" id="hub-kind-label">${esc(d.kindLabel)}</span>
              <div class="city-chips" role="group" aria-labelledby="hub-kind-label">
${kindChips}
              </div>
            </div>
          </div>

          <p class="network-noresults" data-hub-noresults hidden><span>${esc(d.noResults)}</span> <button type="button" class="hub-reset" data-hub-reset>${esc(d.resetLabel)}</button></p>

          <div class="hub-tiers">
${tier(1)}
${tier(2)}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="compare">
        <div class="container">
          <header class="section-head">
            <h2>${esc(hub.compare.h2)}</h2>
            <p class="lead">${esc(hub.compare.lead)}</p>
          </header>
          ${table(hub.compare.table, 'data-table compare-table')}
          <p class="callout">${esc(hub.compare.note)}</p>
        </div>
      </section>

      <section class="section" id="accreditation">
        <div class="container">
          <header class="section-head">
            <h2>${esc(hub.accreditation.h2)}</h2>
            <p class="lead">${esc(hub.accreditation.lead)}</p>
          </header>
          <div class="card-grid card-grid-3">
${accredCards}
          </div>
          <p class="callout">${esc(hub.accreditation.disclaimer)}</p>
        </div>
      </section>

      <section class="section section-alt" id="faq">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(hub.faq)}
${relatedLinks(lang, content, hub.related)}
        </div>
      </section>
    </article>
${renderForm(lang, content, 'city-consult')}
`;
}

/* ------------------------------------------------------------------ */
/* Hospital network directory                                          */
/* ------------------------------------------------------------------ */

export function renderNetwork(lang, content) {
  const n = content.network;
  const c = content.common;
  const d = n.directory;
  const isZh = lang === 'zh';

  const stats = n.stats
    .map((s) => `            <li><strong>${esc(String(NETWORK_STATS[s.key]))}</strong><span>${esc(fillCounts(s.k))}</span></li>`)
    .join('\n');

  const cityName = (city) => city[lang] || city.en;
  const cityAlt = (city) => (lang === 'zh' ? city.en : city.zh);
  const altLang = lang === 'zh' ? 'en' : 'zh-Hans';

  // City filter chips — plain anchors without JavaScript, filter buttons with it.
  const chips = [
    `            <a class="chip is-active" href="#network-list" data-network-chip="all">${esc(d.allLabel)}</a>`,
    ...HOSPITAL_NETWORK.cities.map((city) => {
      const count = city.hospitals.length;
      return `            <a class="chip${count === 0 ? ' is-empty' : ''}" href="#city-${city.id}" data-network-chip="${city.id}">${esc(cityName(city))} <span class="chip-count">${count}</span></a>`;
    })
  ].join('\n');

  const cityBlocks = HOSPITAL_NETWORK.cities
    .map((city) => {
      const count = city.hospitals.length;
      const guide =
        city.guide && count > 0
          ? `\n              <a class="network-city-guide" href="${routePath(city.guide, lang)}">${esc(d.guideLink)} <span aria-hidden="true">→</span></a>`
          : '';
      const head = `          <header class="network-city-head">
            <h3>${esc(cityName(city))} <span class="city-alt" lang="${altLang}">${esc(cityAlt(city))}</span></h3>
            <p class="network-city-meta">
              <span class="network-city-count"><strong>${count}</strong> ${esc(d.countUnit)}</span>${guide}
            </p>
          </header>`;

      if (count === 0) {
        return `        <article class="network-city is-empty" id="city-${city.id}" data-city="${city.id}">
${head}
          <div class="network-zero">
            <p class="network-zero-title">${esc(d.zeroTitle)}</p>
            <p class="network-zero-note">${esc(d.zeroNote)}</p>
          </div>
        </article>`;
      }

      const list = city.hospitals
        .map((h) => {
          const name = isZh ? h.zh : h.en;
          const alt = isZh ? h.en : h.zh;
          return `            <li class="hospital-item">
              <span class="hospital-text">
                <span class="hospital-name">${esc(name)}</span>
                <span class="hospital-alt" lang="${altLang}">${esc(alt)}</span>
              </span>
            </li>`;
        })
        .join('\n');

      return `        <article class="network-city" id="city-${city.id}" data-city="${city.id}">
${head}
          <ol class="hospital-list">
${list}
          </ol>
        </article>`;
    })
    .join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(n.eyebrow)}</p>
          <h1>${esc(fillCounts(n.h1))}</h1>
          <p class="hero-lead">${esc(fillCounts(n.lead))}</p>
          <ul class="stat-row">
${stats}
          </ul>
        </div>
      </header>

      <section class="section network-section" id="directory">
        <div class="container">
          <header class="section-head">
            <h2>${esc(d.h2)}</h2>
            <p class="lead">${esc(fillCounts(d.lead))}</p>
          </header>

          <div class="network-tools" data-network-tools>
            <div class="network-search">
              <label class="sr-only" for="network-search">${esc(d.searchLabel)}</label>
              <input id="network-search" type="search" placeholder="${esc(d.searchPlaceholder)}" autocomplete="off" spellcheck="false" data-network-search>
            </div>
            <nav class="city-chips" aria-label="${esc(d.chipsLabel)}">
${chips}
            </nav>
          </div>

          <p class="callout">${esc(d.note)}</p>

          <p class="network-noresults" data-network-noresults hidden>${esc(d.noResults)}</p>

          <div class="network-cities" id="network-list" data-network-cities>
${cityBlocks}
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(n.faq)}
${relatedLinks(lang, content, n.related)}
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Independence & pricing                                              */
/* ------------------------------------------------------------------ */

const INDY_ICONS = {
  check:
    '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 10.5l3.8 3.8L16 6"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3.6 2.9 19.4h18.2L12 3.6z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 10v4.4"/><circle cx="12" cy="16.9" r="0.7" fill="currentColor"/></svg>'
};

/** Escape text, turning the {email} placeholder into a mailto link. */
function withEmail(text) {
  return String(text)
    .split('{email}')
    .map(esc)
    .join(`<a href="mailto:${SITE.email}">${esc(SITE.email)}</a>`);
}

/** Three-column card row: who bills whom, and who decides what. */
function indySplit(s) {
  const cards = s.cards
    .map(
      (card) => `            <article class="indy-split-card">
              <p class="indy-split-step"><span class="indy-split-num">${esc(card.step)}</span>${esc(card.kicker)}</p>
              <h3>${esc(card.title)}</h3>
              <p class="indy-split-sub">${esc(card.subtitle)}</p>
              <ul class="indy-split-list">
${card.points.map((pt) => `                <li>${esc(pt)}</li>`).join('\n')}
              </ul>
            </article>`
    )
    .join('\n');

  return `          <p class="prose-p">${esc(s.lead)}</p>
          <div class="indy-split">
${cards}
          </div>
          <p class="indy-foot">${esc(s.foot)}</p>`;
}

/** Fee table: real <table> on desktop, compact definition cards on small screens. */
function indyFees(s, lang) {
  const t = s.table;
  const labels = t.head.slice(1);

  const cards = t.rows
    .map((r) => {
      const meta = r
        .slice(1)
        .map((cell, i) => `                <div><dt>${esc(labels[i])}</dt><dd>${esc(cell)}</dd></div>`)
        .join('\n');
      return `            <article class="fee-card">
              <h3>${esc(r[0])}</h3>
              <dl class="fee-card-meta">
${meta}
              </dl>
            </article>`;
    })
    .join('\n');

  const inv = s.invoices;
  const invCards = inv.cards
    .map(
      (card) => `              <article class="indy-invoice">
                <p class="indy-invoice-from">${esc(card.from)}</p>
                <p class="indy-invoice-title">${esc(card.title)}</p>
                <p>${esc(card.body)}</p>
              </article>`
    )
    .join('\n');

  return `          <div class="table-wrap fees-table-wrap">
${table(t)
  .split('\n')
  .map((l) => '            ' + l)
  .join('\n')}
          </div>
          <div class="fee-cards">
${cards}
          </div>
${s.pretravelFee ? `          <aside class="indy-pretravel-fee" aria-labelledby="indy-pretravel-title">
            <p class="indy-pretravel-tag">${esc(PRETRAVEL[lang].optionalTag)}</p>
            <h3 id="indy-pretravel-title">${esc(PRETRAVEL[lang].fee.title)}</h3>
            <p>${esc(PRETRAVEL[lang].fee.note)}</p>
            <p class="indy-pretravel-boundary"><strong>${esc(PRETRAVEL[lang].boundaryLabel)}:</strong> ${esc(PRETRAVEL[lang].boundary)}</p>
          </aside>` : ''}
          <div class="indy-invoices">
            <h3>${esc(inv.title)}</h3>
            <p class="prose-p">${esc(inv.lead)}</p>
            <div class="indy-invoice-grid">
${invCards}
            </div>
            <p class="indy-note">${esc(inv.note)}</p>
          </div>`;
}

/** One section of the independence page, switched by `type`. */
function indySection(s, lang) {
  const id = s.id || slugify(s.h2);
  let body = '';

  if (s.type === 'split') {
    body = indySplit(s);
  } else if (s.type === 'fees') {
    body = indyFees(s, lang);
  } else {
    if (s.p) body += paragraphs(s.p, 'prose-p');
    if (s.ul) body += (body ? '\n' : '') + bullets(s.ul);

    if (s.verify) {
      body += `
          <aside class="indy-verify">
            <span class="indy-verify-icon">${INDY_ICONS.check}</span>
            <div>
              <p class="indy-verify-title">${esc(s.verify.title)}</p>
              <p>${esc(s.verify.body)}</p>
            </div>
          </aside>`;
    }

    if (s.rules) {
      const rules = s.rules
        .map(
          (r) => `            <div class="indy-rule">
              <h3>${esc(r.title)}</h3>
              <p>${withEmail(r.body)}</p>
            </div>`
        )
        .join('\n');
      body += `\n          <div class="indy-rules">\n${rules}\n          </div>`;
    }

    if (s.alert) {
      const items = s.alert.items.map((it) => `              <li>${esc(it)}</li>`).join('\n');
      body += `
          <div class="indy-alert" role="note">
            <p class="indy-alert-title">${INDY_ICONS.alert}<span>${esc(s.alert.title)}</span></p>
            <p class="indy-alert-body">${esc(s.alert.body)}</p>
            <ul class="indy-alert-list">
${items}
            </ul>
          </div>`;
    }
  }

  return `        <section class="prose-section indy-section" id="${esc(id)}">
          <h2>${esc(s.h2)}</h2>
${body}
        </section>`;
}

/** Cross-link to About us, kept on the pricing page now that About left the top nav. */
function indyAbout(lang, content) {
  const a = content.independence.aboutCross;
  if (!a) return '';
  return `          <aside class="indy-about">
            <p class="indy-about-title">${esc(a.title)}</p>
            <p>${esc(a.body)}</p>
            <a class="card-link" href="${routePath('about', lang)}">${esc(a.link)}<span class="arrow" aria-hidden="true">→</span></a>
          </aside>`;
}

export function renderIndependence(lang, content) {
  const p = content.independence;
  const c = content.common;
  const sections = p.sections.map((s) => indySection(s, lang)).join('\n');

  const facts = p.summary
    .map((it) => `            <li><strong>${esc(it.k)}</strong><span>${esc(it.v)}</span></li>`)
    .join('\n');

  return `    <article class="page independence-page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(p.eyebrow)}</p>
          <h1>${esc(p.h1)}</h1>
          <p class="hero-lead">${esc(p.lead)}</p>
          <p class="hero-policy"><span class="hero-policy-mark" aria-hidden="true">✓</span><span>${esc(content.shared.written)}</span></p>
          <ul class="indy-facts">
${facts}
          </ul>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(lastUpdatedHuman(lang))}</time></p>
        </div>
      </header>

      <div class="container page-body">
        <div class="guide-layout">
          <aside class="guide-aside">
${renderGuideToc(p.sections, c.onThisPage)}
          </aside>
          <div class="guide-main">
${sections}
${costBoundaryStrip(lang, content)}
${currencyHint(lang, content, 'indy-currency')}
${indyAbout(lang, content)}
          </div>
        </div>
      </div>

      <section class="section section-alt">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(p.faq)}
${relatedLinks(lang, content, p.related)}
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* About us                                                            */
/* ------------------------------------------------------------------ */

export function renderAbout(lang, content) {
  const a = content.about;
  const c = content.common;
  const indepHref = routePath('independence', lang);
  const citiesHref = routePath('cities', lang);

  const scenarios = a.scenarios.items
    .map(
      (it) => `              <li>
                <strong>${esc(it.title)}</strong>
                <span>${esc(it.desc)}</span>
              </li>`
    )
    .join('\n');

  const stats = a.stats.items
    .map(
      (s) => `            <li>
              <strong class="about-stat-value">${esc(fillCounts(s.v))}</strong>
              <span class="about-stat-label">${esc(fillCounts(s.k))}</span>
              <span class="about-stat-note">${esc(fillCounts(s.note))}</span>
            </li>`
    )
    .join('\n');

  const steps = a.workflow.steps
    .map(
      (s) => `            <li class="about-flow-step">
              <div class="about-flow-head">
                <span class="about-flow-num" aria-hidden="true">${esc(s.n)}</span>
                <h3>${esc(s.title)}</h3>
              </div>
              <p class="about-flow-desc">${esc(s.desc)}</p>
              <p class="about-flow-out"><span class="about-flow-out-label">${esc(a.workflow.outLabel)}</span> ${esc(s.output)}</p>
            </li>`
    )
    .join('\n');

  const commitments = a.why.commitments
    .map(
      (it) => `                <li>
                  <strong>${esc(it.title)}</strong>
                  <p>${esc(it.desc)}</p>
                </li>`
    )
    .join('\n');

  const doItems = a.scope.doList.map((i) => `                <li>${esc(i)}</li>`).join('\n');
  const dontItems = a.scope.dontList.map((i) => `                <li>${esc(i)}</li>`).join('\n');

  const langCards = a.languages.items
    .map(
      (it, idx) => `            <article class="card about-lang-card${
        idx === a.languages.items.length - 1 ? ' about-lang-fit' : ''
      }">
              <p class="card-kicker">${esc(it.label)}</p>
              <h3>${esc(it.title)}</h3>
              <p>${esc(it.desc)}</p>
            </article>`
    )
    .join('\n');

  const relatedItems = a.related
    .map((r) => {
      const href = routePath(r.key, lang) + (r.hash ? `#${r.hash}` : '');
      return `<li><a href="${href}">${esc(r.label)}</a></li>`;
    })
    .join('\n              ');

  return `    <article class="page about-page">
      <header class="page-hero about-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(a.eyebrow)}</p>
          <h1>${esc(a.h1)}</h1>
          <p class="hero-lead">${esc(a.lead)}</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="${routePath('contact', lang)}#contact-form">${esc(c.freeEval)}</a>
            <a class="btn btn-outline" href="${indepHref}">${esc(content.nav.pricing)}</a>
          </div>
          <div class="about-scenarios">
            <p class="about-scenarios-label">${esc(a.scenarios.label)}</p>
            <ul class="about-scenarios-list">
${scenarios}
            </ul>
          </div>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(lastUpdatedHuman(lang))}</time></p>
        </div>
      </header>

      <section class="section about-numbers" id="numbers">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.stats.h2)}</h2>
            <p class="lead">${esc(a.stats.sub)}</p>
          </header>
          <ul class="about-stats">
${stats}
          </ul>
        </div>
      </section>

      <section class="section section-alt" id="how-we-work">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.workflow.h2)}</h2>
            <p class="lead">${esc(a.workflow.sub)}</p>
          </header>
          <ol class="about-flow">
${steps}
          </ol>
        </div>
      </section>

      <section class="section" id="why-we-exist">
        <div class="container">
          <div class="about-why">
            <div class="about-why-main">
              <h2>${esc(a.why.h2)}</h2>
${paragraphs(a.why.p, 'prose-p')}
              <p class="about-why-link"><a href="${indepHref}">${esc(a.why.linkLabel)}<span class="arrow" aria-hidden="true">→</span></a></p>
            </div>
            <aside class="about-commit" aria-label="${esc(a.why.commitLabel)}">
              <h3>${esc(a.why.commitLabel)}</h3>
              <ul class="about-commit-list">
${commitments}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section class="section section-alt" id="what-we-do">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.scope.h2)}</h2>
          </header>
          <div class="about-scope">
            <div class="card about-scope-card about-scope-do">
              <h3><span class="about-scope-mark" aria-hidden="true">✓</span>${esc(a.scope.doTitle)}</h3>
              <ul>
${doItems}
              </ul>
            </div>
            <div class="card about-scope-card about-scope-dont">
              <h3><span class="about-scope-mark" aria-hidden="true">×</span>${esc(a.scope.dontTitle)}</h3>
              <ul>
${dontItems}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="languages">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.languages.h2)}</h2>
            <p class="lead">${esc(a.languages.sub)}</p>
          </header>
          <div class="about-lang">
${langCards}
          </div>
          <p class="about-lang-note">${esc(a.languages.note)} <a href="${citiesHref}">${esc(a.languages.noteLink)}<span class="arrow" aria-hidden="true">→</span></a></p>
        </div>
      </section>

      <section class="section section-alt" id="faq">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(a.faq)}
          <nav class="related" aria-label="${esc(a.relatedTitle)}">
            <h2 class="related-title">${esc(a.relatedTitle)}</h2>
            <ul>
              ${relatedItems}
            </ul>
          </nav>
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Contact us                                                          */
/* ------------------------------------------------------------------ */

export function renderContact(lang, content) {
  const k = content.contact;
  const f = content.form;
  const citiesHref = routePath('cities', lang);

  const trustItems = k.trust.items
    .map(
      (it) => `            <li>
              <strong>${esc(it.title)}</strong>
              <span>${esc(it.desc)}</span>
            </li>`
    )
    .join('\n');

  const prepItems = k.prep.items.map((it) => `                <li>${esc(it)}</li>`).join('\n');

  const responseRows = k.response.rows
    .map(
      (r) => `                <div class="contact-response-row">
                  <dt>${esc(r.label)}</dt>
                  <dd>${esc(r.value)}</dd>
                </div>`
    )
    .join('\n');

  const cityLinks = HUB_CITIES.map((hub) => {
    const href = hub.guide
      ? routePath(hub.guide, lang)
      : `${routePath('contact', lang)}?city=${hub.id}#contact-form`;
    return `<li><a class="contact-city" href="${href}">${esc(hubName(hub.id, lang))}</a></li>`;
  }).join('\n                ');

  const complianceLinks = k.compliance.links
    .map((l) => `<a href="${routePath(l.key, lang)}">${esc(l.label)}</a>`)
    .join(' · ');

  return `    <article class="page contact-page">
      <header class="page-hero contact-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(k.eyebrow)}</p>
          <h1>${esc(k.h1)}</h1>
          <p class="hero-lead">${esc(k.lead)}</p>
        </div>
      </header>

      <section class="section contact-main" id="contact-form">
        <div class="container contact-grid">
          <div class="contact-aside">
            <div class="contact-panel">
              <p class="contact-label">${esc(k.direct.label)}</p>
              <ul class="contact-channels">
                <li>
                  <a class="contact-channel" href="mailto:${SITE.email}">
                    <span class="contact-channel-label">${esc(k.direct.email)}</span>
                    <span class="contact-channel-value">${SITE.email}</span>
                    <span class="contact-channel-note">${esc(k.direct.emailNote)}</span>
                  </a>
                </li>
                <li>
                  <a class="contact-channel" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">
                    <span class="contact-channel-label">${esc(k.direct.whatsapp)}</span>
                    <span class="contact-channel-value">WhatsApp ${SITE.whatsappDisplay}</span>
                    <span class="contact-channel-note">${esc(k.direct.whatsappNote)}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div class="contact-panel">
              <p class="contact-label">${esc(k.trust.label)}</p>
              <ul class="contact-trust">
${trustItems}
              </ul>
            </div>

            <aside class="contact-privacy" aria-label="${esc(k.privacy.label)}">
              <p class="contact-privacy-label">${esc(k.privacy.label)}</p>
              <p>${esc(k.privacy.text)}</p>
            </aside>
          </div>

          <div class="contact-form-col">
            <div class="form-card contact-form-card">
              <div class="contact-form-head">
                <h2>${esc(f.heading)}</h2>
                <p>${esc(k.form.hint)}</p>
                ${deliverableLine(lang, content, 'form-deliverable')}
              </div>
${inquiryFormHtml(lang, content)}
            </div>
          </div>
        </div>
      </section>

      <section class="section section-alt contact-help" id="contact-help">
        <div class="container">
          <div class="contact-help-grid">
            <details class="contact-card contact-prep" open>
              <summary class="contact-prep-summary">
                <span class="contact-card-title" role="heading" aria-level="3">${esc(k.prep.title)}</span>
                <span class="contact-chevron" aria-hidden="true"></span>
              </summary>
              <p class="contact-prep-hint">${esc(k.prep.hint)}</p>
              <ul class="contact-prep-list">
${prepItems}
              </ul>
            </details>

            <div class="contact-card contact-response">
              <h3 class="contact-card-title">${esc(k.response.title)}</h3>
              <dl class="contact-response-list">
${responseRows}
              </dl>
            </div>
          </div>

          <div class="contact-cities">
            <h3 class="contact-subhead">${esc(k.cities.title)}</h3>
            <div class="contact-cities-row">
              <ul class="contact-city-list">
                ${cityLinks}
              </ul>
              <p class="contact-cities-note">${esc(k.cities.note)} <a href="${citiesHref}">${esc(k.cities.more)}<span class="arrow" aria-hidden="true">→</span></a></p>
            </div>
          </div>

          <p class="contact-compliance">${esc(k.compliance.text)} ${esc(k.compliance.linksLabel)} ${complianceLinks}</p>

          <div class="contact-visa-faq">
            <h3 class="contact-subhead">${esc(content.visaFaq.heading)}</h3>
            ${faqBlock(visaFaqItems(lang, content, 3), 'faq')}
            <p class="section-foot"><a class="card-link" href="${routePath('guide-visa-entry', lang)}">${esc(VISA_ENTRY[lang].cta.primary)}<span class="arrow" aria-hidden="true">→</span></a></p>
          </div>
        </div>
      </section>
    </article>
`;
}

/* ------------------------------------------------------------------ */
/* Legal & compliance documents                                        */
/* ------------------------------------------------------------------ */

/** Compact row of the five legal documents (footer bottom + under the form). */
function legalLinksRow(lang, content, cls = '') {
  const label = LEGAL_NAV[lang];
  const links = LEGAL_DOC_KEYS.map(
    (k) => `<a href="${routePath(legalRouteKey(k), lang)}">${esc(label[k])}</a>`
  ).join(' <span aria-hidden="true">·</span> ');
  return `<p class="legal-links${cls ? ` ${cls}` : ''}"><span class="legal-links-label">${esc(label.group)}:</span> ${links}</p>`;
}

/** Visible drafting / lawyer-review notice with the placeholder variable list. */
function legalDraftNotice(lang) {
  const n = LEGAL_DRAFT_NOTICE[lang];
  const items = LEGAL_PLACEHOLDERS.map(
    (v) =>
      `            <li><code>${esc(v.key)}</code> <span>${esc(v[lang])}</span>${
        LEGAL[v.key.toLowerCase().replace(/_([a-z])/g, (_, c) => c.toUpperCase())] ? '' : ''
      }</li>`
  ).join('\n');
  return `          <aside class="legal-draft" role="note" aria-label="${esc(n.label)}">
            <p class="legal-draft-label">${esc(n.label)}</p>
            <p class="legal-draft-text">${esc(n.text)}</p>
            <p class="legal-draft-meta">${esc(n.lastVerifiedLabel)}: <time datetime="${esc(LEGAL.lastVerified)}">${esc(lastUpdatedHuman(lang))}</time> · ${esc(n.placeholdersLabel)}:</p>
            <ul class="legal-draft-vars">
${items}
            </ul>
          </aside>`;
}

export function renderLegal(lang, content, key) {
  const docKey = key.replace(/^legal-/, '');
  const p = LEGAL_DOCS[lang][docKey];
  const c = content.common;
  const sections = p.sections.map(renderSection).join('\n');

  return `    <article class="page legal-page">
      <header class="page-hero page-hero-legal">
        <div class="container narrow">
          <p class="eyebrow">${esc(LEGAL_NAV[lang].group)}</p>
          <h1>${esc(p.h1)}</h1>
          <p class="hero-lead">${esc(p.lead)}</p>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(lastUpdatedHuman(lang))}</time></p>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
${legalDraftNotice(lang)}
${renderToc(p.sections, c.onThisPage)}
${sections}
            <section class="prose-section" id="contact">
              <h2>${esc(content.footer.colContact)}</h2>
              <p><a href="mailto:${SITE.email}">${SITE.email}</a> · <a href="${waHref(content)}" rel="noopener noreferrer" target="_blank">WhatsApp ${SITE.whatsappDisplay}</a></p>
${legalLinksRow(lang, content, 'legal-links-inline')}
            </section>
          </div>
        </div>
      </div>
    </article>
`;
}

/* ------------------------------------------------------------------ */
/* Visa & entry topic page (/guides/visa-entry/)                        */
/* ------------------------------------------------------------------ */

export function renderVisaEntry(lang, content) {
  const v = VISA_ENTRY[lang];
  const c = content.common;
  const contactHref = `${routePath('contact', lang)}#contact-form`;

  const officialLinks = v.verify.official
    .map(
      (o) =>
        `              <li><a href="${esc(o.url)}" rel="noopener noreferrer" target="_blank">${esc(o.label)} <span class="update-ext" aria-hidden="true">↗</span></a></li>`
    )
    .join('\n');

  const channelCards = v.channels.items
    .map(
      (it, i) => `            <article class="card visa-channel" id="${esc(it.id)}">
              <div class="visa-channel-top">
                <span class="visa-channel-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
                <span class="visa-channel-tag">${esc(it.tag)}</span>
              </div>
              <h3>${esc(it.title)}</h3>
              <p class="visa-channel-summary">${esc(it.summary)}</p>
              <ul class="visa-channel-list">
${it.bullets.map((b) => `                <li>${esc(b)}</li>`).join('\n')}
              </ul>
              <p class="visa-channel-boundary">${esc(it.boundary)}</p>
            </article>`
    )
    .join('\n');

  const warnPoints = v.visaFreeWarning.points
    .map(
      (p) => `            <li><strong>${esc(p.title)}</strong><span>${esc(p.text)}</span></li>`
    )
    .join('\n');

  const materialGroups = v.materials.groups
    .map(
      (g) => `            <div class="visa-material">
              <h3>${esc(g.title)}</h3>
              <ul>
${g.items.map((i) => `                <li>${esc(i)}</li>`).join('\n')}
              </ul>
            </div>`
    )
    .join('\n');

  const optional = v.cta.optional
    .map(
      (o, i) => `              <li><span class="visa-optional-k">${esc(o.label)}</span><span class="visa-optional-v">${esc(o.placeholder)}</span></li>`
    )
    .join('\n');

  const related = v.related
    .map((r) => `<li><a href="${routePath(r.key, lang)}">${esc(r.label)}</a></li>`)
    .join('\n              ');

  return `    <article class="page visa-page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(v.eyebrow)}</p>
          <h1>${esc(v.h1)}</h1>
          <p class="hero-lead">${esc(v.lead)}</p>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
            <section class="visa-verify" id="verification" aria-label="${esc(v.verify.label)}">
              <div class="visa-verify-head">
                <p class="eyebrow">${esc(v.verify.label)}</p>
                <p class="visa-verified"><span>${esc(v.verify.lastVerifiedLabel)}:</span> <strong>${esc(v.verify.lastVerifiedValue)}</strong></p>
              </div>
              <p class="visa-verify-label">${esc(v.verify.officialLabel)}</p>
              <ul class="visa-official">
${officialLinks}
              </ul>
              <p class="visa-verify-note">${esc(v.verify.officialNote)}</p>
              <p class="visa-nonpromise"><span aria-hidden="true">!</span><span>${esc(v.verify.nonPromise)}</span></p>
              <p class="visa-fee-note">${esc(v.verify.note)}</p>
            </section>

            <section class="prose-section" id="channels">
              <h2>${esc(v.channels.h2)}</h2>
              <p class="lead">${esc(v.channels.lead)}</p>
              <div class="visa-channels">
${channelCards}
              </div>
            </section>

            <section class="visa-warning" id="visa-free-warning" aria-labelledby="visa-warning-title">
              <h2 id="visa-warning-title">${esc(v.visaFreeWarning.h2)}</h2>
              <p class="visa-warning-lead">${esc(v.visaFreeWarning.lead)}</p>
              <ul class="visa-warning-list">
${warnPoints}
              </ul>
              <p class="visa-warning-note">${esc(v.visaFreeWarning.note)}</p>
            </section>

            <section class="prose-section" id="family">
              <h2>${esc(v.family.h2)}</h2>
              <p class="lead">${esc(v.family.lead)}</p>
              <ul class="visa-family-list">
${v.family.items.map((i) => `                <li>${esc(i)}</li>`).join('\n')}
              </ul>
              <p class="section-foot">${esc(v.family.note)}</p>
            </section>

            <section class="prose-section" id="materials">
              <h2>${esc(v.materials.h2)}</h2>
              <p class="lead">${esc(v.materials.lead)}</p>
              <div class="visa-materials">
${materialGroups}
              </div>
              <h3 class="visa-fee-title">${esc(v.materials.feeTitle)}</h3>
              <ul class="visa-fee-list">
${v.materials.feeItems.map((i) => `                <li>${esc(i)}</li>`).join('\n')}
              </ul>
              <p class="callout">${esc(v.materials.feeNote)}</p>
            </section>

            <section class="visa-next" id="next-step" aria-labelledby="visa-next-title">
              <p class="eyebrow">${esc(v.cta.kicker)}</p>
              <h2 id="visa-next-title">${esc(v.cta.title)}</h2>
              <p>${esc(v.cta.body)}</p>
              ${deliverableLine(lang, content, 'visa-deliverable')}
              <a class="btn btn-primary" href="${esc(contactHref)}">${esc(v.cta.primary)} <span class="arrow" aria-hidden="true">→</span></a>
              <p class="visa-cta-small">${esc(v.cta.small)}</p>
              <details class="visa-optional">
                <summary>${esc(v.cta.optionalLabel)}</summary>
                <ul>
${optional}
                </ul>
              </details>
            </section>

            <nav class="visa-related" aria-label="${esc(v.relatedLabel)}">
              <p class="visa-related-label">${esc(v.relatedLabel)}</p>
              <ul>
              ${related}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </article>
${ctaBand(lang, content)}
`;
}
