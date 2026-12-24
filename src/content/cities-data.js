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
 * Gateway cities, in editorial order. `tier` 1 = global direct-flight hub with
 * the broadest clinical depth; 2 = regional international hub with standout
 * specialties. `specialties` is ordered — the first three become the card tags.
 */
export const CITY_HUB = [
  {
    id: 'shanghai',
    tier: 1,
    region: 'east',
    airports: 'PVG / SHA',
    guide: 'city-shanghai',
    specialties: ['oncology', 'cardiology', 'fertility', 'screening', 'ophthalmology'],
    firstVisit: { en: '1–2 days', zh: '1–2 天', es: '1–2 días' }
  },
  {
    id: 'beijing',
    tier: 1,
    region: 'north',
    airports: 'PEK / PKX',
    guide: 'city-beijing',
    specialties: ['neurosurgery', 'orthopedics', 'cardiology', 'oncology'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'guangzhou',
    tier: 1,
    region: 'south',
    airports: 'CAN',
    guide: 'city-guangzhou',
    specialties: ['oncology', 'respiratory', 'fertility', 'dental', 'ophthalmology'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'shenzhen',
    tier: 2,
    region: 'south',
    airports: 'SZX',
    guide: null,
    specialties: ['screening', 'dental', 'ophthalmology', 'cardiology'],
    firstVisit: { en: '1–2 days', zh: '1–2 天', es: '1–2 días' }
  },
  {
    id: 'chengdu',
    tier: 2,
    region: 'southwest',
    airports: 'TFU / CTU',
    guide: null,
    specialties: ['tcm', 'orthopedics', 'oncology', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'hangzhou',
    tier: 2,
    region: 'east',
    airports: 'HGH',
    guide: null,
    specialties: ['oncology', 'cardiology', 'fertility', 'screening'],
    firstVisit: { en: '1–2 days', zh: '1–2 天', es: '1–2 días' }
  },
  {
    id: 'chongqing',
    tier: 2,
    region: 'southwest',
    airports: 'CKG',
    guide: null,
    specialties: ['oncology', 'cardiology', 'orthopedics', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'wuhan',
    tier: 2,
    region: 'central',
    airports: 'WUH',
    guide: null,
    specialties: ['cardiology', 'neurosurgery', 'oncology', 'dental'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'nanjing',
    tier: 2,
    region: 'east',
    airports: 'NKG',
    guide: null,
    specialties: ['oncology', 'cardiology', 'orthopedics', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  },
  {
    id: 'xian',
    tier: 2,
    region: 'northwest',
    airports: 'XIY',
    guide: null,
    specialties: ['orthopedics', 'oncology', 'cardiology', 'screening'],
    firstVisit: { en: '2–3 days', zh: '2–3 天', es: '2–3 días' }
  }
];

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

/** Regions used by the hub filter chips, in display order. */
export const HUB_REGION_KEYS = ['north', 'east', 'south', 'southwest', 'central', 'northwest'];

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
