/**
 * Error / maintenance pages.
 * These are single-language-agnostic files that carry all three translations
 * and switch on `navigator.language`, with English as the default.
 */
import { SITE, LANGS, LANG_META, routePath } from '../site.config.mjs';
import { esc } from './html.mjs';

const waHref = (content) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(content.common.whatsappMsg)}`;

function head(title, description) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="${SITE.themeColor}">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <script>
  (function () {
    var supported = ${JSON.stringify(LANGS)};
    var lang = 'en';
    try {
      var saved = localStorage.getItem('cmn_lang');
      if (saved && supported.indexOf(saved) !== -1) lang = saved;
      else {
        var nav = (navigator.language || 'en').toLowerCase();
        if (nav.indexOf('zh') === 0) lang = 'zh';
        else if (nav.indexOf('es') === 0) lang = 'es';
      }
    } catch (e) {}
    document.documentElement.setAttribute('data-lang', lang);
    document.addEventListener('DOMContentLoaded', function () {
      document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
      var blocks = document.querySelectorAll('[data-lang-block]');
      for (var i = 0; i < blocks.length; i++) {
        blocks[i].hidden = blocks[i].getAttribute('data-lang-block') !== lang;
      }
      var btns = document.querySelectorAll('[data-set-lang]');
      for (var j = 0; j < btns.length; j++) {
        var on = btns[j].getAttribute('data-set-lang') === lang;
        btns[j].classList.toggle('is-active', on);
        if (on) btns[j].setAttribute('aria-current', 'true');
        else btns[j].removeAttribute('aria-current');
      }
    });
  })();
  </script>
</head>
<body class="error-page">
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="${SITE.name}">
        <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <rect width="32" height="32" rx="8" fill="${SITE.brand.primary}"/>
          <path d="M16 7v18M7 16h18" stroke="${SITE.brand.accent}" stroke-width="3.2" stroke-linecap="round"/>
        </svg>
        <span class="brand-text">${SITE.name}</span>
      </a>
      <div class="lang-switch" role="group" aria-label="Language">
${LANGS.map(
  (l) =>
    `        <button type="button" class="lang-link" data-set-lang="${l}" lang="${LANG_META[l].htmlLang}">${LANG_META[l].short}</button>`
).join('\n')}
      </div>
    </div>
  </header>
`;
}

/**
 * @param {'notFound'|'serverError'|'forbidden'|'maintenance'} kind
 * @param {object} contents  map of lang -> content object
 */
export function renderError(kind, contents) {
  const langs = LANGS;

  // One <h1> / one lead for the whole document; JS swaps the text per language.
  const attr = (getter) =>
    langs.map((l) => ` data-${l}="${esc(getter(contents[l]))}"`).join('');

  const code = contents.en.errors[kind].code || '';

  const blocks = langs
    .map((l) => {
      const c = contents[l];
      const e = c.errors[kind];
      const cta = [];
      if (e.home) {
        cta.push(
          `<a class="btn btn-primary" href="${routePath('home', l)}">${esc(e.home)}</a>`
        );
      }
      if (e.contact) {
        cta.push(
          `<a class="btn btn-outline" href="${waHref(c)}" rel="noopener noreferrer" target="_blank">${esc(e.contact)}</a>`
        );
      }
      if (e.email) {
        cta.push(
          `<a class="btn btn-outline" href="mailto:${SITE.email}">${esc(e.email)}</a>`
        );
      }
      if (e.whatsapp) {
        cta.push(
          `<a class="btn btn-outline" href="${waHref(c)}" rel="noopener noreferrer" target="_blank">${esc(e.whatsapp)}</a>`
        );
      }

      const guideLinks = e.guideLinks
        ? `<div class="error-guides">
        <h2>${esc(e.guides)}</h2>
        <ul>
${e.guideLinks
  .map(
    (g) =>
      `          <li><a href="${routePath(g.key, l)}">${esc(g.label)}</a></li>`
  )
  .join('\n')}
        </ul>
      </div>`
        : '';

      return `    <div data-lang-block="${l}" lang="${LANG_META[l].htmlLang}"${l === 'en' ? '' : ' hidden'}>
      <div class="btn-row">
        ${cta.join('\n        ')}
      </div>
      ${guideLinks}
    </div>`;
    })
    .join('\n');

  const en = contents.en.errors[kind];
  const title = `${en.title} | ${SITE.name}`;
  const description = en.body;

  return `${head(title, description)}
  <main id="main">
    <section class="error-hero">
      <div class="container narrow">
        <p class="error-code" id="err-code"${attr((c) => c.errors[kind].code || '')}>${esc(code)}</p>
        <h1 id="err-h1"${attr((c) => c.errors[kind].h1)}>${esc(en.h1)}</h1>
        <p class="lead" id="err-body"${attr((c) => c.errors[kind].body)}>${esc(en.body)}</p>
${blocks}
        <p class="error-foot" id="err-foot"${attr((c) => c.common.emergencyNote)}>${esc(contents.en.common.emergencyNote)}</p>
      </div>
    </section>
  </main>

  <footer class="site-footer site-footer-min">
    <div class="container">
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} ${SITE.name}.</p>
        <p class="footer-note">${esc(contents.en.common.notMedicalAdvice)}</p>
      </div>
    </div>
  </footer>
  <script>
  (function () {
    var lang = document.documentElement.getAttribute('data-lang') || 'en';
    ['err-code', 'err-h1', 'err-body', 'err-foot'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var v = el.getAttribute('data-' + lang);
      if (v) el.textContent = v;
    });
    var h1 = document.getElementById('err-h1');
    if (h1) document.title = h1.textContent + ' | ${SITE.name}';
  })();
  </script>
</body>
</html>
`;
}
