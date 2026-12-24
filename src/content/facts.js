/**
 * SinoMedDesk — single source of truth for commercial & service facts.
 *
 * Every number the site repeats across pages — the pre-review fee range, the
 * first written triage window, the hospital pre-review turnaround and the list
 * of coordination-hub cities — lives here ONCE. Pages either render the
 * derived strings below or carry ordinary copy that `normalizeContent()` (run
 * by build.mjs on every language bundle) rewrites into the canonical wording.
 *
 * To change a value, edit FACTS and rebuild: every page, meta description,
 * JSON-LD string, sitemap/llms entry and case note follows automatically.
 * The long-form legal wording stays authoritative in /legal/terms/ and the
 * costs guide; other pages only summarise or link back to them.
 */
import { CITY_HUB } from './cities-data.js';

export const FACTS = {
  // Medical record translation + written hospital pre-review fee (USD).
  preReview: { min: 99, max: 299, currency: 'USD' },
  // Human written triage after a case is submitted (hours).
  triage: { minHours: 2, maxHours: 12 },
  // Hospital pre-review turnaround once records are complete (business days).
  preReviewTurnaround: { minDays: 3, maxDays: 5 },
  // Editorial order of the five coordination hubs (first five entries of CITY_HUB).
  hubCityIds: CITY_HUB.slice(0, 5).map((c) => c.id),
  // All gateway cities covered by the directory.
  gatewayCityIds: CITY_HUB.map((c) => c.id),
  // Fee boundaries: the only place where these three rules are stated in short form.
  refund: {
    preReview: 'full refund only when no written hospital response is obtained; non-refundable once responses are delivered',
    coordination: 'full refund before arrival day; pro-rata if a written commitment is not delivered',
    medical: 'governed by the hospital’s own policy'
  }
};

const NUM = FACTS.preReview;
const T = FACTS.triage;
const P = FACTS.preReviewTurnaround;

/** Canonical display strings, derived from FACTS — never edit by hand. */
export const FACT_TEXT = {
  en: {
    feeRange: `US$${NUM.min}–US$${NUM.max}`,
    triage: `${T.minHours}–${T.maxHours} hours`,
    triageShort: `${T.minHours}–${T.maxHours}h`,
    preReview: `${P.minDays}–${P.maxDays} business days`,
    deskHours: 'Mon–Sat, 09:00–19:00 (UTC+8)'
  },
  zh: {
    feeRange: `US$${NUM.min}–US$${NUM.max}`,
    triage: `${T.minHours}–${T.maxHours} 小时`,
    triageShort: `${T.minHours}–${T.maxHours}h`,
    preReview: `${P.minDays}–${P.maxDays} 个工作日`,
    deskHours: '周一至周六 09:00–19:00（UTC+8）'
  },
  es: {
    feeRange: `US$${NUM.min}–US$${NUM.max}`,
    triage: `${T.minHours}–${T.maxHours} horas`,
    triageShort: `${T.minHours}–${T.maxHours} h`,
    preReview: `${P.minDays}–${P.maxDays} días hábiles`,
    deskHours: 'Lun–Sáb, 09:00–19:00 (UTC+8)'
  }
};

/**
 * Coordination hubs in editorial order, with the optional city-guide route.
 * Names are localised here so the footer, home cards and contact page all read
 * from the same list.
 */
export const HUB_CITIES = FACTS.hubCityIds.map((id) => {
  const c = CITY_HUB.find((x) => x.id === id);
  return { id, guide: (c && c.guide) || null };
});

export const HUB_NAMES = {
  shanghai: { en: 'Shanghai', zh: '上海', es: 'Shanghái' },
  beijing: { en: 'Beijing', zh: '北京', es: 'Pekín' },
  guangzhou: { en: 'Guangzhou', zh: '广州', es: 'Cantón' },
  shenzhen: { en: 'Shenzhen', zh: '深圳', es: 'Shenzhen' },
  chengdu: { en: 'Chengdu', zh: '成都', es: 'Chengdú' }
};

/** Name of a hub city for a language, falling back to the id. */
export function hubName(id, lang) {
  const row = HUB_NAMES[id];
  return (row && (row[lang] || row.en)) || id;
}

const SEP = '[\\s]?[–\\-—~][\\s]?';

/**
 * Rewrite every known variant of the governed facts inside a single string
 * into the canonical wording for `lang`.
 *
 *  - pre-review fee: any USD range under US$500 in a "pre-review / translation"
 *    context, or standing alone as a cell value, becomes `US$99–US$299`.
 *  - triage window: any hour range under 48h becomes `2–12 hours` (or the
 *    short `2–12h` form where the original used `h`).
 *  - pre-review turnaround: any "business days" range becomes `3–5 business days`.
 *
 * The rules are number-agnostic within those bounds, so changing FACTS still
 * rewrites the older literals left in editorial copy.
 */
export function localizeFacts(text, lang) {
  if (typeof text !== 'string' || !text) return text;
  const t = FACT_TEXT[lang] || FACT_TEXT.en;
  let s = text;

  // --- fee range -----------------------------------------------------------
  const feeRe = /(?:US\$|\$)\s?(\d[\d,]*)\s?[–\-—~]\s?(?:US\$|\$)?\s?(\d[\d,]*)/g;
  s = s.replace(feeRe, (m, a, b, offset, whole) => {
    const av = Number(a.replace(/,/g, ''));
    const bv = Number(b.replace(/,/g, ''));
    if (!(av < 500 && bv < 500)) return m;
    const tight = whole.trim(); // exact cell value?
    const ctx = whole.slice(Math.max(0, offset - 80), offset + m.length + 80);
    const contextual =
      /pre-?\s?review|translation|pre-?\s?payment|预审|翻译|revisi[oó]n previa|traducci[oó]n/i.test(ctx);
    if (tight === m || tight.startsWith(m) || contextual) return t.feeRange;
    return m;
  });

  // --- first written triage window ----------------------------------------
  // Long forms first, then the compact "h" form.
  s = s.replace(new RegExp(`\\b(\\d{1,2})${SEP}(\\d{1,2})\\s*(hours?|hrs?)\\b`, 'gi'), (m, a, b) =>
    Number(a) < 48 && Number(b) < 48 ? t.triage : m
  );
  s = s.replace(new RegExp(`(\\d{1,2})${SEP}(\\d{1,2})\\s*小时`, 'g'), (m, a, b) =>
    Number(a) < 48 && Number(b) < 48 ? t.triage : m
  );
  s = s.replace(new RegExp(`\\b(\\d{1,2})${SEP}(\\d{1,2})\\s*horas\\b`, 'gi'), (m, a, b) =>
    Number(a) < 48 && Number(b) < 48 ? t.triage : m
  );
  s = s.replace(new RegExp(`\\b(\\d{1,2})${SEP}(\\d{1,2})\\s*h\\b`, 'gi'), (m, a, b) =>
    Number(a) < 48 && Number(b) < 48 ? t.triageShort : m
  );
  // Compact "Nh" directly followed by CJK text (no ASCII word boundary there).
  s = s.replace(new RegExp(`(\\d{1,2})${SEP}(\\d{1,2})\\s*h(?=[\\u4e00-\\u9fff])`, 'g'), (m, a, b) =>
    Number(a) < 48 && Number(b) < 48 ? t.triageShort : m
  );

  // --- hospital pre-review turnaround -------------------------------------
  s = s.replace(new RegExp(`\\b(\\d)\\s*[–\\-—~]\\s*(\\d)\\s*business days\\b`, 'gi'), t.preReview);
  s = s.replace(/(\d)\s*[–\-—~]\s*(\d)\s*个工作日/g, t.preReview);
  s = s.replace(new RegExp(`\\b(\\d)\\s*[–\\-—~]\\s*(\\d)\\s*d[ií]as h[aá]biles\\b`, 'gi'), t.preReview);

  return s;
}

/** Deep-clone a content bundle with `localizeFacts` applied to every string. */
export function normalizeContent(content, lang) {
  const walk = (v) => {
    if (typeof v === 'string') return localizeFacts(v, lang);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const out = {};
      for (const k of Object.keys(v)) out[k] = walk(v[k]);
      return out;
    }
    return v;
  };
  return walk(content);
}

/**
 * Guardrail used by the build: the editorial city lists in each language must
 * follow the hub order defined in CITY_HUB (first five entries).
 */
export function assertCityAlignment(content, lang) {
  const homeItems = (((content.home || {}).cities || {}).items) || [];
  const contactItems = (((content.contact || {}).cities || {}).items) || [];
  const norm = (it) =>
    String(it.slug || it.consult || it.city || it.key || '').replace(/^city-/, '');
  const homeIds = homeItems.map(norm);
  const contactIds = contactItems.map(norm);
  if (homeIds.join(',') !== FACTS.hubCityIds.join(',')) {
    throw new Error(`[${lang}] home.cities.items out of sync with CITY_HUB hubs: ${homeIds.join(',')}`);
  }
  if (contactIds.join(',') !== FACTS.hubCityIds.join(',')) {
    throw new Error(`[${lang}] contact.cities.items out of sync with CITY_HUB hubs: ${contactIds.join(',')}`);
  }
  return true;
}
