/**
 * SinoMedDesk — visual slots, single source of truth.
 *
 * Design stance: low density, high trust. Images are auxiliary anchors only —
 * never a full-screen band or an interruption between long-form paragraphs.
 * Every slot carries a unified size modifier (`media-compact`, `media-thumb`,
 * `media-thumb--card`), a short aspect ratio (21:9, 16:9 or 4:3) and a hard CSS
 * height cap (<= 260px desktop, <= 180px mobile). No stock photography (no
 * posed smiling doctors, staged handshakes or hospital beds), no identifiable
 * patient faces, no unlicensed clinician portraits and no hospital-brand
 * close-ups.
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
    alt: {
      en: "Empty architectural view of Shanghai's Pudong skyline",
      zh: '上海陆家嘴城市天际线建筑空镜',
      es: 'Vista arquitectónica sin personas del horizonte de Pudong en Shanghái'
    },
    caption: {
      en: 'Shanghai · skyline',
      zh: '上海 · 城市天际线',
      es: 'Shanghái · horizonte'
    }
  },
  beijing: {
    alt: {
      en: "Empty architectural view of Beijing's civic skyline and arrival boulevard",
      zh: '北京城市天际线与抵达大道建筑空镜',
      es: 'Vista arquitectónica sin personas del horizonte cívico de Pekín y su avenida de llegada'
    },
    caption: {
      en: 'Beijing · arrival boulevard',
      zh: '北京 · 抵达大道',
      es: 'Pekín · avenida de llegada'
    }
  },
  guangzhou: {
    alt: {
      en: "Empty architectural view of Guangzhou's Pearl River skyline and transit hub",
      zh: '广州珠江沿岸天际线与交通枢纽空镜',
      es: 'Vista arquitectónica sin personas del río Perla y el nodo de transporte de Cantón'
    },
    caption: {
      en: 'Guangzhou · Pearl River',
      zh: '广州 · 珠江沿岸',
      es: 'Cantón · río Perla'
    }
  },
  shenzhen: {
    alt: {
      en: "Empty architectural view of Shenzhen's Greater Bay Area waterfront skyline",
      zh: '深圳大湾区滨海天际线建筑空镜',
      es: 'Vista arquitectónica sin personas del frente marítimo de Shenzhen'
    },
    caption: {
      en: 'Shenzhen · waterfront',
      zh: '深圳 · 滨海天际线',
      es: 'Shenzhen · frente marítimo'
    }
  },
  chengdu: {
    alt: {
      en: "Empty architectural view of Chengdu's city district and airport terminal",
      zh: '成都现代城区与机场航站楼建筑空镜',
      es: 'Vista arquitectónica sin personas del distrito urbano y la terminal de Chengdú'
    },
    caption: {
      en: 'Chengdu · city & airport',
      zh: '成都 · 城区与机场',
      es: 'Chengdú · ciudad y aeropuerto'
    }
  },
  hangzhou: {
    alt: {
      en: "Empty architectural view of Hangzhou's Qiantang River waterfront",
      zh: '杭州钱塘江两岸现代建筑空镜',
      es: 'Vista arquitectónica sin personas de la ribera del río Qiantang en Hangzhou'
    },
    caption: {
      en: 'Hangzhou · Qiantang River',
      zh: '杭州 · 钱塘江岸',
      es: 'Hangzhou · río Qiantang'
    }
  },
  chongqing: {
    alt: {
      en: "Empty architectural view of Chongqing's layered riverside skyline and bridges",
      zh: '重庆层叠滨江天际线与跨江桥梁空镜',
      es: 'Vista arquitectónica sin personas del horizonte fluvial y los puentes de Chongqing'
    },
    caption: {
      en: 'Chongqing · riverside & bridges',
      zh: '重庆 · 滨江与桥梁',
      es: 'Chongqing · río y puentes'
    }
  },
  wuhan: {
    alt: {
      en: "Empty architectural view of Wuhan's Yangtze riverfront skyline",
      zh: '武汉长江沿岸城市天际线空镜',
      es: 'Vista arquitectónica sin personas de la ribera del Yangtsé en Wuhan'
    },
    caption: {
      en: 'Wuhan · Yangtze riverfront',
      zh: '武汉 · 长江沿岸',
      es: 'Wuhan · ribera del Yangtsé'
    }
  },
  nanjing: {
    alt: {
      en: "Empty architectural view of Nanjing's lower Yangtze riverfront district",
      zh: '南京长江下游滨江城区建筑空镜',
      es: 'Vista arquitectónica sin personas de la ribera del bajo Yangtsé en Nankín'
    },
    caption: {
      en: 'Nanjing · lower Yangtze',
      zh: '南京 · 长江下游',
      es: 'Nankín · bajo Yangtsé'
    }
  },
  xian: {
    alt: {
      en: "Empty architectural view of Xi'an's northern district and airport terminal",
      zh: '西安北部城区与机场航站楼建筑空镜',
      es: "Vista arquitectónica sin personas del distrito norte y la terminal de Xi'an"
    },
    caption: {
      en: "Xi'an · city & airport",
      zh: '西安 · 城区与机场',
      es: "Xi'an · ciudad y aeropuerto"
    }
  }
};

/**
 * Slot registry. `ratio` is the CSS aspect-ratio; `width`/`height` are the
 * intrinsic dimensions written onto <img> for zero layout shift. `sizeClass`
 * is the unified size modifier (max width + max height cap). `art` picks a
 * minimal decorative line motif in the placeholder state. `avif`/`webp`/`src`
 * are intentionally empty until authorised photography is supplied.
 */
export const MEDIA = {
  'home-workbench': {
    ratio: '4 / 3',
    ratioLabel: '4:3',
    sizeClass: 'media-compact',
    width: 800,
    height: 600,
    art: 'workbench',
    avif: '',
    webp: '',
    src: '',
    alt: {
      en: 'Quiet coordination desk with folders, a laptop and appointment notes, no people visible',
      zh: '安静的协调工作台，桌面摆放病历文件夹、笔记本电脑与预约记录，画面中无人',
      es: 'Mesa de coordinación tranquila con carpetas, portátil y notas de citas, sin personas visibles'
    },
    caption: {
      en: 'Independent coordination · illustration',
      zh: '独立协调与行前准备示例',
      es: 'Coordinación independiente · ilustración'
    }
  },
  'treatments-flow': {
    ratio: '16 / 9',
    ratioLabel: '16:9',
    sizeClass: 'media-thumb',
    width: 640,
    height: 360,
    art: 'flow',
    avif: '',
    webp: '',
    src: '',
    alt: {
      en: 'Abstract four-stage coordination flow: records, specialist review, hospital options, visit planning',
      zh: '抽象四阶段协调流程：病历整理、专科复核、医院选项、到院规划',
      es: 'Flujo abstracto de cuatro etapas: historial, revisión, opciones hospitalarias y visita'
    },
    caption: {
      en: 'Coordination flow · schematic',
      zh: '协调流程 · 示意',
      es: 'Flujo de coordinación · esquema'
    }
  },
  'guides-cover': {
    ratio: '16 / 9',
    ratioLabel: '16:9',
    sizeClass: 'media-thumb',
    width: 640,
    height: 360,
    art: 'cover',
    avif: '',
    webp: '',
    src: '',
    alt: {
      en: 'Minimal geometric cover of structured documents and a route line, no patient imagery',
      zh: '极简几何封面：结构化文档与路线线条，不含患者影像',
      es: 'Portada geométrica mínima de documentos y una línea de ruta, sin imágenes de pacientes'
    },
    caption: {
      en: 'Guides · cover slot',
      zh: '指南 · 封面占位',
      es: 'Guías · portada'
    }
  }
};

// One 21:9 slot per gateway city, reused by its /cities/ card and its own
// city guide hero side-banner; the frame geometry is identical in both places.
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
    alt: scene.alt,
    caption: scene.caption
  };
});

/** Ordered slot ids, convenient for build assertions and QA. */
export const MEDIA_SLOT_KEYS = Object.keys(MEDIA);
