/**
 * Page body renderers.
 */
import { SITE, UI_LABELS, routePath } from '../site.config.mjs';
import { esc, paragraphs, bullets, table, faqBlock, slugify } from './html.mjs';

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
    if (s.note) {
      html += `        <p class="callout">${esc(s.note)}</p>\n`;
    }
  }

  html += '      </section>\n';
  return html;
}

/** Table of contents from an array of section headings. */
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

/** Closing CTA band used on every non-home page. */
function ctaBand(lang, content) {
  const c = content.common;
  return `    <section class="cta-band">
      <div class="container cta-inner">
        <h2>${esc(c.freeEval)}</h2>
        <p>${esc(content.form.sub)}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="${routePath('home', lang)}#evaluation">${esc(c.freeEval)}</a>
          <a class="btn btn-outline" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">${esc(c.whatsapp)}</a>
        </div>
      </div>
    </section>`;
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

export function renderForm(lang, content, id = 'evaluation') {
  const f = content.form;
  const catOpts = f.options.category
    .map((o, i) => `<option value="${i === 0 ? '' : esc(o)}"${i === 0 ? ' disabled selected' : ''}>${esc(o)}</option>`)
    .join('\n              ');
  const cityOpts = f.options.city
    .map((o, i) => `<option value="${i === 0 ? '' : esc(o)}"${i === 0 ? ' selected' : ''}>${esc(o)}</option>`)
    .join('\n              ');

  const turnstile = SITE.turnstileSiteKey
    ? `          <div class="field">
            <div class="cf-turnstile" data-sitekey="${SITE.turnstileSiteKey}" data-theme="light"></div>
          </div>
`
    : '          <!-- Turnstile hook: set SITE.turnstileSiteKey in src/site.config.mjs to enable -->\n';

  return `    <section class="section section-form" id="${esc(id)}">
      <div class="container form-grid">
        <div class="form-intro">
          <h2>${esc(f.heading)}</h2>
          <p class="lead">${esc(f.sub)}</p>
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
          <form id="inquiry-form" novalidate
                data-endpoint="/api/inquiry"
                data-lang="${lang}"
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
                        placeholder="${esc(f.placeholders.inquiry)}" aria-describedby="e-inquiry"></textarea>
              <p class="field-error" id="e-inquiry" hidden></p>
            </div>

            <!-- Honeypot: hidden from humans, catches automated submissions -->
            <div class="hp" aria-hidden="true">
              <label for="f-website">${esc(f.honeypot)}</label>
              <input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off">
            </div>

            <div class="field field-consent">
              <label class="checkbox">
                <input id="f-consent" name="consent" type="checkbox" required aria-describedby="e-consent">
                <span>${esc(f.consent)} <span class="req" aria-hidden="true">*</span></span>
              </label>
              <p class="field-error" id="e-consent" hidden></p>
            </div>

${turnstile}            <button class="btn btn-primary btn-block" type="submit" id="f-submit">
              <span class="btn-label">${esc(f.submit)}</span>
              <span class="spinner" aria-hidden="true"></span>
            </button>

            <p class="form-note">${esc(f.privacyNote)}</p>

            <div class="form-status" id="form-status" role="status" aria-live="polite" hidden></div>
          </form>
        </div>
      </div>
    </section>`;
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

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

  const cityCards = h.cities.items
    .map((it) => {
      const link = it.slug
        ? `<a class="card-link" href="${routePath(it.slug, lang)}">${esc(c.readMore)}<span class="arrow" aria-hidden="true">→</span></a>`
        : '';
      return `          <article class="card city-card">
            <h3>${esc(it.name)}</h3>
            <p class="city-blurb">${esc(it.blurb)}</p>
            <dl class="city-meta">
              <div><dt>${esc(L.cityStrengths)}</dt><dd>${esc(it.strength)}</dd></div>
              <div><dt>${esc(L.cityInternational)}</dt><dd>${esc(it.intl)}</dd></div>
              <div><dt>${esc(L.cityAccreditation)}</dt><dd>${esc(it.cert)}</dd></div>
            </dl>
            ${link}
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

  return `    <section class="hero">
      <div class="container hero-inner">
        <p class="eyebrow">${esc(h.hero.eyebrow)}</p>
        <h1>${esc(h.hero.h1)}</h1>
        <p class="hero-lead">${esc(h.hero.lead)}</p>
        <div class="btn-row">
          <a class="btn btn-primary btn-lg" href="#evaluation">${esc(h.hero.primary)}</a>
          <a class="btn btn-outline btn-lg" href="#process">${esc(h.hero.secondary)}</a>
        </div>
        <p class="hero-note">${esc(h.hero.note)}</p>

        <ul class="trust-bar" aria-label="Key facts">
          <li><strong>${esc(content.trust.hospitals)}</strong></li>
          <li><strong>${esc(content.trust.response)}</strong></li>
          <li><strong>${esc(content.trust.prep)}</strong></li>
          <li><strong>${esc(content.trust.billing)}</strong></li>
        </ul>
      </div>
    </section>

    <section class="section" id="services">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.tabs.heading)}</h2>
          <p class="lead">${esc(h.tabs.sub)}</p>
        </header>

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
          <p class="lead">${esc(h.cities.sub)}</p>
        </header>
        <div class="card-grid card-grid-3">
${cityCards}
        </div>
        <p class="callout">${esc(h.cities.note)}</p>
      </div>
    </section>

    <section class="section" id="process">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.process.heading)}</h2>
          <p class="lead">${esc(h.process.sub)}</p>
        </header>
        <ol class="timeline">
${steps}
        </ol>
      </div>
    </section>

    <section class="section section-alt" id="pricing">
      <div class="container">
        <header class="section-head">
          <h2>${esc(h.pricing.heading)}</h2>
          <p class="lead">${esc(h.pricing.sub)}</p>
        </header>
        ${table(h.pricing.table)}
        <h3 class="compare-heading">${esc(h.pricing.compare.caption)}</h3>
        ${table(h.pricing.compare, 'data-table compare-table')}
        <p class="callout">${esc(h.pricing.compare.note)}</p>
        <p class="section-foot"><a class="card-link" href="${routePath('guide-costs', lang)}">${esc(c.readMore)}<span class="arrow" aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container narrow">
        <header class="section-head">
          <h2>${esc(h.faq.heading)}</h2>
          <p class="lead">${esc(h.faq.sub)}</p>
        </header>
        ${faqBlock(h.faq.items)}
      </div>
    </section>

${renderForm(lang, content)}
`;
}

/* ------------------------------------------------------------------ */
/* Guide pages                                                         */
/* ------------------------------------------------------------------ */

export function renderGuide(lang, content, key) {
  const g = content.guides[key];
  const c = content.common;

  const sections = g.sections.map(renderSection).join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(g.eyebrow)}</p>
          <h1>${esc(g.h1)}</h1>
          <p class="hero-lead">${esc(g.lead)}</p>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(SITE.lastmodHuman)}</time></p>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
${renderToc(g.sections, c.onThisPage)}
${sections}
          </div>
        </div>
      </div>

      <section class="section section-alt">
        <div class="container narrow">
          <h2>${esc(h_faqTitle(content))}</h2>
          ${faqBlock(g.faq)}
${relatedLinks(lang, content, g.related)}
        </div>
      </section>
    </article>
${ctaBand(lang, content)}
`;
}

function h_faqTitle(content) {
  return content.home.faq.heading;
}

/* ------------------------------------------------------------------ */
/* City pages                                                          */
/* ------------------------------------------------------------------ */

export function renderCity(lang, content, key) {
  const city = content.cities[key];
  const c = content.common;
  const L = UI_LABELS[lang];

  const stats = city.stats
    .map((s) => `            <li><strong>${esc(s.v)}</strong><span>${esc(s.k)}</span></li>`)
    .join('\n');

  const hospitals = city.hospitals.items
    .map(
      (h) => `            <article class="card hospital-card">
              <h3>${esc(h.name)}</h3>
              <p class="hospital-type">${esc(h.type)}</p>
              <dl class="hospital-meta">
                <div><dt>${esc(L.strengths)}</dt><dd>${esc(h.strength)}</dd></div>
                <div><dt>${esc(L.international)}</dt><dd>${esc(h.intl)}</dd></div>
                <div><dt>${esc(L.accreditation)}</dt><dd>${esc(h.cert)}</dd></div>
              </dl>
            </article>`
    )
    .join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(city.eyebrow)}</p>
          <h1>${esc(city.h1)}</h1>
          <p class="hero-lead">${esc(city.lead)}</p>
          <ul class="stat-row">
${stats}
          </ul>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
            <section class="prose-section" id="${esc(slugify(city.strengths.h2))}">
              <h2>${esc(city.strengths.h2)}</h2>
              ${bullets(city.strengths.ul)}
            </section>

            <section class="prose-section" id="${esc(slugify(city.hospitals.h2))}">
              <h2>${esc(city.hospitals.h2)}</h2>
              <p class="callout">${esc(city.hospitals.note)}</p>
              <div class="card-grid">
${hospitals}
              </div>
            </section>

            <section class="prose-section" id="${esc(slugify(city.practical.h2))}">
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
/* Independence & pricing                                              */
/* ------------------------------------------------------------------ */

export function renderIndependence(lang, content) {
  const p = content.independence;
  const c = content.common;
  const sections = p.sections.map(renderSection).join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(p.eyebrow)}</p>
          <h1>${esc(p.h1)}</h1>
          <p class="hero-lead">${esc(p.lead)}</p>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(SITE.lastmodHuman)}</time></p>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
${renderToc(p.sections, c.onThisPage)}
${sections}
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

  const pillars = a.pillars.items
    .map(
      (it) => `            <article class="card">
              <h3>${esc(it.title)}</h3>
              <p>${esc(it.desc)}</p>
            </article>`
    )
    .join('\n');

  const stats = a.stats
    .map((s) => `            <li><strong>${esc(s.v)}</strong><span>${esc(s.k)}</span></li>`)
    .join('\n');

  const vmv = a.vmv.items
    .map((it) => {
      const values = it.values
        ? `\n              <ul class="value-list">\n${it.values
            .map((v) => `                <li>${esc(v)}</li>`)
            .join('\n')}\n              </ul>`
        : '';
      return `            <article class="card">
              <p class="card-kicker">${esc(it.label)}</p>
              <h3>${esc(it.title)}</h3>
              ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}${values}
            </article>`;
    })
    .join('\n');

  const list = (items) => items.map((i) => `                <li>${esc(i)}</li>`).join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(a.eyebrow)}</p>
          <h1>${esc(a.h1)}</h1>
          <p class="hero-lead">${esc(a.lead)}</p>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
            <section class="prose-section" id="${esc(slugify(a.story.h2))}">
              <h2>${esc(a.story.h2)}</h2>
              ${paragraphs(a.story.p, 'prose-p')}
            </section>
          </div>
        </div>
      </div>

      <section class="section section-alt" id="commitments">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.pillars.h2)}</h2>
            <p class="lead">${esc(a.pillars.sub)}</p>
          </header>
          <div class="card-grid card-grid-3">
${pillars}
          </div>
          <ul class="stat-row">
${stats}
          </ul>
        </div>
      </section>

      <section class="section" id="vision">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.vmv.h2)}</h2>
            <p class="lead">${esc(a.vmv.sub)}</p>
          </header>
          <div class="card-grid card-grid-3">
${vmv}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="scope">
        <div class="container">
          <header class="section-head">
            <h2>${esc(a.scope.h2)}</h2>
          </header>
          <div class="dual-grid">
            <div class="card dual-card">
              <h3>${esc(a.scope.doTitle)}</h3>
              <ul>
${list(a.scope.doList)}
              </ul>
            </div>
            <div class="card dual-card dual-card-restricted">
              <h3>${esc(a.scope.dontTitle)}</h3>
              <ul>
${list(a.scope.dontList)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container narrow">
          <h2>${esc(content.home.faq.heading)}</h2>
          ${faqBlock(a.faq)}
${relatedLinks(lang, content, a.related)}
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
  const c = content.common;

  const channelValue = (key) => {
    if (key === 'email') {
      return `<a class="channel-value" href="mailto:${SITE.email}">${SITE.email}</a>`;
    }
    if (key === 'whatsapp') {
      return `<a class="channel-value" href="${waHref(content)}" rel="noopener noreferrer" target="_blank">WhatsApp ${SITE.whatsappDisplay}</a>`;
    }
    return `<a class="channel-value" href="#contact-form">${esc(c.freeEval)}</a>`;
  };

  const channels = k.channels.items
    .map(
      (it) => `            <article class="card channel-card">
              <h3>${esc(it.title)}</h3>
              ${channelValue(it.key)}
              <p>${esc(it.desc)}</p>
            </article>`
    )
    .join('\n');

  const desks = k.desks.items
    .map((d) => {
      const link = d.slug
        ? `\n              <a class="card-link" href="${routePath(d.slug, lang)}">${esc(c.readMore)}<span class="arrow" aria-hidden="true">→</span></a>`
        : '';
      return `            <article class="card">
              <h3>${esc(d.name)}</h3>
              <dl class="desk-meta">
                <div><dt>${esc(k.deskLabels.coverage)}</dt><dd>${esc(d.coverage)}</dd></div>
                <div><dt>${esc(k.deskLabels.languages)}</dt><dd>${esc(d.langs)}</dd></div>
              </dl>${link}
            </article>`;
    })
    .join('\n');

  return `    <article class="page">
      <header class="page-hero">
        <div class="container narrow">
          <p class="eyebrow">${esc(k.eyebrow)}</p>
          <h1>${esc(k.h1)}</h1>
          <p class="hero-lead">${esc(k.lead)}</p>
        </div>
      </header>

      <section class="section" id="channels">
        <div class="container">
          <header class="section-head">
            <h2>${esc(k.channels.h2)}</h2>
            <p class="lead">${esc(k.channels.sub)}</p>
          </header>
          <div class="card-grid card-grid-3">
${channels}
          </div>
        </div>
      </section>

      <section class="section section-alt" id="desks">
        <div class="container">
          <header class="section-head">
            <h2>${esc(k.desks.h2)}</h2>
            <p class="lead">${esc(k.desks.sub)}</p>
          </header>
          <div class="card-grid card-grid-3">
${desks}
          </div>
          <p class="callout">${esc(k.desks.note)}</p>
        </div>
      </section>

      <section class="section" id="prepare">
        <div class="container narrow">
          <header class="section-head">
            <h2>${esc(k.prepare.h2)}</h2>
            <p class="lead">${esc(k.prepare.sub)}</p>
          </header>
          ${bullets(k.prepare.ul)}
          <p class="callout">${esc(k.prepare.note)}</p>

          <h2 class="section-subhead">${esc(k.hours.h2)}</h2>
          ${table(k.hours.table)}
          <p class="callout">${esc(k.scopeNote)}</p>
        </div>
      </section>

${renderForm(lang, content, 'contact-form')}
    </article>
`;
}

/* ------------------------------------------------------------------ */
/* Legal pages                                                         */
/* ------------------------------------------------------------------ */

export function renderLegal(lang, content, key) {
  const p = content.legal[key];
  const c = content.common;
  const sections = p.sections.map(renderSection).join('\n');

  return `    <article class="page">
      <header class="page-hero page-hero-legal">
        <div class="container narrow">
          <h1>${esc(p.h1)}</h1>
          <p class="hero-lead">${esc(p.lead)}</p>
          <p class="page-meta">${esc(c.lastUpdated)}: <time datetime="${esc(SITE.lastmod)}">${esc(SITE.lastmodHuman)}</time></p>
        </div>
      </header>

      <div class="container page-body">
        <div class="page-layout">
          <div class="page-main">
${renderToc(p.sections, c.onThisPage)}
${sections}
            <section class="prose-section" id="contact">
              <h2>${esc(content.footer.colContact)}</h2>
              <p><a href="mailto:${SITE.email}">${SITE.email}</a> · <a href="${waHref(content)}" rel="noopener noreferrer" target="_blank">WhatsApp ${SITE.whatsappDisplay}</a></p>
            </section>
          </div>
        </div>
      </div>
    </article>
`;
}
