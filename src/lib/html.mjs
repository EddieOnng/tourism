/**
 * Small helpers shared by the page renderers.
 */

export function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Render a paragraph array as <p> tags. */
export function paragraphs(list, cls = '') {
  if (!list || !list.length) return '';
  const attr = cls ? ` class="${cls}"` : '';
  return list.map((p) => `<p${attr}>${esc(p)}</p>`).join('\n');
}

/** Render a bullet list. */
export function bullets(list, cls = '') {
  if (!list || !list.length) return '';
  const attr = cls ? ` class="${cls}"` : '';
  return `<ul${attr}>\n${list.map((i) => `  <li>${esc(i)}</li>`).join('\n')}\n</ul>`;
}

/** Render a data table with a caption. */
export function table(t, cls = 'data-table') {
  if (!t) return '';
  const head = t.head
    .map((h) => `<th scope="col">${esc(h)}</th>`)
    .join('');
  const rows = t.rows
    .map(
      (r) =>
        `<tr>${r
          .map((c, i) =>
            i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`
          )
          .join('')}</tr>`
    )
    .join('\n');
  return `<div class="table-wrap">
<table class="${cls}">
  <caption>${esc(t.caption || '')}</caption>
  <thead><tr>${head}</tr></thead>
  <tbody>
${rows}
  </tbody>
</table>
</div>`;
}

/** Render an FAQ accordion and the matching FAQPage JSON-LD. */
export function faqBlock(items, cls = 'faq') {
  if (!items || !items.length) return '';
  const html = items
    .map(
      (it, i) => `  <details class="faq-item"${i === 0 ? ' open' : ''}>
    <summary><span class="faq-q">${esc(it.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary>
    <div class="faq-a">${esc(it.a)}${it.linkHref ? `<a class="faq-link" href="${esc(it.linkHref)}">${esc(it.linkLabel || it.linkHref)}<span class="arrow" aria-hidden="true">→</span></a>` : ''}</div>
  </details>`
    )
    .join('\n');
  return `<div class="${cls}">\n${html}\n</div>`;
}

export function faqSchema(items) {
  if (!items || !items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a }
    }))
  };
}

/** Turn a heading into a URL fragment. */
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);
}

/** JSON-LD script tag. */
export function jsonLd(obj) {
  if (!obj) return '';
  const safe = JSON.stringify(obj).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${safe}</script>`;
}
