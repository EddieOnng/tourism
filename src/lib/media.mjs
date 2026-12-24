/**
 * Visual slot renderer (gateway-city slots only).
 *
 * One component for both states:
 *   - Placeholder (no authorised photo yet): #EBF3F0 mint-mist frame, thin
 *     hairline border and a minimal abstract skyline motif. `role="img"` +
 *     `aria-label` carries the exact trilingual alt text, and the small corner
 *     badge states honestly that this is a reserved visual slot.
 *   - Published photo: <picture> with AVIF + WebP <source> and a fallback
 *     <img> with `loading="lazy"`, `decoding="async"`, intrinsic `width` and
 *     `height`, plus the same trilingual `alt`.
 *
 * Both states share `.media-slot__frame` with a fixed CSS aspect-ratio, so
 * dropping in a real photograph never changes layout or CLS. No caption is
 * rendered: the city name beside the image is the label.
 */
import { esc } from './html.mjs';
import { MEDIA, MEDIA_BADGE } from '../content/media.js';

const RATIO_CLASS = {
  '21 / 9': 'media-slot--strip',
  '16 / 9': 'media-slot--video',
  '16 / 10': 'media-slot--city',
  '4 / 3': 'media-slot--card'
};

/** Minimal decorative line art — no faces, no branding, no stock imagery. */
function placeholderArt(art) {
  const head = '<svg class="media-slot__art" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">';
  // Three subdued skyline / transit-hub variants, rotated across the ten cities.
  const skyline = {
    'skyline-1': `
        <path d="M120 440H840" />
        <path d="M180 440V310H260V440M260 440V220H356V440M356 440V270H440V440M440 440V180H530V440M530 440V290H620V440M620 440V240H710V440M710 440V330H790V440" />
        <path d="M120 496C320 462 620 462 840 496" opacity=".55" />`,
    'skyline-2': `
        <path d="M120 440H840" />
        <path d="M170 440V280H250V440M250 440V190H330V440M330 440V330H430V440M430 440V240H520V440M520 440V160H610V440M610 440V300H700V440M700 440V250H790V440" />
        <path d="M120 500H840" opacity=".45" />
        <path d="M150 440L340 360M620 360L810 440" opacity=".55" />`,
    'skyline-3': `
        <path d="M120 440H840" />
        <path d="M190 440V340H280V440M280 440V210H370V440M370 440V290H450V440M450 440V170H560V440M560 440V260H650V440M650 440V320H760V440" />
        <path d="M120 490C360 470 580 470 840 490" opacity=".55" />
        <path d="M430 170V120M530 170V120" opacity=".45" />`
  };
  return `${head}${skyline[art] || skyline['skyline-1']}</svg>`;
}

/**
 * Render one visual slot.
 * @param {string} slotId key in MEDIA
 * @param {string} lang 'en' | 'zh' | 'es'
 * @param {string} extraClass optional modifier class on <figure>
 */
export function mediaSlot(slotId, lang, extraClass = '') {
  const spec = MEDIA[slotId];
  if (!spec) throw new Error(`Unknown visual slot: ${slotId}`);

  const alt = spec.alt[lang] || spec.alt.en;
  const caption = spec.caption ? (spec.caption[lang] || spec.caption.en) : '';
  const ratioClass = RATIO_CLASS[spec.ratio] || 'media-slot--strip';
  const cls = [...new Set(['media-slot', ratioClass, spec.sizeClass, extraClass].filter(Boolean))].join(' ');
  const hasPhoto = Boolean(spec.src);

  const frameInner = hasPhoto
    ? `<picture>
          ${spec.avif ? `<source type="image/avif" srcset="${esc(spec.avif)}">\n          ` : ''}${spec.webp ? `<source type="image/webp" srcset="${esc(spec.webp)}">\n          ` : ''}<img src="${esc(spec.src)}" alt="${esc(alt)}" width="${spec.width}" height="${spec.height}" loading="lazy" decoding="async">
        </picture>`
    : `${placeholderArt(spec.art)}
        <span class="media-slot__badge" aria-hidden="true">${esc(MEDIA_BADGE[lang] || MEDIA_BADGE.en)} · ${esc(spec.ratioLabel)}</span>`;

  const frameAttrs = hasPhoto ? '' : ` role="img" aria-label="${esc(alt)}"`;
  const captionHtml = caption
    ? `\n      <figcaption class="media-slot__caption">${esc(caption)}</figcaption>`
    : '';

  return `<figure class="${cls}" data-media-slot="${esc(slotId)}" data-ratio="${esc(spec.ratioLabel)}">
      <div class="media-slot__frame"${frameAttrs}>
        ${frameInner}
      </div>${captionHtml}
    </figure>`;
}

/** Build guard: any filled asset path must exist under public/. */
export function assertMediaAssets(publicDir, fs) {
  for (const [slotId, spec] of Object.entries(MEDIA)) {
    for (const key of ['avif', 'webp', 'src']) {
      const value = spec[key];
      if (!value) continue;
      if (!value.startsWith('/assets/')) {
        throw new Error(`[media:${slotId}] ${key} must be a site-relative /assets/ path: ${value}`);
      }
      const filePath = `${publicDir}${value}`;
      if (!fs.existsSync(filePath)) {
        throw new Error(`[media:${slotId}] missing asset file: ${filePath}`);
      }
    }
    if (spec.src && !spec.alt.en && !spec.alt.zh && !spec.alt.es) {
      throw new Error(`[media:${slotId}] published photo needs trilingual alt text`);
    }
  }
}
