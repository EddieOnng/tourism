/**
 * SinoMedDesk — city guide content for the seven Tier-2 gateway cities.
 *
 * Shanghai, Beijing and Guangzhou carry their full editorial blocks in
 * src/content/{en,zh,es}.js. The other gateway cities in CITY_HUB get the same
 * page template here, driven by this compact trilingual source: one positioning
 * line, specialty strengths, practical logistics and a short FAQ. Stats are
 * derived from CITY_HUB / HOSPITAL_NETWORK so hospital counts and airport
 * codes never drift.
 *
 * buildCityGuides(lang) returns a map keyed by city id, merged into
 * `content.cities` by build.mjs. Same shape as the three hand-authored guides.
 */
import { CITY_HUB, hubCity } from './cities-data.js';

const SHARED = {
  en: {
    eyebrow: 'City guide',
    strengthsH2: 'Where this city is strongest',
    hospitalsH2: 'Representative hospital network',
    hospitalsNote:
      'This is an illustrative shortlist, not a ranking. We re-verify accreditation status, department case volume and the treating team\'s subspecialty for each individual case before any referral. We have no exclusive affiliation with any facility listed.',
    practicalH2: 'Practical logistics',
    statTertiary: 'Tertiary (Grade A, Class 3) hospitals listed',
    statFirst: 'Days to first specialist consultation',
    statAirport: 'Main international airport',
    related: ['guide-costs', 'guide-visa']
  },
  zh: {
    eyebrow: '城市指南',
    strengthsH2: '这座城市的专科优势',
    hospitalsH2: '代表性医院网络',
    hospitalsNote:
      '以上为示例短名单，不构成排名。转介前我们会逐例复核认证状态、科室手术量与主诊团队的亚专业方向。我们与名单中的任何机构均无排他合作。',
    practicalH2: '落地与就诊安排',
    statTertiary: '本目录收录的三甲医院',
    statFirst: '首次专科问诊等待',
    statAirport: '主要国际机场',
    related: ['guide-costs', 'guide-visa']
  },
  es: {
    eyebrow: 'Guía de la ciudad',
    strengthsH2: 'Dónde destaca esta ciudad',
    hospitalsH2: 'Red hospitalaria representativa',
    hospitalsNote:
      'Es una lista ilustrativa, no un ranking. Antes de cualquier derivación verificamos caso por caso la acreditación vigente, el volumen del departamento y la subespecialidad del equipo tratante. No tenemos afiliación exclusiva con ninguna de las instituciones citadas.',
    practicalH2: 'Logística práctica',
    statTertiary: 'Hospitales terciarios (nivel A, clase 3) en el directorio',
    statFirst: 'Días hasta la primera consulta especializada',
    statAirport: 'Aeropuerto internacional principal',
    related: ['guide-costs', 'guide-visa']
  }
};

const DATA = {
  /* ------------------------------------------------------------------ */
  shenzhen: {
    h1: {
      en: 'Shenzhen medical tourism: hospitals, specialties and logistics',
      zh: '深圳就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Shenzhen: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Shenzhen is a young, fast-moving city on the border with Hong Kong. Its hospitals are strongest in preventive screening, dental and eye care and short-stay procedures, and its airport and cross-border links make it an easy first stop in mainland China.',
      zh: '深圳是一座紧邻香港的年轻城市，在健康体检、口腔、眼科与短住院手术方面效率很高；机场与跨境交通也让这里成为进入内地就医的轻松第一站。',
      es: 'Shenzhen es una ciudad joven y dinámica, pegada a Hong Kong. Sus hospitales destacan en chequeos preventivos, odontología, oftalmología y cirugía de estancia corta, y su aeropuerto y sus conexiones transfronterizas la convierten en una primera parada sencilla en China continental.'
    },
    strengths: {
      en: [
        'Health screening: public and private centres run structured checks with imaging, endoscopy and laboratory panels, often finished on the same day or the next.',
        'Dental implants and restorative dentistry, with short scheduling windows and many English-speaking private clinics.',
        'Ophthalmology, including cataract and refractive surgery at high-volume centres.',
        'Cardiology and general surgery at newer tertiary hospitals used to serving a large international business community.'
      ],
      zh: [
        '健康体检：公立与私立机构都有成熟套餐，影像、内镜与实验室检查多可在当天或次日完成。',
        '口腔种植与修复：排期快，英语接诊的私立诊所较多。',
        '眼科：白内障与屈光手术在多家高手术量中心常态化开展。',
        '心血管与普外科：新建三甲医院设备新，服务国际商务人群的经验较多。'
      ],
      es: [
        'Chequeos de salud: centros públicos y privados ofrecen programas estructurados con imagen, endoscopia y analíticas, a menudo en el mismo día o al día siguiente.',
        'Implantología y odontología restauradora, con agendas rápidas y muchas clínicas privadas que atienden en inglés.',
        'Oftalmología, incluidas cataratas y cirugía refractiva, en centros de alto volumen.',
        'Cardiología y cirugía general en hospitales terciarios de construcción reciente, acostumbrados a una comunidad internacional de negocios.'
      ]
    },
    practical: {
      en: [
        'Arrival: Shenzhen Bao\'an (SZX) handles international flights; Hong Kong International Airport is about an hour away by ferry or cross-border rail, which widens route options.',
        'Typical stay: 1–3 days for screening or dental work, 3–7 days for short surgical procedures and follow-up.',
        'Language: Mandarin and Cantonese are both widely spoken; private hospitals and international clinics usually work in English, and we add medical interpretation for every consultation.',
        'Records: bring recent imaging and laboratory results. We check current rules for carrying records or samples across the border before you travel.'
      ],
      zh: [
        '抵达：深圳宝安国际机场（SZX）执飞国际航线；香港国际机场经渡轮或跨境铁路约 1 小时可达，航线选择更宽。',
        '停留：体检或看牙约 1–3 天；短住院手术及复查约 3–7 天。',
        '语言：普通话与粤语通行；私立医院与国际诊所多以英语接诊，我们为每次问诊安排医学口译。',
        '资料：请携带近期影像与化验结果；跨境携带病历或标本按现行规定执行，我们会在出发前确认。'
      ],
      es: [
        'Llegada: el aeropuerto de Bao\'an (SZX) opera vuelos internacionales; el aeropuerto de Hong Kong está a una hora en ferry o tren transfronterizo, lo que amplía las rutas disponibles.',
        'Estancia: 1–3 días para un chequeo o tratamiento dental; 3–7 días para cirugía menor y revisión.',
        'Idioma: se hablan mandarín y cantonés; los hospitales privados y las clínicas internacionales suelen atender en inglés y añadimos interpretación médica en cada consulta.',
        'Documentación: traiga estudios de imagen y analíticas recientes. Confirmamos las normas vigentes para cruzar la frontera con informes o muestras antes de que viaje.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Is Shenzhen a good choice for a full health check?',
          a: 'Yes. Screening is one of the city\'s strongest services: tertiary and private hospitals run structured packages with imaging, endoscopy and laboratory panels, often completed in one or two days. We match the package to your age, family history and symptoms instead of selling a fixed menu.'
        },
        {
          q: 'Can I combine treatment in Shenzhen with a trip to Hong Kong?',
          a: 'Many patients do. The border is about an hour away by rail or ferry, so a screening or dental visit fits inside a longer trip. We plan the hospital days first and build the travel around them.'
        },
        {
          q: 'What is Shenzhen not the best choice for?',
          a: 'For very complex oncology, transplant or rare disease, Shanghai, Beijing or Guangzhou usually have deeper subspecialty teams. We say so when it is true and suggest the better city instead of filling a slot here.'
        }
      ],
      zh: [
        {
          q: '深圳适合做全面体检吗？',
          a: '适合，体检是深圳最强的服务之一。公立三甲与私立医院都有结构化套餐，包含影像、内镜与实验室检查，通常一到两天可以完成。我们会按年龄、家族史与症状匹配项目，而不是卖固定套餐。'
        },
        {
          q: '可以顺便去香港吗？',
          a: '不少患者会这样安排。深圳到香港约 1 小时，体检或看牙可以放进一次较长的行程。我们通常先排定医院时间，再围绕它安排旅行。'
        },
        {
          q: '哪些情况不建议选深圳？',
          a: '非常复杂的肿瘤、移植或罕见病，上海、北京、广州的亚专科团队通常更深。遇到这种情况我们会直接说明，并建议更合适的城市，而不是硬把病例留在这里。'
        }
      ],
      es: [
        {
          q: '¿Shenzhen es buena opción para un chequeo completo?',
          a: 'Sí. El chequeo es uno de sus servicios más sólidos: hospitales terciarios y privados ofrecen programas con imagen, endoscopia y analíticas que suelen completarse en uno o dos días. Adaptamos el programa a su edad, antecedentes familiares y síntomas, en lugar de vender un paquete fijo.'
        },
        {
          q: '¿Puedo combinar el tratamiento en Shenzhen con un viaje a Hong Kong?',
          a: 'Muchos pacientes lo hacen. La frontera está a una hora en tren o ferry, así que un chequeo o una visita dental encaja en un viaje más largo. Primero fijamos los días de hospital y después organizamos el viaje.'
        },
        {
          q: '¿Para qué no es Shenzhen la mejor opción?',
          a: 'En oncología muy compleja, trasplantes o enfermedades raras, Shanghái, Pekín o Cantón suelen tener equipos de subespecialidad más profundos. Lo decimos cuando es así y proponemos la ciudad más adecuada en lugar de ocupar una plaza aquí.'
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ */
  chengdu: {
    h1: {
      en: 'Chengdu medical tourism: hospitals, specialties and logistics',
      zh: '成都就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Chengdú: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Chengdu is the medical hub of western China, anchored by West China Hospital and its school of stomatology, and by a deep tradition of traditional Chinese medicine. Costs are lower than on the coast and long stays are easier to arrange.',
      zh: '成都是西部医疗中心，以华西医院、华西口腔以及深厚的中医传统为支柱；费用低于沿海，长期停留也更容易安排。',
      es: 'Chengdú es el centro médico del oeste de China, con el Hospital West China y su facultad de estomatología como referentes, y una larga tradición de medicina tradicional china. Los costes son menores que en la costa y las estancias largas son más fáciles de organizar.'
    },
    strengths: {
      en: [
        'Traditional Chinese medicine and integrated rehabilitation, with national-level TCM hospitals and structured inpatient programmes.',
        'Dentistry and oral surgery through a national referral centre for stomatology.',
        'Orthopedics, rehabilitation and chronic pain management at high-volume tertiary hospitals.',
        'Complex oncology and internal medicine at West China Hospital, including multidisciplinary review of difficult cases.'
      ],
      zh: [
        '中医与中西医结合康复：国家级中医医院与成熟的住院康复项目。',
        '口腔与颌面外科：依托全国口腔医学的标杆机构。',
        '骨科、康复与慢性疼痛管理：大型三甲医院手术量大。',
        '复杂肿瘤与内科：华西医院可组织多学科会诊，处理疑难病例。'
      ],
      es: [
        'Medicina tradicional china y rehabilitación integrada, con hospitales de referencia nacional y programas de ingreso estructurados.',
        'Odontología y cirugía oral en un centro de referencia nacional para la estomatología.',
        'Traumatología, rehabilitación y dolor crónico en hospitales terciarios de gran volumen.',
        'Oncología compleja y medicina interna en el Hospital West China, con revisión multidisciplinar de casos difíciles.'
      ]
    },
    practical: {
      en: [
        'Arrival: Tianfu (TFU) is the main international gateway; Shuangliu (CTU) serves regional routes. Both are 30–60 minutes from the central hospital districts.',
        'Typical stay: 3–5 days for screening or an outpatient plan, 10–21 days for rehabilitation or TCM programmes, 10–14 days for major surgery.',
        'Language: Mandarin is the clinical language and everyday English is less common than in Shanghai or Beijing. Interpretation and translated records are booked for every appointment we coordinate.',
        'Cost: hospital fees follow provincial pricing, while hotels and daily living cost noticeably less than in tier 1 cities — which matters during a long rehabilitation stay.'
      ],
      zh: [
        '抵达：天府国际机场（TFU）是主要国际门户；双流机场（CTU）以区域航线为主。两者到主要医院片区约 30–60 分钟。',
        '停留：体检或门诊方案约 3–5 天；康复或中医项目约 10–21 天；大手术约 10–14 天。',
        '语言：临床语言为普通话，日常英语普及度低于上海、北京；我们为每次预约安排口译并翻译病历。',
        '费用：医疗服务按省级价格执行，酒店与日常开销明显低于一线城市，长期康复更从容。'
      ],
      es: [
        'Llegada: Tianfu (TFU) es la principal puerta internacional; Shuangliu (CTU) atiende rutas regionales. Ambos están a 30–60 minutos de las zonas hospitalarias centrales.',
        'Estancia: 3–5 días para un chequeo o un plan ambulatorio; 10–21 días para rehabilitación o programas de MTC; 10–14 días para cirugía mayor.',
        'Idioma: el idioma clínico es el mandarín y el inglés cotidiano es menos habitual que en Shanghái o Pekín. Reservamos interpretación y traducción de informes para cada cita que coordinamos.',
        'Coste: las tarifas hospitalarias siguen los precios provinciales, mientras que hoteles y vida diaria cuestan bastante menos que en ciudades de primer nivel, algo decisivo en una rehabilitación larga.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Is Chengdu a good place for rehabilitation or traditional Chinese medicine?',
          a: 'Yes — it is one of the strongest cities in China for both. Programmes usually run one to three weeks and combine physiotherapy, acupuncture and herbal medicine under a supervising physician. We confirm the programme, duration and price in writing before you travel.'
        },
        {
          q: 'Is English spoken in Chengdu hospitals?',
          a: 'Less than in Shanghai or Beijing. The larger hospitals have international services, but day-to-day departments work in Chinese, so interpretation is included by default in any Chengdu coordination.'
        },
        {
          q: 'How does Chengdu compare on cost?',
          a: 'For the same procedure, public tertiary fees are set provincially and are broadly similar across the country. The real difference is accommodation and living costs during a long stay, which are typically lower than in Shanghai, Beijing or Guangzhou.'
        }
      ],
      zh: [
        {
          q: '成都适合做康复或中医治疗吗？',
          a: '适合，这两项都是成都的强项。疗程通常 1–3 周，由主管医师统筹理疗、针灸与中药。出发前我们会书面确认项目内容、疗程与费用。'
        },
        {
          q: '成都医院英语普及吗？',
          a: '不如上海、北京。大型医院设有国际服务，但日常科室以中文为主，因此成都的协调服务默认包含口译。'
        },
        {
          q: '成都的费用水平如何？',
          a: '同一项目的公立三甲收费按省定价格，各地差别不大；真正的差别在于长期停留期间的住宿与生活开销，成都通常低于上海、北京、广州。'
        }
      ],
      es: [
        {
          q: '¿Chengdú es buena opción para rehabilitación o medicina tradicional china?',
          a: 'Sí, es una de las ciudades más fuertes de China en ambas. Los programas suelen durar de una a tres semanas y combinan fisioterapia, acupuntura y fitoterapia bajo supervisión médica. Confirmamos por escrito el programa, la duración y el precio antes de que viaje.'
        },
        {
          q: '¿Se habla inglés en los hospitales de Chengdú?',
          a: 'Menos que en Shanghái o Pekín. Los hospitales grandes tienen servicios internacionales, pero los departamentos cotidianos trabajan en chino, así que la interpretación se incluye por defecto en cualquier coordinación en Chengdú.'
        },
        {
          q: '¿Cómo queda Chengdú en costes?',
          a: 'Para el mismo procedimiento, las tarifas públicas terciarias se fijan por provincia y son similares en todo el país. La diferencia real está en el alojamiento y los gastos diarios durante una estancia larga, normalmente más bajos que en Shanghái, Pekín o Cantón.'
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ */
  hangzhou: {
    h1: {
      en: 'Hangzhou medical tourism: hospitals, specialties and logistics',
      zh: '杭州就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Hangzhou: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Hangzhou pairs the Zhejiang University hospital system with lower costs than nearby Shanghai, about 45–60 minutes away by high-speed rail. It suits patients who want top-tier care in a calmer city.',
      zh: '杭州拥有浙大系医院体系，费用低于邻近的上海，高铁 45–60 分钟即可到达。适合希望在一座节奏更舒缓的城市获得高水平治疗的患者。',
      es: 'Hangzhou combina el sistema hospitalario de la Universidad de Zhejiang con costes más bajos que Shanghái, a solo 45–60 minutos en tren de alta velocidad. Encaja con pacientes que buscan atención de primer nivel en una ciudad más tranquila.'
    },
    strengths: {
      en: [
        'Oncology, hepatobiliary and pancreatic surgery, and organ transplantation through the Zhejiang University hospitals.',
        'Cardiology and cardiac surgery, including minimally invasive and structural heart procedures.',
        'Fertility and IVF through long-established reproductive medicine centres.',
        'Executive screening and health management in a quieter, less congested city.'
      ],
      zh: [
        '肿瘤、肝胆胰外科与器官移植：浙大系医院的核心强项。',
        '心血管内科与心脏外科：微创与结构性心脏病介入。',
        '生殖医学与试管婴儿：多家长期运行的生殖中心。',
        '健康体检与健康管理：城市拥挤度低，流程更从容。'
      ],
      es: [
        'Oncología, cirugía hepatobiliar y pancreática y trasplantes de órganos en los hospitales de la Universidad de Zhejiang.',
        'Cardiología y cirugía cardíaca, incluidas técnicas mínimamente invasivas y cardiopatía estructural.',
        'Fertilidad y FIV en centros de reproducción asistida consolidados.',
        'Chequeos ejecutivos y gestión de la salud en una ciudad menos masificada.'
      ]
    },
    practical: {
      en: [
        'Arrival: Hangzhou Xiaoshan (HGH) has regional and selected long-haul routes; Shanghai\'s airports are 45–60 minutes away by high-speed rail, which widens flight options.',
        'Typical stay: 2–4 days for screening or a second opinion, 10–14 days for major surgery.',
        'Language: Mandarin; international departments and private hospitals offer some English support, and we add interpretation and translated records.',
        'Cost: hospital pricing follows Zhejiang provincial rules and hotels cost less than in Shanghai, so a longer stay is easier to absorb.'
      ],
      zh: [
        '抵达：杭州萧山国际机场（HGH）有区域航线与部分远程航线；上海各机场高铁 45–60 分钟可达，航线选择更宽。',
        '停留：体检或二次意见约 2–4 天；大手术约 10–14 天。',
        '语言：以普通话为主，国际部与私立医院提供部分英语服务；我们补充口译与病历翻译。',
        '费用：按浙江省定价，酒店低于上海，较长停留更易承受。'
      ],
      es: [
        'Llegada: Hangzhou Xiaoshan (HGH) tiene rutas regionales y algunos vuelos de largo radio; los aeropuertos de Shanghái están a 45–60 minutos en tren de alta velocidad, lo que amplía las opciones de vuelo.',
        'Estancia: 2–4 días para un chequeo o una segunda opinión; 10–14 días para cirugía mayor.',
        'Idioma: mandarín; los departamentos internacionales y los hospitales privados ofrecen cierto apoyo en inglés y añadimos interpretación y traducción de informes.',
        'Coste: las tarifas siguen la normativa provincial de Zhejiang y los hoteles cuestan menos que en Shanghái, lo que facilita una estancia más larga.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Is Hangzhou a good alternative to Shanghai?',
          a: 'For oncology, hepatobiliary surgery, cardiology and fertility, yes. For a case that needs several rare subspecialties in one place, Shanghai may still be deeper. We compare both and give you the reason for the recommendation.'
        },
        {
          q: 'Can I see a Shanghai specialist while staying in Hangzhou?',
          a: 'It is physically easy by high-speed rail, but we usually keep one treating team. Splitting care between two hospitals often means duplicate tests and conflicting plans, so we advise case by case.'
        },
        {
          q: 'Are there private international hospitals in Hangzhou?',
          a: 'Yes, alongside the public tertiary system. As everywhere on this site, we verify current accreditation and department fit for your case before any referral.'
        }
      ],
      zh: [
        {
          q: '杭州可以替代上海吗？',
          a: '在肿瘤、肝胆外科、心血管与生殖医学方面可以，且水平扎实。若病例需要多个罕见亚专科集中在一地，上海仍然更深。我们会同时比较两地并说明推荐理由。'
        },
        {
          q: '住在杭州、去上海看专家可行吗？',
          a: '高铁上可行，但我们通常建议由同一支治疗团队负责。两地分诊容易造成重复检查与方案冲突，需按病例判断。'
        },
        {
          q: '杭州有私立国际医院吗？',
          a: '有，与公立三甲体系并存。与本站其他页面一样，转介前我们会逐例核实当前认证与科室匹配度。'
        }
      ],
      es: [
        {
          q: '¿Hangzhou es una buena alternativa a Shanghái?',
          a: 'En oncología, cirugía hepatobiliar, cardiología y fertilidad, sí. Si el caso requiere varias subespecialidades poco frecuentes en un mismo centro, Shanghái puede seguir siendo más profundo. Comparamos ambas y le explicamos el motivo de la recomendación.'
        },
        {
          q: '¿Puedo ver a un especialista en Shanghái alojándome en Hangzhou?',
          a: 'Es sencillo en tren de alta velocidad, pero solemos mantener un solo equipo tratante. Repartir la atención entre dos hospitales suele implicar pruebas duplicadas y planes contradictorios, así que lo valoramos caso por caso.'
        },
        {
          q: '¿Hay hospitales internacionales privados en Hangzhou?',
          a: 'Sí, junto al sistema público terciario. Como en toda esta web, verificamos la acreditación vigente y el encaje del departamento antes de cualquier derivación.'
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ */
  chongqing: {
    h1: {
      en: 'Chongqing medical tourism: hospitals, specialties and logistics',
      zh: '重庆就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Chongqing: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Chongqing is a western municipality with a compact cluster of university and former military hospitals. It is a strong option for cardiology, orthopedics, paediatrics and oncology at lower cost than the coast.',
      zh: '重庆是西部直辖市，大学附属医院与部队医院集中。心血管、骨科、儿科与肿瘤是相对强项，费用低于沿海。',
      es: 'Chongqing es un municipio del oeste con un grupo compacto de hospitales universitarios y antiguos hospitales militares. Es una buena opción en cardiología, traumatología, pediatría y oncología, con costes menores que en la costa.'
    },
    strengths: {
      en: [
        'Cardiology and cardiac surgery, with high-volume interventional and surgical programmes.',
        'Orthopedics, spine surgery and trauma care at large tertiary centres.',
        'Paediatrics through a national children\'s referral hospital.',
        'Oncology and general surgery, with shorter waits than in tier 1 cities.'
      ],
      zh: [
        '心血管内科与心脏外科：介入与外科手术量都很大。',
        '骨科、脊柱与创伤：大型三甲医院经验丰富。',
        '儿科：国家级儿童医院之一。',
        '肿瘤与普外科：等待时间通常短于一线城市。'
      ],
      es: [
        'Cardiología y cirugía cardíaca, con programas intervencionistas y quirúrgicos de gran volumen.',
        'Traumatología, cirugía de columna y atención al trauma en grandes centros terciarios.',
        'Pediatría en un hospital infantil de referencia nacional.',
        'Oncología y cirugía general, con esperas más cortas que en ciudades de primer nivel.'
      ]
    },
    practical: {
      en: [
        'Arrival: Chongqing Jiangbei (CKG) handles international flights and is 30–60 minutes from the central hospital districts.',
        'Typical stay: 2–4 days for consultation or screening, 10–14 days for major surgery.',
        'Language: Mandarin; English is less common than in Shanghai or Beijing, so interpretation and translated records are included.',
        'Cost: provincial pricing for hospital fees and lower hotel and living costs than the coast.'
      ],
      zh: [
        '抵达：重庆江北国际机场（CKG）执飞国际航线，到主要医院片区约 30–60 分钟。',
        '停留：问诊或体检约 2–4 天；大手术约 10–14 天。',
        '语言：以普通话为主，英语普及度低于上海、北京，口译与病历翻译包含在协调服务中。',
        '费用：医疗服务按省级价格执行，酒店与生活开销低于沿海。'
      ],
      es: [
        'Llegada: Chongqing Jiangbei (CKG) opera vuelos internacionales y está a 30–60 minutos de las zonas hospitalarias centrales.',
        'Estancia: 2–4 días para consulta o chequeo; 10–14 días para cirugía mayor.',
        'Idioma: mandarín; el inglés es menos habitual que en Shanghái o Pekín, por lo que la interpretación y la traducción de informes están incluidas.',
        'Coste: tarifas hospitalarias provinciales y hoteles y vida diaria más económicos que en la costa.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Is Chongqing a good choice for heart treatment?',
          a: 'It is one of the stronger cities in western China for cardiology and cardiac surgery, with large interventional volumes. For rare structural or congenital cases we compare it with Shanghai and Beijing before recommending.'
        },
        {
          q: 'Is English spoken in Chongqing hospitals?',
          a: 'Less than in first-tier cities. The largest hospitals have international services, but daily departments work in Chinese; we provide interpretation for every visit.'
        },
        {
          q: 'Is it easy to reach Chongqing from abroad?',
          a: 'CKG has direct routes across Asia and selected long-haul flights; many patients connect through Shanghai, Beijing, Guangzhou or Chengdu. We plan arrival with a buffer before the first appointment.'
        }
      ],
      zh: [
        {
          q: '重庆适合看心脏吗？',
          a: '在西部，重庆的心血管内科与心脏外科属于较强梯队，介入手术量大。遇到罕见的结构性或先天性心脏病例，我们会先与上海、北京比较再给建议。'
        },
        {
          q: '重庆医院英语普及吗？',
          a: '不如一线城市。最大的几家医院设有国际服务，但日常科室以中文为主，我们为每次就诊提供口译。'
        },
        {
          q: '从国外到重庆方便吗？',
          a: 'CKG 有亚洲区域直飞与部分远程航线，不少患者经上海、北京、广州或成都中转。我们会预留抵达与首诊之间的缓冲时间。'
        }
      ],
      es: [
        {
          q: '¿Chongqing es buena opción para tratar el corazón?',
          a: 'Es una de las ciudades más sólidas del oeste de China en cardiología y cirugía cardíaca, con grandes volúmenes de intervencionismo. En casos estructurales o congénitos poco frecuentes la comparamos con Shanghái y Pekín antes de recomendar.'
        },
        {
          q: '¿Se habla inglés en los hospitales de Chongqing?',
          a: 'Menos que en ciudades de primer nivel. Los hospitales más grandes tienen servicios internacionales, pero los departamentos diarios trabajan en chino; facilitamos interpretación en cada visita.'
        },
        {
          q: '¿Es fácil llegar a Chongqing desde el extranjero?',
          a: 'CKG tiene vuelos directos por Asia y algunos de largo radio; muchos pacientes conectan vía Shanghái, Pekín, Cantón o Chengdú. Planificamos la llegada con margen antes de la primera cita.'
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ */
  wuhan: {
    h1: {
      en: 'Wuhan medical tourism: hospitals, specialties and logistics',
      zh: '武汉就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Wuhan: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Wuhan sits at the centre of China\'s high-speed rail network and hosts Tongji and Union hospitals, two of the country\'s largest tertiary institutions. It is a practical choice for cardiology, neurosurgery and dental care in central China.',
      zh: '武汉位于中国高铁网中心，拥有同济、协和两家规模位居全国前列的医院。心血管、神经外科与口腔是中部地区的实用选择。',
      es: 'Wuhan está en el centro de la red china de alta velocidad y alberga los hospitales Tongji y Union, dos de los mayores del país. Es una opción práctica para cardiología, neurocirugía y odontología en el centro de China.'
    },
    strengths: {
      en: [
        'Cardiology and cardiac surgery, including dedicated heart centres and large interventional volumes.',
        'Neurosurgery and neurology at major university hospitals.',
        'Dental and oral surgery through one of the most established stomatology schools and hospitals in China.',
        'Oncology and organ transplantation, with shorter waits and lower stay costs than the coast.'
      ],
      zh: [
        '心血管内科与心脏外科：设有专门的心脏中心，介入手术量大。',
        '神经外科与神经内科：大学附属医院实力扎实。',
        '口腔与颌面外科：依托国内历史最久的口腔医学院系之一。',
        '肿瘤与器官移植：等待时间与停留成本低于沿海。'
      ],
      es: [
        'Cardiología y cirugía cardíaca, con centros cardiológicos dedicados y grandes volúmenes de intervencionismo.',
        'Neurocirugía y neurología en hospitales universitarios de primer nivel.',
        'Odontología y cirugía oral en una de las facultades y hospitales de estomatología más consolidadas del país.',
        'Oncología y trasplante de órganos, con esperas más cortas y estancias más económicas que en la costa.'
      ]
    },
    practical: {
      en: [
        'Arrival: Wuhan Tianhe (WUH) has direct regional and selected long-haul routes; high-speed rail reaches Shanghai, Beijing and Guangzhou in about 4–5 hours.',
        'Typical stay: 2–4 days for consultation or screening, 10–14 days for major surgery.',
        'Language: Mandarin; English readiness is moderate, so interpretation and translated records are included.',
        'Cost: provincial pricing and noticeably lower hotel costs than tier 1 cities.'
      ],
      zh: [
        '抵达：武汉天河国际机场（WUH）有区域直飞与部分远程航线；高铁到上海、北京、广州约 4–5 小时。',
        '停留：问诊或体检约 2–4 天；大手术约 10–14 天。',
        '语言：以普通话为主，英语普及度中等，口译与病历翻译包含在协调服务中。',
        '费用：按省级价格执行，酒店开销明显低于一线城市。'
      ],
      es: [
        'Llegada: Wuhan Tianhe (WUH) tiene rutas regionales directas y algunos vuelos de largo radio; el tren de alta velocidad llega a Shanghái, Pekín y Cantón en unas 4–5 horas.',
        'Estancia: 2–4 días para consulta o chequeo; 10–14 días para cirugía mayor.',
        'Idioma: mandarín; el inglés es moderado, así que la interpretación y la traducción de informes están incluidas.',
        'Coste: tarifas provinciales y hoteles claramente más económicos que en ciudades de primer nivel.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Why choose Wuhan over Shanghai or Beijing?',
          a: 'Wait times are usually shorter and living costs lower, while the top departments are genuinely large. For highly specialised procedures we still check whether a coastal centre has more depth for your exact diagnosis.'
        },
        {
          q: 'Is Wuhan well connected for follow-up travel?',
          a: 'Yes. It is a rail hub: Shanghai, Beijing and Guangzhou are roughly 4–5 hours away by high-speed train, and WUH has international flights.'
        },
        {
          q: 'What about dental treatment in Wuhan?',
          a: 'The university stomatology hospital is one of the most established in China for implants, orthodontics and oral surgery. As always, we confirm the treating department and schedule before you book flights.'
        }
      ],
      zh: [
        {
          q: '为什么选武汉而不是上海、北京？',
          a: '等待时间通常更短、生活成本更低，而头部科室的规模确实很大。遇到高度专精的术式，我们仍会核实沿海中心在您具体病种上是否更深。'
        },
        {
          q: '武汉去其他城市复诊方便吗？',
          a: '方便。武汉是铁路枢纽，高铁到上海、北京、广州约 4–5 小时，WUH 也有国际航线。'
        },
        {
          q: '在武汉看牙怎么样？',
          a: '这所大学的口腔医院在种植、正畸与颌面外科方面积淀很深。与其他城市一样，我们会在订机票前确认接诊科室与排期。'
        }
      ],
      es: [
        {
          q: '¿Por qué elegir Wuhan frente a Shanghái o Pekín?',
          a: 'Las esperas suelen ser más cortas y el coste de vida menor, y los mejores departamentos tienen un tamaño real. En procedimientos muy especializados comprobamos igualmente si un centro costero tiene más profundidad para su diagnóstico exacto.'
        },
        {
          q: '¿Wuhan está bien conectada para revisiones?',
          a: 'Sí. Es un nudo ferroviario: Shanghái, Pekín y Cantón están a unas 4–5 horas en tren de alta velocidad y WUH tiene vuelos internacionales.'
        },
        {
          q: '¿Y el tratamiento dental en Wuhan?',
          a: 'El hospital universitario de estomatología es uno de los más consolidados de China en implantes, ortodoncia y cirugía oral. Como siempre, confirmamos el departamento tratante y la agenda antes de comprar los vuelos.'
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ */
  nanjing: {
    h1: {
      en: 'Nanjing medical tourism: hospitals, specialties and logistics',
      zh: '南京就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Nankín: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Nanjing combines the Jiangsu provincial hospital system with a direct high-speed rail link to Shanghai, roughly one to one and a half hours away. It is a lower-cost option for oncology, cardiology and orthopedics that keeps Shanghai within reach.',
      zh: '南京拥有江苏省人民医院体系，高铁 1–1.5 小时直达上海。肿瘤、心血管与骨科在这里可以用更低的成本完成，同时保留上海的可及性。',
      es: 'Nankín combina el sistema hospitalario provincial de Jiangsu con un enlace directo de alta velocidad a Shanghái, a una hora u hora y media. Es una opción más económica en oncología, cardiología y traumatología que mantiene Shanghái al alcance.'
    },
    strengths: {
      en: [
        'Oncology, including dedicated cancer hospital services and multidisciplinary review.',
        'Cardiology and cardiac surgery at large provincial and university hospitals.',
        'Orthopedics and spine surgery, with high-volume joint replacement programmes.',
        'Executive screening and health management at lower cost than Shanghai.'
      ],
      zh: [
        '肿瘤：专科肿瘤医院与多学科会诊并行。',
        '心血管内科与心脏外科：省级与大学附属医院规模大。',
        '骨科与脊柱：关节置换手术量大。',
        '健康体检与健康管理：费用低于上海。'
      ],
      es: [
        'Oncología, con hospital oncológico especializado y revisión multidisciplinar.',
        'Cardiología y cirugía cardíaca en grandes hospitales provinciales y universitarios.',
        'Traumatología y cirugía de columna, con programas de prótesis articular de gran volumen.',
        'Chequeos ejecutivos y gestión de la salud a menor coste que en Shanghái.'
      ]
    },
    practical: {
      en: [
        'Arrival: Nanjing Lukou (NKG) has regional and selected international routes; Shanghai is 1–1.5 hours away by high-speed rail.',
        'Typical stay: 2–4 days for consultation or screening, 10–14 days for major surgery.',
        'Language: Mandarin; international departments offer some English support, and we add interpretation and translated records.',
        'Cost: Jiangsu provincial pricing with lower hotel costs than Shanghai.'
      ],
      zh: [
        '抵达：南京禄口国际机场（NKG）有区域航线与部分国际航线；高铁到上海约 1–1.5 小时。',
        '停留：问诊或体检约 2–4 天；大手术约 10–14 天。',
        '语言：以普通话为主，国际部提供部分英语服务；我们补充口译与病历翻译。',
        '费用：按江苏省定价，酒店低于上海。'
      ],
      es: [
        'Llegada: Nankín Lukou (NKG) tiene rutas regionales y algunos vuelos internacionales; Shanghái está a 1–1,5 horas en tren de alta velocidad.',
        'Estancia: 2–4 días para consulta o chequeo; 10–14 días para cirugía mayor.',
        'Idioma: mandarín; los departamentos internacionales ofrecen cierto apoyo en inglés y añadimos interpretación y traducción de informes.',
        'Coste: tarifas provinciales de Jiangsu con hoteles más económicos que en Shanghái.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Is Nanjing a good alternative to Shanghai?',
          a: 'For oncology, cardiology and orthopedics, yes, and it is close enough to bring Shanghai specialists into the conversation if needed. We compare waiting time, cost and department depth before recommending.'
        },
        {
          q: 'How far is Nanjing from Shanghai?',
          a: 'About one to one and a half hours by high-speed rail, so a Shanghai flight can be used for arrival or departure.'
        },
        {
          q: 'Are English services available in Nanjing hospitals?',
          a: 'At the larger hospitals and international departments, to a moderate degree. Interpretation and translated records are included in any coordination we arrange.'
        }
      ],
      zh: [
        {
          q: '南京可以替代上海吗？',
          a: '在肿瘤、心血管与骨科方面可以，而且距离足够近，必要时可以把上海的专家意见纳入讨论。我们会在比较等待时间、费用与科室深度后给出建议。'
        },
        {
          q: '南京离上海多远？',
          a: '高铁约 1–1.5 小时，可以直接使用上海的航班进出。'
        },
        {
          q: '南京医院有英语服务吗？',
          a: '大型医院与国际部有中等程度的英语服务。我们安排的协调服务包含口译与病历翻译。'
        }
      ],
      es: [
        {
          q: '¿Nankín es una buena alternativa a Shanghái?',
          a: 'En oncología, cardiología y traumatología, sí, y está lo bastante cerca como para incorporar la opinión de especialistas de Shanghái si hace falta. Comparamos espera, coste y profundidad del departamento antes de recomendar.'
        },
        {
          q: '¿A qué distancia está Nankín de Shanghái?',
          a: 'A una hora u hora y media en tren de alta velocidad, así que puede usar un vuelo a Shanghái para llegar o para volver.'
        },
        {
          q: '¿Hay servicios en inglés en los hospitales de Nankín?',
          a: 'En los hospitales grandes y departamentos internacionales, en grado moderado. La interpretación y la traducción de informes se incluyen en cualquier coordinación que organizamos.'
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ */
  xian: {
    h1: {
      en: 'Xi\'an medical tourism: hospitals, specialties and logistics',
      zh: '西安就医指南：医院、专科与落地安排',
      es: 'Turismo médico en Xi\'an: hospitales, especialidades y logística'
    },
    lead: {
      en: 'Xi\'an is the medical centre of north-west China, with the Air Force Medical University hospitals and Xi\'an Jiaotong University\'s first affiliated hospital. It is especially strong in orthopedics, dental care and oncology.',
      zh: '西安是西北地区的医疗中心，拥有空军军医大学系统的西京、唐都医院以及西安交大一附院，骨科、口腔与肿瘤尤为突出。',
      es: 'Xi\'an es el centro médico del noroeste de China, con los hospitales de la Universidad Médica de la Fuerza Aérea y el primer hospital afiliado de la Universidad de Xi\'an Jiaotong. Destaca sobre todo en traumatología, odontología y oncología.'
    },
    strengths: {
      en: [
        'Orthopedics, spine surgery and joint replacement at very high-volume centres.',
        'Dental and oral surgery through one of China\'s leading stomatology schools and hospitals.',
        'Oncology and general surgery at large tertiary and provincial cancer centres.',
        'Cardiology and neurology, with shorter waits and lower stay costs than the coast.'
      ],
      zh: [
        '骨科、脊柱与关节置换：手术量位居全国前列的中心。',
        '口腔与颌面外科：国内最早的口腔医学院系之一。',
        '肿瘤与普外科：大型三甲与省级肿瘤医院。',
        '心血管与神经内科：等待时间与停留成本低于沿海。'
      ],
      es: [
        'Traumatología, cirugía de columna y prótesis articular en centros de muy alto volumen.',
        'Odontología y cirugía oral en una de las facultades y hospitales de estomatología más reconocidas del país.',
        'Oncología y cirugía general en grandes hospitales terciarios y centros oncológicos provinciales.',
        'Cardiología y neurología, con esperas más cortas y estancias más económicas que en la costa.'
      ]
    },
    practical: {
      en: [
        'Arrival: Xi\'an Xianyang (XIY) has direct routes across Asia and selected long-haul flights; it is about 45–70 minutes from the central hospital districts.',
        'Typical stay: 2–4 days for consultation or screening, 10–14 days for major surgery.',
        'Language: Mandarin; English readiness is moderate, so interpretation and translated records are included.',
        'Cost: provincial pricing with lower hotel and living costs than tier 1 cities.'
      ],
      zh: [
        '抵达：西安咸阳国际机场（XIY）有亚洲区域直飞与部分远程航线，到主要医院片区约 45–70 分钟。',
        '停留：问诊或体检约 2–4 天；大手术约 10–14 天。',
        '语言：以普通话为主，英语普及度中等，口译与病历翻译包含在协调服务中。',
        '费用：按省级价格执行，酒店与生活开销低于一线城市。'
      ],
      es: [
        'Llegada: Xi\'an Xianyang (XIY) tiene rutas directas por Asia y algunos vuelos de largo radio; está a 45–70 minutos de las zonas hospitalarias centrales.',
        'Estancia: 2–4 días para consulta o chequeo; 10–14 días para cirugía mayor.',
        'Idioma: mandarín; el inglés es moderado, así que la interpretación y la traducción de informes están incluidas.',
        'Coste: tarifas provinciales con hoteles y vida diaria más económicos que en ciudades de primer nivel.'
      ]
    },
    faq: {
      en: [
        {
          q: 'Is Xi\'an a good choice for joint replacement?',
          a: 'Yes — orthopedics is one of the city\'s strongest specialties, with high surgical volumes at several tertiary hospitals. We match the specific joint, the implant type and the surgeon\'s subspecialty to your case.'
        },
        {
          q: 'Is Xi\'an easier to reach than other Chinese cities?',
          a: 'XIY has good regional connections and selected long-haul routes; some patients connect through Shanghai, Beijing or Chengdu. We plan arrival with a buffer before the first appointment.'
        },
        {
          q: 'Is English spoken in Xi\'an hospitals?',
          a: 'Less than in Shanghai or Beijing. International services exist at the largest hospitals, but daily departments work in Chinese; interpretation is provided for every visit we coordinate.'
        }
      ],
      zh: [
        {
          q: '西安适合做关节置换吗？',
          a: '适合，骨科是西安最强的专科之一，多家三甲医院手术量很大。我们会按具体关节、假体类型与主刀医生的亚专业方向来匹配病例。'
        },
        {
          q: '西安比其他城市好到达吗？',
          a: 'XIY 区域航线较密，也有部分远程航线，不少患者经上海、北京或成都中转。我们会预留抵达与首诊之间的缓冲。'
        },
        {
          q: '西安医院英语普及吗？',
          a: '不如上海、北京。最大的几家医院设有国际服务，但日常科室以中文为主，我们协调的每次就诊都配口译。'
        }
      ],
      es: [
        {
          q: '¿Xi\'an es buena opción para una prótesis de rodilla o cadera?',
          a: 'Sí: la traumatología es una de las especialidades más fuertes de la ciudad, con volúmenes quirúrgicos altos en varios hospitales terciarios. Ajustamos la articulación concreta, el tipo de prótesis y la subespecialidad del cirujano a su caso.'
        },
        {
          q: '¿Es más fácil llegar a Xi\'an que a otras ciudades chinas?',
          a: 'XIY tiene buenas conexiones regionales y algunos vuelos de largo radio; muchos pacientes conectan vía Shanghái, Pekín o Chengdú. Planificamos la llegada con margen antes de la primera cita.'
        },
        {
          q: '¿Se habla inglés en los hospitales de Xi\'an?',
          a: 'Menos que en Shanghái o Pekín. Los hospitales más grandes tienen servicios internacionales, pero los departamentos diarios trabajan en chino; facilitamos interpretación en cada visita que coordinamos.'
        }
      ]
    }
  }
};

/** Ids covered by this module, in CITY_HUB editorial order. */
export const EXTRA_CITY_GUIDE_IDS = Object.keys(DATA);

/**
 * Assemble the per-language city-guide blocks for the seven Tier-2 cities.
 * Stats are derived from the hospital directory and CITY_HUB so they stay in
 * sync with /cities/ and /hospital-network/.
 */
export function buildCityGuides(lang) {
  const s = SHARED[lang] || SHARED.en;
  const out = {};
  for (const [id, g] of Object.entries(DATA)) {
    const entry = CITY_HUB.find((c) => c.id === id);
    if (!entry) throw new Error(`city-guides: ${id} missing from CITY_HUB`);
    const city = hubCity(id);
    out[id] = {
      eyebrow: s.eyebrow,
      h1: g.h1[lang],
      lead: g.lead[lang],
      stats: [
        { v: String(city.hospitals.length), k: s.statTertiary },
        { v: entry.firstVisit[lang] || entry.firstVisit.en, k: s.statFirst },
        { v: entry.airports, k: s.statAirport }
      ],
      strengths: { h2: s.strengthsH2, ul: g.strengths[lang] },
      hospitals: { h2: s.hospitalsH2, note: s.hospitalsNote },
      practical: { h2: s.practicalH2, ul: g.practical[lang] },
      faq: g.faq[lang],
      related: s.related
    };
  }
  return out;
}
