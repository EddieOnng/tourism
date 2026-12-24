/**
 * Visual slot renderer.
 *
 * One component for both states:
 *   - Placeholder (no authorised photo yet): #EBF3F0 mint-mist frame, thin
 *     hairline border and a minimal abstract line motif. `role="img"` +
 *     `aria-label` carries the exact trilingual alt text, and the small corner
 *     badge states honestly that this is a reserved visual slot.
 *   - Published photo: <picture> with AVIF + WebP <source> and a fallback
 *     <img> with `loading="lazy"`, `decoding="async"`, intrinsic `width` and
 *     `height`, plus the same trilingual `alt` and `<figcaption>`.
 *
 * Both states share `.media-slot__frame` with a fixed CSS aspect-ratio, so
 * dropping in a real photograph never changes layout or CLS.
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
  let body = '';

  if (art === 'workbench') {
    body = `
      <path d="M120 432H840M120 432V456H840V432" />
      <rect x="430" y="250" width="210" height="140" rx="6" />
      <path d="M412 412H658L672 432H398L412 412Z" />
      <path d="M462 350H608M462 368H568" />
      <rect x="220" y="356" width="150" height="76" rx="4" />
      <path d="M236 356V340H352V356" />
      <path d="M248 382H342M248 400H314" />
      <rect x="690" y="372" width="96" height="60" rx="4" />
      <path d="M704 392H772M704 408H752" />
      <path d="M150 160H810M150 192H700" opacity=".45" />`;
  } else if (art === 'flow') {
    body = `
      <path d="M150 300H810" />
      <circle cx="210" cy="300" r="26" />
      <circle cx="390" cy="300" r="26" />
      <circle cx="570" cy="300" r="26" />
      <circle cx="750" cy="300" r="26" />
      <path d="M210 300L210 330M390 300L390 330M570 300L570 330M750 300L750 330" />
      <path d="M172 360H248M352 360H428M532 360H608M712 360H788" />
      <rect x="150" y="200" width="660" height="1" opacity=".45" />
      <rect x="150" y="400" width="660" height="1" opacity=".45" />`;
  } else if (art === 'cover') {
    body = `
      <rect x="276" y="164" width="260" height="290" rx="6" />
      <path d="M318 236H494M318 268H470M318 300H440" />
      <path d="M480 412C560 412 560 296 640 296C700 296 700 222 760 222" />
      <circle cx="276" cy="412" r="12" />
      <circle cx="760" cy="222" r="12" />
      <rect x="560" y="356" width="150" height="98" rx="6" opacity=".55" />`;
  } else {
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
    body = skyline[art] || skyline['skyline-1'];
  }

  return `${head}${body}</svg>`;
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
  const caption = spec.caption[lang] || spec.caption.en;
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

  return `<figure class="${cls}" data-media-slot="${esc(slotId)}" data-ratio="${esc(spec.ratioLabel)}">
      <div class="media-slot__frame"${frameAttrs}>
        ${frameInner}
      </div>
      <figcaption class="media-slot__caption">${esc(caption)}</figcaption>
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
