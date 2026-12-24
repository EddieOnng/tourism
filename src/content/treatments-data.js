/**
 * Language-neutral data for the `/treatments/` hub.
 *
 * TREATMENT_HOSPITALS — named representative hospitals shown on each direction
 * card. Each entry carries the official Chinese and English names, the gateway
 * city id (matches content.home.cities.items) and accreditation tags.
 *
 * Editorial rules:
 *   - These lists are illustrative shortlists of publicly known Grade 3A / JCI
 *     institutions — never a ranking, never an exclusive affiliation. Every card
 *     repeats the short disclaimer and the page carries the full one.
 *   - Accreditation and case acceptance are re-verified per case before any
 *     referral. Do not add a hospital here unless its accreditation tag is
 *     already reflected in the city guides / hospital directory.
 *   - Per-language copy (why this hospital for this condition, conditions, why
 *     China, key considerations, boundaries) lives under `treatments` in
 *     src/content/{en,zh,es}.js; cards reference these ids.
 */

export const TREATMENT_HOSPITALS = {
  // ---- Oncology & CAR-T ----
  'fudan-cancer': {
    zh: '复旦大学附属肿瘤医院',
    en: 'Fudan University Shanghai Cancer Center',
    city: 'shanghai',
    tags: ['Grade 3A']
  },
  ruijin: {
    zh: '上海交通大学医学院附属瑞金医院',
    en: 'Ruijin Hospital, Shanghai Jiao Tong University School of Medicine',
    city: 'shanghai',
    tags: ['Grade 3A']
  },
  'cams-cancer': {
    zh: '中国医学科学院肿瘤医院',
    en: 'Cancer Hospital, Chinese Academy of Medical Sciences',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  sysucc: {
    zh: '中山大学肿瘤防治中心',
    en: 'Sun Yat-sen University Cancer Center',
    city: 'guangzhou',
    tags: ['Grade 3A']
  },

  // ---- Orthopedics ----
  jishuitan: {
    zh: '北京积水潭医院',
    en: 'Beijing Jishuitan Hospital',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  sjm: {
    zh: '上海交通大学医学院附属第九人民医院',
    en: 'Shanghai Ninth People\'s Hospital, Shanghai Jiao Tong University School of Medicine',
    city: 'shanghai',
    tags: ['Grade 3A']
  },
  sysu1: {
    zh: '中山大学附属第一医院',
    en: 'First Affiliated Hospital, Sun Yat-sen University',
    city: 'guangzhou',
    tags: ['Grade 3A']
  },

  // ---- Neurology & neurosurgery ----
  tiantan: {
    zh: '首都医科大学附属北京天坛医院',
    en: 'Beijing Tiantan Hospital, Capital Medical University',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  huashan: {
    zh: '复旦大学附属华山医院',
    en: 'Huashan Hospital, Fudan University',
    city: 'shanghai',
    tags: ['Grade 3A']
  },

  // ---- Cardiovascular ----
  fuwai: {
    zh: '中国医学科学院阜外医院',
    en: 'Fuwai Hospital, Chinese Academy of Medical Sciences',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  zhongshan: {
    zh: '复旦大学附属中山医院',
    en: 'Zhongshan Hospital, Fudan University',
    city: 'shanghai',
    tags: ['Grade 3A']
  },
  gdph: {
    zh: '广东省人民医院',
    en: 'Guangdong Provincial People\'s Hospital',
    city: 'guangzhou',
    tags: ['Grade 3A']
  },

  // ---- Fertility & IVF ----
  renji: {
    zh: '上海交通大学医学院附属仁济医院',
    en: 'Renji Hospital, Shanghai Jiao Tong University School of Medicine',
    city: 'shanghai',
    tags: ['Grade 3A']
  },
  pku3: {
    zh: '北京大学第三医院',
    en: 'Peking University Third Hospital',
    city: 'beijing',
    tags: ['Grade 3A']
  },

  // ---- Executive screening ----
  pumch: {
    zh: '北京协和医院',
    en: 'Peking Union Medical College Hospital',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  jiahui: {
    zh: '上海嘉会国际医院',
    en: 'Jiahui International Hospital',
    city: 'shanghai',
    tags: ['JCI']
  },
  clifford: {
    zh: '广州祈福医院',
    en: 'Clifford Hospital (Guangzhou)',
    city: 'guangzhou',
    tags: ['JCI']
  },

  // ---- TCM & rehabilitation ----
  guanganmen: {
    zh: '中国中医科学院广安门医院',
    en: 'Guang\'anmen Hospital, China Academy of Chinese Medical Sciences',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  longhua: {
    zh: '上海中医药大学附属龙华医院',
    en: 'Longhua Hospital, Shanghai University of Traditional Chinese Medicine',
    city: 'shanghai',
    tags: ['Grade 3A']
  },
  gzucm1: {
    zh: '广州中医药大学第一附属医院',
    en: 'First Affiliated Hospital of Guangzhou University of Chinese Medicine',
    city: 'guangzhou',
    tags: ['Grade 3A']
  },

  // ---- Dental & ophthalmology ----
  pkuss: {
    zh: '北京大学口腔医院',
    en: 'Peking University School and Hospital of Stomatology',
    city: 'beijing',
    tags: ['Grade 3A']
  },
  gzzoc: {
    zh: '中山大学中山眼科中心',
    en: 'Zhongshan Ophthalmic Center, Sun Yat-sen University',
    city: 'guangzhou',
    tags: ['Grade 3A']
  },
  tongren: {
    zh: '首都医科大学附属北京同仁医院',
    en: 'Beijing Tongren Hospital, Capital Medical University',
    city: 'beijing',
    tags: ['Grade 3A']
  }
};

/** Resolve one hospital id, failing loudly on typos during the build. */
export function treatmentHospital(id) {
  const h = TREATMENT_HOSPITALS[id];
  if (!h) throw new Error(`Unknown treatment hospital id: ${id}`);
  return h;
}
