/**
 * SinoMedDesk — visual slots, single source of truth.
 *
 * Only the ten gateway-city slots remain: a 21:9 architectural skyline /
 * arrival-hub thumbnail on each /cities/ card and on its city guide hero.
 * The home page, /treatments/ and /guides/ carry no image slots.
 *
 * Images are auxiliary anchors only. No stock photography (no posed smiling
 * doctors, staged handshakes or hospital beds), no identifiable patient faces,
 * no unlicensed clinician portraits and no hospital-brand close-ups. Captions
 * are intentionally absent — the city name next to each image is the label,
 * and the trilingual `alt` carries the accessible description.
 *
 * To publish an authorised photograph, fill `avif`, `webp` and `src` for the
 * slot with hashed filenames under `public/assets/img/` (e.g.
 * `/assets/img/city-shanghai-2026.avif`). `mediaSlot()` then emits a <picture>
 * with AVIF + WebP sources and a fallback <img>, all lazy-loaded with fixed
 * intrinsic dimensions. The enclosing `.media-slot__frame` keeps the exact same
 * aspect ratio in both states, so no HTML, CSS or layout change is required.
 * Use unique hashed names because `/assets/*` is served immutable.
 */
import { CITY_HUB } from './cities-data.js';

/** Shared placeholder badge text (only shown while a slot has no photo). */
export const MEDIA_BADGE = {
  en: 'Visual slot',
  zh: '图片位',
  es: 'Espacio visual'
};

/** Unified size modifier classes, applied by mediaSlot() from each spec. */
export const MEDIA_SIZE_CLASSES = ['media-compact', 'media-thumb', 'media-thumb--card'];

/** City-specific architectural / arrival-hub scenes. Empty architecture only. */
const CITY_SCENES = {
  shanghai: {
    en: "Empty architectural view of Shanghai's Pudong skyline",
    zh: '上海陆家嘴城市天际线建筑空镜',
    es: 'Vista arquitectónica sin personas del horizonte de Pudong en Shanghái'
  },
  beijing: {
    en: "Empty architectural view of Beijing's civic skyline and arrival boulevard",
    zh: '北京城市天际线与抵达大道建筑空镜',
    es: 'Vista arquitectónica sin personas del horizonte cívico de Pekín y su avenida de llegada'
  },
  guangzhou: {
    en: "Empty architectural view of Guangzhou's Pearl River skyline and transit hub",
    zh: '广州珠江沿岸天际线与交通枢纽空镜',
    es: 'Vista arquitectónica sin personas del río Perla y el nodo de transporte de Cantón'
  },
  shenzhen: {
    en: "Empty architectural view of Shenzhen's Greater Bay Area waterfront skyline",
    zh: '深圳大湾区滨海天际线建筑空镜',
    es: 'Vista arquitectónica sin personas del frente marítimo de Shenzhen'
  },
  chengdu: {
    en: "Empty architectural view of Chengdu's city district and airport terminal",
    zh: '成都现代城区与机场航站楼建筑空镜',
    es: 'Vista arquitectónica sin personas del distrito urbano y la terminal de Chengdú'
  },
  hangzhou: {
    en: "Empty architectural view of Hangzhou's Qiantang River waterfront",
    zh: '杭州钱塘江两岸现代建筑空镜',
    es: 'Vista arquitectónica sin personas de la ribera del río Qiantang en Hangzhou'
  },
  chongqing: {
    en: "Empty architectural view of Chongqing's layered riverside skyline and bridges",
    zh: '重庆层叠滨江天际线与跨江桥梁空镜',
    es: 'Vista arquitectónica sin personas del horizonte fluvial y los puentes de Chongqing'
  },
  wuhan: {
    en: "Empty architectural view of Wuhan's Yangtze riverfront skyline",
    zh: '武汉长江沿岸城市天际线空镜',
    es: 'Vista arquitectónica sin personas de la ribera del Yangtsé en Wuhan'
  },
  nanjing: {
    en: "Empty architectural view of Nanjing's lower Yangtze riverfront district",
    zh: '南京长江下游滨江城区建筑空镜',
    es: 'Vista arquitectónica sin personas de la ribera del bajo Yangtsé en Nankín'
  },
  xian: {
    en: "Empty architectural view of Xi'an's northern district and airport terminal",
    zh: '西安北部城区与机场航站楼建筑空镜',
    es: "Vista arquitectónica sin personas del distrito norte y la terminal de Xi'an"
  }
};

/**
 * Slot registry. `ratio` is the CSS aspect-ratio; `width`/`height` are the
 * intrinsic dimensions written onto <img> for zero layout shift. `sizeClass`
 * is the unified size modifier (max width + max height cap). `art` picks a
 * minimal decorative line motif in the placeholder state. `avif`/`webp`/`src`
 * are intentionally empty until authorised photography is supplied.
 */
export const MEDIA = {};

// One 21:9 slot per gateway city, reused by its /cities/ card and its own
// city guide hero; the frame geometry is identical in both places.
CITY_HUB.forEach((hub, index) => {
  const scene = CITY_SCENES[hub.id];
  if (!scene) throw new Error(`Missing visual scene for city: ${hub.id}`);
  MEDIA[`hub-city-${hub.id}`] = {
    ratio: '21 / 9',
    ratioLabel: '21:9',
    sizeClass: 'media-thumb--card',
    width: 960,
    height: 411,
    art: `skyline-${(index % 3) + 1}`,
    avif: '',
    webp: '',
    src: '',
    alt: scene
  };
});

/** Ordered slot ids, convenient for build assertions and QA. */
export const MEDIA_SLOT_KEYS = Object.keys(MEDIA);
