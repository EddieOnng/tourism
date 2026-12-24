/**
 * SinoMedDesk — visual slots, single source of truth.
 *
 * Design stance: low density, high trust. No stock photography (no posed
 * smiling doctors, staged handshakes or hospital beds), no identifiable patient
 * faces, no unlicensed clinician portraits and no hospital-brand close-ups.
 * Every slot is an architectural / desk / abstract line-art composition with
 * an honest, accurate trilingual `alt` and `caption`.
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

/** City-specific architectural / arrival-hub scenes. Empty architecture only. */
const CITY_SCENES = {
  shanghai: {
    alt: {
      en: "Empty architectural view of Shanghai's Pudong skyline across the Huangpu River",
      zh: '上海陆家嘴天际线隔黄浦江的城市建筑空镜',
      es: 'Vista arquitectónica sin personas del horizonte de Pudong en Shanghái, junto al río Huangpu'
    },
    caption: {
      en: 'Shanghai · skyline and arrival hub',
      zh: '上海 · 城市天际线与到达枢纽',
      es: 'Shanghái · horizonte y nodo de llegada'
    }
  },
  beijing: {
    alt: {
      en: "Empty architectural view of Beijing's modern civic skyline and broad arrival boulevard",
      zh: '北京现代城市天际线与宽阔抵达大道的建筑空镜',
      es: 'Vista arquitectónica sin personas del horizonte cívico moderno de Pekín y su amplia avenida de llegada'
    },
    caption: {
      en: 'Beijing · civic skyline and arrival boulevard',
      zh: '北京 · 城市天际线与抵达大道',
      es: 'Pekín · horizonte cívico y avenida de llegada'
    }
  },
  guangzhou: {
    alt: {
      en: "Empty architectural view of Guangzhou's Pearl River skyline and modern transit hub",
      zh: '广州珠江沿岸天际线与现代交通枢纽建筑空镜',
      es: 'Vista arquitectónica sin personas del horizonte del río Perla en Cantón y su nodo de transporte moderno'
    },
    caption: {
      en: 'Guangzhou · Pearl River skyline and transit hub',
      zh: '广州 · 珠江天际线与交通枢纽',
      es: 'Cantón · horizonte del río Perla y nodo de transporte'
    }
  },
  shenzhen: {
    alt: {
      en: "Empty architectural view of Shenzhen's Greater Bay Area skyline and waterfront",
      zh: '深圳大湾区现代高层建筑群与滨海天际线空镜',
      es: 'Vista arquitectónica sin personas del horizonte de Shenzhen en el Gran Golfo y su frente marítimo'
    },
    caption: {
      en: 'Shenzhen · waterfront skyline and city architecture',
      zh: '深圳 · 滨海天际线与城市建筑',
      es: 'Shenzhen · horizonte costero y arquitectura urbana'
    }
  },
  chengdu: {
    alt: {
      en: "Empty architectural view of Chengdu's modern city district and airport terminal geometry",
      zh: '成都现代城市片区与机场航站楼几何线条空镜',
      es: 'Vista arquitectónica sin personas del distrito moderno de Chengdú y la geometría de su terminal aeroportuaria'
    },
    caption: {
      en: 'Chengdu · city district and airport architecture',
      zh: '成都 · 城市片区与机场建筑',
      es: 'Chengdú · distrito urbano y arquitectura aeroportuaria'
    }
  },
  hangzhou: {
    alt: {
      en: "Empty architectural view of Hangzhou's Qiantang River waterfront and modern skyline",
      zh: '杭州钱塘江两岸现代建筑与城市天际线空镜',
      es: 'Vista arquitectónica sin personas de la ribera del río Qiantang en Hangzhou y su horizonte moderno'
    },
    caption: {
      en: 'Hangzhou · Qiantang riverfront skyline',
      zh: '杭州 · 钱塘江岸与城市天际线',
      es: 'Hangzhou · horizonte de la ribera del Qiantang'
    }
  },
  chongqing: {
    alt: {
      en: "Empty architectural view of Chongqing's layered riverside skyline and bridge structure",
      zh: '重庆层叠式滨江城市天际线与跨江桥梁建筑空镜',
      es: 'Vista arquitectónica sin personas del horizonte escalonado junto al río en Chongqing y su puente'
    },
    caption: {
      en: 'Chongqing · riverside skyline and bridges',
      zh: '重庆 · 滨江天际线与跨江桥梁',
      es: 'Chongqing · horizonte fluvial y puentes'
    }
  },
  wuhan: {
    alt: {
      en: "Empty architectural view of Wuhan's Yangtze riverfront and modern central skyline",
      zh: '武汉长江沿岸与中部现代城市天际线空镜',
      es: 'Vista arquitectónica sin personas de la ribera del Yangtsé en Wuhan y su horizonte moderno'
    },
    caption: {
      en: 'Wuhan · Yangtze riverfront skyline',
      zh: '武汉 · 长江沿岸与城市天际线',
      es: 'Wuhan · horizonte de la ribera del Yangtsé'
    }
  },
  nanjing: {
    alt: {
      en: "Empty architectural view of Nanjing's lower Yangtze riverfront and modern city district",
      zh: '南京长江下游滨江区域与现代城市片区空镜',
      es: 'Vista arquitectónica sin personas de la ribera del bajo Yangtsé en Nankín y su distrito moderno'
    },
    caption: {
      en: 'Nanjing · lower Yangtze riverfront architecture',
      zh: '南京 · 滨江城区与城市建筑',
      es: 'Nankín · arquitectura de la ribera del bajo Yangtsé'
    }
  },
  xian: {
    alt: {
      en: "Empty architectural view of Xi'an's modern northern district and airport terminal",
      zh: '西安现代北部城区与机场航站楼建筑空镜',
      es: "Vista arquitectónica sin personas del distrito moderno del norte de Xi'an y su terminal aeroportuaria"
    },
    caption: {
      en: "Xi'an · city district and airport terminal",
      zh: '西安 · 城区与机场航站楼建筑',
      es: "Xi'an · distrito urbano y terminal aeroportuaria"
    }
  }
};

/**
 * Slot registry. `ratio` is the CSS aspect-ratio; `width`/`height` are the
 * intrinsic dimensions written onto <img> for zero layout shift. `art` picks a
 * minimal decorative line motif in the placeholder state. `avif`/`webp`/`src`
 * are intentionally empty until authorised photography is supplied.
 */
export const MEDIA = {
  'home-workbench': {
    ratio: '16 / 9',
    ratioLabel: '16:9',
    width: 1280,
    height: 720,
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
      en: 'Illustration of independent coordination and pre-travel preparation',
      zh: '独立协调与行前准备示例',
      es: 'Ejemplo de coordinación independiente y preparación previa al viaje'
    }
  },
  'treatments-flow': {
    ratio: '4 / 3',
    ratioLabel: '4:3',
    width: 640,
    height: 480,
    art: 'flow',
    avif: '',
    webp: '',
    src: '',
    alt: {
      en: 'Minimal abstract diagram of four coordination stages: records, specialist review, hospital options and visit planning',
      zh: '极简抽象医疗协调流程示意图：病历整理、专科复核、医院选项与到院规划',
      es: 'Diagrama abstracto mínimo de cuatro etapas de coordinación: historial, revisión especializada, opciones hospitalarias y planificación de la visita'
    },
    caption: {
      en: 'Abstract pathway diagram — not a clinical protocol',
      zh: '抽象路径示意图，非临床诊疗方案',
      es: 'Diagrama abstracto de recorrido, no un protocolo clínico'
    }
  },
  'guides-cover': {
    ratio: '4 / 3',
    ratioLabel: '4:3',
    width: 640,
    height: 480,
    art: 'cover',
    avif: '',
    webp: '',
    src: '',
    alt: {
      en: 'Minimal geometric cover illustration of structured documents and a route line, no patient imagery',
      zh: '极简几何封面插图：结构化文档与路线线条，不含患者影像',
      es: 'Ilustración geométrica mínima de documentos estructurados y una línea de ruta, sin imágenes de pacientes'
    },
    caption: {
      en: 'Evidence-oriented guides — cover placeholder',
      zh: '循证指南封面占位示例',
      es: 'Guías basadas en evidencia — portada de marcador'
    }
  }
};

// One 16:10 slot per gateway city, reused by its /cities/ card and its own
// city guide hero; the frame geometry is identical in both places.
CITY_HUB.forEach((hub, index) => {
  const scene = CITY_SCENES[hub.id];
  if (!scene) throw new Error(`Missing visual scene for city: ${hub.id}`);
  MEDIA[`hub-city-${hub.id}`] = {
    ratio: '16 / 10',
    ratioLabel: '16:10',
    width: 960,
    height: 600,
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
