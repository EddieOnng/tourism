/**
 * SinoMedDesk — city hub dataset and representative hospital shortlists.
 *
 * Single source of truth for the "Cities" overview page (`/cities/`) and the
 * named hospital sections on the city guide pages (`/cities/shanghai/`, …).
 *
 * HOSPITAL_NETWORK in ./hospitals.js stays the directory of record for every
 * hospital name and count; this module only layers editorial data on top:
 *   CITY_HUB[]      — gateway cities shown on /cities/ (tier, region, airports,
 *                     specialty filter keys, typical time to a first visit)
 *   CITY_HOSPITALS  — illustrative shortlists per city guide page. Each entry
 *                     carries bilingual official names, a hospital type key,
 *                     accreditation tags and per-language strengths/services.
 *   CITY_TRAVEL     — direct-flight coverage & drive-time slots for the
 *                     "Direct-flight coverage & stamina check" module on city
 *                     guide pages (Guangzhou authored; Shanghai / Beijing
 *                     reserved). No schedules, flight numbers or fares.
 *
 * Nothing here is a ranking. Accreditation tags are verified per case before
 * any referral (see the notes rendered next to every list).
 */
import { HOSPITAL_NETWORK } from './hospitals.js';

const NETWORK = Object.fromEntries(HOSPITAL_NETWORK.cities.map((c) => [c.id, c]));

/**
 * Gateway cities, in editorial order.
 *
 * `tier` 1 = Major International Gateway (broadest clinical depth, widest
 * direct-flight coverage); 2 = Specialist Regional Hub (standout specialties,
 * shorter waits, lower stay costs). This is also the second hub filter on
 * /cities/ — `HUB_KIND_KEYS` maps the two tiers to their filter keys.
 *
 * `position` is a short geographic cue, shown only as an auxiliary subtitle
 * inside the city card ("Beijing · Northern gateway"). It is never a filter.
 *
 * `specialties` is ordered — the first three become the card tags.
 * Every hub has its own city guide (`guide`), so the card link, the home-page
 * city network and the schema all point to a real guide page.
 */
export const CITY_HUB = [
  {
    id: 'shanghai',
    tier: 1,
    region: 'east',
    airports: 'PVG / SHA',
    guide: 'city-shanghai',
    position: { en: 'Eastern gateway', zh: '东部门户', es: 'Puerta del este' },
    specialties: ['oncology', 'cardiology', 'fertility', 'screening', 'ophthalmology'],
    firstVisit: { en: '1–2 days', zh: '1–2 天', es: '1–2 días' }
  },
  {
    id: 'beijing',
    tier: 1,
    region: 'north',
    airports: 'PEK / PKX',
    guide: 'city-beijing',
    position: { en: 'Northern gateway', zh: '北部门户', es: 'Puerta del norte' },
    specialties: ['neurosurgery', 'orthopedics', 'cardiology', 'oncology'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'guangzhou',
    tier: 1,
    region: 'south',
    airports: 'CAN',
    guide: 'city-guangzhou',
    position: { en: 'Southern gateway', zh: '南部门户', es: 'Puerta del sur' },
    specialties: ['oncology', 'respiratory', 'fertility', 'dental', 'ophthalmology'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'shenzhen',
    tier: 2,
    region: 'south',
    airports: 'SZX',
    guide: 'city-shenzhen',
    position: { en: 'Greater Bay Area hub', zh: '大湾区枢纽', es: 'Nodo del Gran Golfo' },
    specialties: ['screening', 'dental', 'ophthalmology', 'cardiology'],
    firstVisit: { en: '1–2 days', zh: '1–2 天', es: '1–2 días' }
  },
  {
    id: 'chengdu',
    tier: 2,
    region: 'southwest',
    airports: 'TFU / CTU',
    guide: 'city-chengdu',
    position: { en: 'Western China hub', zh: '西部枢纽', es: 'Nodo del oeste' },
    specialties: ['tcm', 'orthopedics', 'oncology', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'hangzhou',
    tier: 2,
    region: 'east',
    airports: 'HGH',
    guide: 'city-hangzhou',
    position: { en: 'Yangtze Delta hub', zh: '长三角枢纽', es: 'Nodo del delta del Yangtsé' },
    specialties: ['oncology', 'cardiology', 'fertility', 'screening'],
    firstVisit: { en: '1–2 days', zh: '1–2 天', es: '1–2 días' }
  },
  {
    id: 'chongqing',
    tier: 2,
    region: 'southwest',
    airports: 'CKG',
    guide: 'city-chongqing',
    position: { en: 'Upper Yangtze hub', zh: '长江上游枢纽', es: 'Nodo del alto Yangtsé' },
    specialties: ['oncology', 'cardiology', 'orthopedics', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'wuhan',
    tier: 2,
    region: 'central',
    airports: 'WUH',
    guide: 'city-wuhan',
    position: { en: 'Central China hub', zh: '中部枢纽', es: 'Nodo del centro' },
    specialties: ['cardiology', 'neurosurgery', 'oncology', 'dental'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'nanjing',
    tier: 2,
    region: 'east',
    airports: 'NKG',
    guide: 'city-nanjing',
    position: { en: 'Lower Yangtze hub', zh: '长江下游枢纽', es: 'Nodo del bajo Yangtsé' },
    specialties: ['oncology', 'cardiology', 'orthopedics', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'xian',
    tier: 2,
    region: 'northwest',
    airports: 'XIY',
    guide: 'city-xian',
    position: { en: 'North-west hub', zh: '西北枢纽', es: 'Nodo del noroeste' },
    specialties: ['orthopedics', 'oncology', 'cardiology', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  }
];

/**
 * Hub-kind filter keys (replaces the old administrative-region filter).
 * `gateway` = Tier 1 major international gateways, `regional` = Tier 2
 * specialist regional hubs. Display order matters: the all-option is rendered
 * separately by the page.
 */
export const HUB_KIND_KEYS = ['gateway', 'regional'];

/** Map a CITY_HUB `tier` to its hub-kind filter key. */
export const HUB_KIND_BY_TIER = { 1: 'gateway', 2: 'regional' };

/** Specialties used by the hub filter chips, in display order. */
export const HUB_SPECIALTY_KEYS = [
  'oncology',
  'cardiology',
  'neurosurgery',
  'orthopedics',
  'fertility',
  'respiratory',
  'dental',
  'ophthalmology',
  'screening',
  'tcm'
];

/** City record from the hospital directory (name, guide, listed hospital count). */
export function hubCity(id) {
  const city = NETWORK[id];
  if (!city) throw new Error(`Unknown gateway city: ${id}`);
  return city;
}

/**
 * Representative hospital shortlists for the city guide pages.
 * `type`: public (tertiary public hospital / international department),
 *         specialty (tertiary public specialty centre),
 *         private (private international hospital).
 * `tags`: accreditation labels shown verbatim (Grade 3A, JCI).
 */
export const CITY_HOSPITALS = {
  shanghai: [
    {
      zh: '复旦大学附属肿瘤医院',
      en: 'Fudan University Shanghai Cancer Center',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Breast, colorectal, pancreatic and thoracic oncology; radiotherapy; clinical trials',
        zh: '乳腺癌、结直肠癌、胰腺癌与胸部肿瘤；放射治疗；临床试验',
        es: 'Oncología de mama, colorrectal, páncreas y tórax; radioterapia; ensayos clínicos'
      },
      intl: {
        en: 'International patient office, translated pathology review, multidisciplinary (MDT) consultations',
        zh: '国际患者办公室、病理翻译复核、多学科（MDT）会诊',
        es: 'Oficina de pacientes internacionales, revisión traducida de patología, consultas multidisciplinarias (MDT)'
      }
    },
    {
      zh: '上海交通大学医学院附属瑞金医院',
      en: 'Ruijin Hospital, Shanghai Jiao Tong University School of Medicine',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Endocrinology and metabolism, hematology, gastroenterology, cardiology',
        zh: '内分泌与代谢病、血液科、消化内科、心血管内科',
        es: 'Endocrinología y metabolismo, hematología, gastroenterología, cardiología'
      },
      intl: {
        en: 'International Medical Center with appointment booking, medical interpretation, English records and insurance direct billing',
        zh: '国际医疗部提供预约、医学口译、英文病历与国际保险直付',
        es: 'Centro Médico Internacional con reserva de citas, interpretación médica, historiales en inglés y facturación directa a seguros'
      }
    },
    {
      zh: '复旦大学附属中山医院',
      en: 'Zhongshan Hospital, Fudan University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology and cardiac surgery, liver cancer surgery, respiratory medicine, vascular surgery',
        zh: '心血管内科与心脏外科、肝癌外科、呼吸科、血管外科',
        es: 'Cardiología y cirugía cardíaca, cirugía de cáncer de hígado, neumología, cirugía vascular'
      },
      intl: {
        en: 'International healthcare centre with pre-travel record review, interpretation and English discharge summaries',
        zh: '国际医疗中心提供行前病历预审、口译与英文出院小结',
        es: 'Centro de atención internacional con revisión previa de historial, interpretación y resúmenes de alta en inglés'
      }
    },
    {
      zh: '复旦大学附属华山医院',
      en: 'Huashan Hospital, Fudan University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Neurosurgery, neurology, dermatology, hand and reconstructive surgery',
        zh: '神经外科、神经内科、皮肤科、手外科与重建外科',
        es: 'Neurocirugía, neurología, dermatología, cirugía de mano y reconstructiva'
      },
      intl: {
        en: 'International Medical Department with neurosurgical second opinions, interpretation and English records',
        zh: '国际医疗部提供神经外科二次意见、口译与英文病历',
        es: 'Departamento Médico Internacional con segundas opiniones neuroquirúrgicas, interpretación e historiales en inglés'
      }
    },
    {
      zh: '上海交通大学医学院附属第九人民医院',
      en: 'Shanghai Ninth People\'s Hospital, Shanghai Jiao Tong University School of Medicine',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Plastic and reconstructive surgery, oral and maxillofacial surgery, orthopedics, vascular surgery',
        zh: '整复外科、口腔颌面外科、骨科、血管外科',
        es: 'Cirugía plástica y reconstructiva, cirugía oral y maxilofacial, ortopedia, cirugía vascular'
      },
      intl: {
        en: 'International patient desk for craniofacial, dental implant and reconstructive planning',
        zh: '国际患者服务台，提供颅颌面、种植牙与整复方案规划',
        es: 'Oficina de pacientes internacionales para planificación craneofacial, implantes dentales y cirugía reconstructiva'
      }
    },
    {
      zh: '上海嘉会国际医院',
      en: 'Jiahui International Hospital',
      type: 'private',
      tags: ['JCI'],
      strength: {
        en: 'Oncology, maternity, pediatrics, orthopedics and sports medicine, health screening',
        zh: '肿瘤、妇产、儿科、骨科与运动医学、健康体检',
        es: 'Oncología, maternidad, pediatría, ortopedia y medicina deportiva, chequeo de salud'
      },
      intl: {
        en: 'English-first patient journey, direct billing with international insurers, 24/7 emergency department',
        zh: '英语为主的全流程服务、国际商保直付、24 小时急诊',
        es: 'Atención primero en inglés, facturación directa con aseguradoras internacionales, urgencias 24/7'
      }
    }
  ],

  beijing: [
    {
      zh: '中国医学科学院北京协和医院',
      en: 'Peking Union Medical College Hospital, Chinese Academy of Medical Sciences',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Rare and undiagnosed disease, endocrinology, rheumatology and immunology, obstetrics and gynecology',
        zh: '罕见病与疑难未诊断疾病、内分泌、风湿免疫、妇产科',
        es: 'Enfermedades raras y sin diagnóstico, endocrinología, reumatología e inmunología, obstetricia y ginecología'
      },
      intl: {
        en: 'International Medical Services with multi-specialty workups, interpretation and English records',
        zh: '国际医疗部提供多学科联合查因、口译与英文病历',
        es: 'Servicios Médicos Internacionales con estudios multiespecialidad, interpretación e historiales en inglés'
      }
    },
    {
      zh: '中国人民解放军总医院',
      en: 'Chinese PLA General Hospital',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Hepatobiliary surgery, orthopedics, cardiovascular medicine, otolaryngology – head and neck surgery',
        zh: '肝胆外科、骨科、心血管内科、耳鼻咽喉头颈外科',
        es: 'Cirugía hepatobiliar, ortopedia, medicina cardiovascular, otorrinolaringología y cirugía de cabeza y cuello'
      },
      intl: {
        en: 'International department with appointment coordination, interpretation and English records',
        zh: '国际部提供预约协调、口译与英文病历',
        es: 'Departamento internacional con coordinación de citas, interpretación e historiales en inglés'
      }
    },
    {
      zh: '首都医科大学附属北京天坛医院',
      en: 'Beijing Tiantan Hospital, Capital Medical University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Neurosurgery, neuro-intervention, neuro-oncology, cerebrovascular disease',
        zh: '神经外科、神经介入、神经肿瘤、脑血管病',
        es: 'Neurocirugía, neurointervención, neurooncología, enfermedad cerebrovascular'
      },
      intl: {
        en: 'International patient pathway with DICOM imaging review and neurosurgical second opinions',
        zh: '国际患者通道，提供 DICOM 影像复核与神经外科二次意见',
        es: 'Vía para pacientes internacionales con revisión de imagen DICOM y segundas opiniones neuroquirúrgicas'
      }
    },
    {
      zh: '中国医学科学院阜外医院',
      en: 'Fuwai Hospital, Chinese Academy of Medical Sciences',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Coronary intervention, arrhythmia ablation, cardiac surgery, structural heart disease, pulmonary hypertension',
        zh: '冠状动脉介入、心律失常消融、心脏外科、结构性心脏病、肺动脉高压',
        es: 'Intervención coronaria, ablación de arritmias, cirugía cardíaca, cardiopatía estructural, hipertensión pulmonar'
      },
      intl: {
        en: 'International patient office with pre-operative imaging review and surgical scheduling',
        zh: '国际患者办公室，提供术前影像复核与手术排期',
        es: 'Oficina de pacientes internacionales con revisión de imagen preoperatoria y programación quirúrgica'
      }
    },
    {
      zh: '首都医科大学附属北京同仁医院',
      en: 'Beijing Tongren Hospital, Capital Medical University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Ophthalmology, otolaryngology – head and neck surgery, allergy, retinal disease',
        zh: '眼科、耳鼻咽喉头颈外科、变态反应科、眼底病',
        es: 'Oftalmología, otorrinolaringología y cirugía de cabeza y cuello, alergología, enfermedades retinianas'
      },
      intl: {
        en: 'International patient services for ophthalmic and ENT surgery, with interpretation and English records',
        zh: '国际患者服务，覆盖眼科与耳鼻喉手术，提供口译与英文病历',
        es: 'Servicios para pacientes internacionales de cirugía oftalmológica y ORL, con interpretación e historiales en inglés'
      }
    },
    {
      zh: '北京和睦家医院',
      en: 'Beijing United Family Hospital',
      type: 'private',
      tags: ['JCI'],
      strength: {
        en: 'Family medicine, maternity, pediatrics, orthopedics and sports medicine, health screening',
        zh: '全科、妇产、儿科、骨科与运动医学、健康体检',
        es: 'Medicina familiar, maternidad, pediatría, ortopedia y medicina deportiva, chequeo de salud'
      },
      intl: {
        en: 'English-first environment, direct billing with international insurers, 24/7 emergency department',
        zh: '英语为主的环境、国际商保直付、24 小时急诊',
        es: 'Entorno primero en inglés, facturación directa con aseguradoras internacionales, urgencias 24/7'
      }
    }
  ],

  guangzhou: [
    {
      zh: '中山大学肿瘤防治中心',
      en: 'Sun Yat-sen University Cancer Center',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Nasopharyngeal carcinoma, lung, liver and colorectal cancer; radiotherapy; multidisciplinary care',
        zh: '鼻咽癌、肺癌、肝癌与结直肠癌；放射治疗；多学科诊疗',
        es: 'Carcinoma nasofaríngeo, cáncer de pulmón, hígado y colorrectal; radioterapia; atención multidisciplinaria'
      },
      intl: {
        en: 'International patient pathway with translated pathology review and MDT consultations',
        zh: '国际患者通道，提供病理翻译复核与 MDT 会诊',
        es: 'Vía para pacientes internacionales con revisión traducida de patología y consultas MDT'
      }
    },
    {
      zh: '中山大学附属第一医院',
      en: 'First Affiliated Hospital, Sun Yat-sen University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Organ transplantation, nephrology, neurosurgery, orthopedics, otolaryngology',
        zh: '器官移植、肾内科、神经外科、骨科、耳鼻咽喉科',
        es: 'Trasplante de órganos, nefrología, neurocirugía, ortopedia, otorrinolaringología'
      },
      intl: {
        en: 'International medical centre with appointment booking, interpretation and English records',
        zh: '国际医疗中心提供预约、口译与英文病历',
        es: 'Centro médico internacional con reserva de citas, interpretación e historiales en inglés'
      }
    },
    {
      zh: '广州医科大学附属第一医院',
      en: 'First Affiliated Hospital of Guangzhou Medical University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Respiratory and critical care medicine, thoracic surgery, COPD, lung transplantation',
        zh: '呼吸与危重症医学、胸外科、慢阻肺、肺移植',
        es: 'Neumología y medicina crítica, cirugía torácica, EPOC, trasplante de pulmón'
      },
      intl: {
        en: 'International patient desk with pre-travel lung function and imaging review',
        zh: '国际患者服务台，提供行前肺功能与影像复核',
        es: 'Oficina de pacientes internacionales con revisión previa de función pulmonar e imagen'
      }
    },
    {
      zh: '广东省人民医院',
      en: 'Guangdong Provincial People\'s Hospital',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology and cardiac surgery, oncology, geriatric medicine, vascular surgery',
        zh: '心血管内科与心脏外科、肿瘤、老年医学、血管外科',
        es: 'Cardiología y cirugía cardíaca, oncología, geriatría, cirugía vascular'
      },
      intl: {
        en: 'International medical centre with interpretation, English records and insurance coordination',
        zh: '国际医疗中心提供口译、英文病历与保险协调',
        es: 'Centro médico internacional con interpretación, historiales en inglés y coordinación con seguros'
      }
    },
    {
      zh: '中山大学中山眼科中心',
      en: 'Zhongshan Ophthalmic Center, Sun Yat-sen University',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cataract, refractive surgery, retinal disease, glaucoma, pediatric ophthalmology',
        zh: '白内障、屈光手术、眼底病、青光眼、小儿眼科',
        es: 'Cataratas, cirugía refractiva, enfermedades retinianas, glaucoma, oftalmología pediátrica'
      },
      intl: {
        en: 'International patient channel with short-notice surgical scheduling',
        zh: '国际患者通道，可短期安排手术排期',
        es: 'Canal para pacientes internacionales con programación quirúrgica a corto plazo'
      }
    },
    {
      zh: '广州祈福医院',
      en: 'Clifford Hospital (Guangzhou)',
      type: 'private',
      tags: ['JCI'],
      strength: {
        en: 'Integrative oncology, maternity, pediatrics, health screening, TCM rehabilitation',
        zh: '肿瘤整合治疗、妇产、儿科、健康体检、中医康复',
        es: 'Oncología integrativa, maternidad, pediatría, chequeo de salud, rehabilitación de MTC'
      },
      intl: {
        en: 'English-speaking staff, international insurance billing, combined Western and TCM care',
        zh: '英语团队、国际保险结算、中西医结合诊疗',
        es: 'Personal que habla inglés, facturación a seguros internacionales, atención combinada occidental y de MTC'
      }
    }
  ],

  shenzhen: [
    {
      zh: '深圳市人民医院',
      en: 'Shenzhen People\'s Hospital',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, respiratory medicine, general surgery, health screening',
        zh: '心血管内科、呼吸内科、普外科、健康体检',
        es: 'Cardiología, neumología, cirugía general, chequeo de salud'
      },
      intl: {
        en: 'International patient clinic with appointment support, interpretation and English records',
        zh: '国际患者门诊提供预约协助、口译与英文病历',
        es: 'Clínica de pacientes internacionales con apoyo en citas, interpretación e informes en inglés'
      }
    },
    {
      zh: '北京大学深圳医院',
      en: 'Peking University Shenzhen Hospital',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, oncology, reproductive medicine, dental and eye care',
        zh: '心血管内科、肿瘤科、生殖医学、口腔与眼科',
        es: 'Cardiología, oncología, medicina reproductiva, odontología y oftalmología'
      },
      intl: {
        en: 'International medical centre with English-speaking staff and insurance coordination',
        zh: '国际医疗中心配备英语团队并提供保险协调',
        es: 'Centro médico internacional con personal que habla inglés y coordinación con seguros'
      }
    },
    {
      zh: '深圳市第二人民医院',
      en: 'Shenzhen Second People\'s Hospital',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Orthopedics, neurosurgery, burn and trauma care, cardiology',
        zh: '骨科、神经外科、烧伤与创伤救治、心血管内科',
        es: 'Traumatología, neurocirugía, quemados y trauma, cardiología'
      },
      intl: {
        en: 'International patient services with appointment coordination and English records',
        zh: '国际患者服务提供预约协调与英文病历',
        es: 'Servicios para pacientes internacionales con coordinación de citas e informes en inglés'
      }
    },
    {
      zh: '中国医学科学院肿瘤医院深圳医院',
      en: 'Cancer Hospital, Chinese Academy of Medical Sciences — Shenzhen',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Radiotherapy, thoracic oncology, breast and gastrointestinal cancer',
        zh: '放射治疗、胸部肿瘤、乳腺癌与消化道肿瘤',
        es: 'Radioterapia, oncología torácica, cáncer de mama y digestivo'
      },
      intl: {
        en: 'Shenzhen branch of the national cancer centre with multidisciplinary review for out-of-town patients',
        zh: '国家癌症中心深圳院区，为异地患者提供多学科会诊',
        es: 'Sede en Shenzhen del centro oncológico nacional, con revisión multidisciplinar para pacientes de fuera'
      }
    }
  ],

  chengdu: [
    {
      zh: '四川大学华西医院',
      en: 'West China Hospital, Sichuan University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Oncology, cardiology, neurosurgery, organ transplantation, complex internal medicine',
        zh: '肿瘤科、心血管内科、神经外科、器官移植、疑难内科',
        es: 'Oncología, cardiología, neurocirugía, trasplante de órganos, medicina interna compleja'
      },
      intl: {
        en: 'International medical centre with interpretation, English records and overseas patient coordination',
        zh: '国际医疗中心提供口译、英文病历与境外患者协调',
        es: 'Centro médico internacional con interpretación, informes en inglés y coordinación de pacientes extranjeros'
      }
    },
    {
      zh: '四川大学华西口腔医院',
      en: 'West China Hospital of Stomatology, Sichuan University',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Dental implants, orthodontics, oral and maxillofacial surgery',
        zh: '种植牙、正畸、口腔颌面外科',
        es: 'Implantes dentales, ortodoncia, cirugía oral y maxilofacial'
      },
      intl: {
        en: 'National stomatology referral centre with an international clinic and English-speaking specialists',
        zh: '全国口腔医学转诊中心，设国际门诊并有英语接诊专家',
        es: 'Centro nacional de referencia en estomatología con clínica internacional y especialistas que hablan inglés'
      }
    },
    {
      zh: '成都中医药大学附属医院',
      en: 'Hospital of Chengdu University of Traditional Chinese Medicine',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Traditional Chinese medicine, rehabilitation, orthopedics and integrated care',
        zh: '中医内科、康复、骨科与中西医结合诊疗',
        es: 'Medicina tradicional china, rehabilitación, traumatología y atención integrada'
      },
      intl: {
        en: 'International TCM clinic with interpretation; multi-week inpatient and outpatient programmes',
        zh: '国际中医门诊提供口译，可安排数周的住院与门诊疗程',
        es: 'Clínica internacional de MTC con interpretación; programas de varias semanas en ingreso o ambulatorios'
      }
    }
  ],

  hangzhou: [
    {
      zh: '浙江大学医学院附属第一医院',
      en: 'First Affiliated Hospital, Zhejiang University School of Medicine',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Hepatobiliary and pancreatic surgery, organ transplantation, oncology, infectious disease',
        zh: '肝胆胰外科、器官移植、肿瘤科、感染病科',
        es: 'Cirugía hepatobiliar y pancreática, trasplante de órganos, oncología, enfermedades infecciosas'
      },
      intl: {
        en: 'International medical centre with appointment booking, interpretation and English records',
        zh: '国际医疗中心提供预约、口译与英文病历',
        es: 'Centro médico internacional con reserva de citas, interpretación e informes en inglés'
      }
    },
    {
      zh: '浙江大学医学院附属第二医院',
      en: 'Second Affiliated Hospital, Zhejiang University School of Medicine',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology and cardiac surgery, neurosurgery, emergency and critical care',
        zh: '心血管内科与心脏外科、神经外科、急诊与重症医学',
        es: 'Cardiología y cirugía cardíaca, neurocirugía, urgencias y cuidados críticos'
      },
      intl: {
        en: 'International services for cardiology and surgery with English records',
        zh: '心血管与外科国际服务，提供英文病历',
        es: 'Servicios internacionales de cardiología y cirugía con informes en inglés'
      }
    },
    {
      zh: '浙江大学医学院附属妇产科医院',
      en: 'Women\'s Hospital, Zhejiang University School of Medicine',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Fertility and IVF, maternal-fetal medicine, gynaecological oncology',
        zh: '生殖医学与试管婴儿、母胎医学、妇科肿瘤',
        es: 'Fertilidad y FIV, medicina materno-fetal, oncología ginecológica'
      },
      intl: {
        en: 'Reproductive medicine centre with an international patient desk',
        zh: '生殖医学中心设国际患者服务台',
        es: 'Centro de reproducción asistida con oficina de pacientes internacionales'
      }
    }
  ],

  chongqing: [
    {
      zh: '陆军军医大学第一附属医院（西南医院）',
      en: 'First Affiliated Hospital of Army Medical University (Southwest Hospital)',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, cardiac surgery, orthopedics, burns and dermatology',
        zh: '心血管内科、心脏外科、骨科、烧伤与皮肤科',
        es: 'Cardiología, cirugía cardíaca, traumatología, quemados y dermatología'
      },
      intl: {
        en: 'International patient office with interpretation and English records',
        zh: '国际患者办公室提供口译与英文病历',
        es: 'Oficina de pacientes internacionales con interpretación e informes en inglés'
      }
    },
    {
      zh: '重庆医科大学附属第一医院',
      en: 'First Affiliated Hospital of Chongqing Medical University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, neurosurgery, oncology, organ transplantation',
        zh: '心血管内科、神经外科、肿瘤科、器官移植',
        es: 'Cardiología, neurocirugía, oncología, trasplante de órganos'
      },
      intl: {
        en: 'International medical department with appointment support and interpretation',
        zh: '国际医疗部提供预约协助与口译',
        es: 'Departamento médico internacional con apoyo en citas e interpretación'
      }
    },
    {
      zh: '重庆医科大学附属儿童医院',
      en: 'Children\'s Hospital of Chongqing Medical University',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Paediatric cardiology, paediatric surgery, neonatology, paediatric oncology',
        zh: '小儿心血管、小儿外科、新生儿科、儿童肿瘤',
        es: 'Cardiología pediátrica, cirugía pediátrica, neonatología, oncología pediátrica'
      },
      intl: {
        en: 'National paediatric referral hospital with international patient coordination',
        zh: '国家级儿童医院，提供国际患者协调',
        es: 'Hospital pediátrico de referencia nacional con coordinación de pacientes internacionales'
      }
    }
  ],

  wuhan: [
    {
      zh: '华中科技大学同济医学院附属同济医院',
      en: 'Tongji Hospital, Tongji Medical College, Huazhong University of Science and Technology',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, cardiac surgery, organ transplantation, neurosurgery, oncology',
        zh: '心血管内科、心脏外科、器官移植、神经外科、肿瘤科',
        es: 'Cardiología, cirugía cardíaca, trasplante de órganos, neurocirugía, oncología'
      },
      intl: {
        en: 'International medical department with interpretation, English records and appointment coordination',
        zh: '国际医疗部提供口译、英文病历与预约协调',
        es: 'Departamento médico internacional con interpretación, informes en inglés y coordinación de citas'
      }
    },
    {
      zh: '华中科技大学同济医学院附属协和医院',
      en: 'Union Hospital, Tongji Medical College, Huazhong University of Science and Technology',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, cardiovascular surgery, haematology, neurosurgery, oncology',
        zh: '心血管内科、心血管外科、血液科、神经外科、肿瘤科',
        es: 'Cardiología, cirugía cardiovascular, hematología, neurocirugía, oncología'
      },
      intl: {
        en: 'International clinic with English records and overseas patient support',
        zh: '国际门诊提供英文病历与境外患者支持',
        es: 'Clínica internacional con informes en inglés y apoyo a pacientes extranjeros'
      }
    },
    {
      zh: '武汉大学口腔医院',
      en: 'School and Hospital of Stomatology, Wuhan University',
      type: 'specialty',
      tags: ['Grade 3A'],
      strength: {
        en: 'Dental implants, orthodontics, oral and maxillofacial surgery',
        zh: '种植牙、正畸、口腔颌面外科',
        es: 'Implantes dentales, ortodoncia, cirugía oral y maxilofacial'
      },
      intl: {
        en: 'National stomatology referral centre with international patient services',
        zh: '全国口腔医学转诊中心，设国际患者服务',
        es: 'Centro nacional de referencia en estomatología con servicios para pacientes internacionales'
      }
    }
  ],

  nanjing: [
    {
      zh: '江苏省人民医院',
      en: 'Jiangsu Province Hospital',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, cardiac surgery, oncology, orthopedics, organ transplantation',
        zh: '心血管内科、心脏外科、肿瘤科、骨科、器官移植',
        es: 'Cardiología, cirugía cardíaca, oncología, traumatología, trasplante de órganos'
      },
      intl: {
        en: 'International medical centre with interpretation and English records',
        zh: '国际医疗中心提供口译与英文病历',
        es: 'Centro médico internacional con interpretación e informes en inglés'
      }
    },
    {
      zh: '南京大学医学院附属鼓楼医院',
      en: 'Nanjing Drum Tower Hospital, Affiliated Hospital of Nanjing University Medical School',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Orthopedics and spine surgery, cardiology, gastroenterology, oncology',
        zh: '骨科与脊柱外科、心血管内科、消化内科、肿瘤科',
        es: 'Traumatología y cirugía de columna, cardiología, gastroenterología, oncología'
      },
      intl: {
        en: 'International patient services with English-speaking staff and appointment coordination',
        zh: '国际患者服务配备英语团队并提供预约协调',
        es: 'Servicios para pacientes internacionales con personal que habla inglés y coordinación de citas'
      }
    },
    {
      zh: '东南大学附属中大医院',
      en: 'Zhongda Hospital, Southeast University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology and cardiac imaging, neurology, oncology, orthopedics',
        zh: '心血管内科与心脏影像、神经内科、肿瘤科、骨科',
        es: 'Cardiología e imagen cardíaca, neurología, oncología, traumatología'
      },
      intl: {
        en: 'International clinic with interpretation and translated records',
        zh: '国际门诊提供口译与病历翻译',
        es: 'Clínica internacional con interpretación e informes traducidos'
      }
    }
  ],

  xian: [
    {
      zh: '空军军医大学西京医院',
      en: 'Xijing Hospital, Air Force Medical University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Orthopedics, spinal surgery, cardiovascular surgery, plastic and reconstructive surgery',
        zh: '骨科、脊柱外科、心血管外科、整形与重建外科',
        es: 'Traumatología, cirugía de columna, cirugía cardiovascular, cirugía plástica y reconstructiva'
      },
      intl: {
        en: 'International patient services with interpretation and English records',
        zh: '国际患者服务提供口译与英文病历',
        es: 'Servicios para pacientes internacionales con interpretación e informes en inglés'
      }
    },
    {
      zh: '空军军医大学唐都医院',
      en: 'Tangdu Hospital, Air Force Medical University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Neurosurgery, orthopedics, thoracic surgery, oncology',
        zh: '神经外科、骨科、胸外科、肿瘤科',
        es: 'Neurocirugía, traumatología, cirugía torácica, oncología'
      },
      intl: {
        en: 'International clinic supporting overseas patients with interpretation',
        zh: '国际门诊为境外患者提供口译支持',
        es: 'Clínica internacional que apoya a pacientes extranjeros con interpretación'
      }
    },
    {
      zh: '西安交通大学第一附属医院',
      en: 'First Affiliated Hospital of Xi\'an Jiaotong University',
      type: 'public',
      tags: ['Grade 3A'],
      strength: {
        en: 'Cardiology, oncology, hepatobiliary surgery, orthopedics',
        zh: '心血管内科、肿瘤科、肝胆外科、骨科',
        es: 'Cardiología, oncología, cirugía hepatobiliar, traumatología'
      },
      intl: {
        en: 'International medical department with appointment coordination and English records',
        zh: '国际医疗部提供预约协调与英文病历',
        es: 'Departamento médico internacional con coordinación de citas e informes en inglés'
      }
    }
  ]
};

/**
 * Direct-flight coverage & stamina data for the lightweight module shown on
 * city guide pages (between the hospital shortlist and the practical-logistics /
 * FAQ blocks).
 *
 * Editorial rules:
 *   - Never list flight numbers, frequencies, fares or live timetables. Only the
 *     regional character of direct coverage and reference airport-to-hospital
 *     drive times. Route summaries always yield to the airline's current schedule.
 *   - `drive` times are off-peak reference ranges, not promises.
 *   - Shared labels, the transfer-fatigue note, the service-boundary sentence
 *     and the CTA label live under `cities.travel` in src/content/{en,zh,es}.js.
 *     The CTA links to /contact/?city=<id>#contact-form so the city is
 *     pre-selected on the inquiry form.
 *
 * Slots: `guangzhou` is the authored sample. `shanghai` and `beijing` are
 * reserved — fill a slot with the same shape and the module renders on that
 * city guide automatically, replacing the legacy `flights` block (which stays
 * in the content files for cities whose slot is still null).
 *
 * Slot shape:
 *   {
 *     airport: { code: 'CAN', name: { en, zh, es } },
 *     regions: [{ en, zh, es }, …],              // direct-coverage regions
 *     drive:   [{ area: { en, zh, es }, time: { en, zh, es } }, …],
 *     driveAside?: { en, zh, es }                // optional one-line footnote
 *   }
 */
export const CITY_TRAVEL = {
  // Reserved slots — fill with the same shape as guangzhou.
  shanghai: null,
  beijing: null,

  guangzhou: {
    airport: {
      code: 'CAN',
      name: {
        en: 'Guangzhou Baiyun International Airport',
        zh: '广州白云国际机场',
        es: 'Aeropuerto Internacional de Cantón Baiyun'
      }
    },
    regions: [
      { en: 'Southeast Asia', zh: '东南亚', es: 'Sudeste asiático' },
      { en: 'Middle East', zh: '中东', es: 'Oriente Medio' },
      { en: 'Africa', zh: '非洲', es: 'África' },
      { en: 'Oceania (selected routes)', zh: '大洋洲（部分航线）', es: 'Oceanía (rutas selectas)' },
      {
        en: 'Europe (selected direct routes)',
        zh: '欧洲（部分直飞）',
        es: 'Europa (rutas directas selectas)'
      },
      {
        en: 'North America (selected direct routes)',
        zh: '北美（部分直飞）',
        es: 'Norteamérica (rutas directas selectas)'
      }
    ],
    drive: [
      {
        area: { en: 'Yuexiu', zh: '越秀区', es: 'Yuexiu' },
        time: { en: '40–60 min', zh: '约 40–60 分钟', es: '40–60 min' }
      },
      {
        area: { en: 'Tianhe', zh: '天河区', es: 'Tianhe' },
        time: { en: '40–55 min', zh: '约 40–55 分钟', es: '40–55 min' }
      },
      {
        area: { en: 'Haizhu', zh: '海珠区', es: 'Haizhu' },
        time: { en: '45–60 min', zh: '约 45–60 分钟', es: '45–60 min' }
      }
    ],
    driveAside: {
      en: 'Most hospitals on the shortlist above are in Yuexiu; Clifford Hospital is in Panyu, about 55–75 minutes away.',
      zh: '上方短名单中的多数医院位于越秀区；祈福医院位于番禺区，车程约 55–75 分钟。',
      es: 'La mayoría de los hospitales de la lista anterior están en Yuexiu; el Clifford Hospital está en Panyu, a unos 55–75 minutos.'
    }
  }
};

/** Accreditation label shown on hospital cards, in display order. */
export const ACCREDITATION_TAGS = ['Grade 3A', 'JCI'];
