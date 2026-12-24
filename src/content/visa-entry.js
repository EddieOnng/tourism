/**
 * /guides/visa-entry/ — three-language visa & entry topic page copy.
 *
 * Deliberately NOT a per-country visa policy filter, consular fee table or
 * document-download library. Four entry channels are described by scenario,
 * with a "Last verified" placeholder, official verification pointers and a
 * strict non-approval-promise boundary. No visa outcome, border admission,
 * visa-free-for-surgery or long-term follow-up claim is made anywhere.
 */
export const VISA_ENTRY = {
  en: {
    eyebrow: 'Guides · Visa & entry',
    h1: 'Visa and entry planning for treatment in China',
    lead: 'How to think about entry routes, documents and timing — by scenario, not by nationality. This is a planning reference, not a visa assessment and not an approval promise.',
    verify: {
      label: 'Verification & boundary',
      lastVerifiedLabel: 'Last verified',
      lastVerifiedValue: 'PLACEHOLDER — set to the date of the last official check',
      officialLabel: 'Always verify with official sources',
      official: [
        { label: 'National Immigration Administration (China)', url: 'https://www.nia.gov.cn/' },
        { label: 'Chinese embassies and consulates / visa application centres', url: 'https://www.mfa.gov.cn/' }
      ],
      officialNote: 'Entry rules, stay windows, eligible ports and document requirements change. Confirm the current rules for your passport and itinerary with the official channels above before booking anything.',
      nonPromise: 'Non-approval statement: we do not decide, guarantee or expedite visa issuance, border admission or length of stay. A visa-free or transit exemption is an entry permission, not permission to undergo treatment.',
      note: 'Consular fees and any third-party agency, translation or notarisation charges are separate from, and never included in, the coordination service fee.'
    },
    channels: {
      h2: 'Four entry channels, by scenario',
      lead: 'These are scenario patterns rather than a country-by-country list. Which one applies depends on your passport, itinerary, intended length of stay and the current official rules.',
      items: [
        {
          id: 'visa-free',
          title: 'Visa-free / transit visa-free routes',
          tag: 'Short stay window',
          summary: 'For short assessment, screening or a second look at records where the permitted stay window is enough.',
          bullets: [
            'Check the applicable stay window, eligible ports and permitted area of movement in the current official rules.',
            'A transit exemption is tied to onward travel and a limited region; it is not a general treatment stay.',
            'Confirm whether your follow-up or observation fits inside the window before committing to travel.'
          ],
          boundary: 'Boundary: entry permission does not establish clinical suitability, hospital admission capacity or a post-treatment observation window.'
        },
        {
          id: 'medical-visa',
          title: 'Medical / private-affairs visa routes',
          tag: 'Hospital documentation logic',
          summary: 'For a planned course of care where an official entry route requires supporting documents from the receiving side.',
          bullets: [
            'A hospital may issue an appointment confirmation, invitation or receiving statement after a written pre-review; we only relay what the hospital issues.',
            'We do not issue, guarantee or substitute official invitation documents, and we are not a visa agency.',
            'Allow time for document issuance, consular processing and possible requests for additional material.'
          ],
          boundary: 'Boundary: a hospital letter supports an application but does not guarantee issuance, admission at the border or a specific start date.'
        },
        {
          id: 'business-short',
          title: 'Business / general short-stay visa routes',
          tag: 'General short stay',
          summary: 'Where an existing, legitimately applicable short-stay route fits the travel purpose and paperwork is handled directly with official channels.',
          bullets: [
            'Use the route that matches the real purpose of travel; do not misdescribe a treatment trip.',
            'Check permitted activities, duration and any extension rules for that category.',
            'Keep your own copies of the application, receipts and correspondence.'
          ],
          boundary: 'Boundary: a general short-stay category is not a clinical pathway and may not cover inpatient care or follow-up.'
        },
        {
          id: 'extension',
          title: 'Stay extension & renewal principles',
          tag: 'Plan, do not assume',
          summary: 'Treatment and observation can run longer than the initially permitted stay; extensions follow official rules, not hospital or coordinator preference.',
          bullets: [
            'Ask about extension or renewal rules at the official channel before you travel, not after admission.',
            'Build a buffer for post-operative observation, pathology results and a possible change of plan.',
            'Plan an exit and a handover of English records to your physician at home.'
          ],
          boundary: 'Boundary: we do not promise extensions, renewals, border decisions or re-entry; complex treatment may require a different route entirely.'
        }
      ]
    },
    visaFreeWarning: {
      h2: 'Do not let visa-free entry become a clinical assumption',
      lead: 'The most common planning error is treating an entry permission as proof that the whole clinical pathway fits.',
      points: [
        { title: 'Entry permission ≠ clinical fit', text: 'Being admitted at the border says nothing about whether a department will accept the case, whether a bed or date exists, or whether you are fit for the planned procedure.' },
        { title: 'Short stay ≠ hospital cycle', text: 'Pre-review, pathology re-read, imaging, surgery, inpatient stay and post-operative observation can each add days; a short permitted window may not cover them.' },
        { title: 'One trip ≠ follow-up window', text: 'Follow-up visits, result reviews and repeat imaging often fall outside the first trip. Plan the handover of English records to your physician at home instead of assuming a single entry covers everything.' }
      ],
      note: 'We do not promise visa approval, border admission, that visa-free entry can be used for surgery or long-term follow-up, or any specific length of stay. The written first triage is where feasibility and timing are checked honestly.'
    },
    family: {
      h2: 'Travelling with family or a caregiver',
      lead: 'Companions are a common reason an otherwise workable plan breaks down, so treat their route as a separate question.',
      items: [
        'A companion may need a different visa category or a different permitted stay than the patient; do not assume the same route or the same number of days applies.',
        'Staggered arrival or departure is often necessary when one person stays for inpatient care and the other returns earlier — check both itineraries against the official rules.',
        'Bring a clear statement of who is the decision-maker and emergency contact, and keep copies of each traveller\'s documents separately.',
        'If a family member is enquiring on behalf of the patient, that is fine: a named coordinator replies to the person who writes, in writing.'
      ],
      note: 'We describe the planning question only; companion eligibility, category and duration are decided by official channels.'
    },
    materials: {
      h2: 'General document directions & fee boundaries',
      lead: 'Directions only — the official current list for your passport and itinerary always wins.',
      groups: [
        { title: 'Passport validity', items: ['Sufficient remaining validity and blank pages as required by official rules.', 'Consistency between the name on the passport and the name on medical records.'] },
        { title: 'Medical summary', items: ['A short written case summary and key reports, translated where a department requires it.', 'Do not put full ID or passport numbers into the initial inquiry form; a coordinator will specify what a department needs through a secure channel.'] },
        { title: 'Travel intent', items: ['Flight and accommodation intention, approximate travel window and who is travelling.', 'A hospital appointment confirmation, invitation or receiving statement where the official route requires one.'] },
        { title: 'Hospital receiving note', items: ['Issued by the hospital after a written pre-review, only if needed; we relay it, we do not create it.'] }
      ],
      feeTitle: 'Fee boundary',
      feeItems: [
        'Consular / visa application fees are set and collected by official channels.',
        'Third-party agency, translation, notarisation, courier and insurance costs are settled at actual cost with those providers.',
        'None of the above is part of the SinoMedDesk coordination service fee, which is quoted separately per case in writing.'
      ],
      feeNote: 'No consular fee schedule, no per-country price table and no document download library is published here: rules and fees change by passport and by mission.'
    },
    cta: {
      kicker: 'Next step',
      title: 'Have a coordinator check feasibility and timing in writing',
      body: 'Tell us the diagnosis and your rough travel window. A named coordinator replies with a candid written assessment — including when the timing or route does not work.',
      primary: 'Free case evaluation',
      small: 'No payment to start · hospital fees paid directly to the hospital · written confirmation prevails over chat',
      optionalLabel: 'Optional details that help (you can also add them in the form)',
      optional: [
        { label: 'Passport country / region', placeholder: 'e.g. United States' },
        { label: 'Expected stay window', placeholder: 'e.g. about 2 weeks, flexible' },
        { label: 'Travelling with family?', placeholder: 'e.g. one companion' }
      ]
    },
    relatedLabel: 'Related reading',
    related: [
      { key: 'guide-visa', label: 'Medical visa & paying inside a Chinese hospital' },
      { key: 'guide-costs', label: 'China medical tourism costs' },
      { key: 'contact', label: 'Free case evaluation' }
    ]
  }
  ,
  zh: {
    eyebrow: '指南 · 签证与入境',
    h1: '赴华治疗的签证与入境规划',
    lead: '按场景而非按国籍来理解入境通道、材料方向与时间安排。本文是规划参考，不是签证评估，也不是获批承诺。',
    verify: {
      label: '核验与边界',
      lastVerifiedLabel: '最后核验',
      lastVerifiedValue: '占位 — 请填写最近一次官方核验日期',
      officialLabel: '请以官方渠道核验',
      official: [
        { label: '国家移民管理局', url: 'https://www.nia.gov.cn/' },
        { label: '中国驻外使领馆／签证申请中心', url: 'https://www.mfa.gov.cn/' }
      ],
      officialNote: '入境规则、停留窗口、适用口岸与材料要求会变化。预订任何行程前，请按您的护照与行程向上述官方渠道确认现行规定。',
      nonPromise: '非审批承诺声明：我们不决定、不担保、不加速签证获批、边检放行或停留期限。免签或过境免签属于入境许可，不等于获准接受治疗。',
      note: '领馆规费及任何第三方代办、翻译、公证费用均单独另计，绝不包含在协调服务费内。'
    },
    channels: {
      h2: '四条入境通道（按场景）',
      lead: '以下是场景模式，不是逐国清单。适用哪一条取决于您的护照、行程、计划停留时长与现行官方规定。',
      items: [
        {
          id: 'visa-free',
          title: '免签 / 过境免签路径',
          tag: '短停留窗口',
          summary: '适用于允许停留窗口足以完成短期评估、体检或病历复核的场景。',
          bullets: [
            '按现行官方规定核对适用停留窗口、适用口岸与允许活动区域。',
            '过境免签与联程后续行程及限定区域绑定，不是通用的治疗停留。',
            '在承诺出行前，确认复诊或观察是否落在窗口之内。'
          ],
          boundary: '边界：入境许可不能证明临床适配、院方收治能力或术后观察窗口。'
        },
        {
          id: 'medical-visa',
          title: '就医 / 私人事务类签证路径',
          tag: '院方说明逻辑',
          summary: '适用于已有明确诊疗安排、且官方入境通道要求接收方出具支持材料的场景。',
          bullets: [
            '院方在书面预审后可出具预约确认、邀请或接收说明；我们只转达院方出具的文件。',
            '我们不签发、不担保、不替代官方邀请文件，也不是签证代办机构。',
            '为文件出具、领馆受理及可能的补充材料要求预留时间。'
          ],
          boundary: '边界：院方函件可支持申请，但不担保获批、边检放行或特定起始日期。'
        },
        {
          id: 'business-short',
          title: '商务 / 常规短期签证路径',
          tag: '一般短期停留',
          summary: '适用于确有合法对应的短期停留类别、且材料直接通过官方渠道办理的场景。',
          bullets: [
            '使用与实际出行目的相符的类别，不要误述治疗行程。',
            '核对该类别允许的活动、期限与任何延期规则。',
            '自行留存申请、缴费与往来函件的副本。'
          ],
          boundary: '边界：一般短期停留类别不是临床路径，可能不覆盖住院治疗或复诊。'
        },
        {
          id: 'extension',
          title: '停留延期与续签原则',
          tag: '先规划，勿假设',
          summary: '治疗与观察可能长于首次允许的停留；延期遵循官方规则，而非院方或协调方的偏好。',
          bullets: [
            '出行前向官方渠道询问延期或续签规则，而不是入院后再问。',
            '为术后观察、病理结果与可能的方案调整预留缓冲。',
            '规划离境及英文病历向本国主治医生的交接。'
          ],
          boundary: '边界：我们不承诺延期、续签、边检决定或再次入境；复杂治疗可能需要完全不同的路径。'
        }
      ]
    },
    visaFreeWarning: {
      h2: '别把免签当成临床可行性结论',
      lead: '最常见的规划错误，是把入境许可误当成整条临床路径都装得下。',
      points: [
        { title: '入境许可 ≠ 临床适配', text: '获准入境并不说明科室会接收病例、床位或日期是否存在，也不说明您是否适合拟定术式。' },
        { title: '短停留 ≠ 住院周期', text: '预审、病理复核、影像、手术、住院与术后观察各自可能增加数天；短停留窗口未必覆盖。' },
        { title: '一次行程 ≠ 复诊窗口', text: '复诊、结果解读与复查影像常落在首次行程之外。应规划英文病历向本国医生交接，而不是假设一次入境覆盖全部。' }
      ],
      note: '我们不承诺签证获批、边检放行，也不声称免签可直接用于手术或长期复诊，更不承诺具体停留天数。可行性与时间安排会在首次书面初筛中坦诚核验。'
    },
    family: {
      h2: '家属或照护者同行',
      lead: '陪同人员常常是原本可行方案失效的原因，请把他们的路径当作独立问题。',
      items: [
        '陪同人可能适用与患者不同的签证类别或不同的允许停留天数，不要假设同一路径、同样天数。',
        '当一人住院、另一人提前返回时，往往需要分批入境或离境；请分别按官方规定核对两份行程。',
        '明确谁是决策人与紧急联系人，并分别留存每位出行人的材料副本。',
        '由家属代患者咨询完全可以：具名协调员会以书面形式回复实际来函者。'
      ],
      note: '我们只说明规划问题；陪同人的资格、类别与停留时长由官方渠道决定。'
    },
    materials: {
      h2: '通用材料方向与费用边界',
      lead: '仅为方向提示 —— 以您的护照与行程对应的官方现行清单为准。',
      groups: [
        { title: '护照有效期', items: ['按官方规定预留足够的剩余有效期与空白签证页。', '护照姓名与病历姓名保持一致。'] },
        { title: '病历摘要', items: ['简短书面病情摘要与关键报告，按科室要求翻译。', '初次咨询表单请勿填写完整身份证号或护照号；具名协调员会通过安全渠道说明科室所需材料。'] },
        { title: '行程意向', items: ['机票与住宿意向、大致出行窗口、同行人数。', '官方路径要求时提供院方预约确认、邀请或接收说明。'] },
        { title: '院方接收说明', items: ['如确有需要，由院方在书面预审后出具；我们只转达，不自行制作。'] }
      ],
      feeTitle: '费用边界',
      feeItems: [
        '领馆／签证申请规费由官方渠道设定并收取。',
        '第三方代办、翻译、公证、快递与保险费用按实际发生与相应服务商结算。',
        '以上均不属于 SinoMedDesk 协调服务费；协调服务费按病例单独书面报价。'
      ],
      feeNote: '本站不发布领馆费价目表、逐国价格表或材料下载库：规则与费用随护照与使领馆变化。'
    },
    cta: {
      kicker: '下一步',
      title: '让协调员以书面形式核验可行性与时间',
      body: '告诉我们诊断与大致出行窗口。具名协调员会给出坦诚的书面评估 —— 包括时间或路径不可行时直说。',
      primary: '免费病例评估',
      small: '启动无需付款 · 医疗费直付医院 · 书面确认优先于聊天',
      optionalLabel: '有助于判断的选填信息（也可在表单中补充）',
      optional: [
        { label: '护照国 / 地区', placeholder: '例如：美国' },
        { label: '预计停留窗口', placeholder: '例如：约两周，可调整' },
        { label: '是否有家属同行', placeholder: '例如：一位陪同' }
      ]
    },
    relatedLabel: '延伸阅读',
    related: [
      { key: 'guide-visa', label: '就医签证与中国医院内支付' },
      { key: 'guide-costs', label: '赴华医疗费用指南' },
      { key: 'contact', label: '免费病例评估' }
    ]
  }

  ,
  es: {
    eyebrow: 'Guías · Visado y entrada',
    h1: 'Planificación de visado y entrada para tratamiento en China',
    lead: 'Cómo enfocar las vías de entrada, los documentos y los tiempos por escenario, no por nacionalidad. Es una referencia de planificación, no una evaluación de visado ni una promesa de aprobación.',
    verify: {
      label: 'Verificación y límites',
      lastVerifiedLabel: 'Última verificación',
      lastVerifiedValue: 'VARIABLE PENDIENTE — indique la fecha de la última comprobación oficial',
      officialLabel: 'Verifique siempre en fuentes oficiales',
      official: [
        { label: 'Administración Nacional de Inmigración (China)', url: 'https://www.nia.gov.cn/' },
        { label: 'Embajadas y consulados chinos / centros de solicitud de visado', url: 'https://www.mfa.gov.cn/' }
      ],
      officialNote: 'Las normas de entrada, las ventanas de estancia, los puertos habilitados y los requisitos de documentación cambian. Confirme las normas vigentes para su pasaporte e itinerario en los canales oficiales antes de reservar nada.',
      nonPromise: 'Declaración de no aprobación: no decidimos, garantizamos ni agilizamos la concesión del visado, la admisión en frontera ni la duración de la estancia. Una exención de visado o de tránsito es un permiso de entrada, no un permiso para recibir tratamiento.',
      note: 'Las tasas consulares y cualquier coste de gestoría, traducción o legalización son independientes y nunca se incluyen en la tarifa de coordinación.'
    },
    channels: {
      h2: 'Cuatro vías de entrada, por escenario',
      lead: 'Son patrones de escenario, no un listado país por país. La vía aplicable depende de su pasaporte, itinerario, duración prevista y normas oficiales vigentes.',
      items: [
        {
          id: 'visa-free',
          title: 'Exención de visado / exención de tránsito',
          tag: 'Ventana corta de estancia',
          summary: 'Para valoraciones breves, chequeos o una revisión de historiales cuando la ventana de estancia permitida es suficiente.',
          bullets: [
            'Compruebe en las normas oficiales vigentes la ventana de estancia, los puertos habilitados y la zona de circulación permitida.',
            'Una exención de tránsito está ligada a un viaje posterior y a una región limitada; no es una estancia general de tratamiento.',
            'Antes de comprometer el viaje, confirme que el seguimiento o la observación caben en la ventana.'
          ],
          boundary: 'Límite: el permiso de entrada no acredita idoneidad clínica, capacidad de ingreso hospitalario ni una ventana de observación postoperatoria.'
        },
        {
          id: 'medical-visa',
          title: 'Visado por atención médica / asuntos privados',
          tag: 'Lógica de documentación hospitalaria',
          summary: 'Para un ciclo de atención planificado en el que la vía oficial exige documentos de respaldo del lado receptor.',
          bullets: [
            'Tras una revisión previa por escrito, el hospital puede emitir una confirmación de cita, carta de invitación o nota de recepción; nosotros solo trasladamos lo que emite el hospital.',
            'No emitimos, garantizamos ni sustituimos documentos oficiales de invitación, y no somos una gestoría de visados.',
            'Reserve tiempo para la emisión de documentos, la tramitación consular y posibles peticiones de material adicional.'
          ],
          boundary: 'Límite: una carta hospitalaria respalda la solicitud pero no garantiza la concesión, la admisión en frontera ni una fecha concreta de inicio.'
        },
        {
          id: 'business-short',
          title: 'Visado de negocios / estancia corta general',
          tag: 'Estancia corta general',
          summary: 'Cuando existe una categoría de estancia corta legítimamente aplicable y la documentación se tramita directamente con los canales oficiales.',
          bullets: [
            'Use la categoría que corresponda al propósito real del viaje; no describa incorrectamente un viaje de tratamiento.',
            'Revise las actividades permitidas, la duración y las normas de prórroga de esa categoría.',
            'Conserve copias de la solicitud, los recibos y la correspondencia.'
          ],
          boundary: 'Límite: una categoría general de estancia corta no es un itinerario clínico y puede no cubrir ingreso hospitalario ni seguimiento.'
        },
        {
          id: 'extension',
          title: 'Principios de prórroga y renovación',
          tag: 'Planifique, no suponga',
          summary: 'El tratamiento y la observación pueden exceder la estancia inicialmente permitida; las prórrogas siguen normas oficiales, no preferencias del hospital o del coordinador.',
          bullets: [
            'Pregunte por las normas de prórroga o renovación en el canal oficial antes de viajar, no después del ingreso.',
            'Deje margen para la observación postoperatoria, los resultados de patología y un posible cambio de plan.',
            'Planifique la salida y la entrega de los informes en inglés a su médico en casa.'
          ],
          boundary: 'Límite: no prometemos prórrogas, renovaciones, decisiones fronterizas ni reingresos; un tratamiento complejo puede exigir una vía distinta.'
        }
      ]
    },
    visaFreeWarning: {
      h2: 'No confunda la exención de visado con una conclusión clínica',
      lead: 'El error de planificación más frecuente es dar por hecho que un permiso de entrada basta para todo el itinerario clínico.',
      points: [
        { title: 'Permiso de entrada ≠ idoneidad clínica', text: 'Ser admitido en la frontera no dice nada sobre si el servicio aceptará el caso, si hay cama o fecha, ni si usted es apto para la intervención prevista.' },
        { title: 'Estancia corta ≠ ciclo hospitalario', text: 'La revisión previa, la relectura de patología, las pruebas de imagen, la cirugía, el ingreso y la observación pueden sumar días cada uno; una ventana corta puede no cubrirlos.' },
        { title: 'Un viaje ≠ ventana de seguimiento', text: 'Las revisiones, la explicación de resultados y las imágenes de control suelen caer fuera del primer viaje. Planifique la entrega de informes en inglés a su médico en casa en lugar de suponer que una sola entrada lo cubre todo.' }
      ],
      note: 'No prometemos la concesión del visado, la admisión en frontera, que la exención pueda usarse para cirugía o seguimiento a largo plazo, ni una duración concreta de estancia. La viabilidad y los tiempos se comprueban con honestidad en el primer triaje escrito.'
    },
    family: {
      h2: 'Viajar con familia o cuidador',
      lead: 'Los acompañantes son un motivo habitual de que un plan viable fracase: trate su vía como una pregunta independiente.',
      items: [
        'El acompañante puede necesitar una categoría de visado o una estancia permitida distinta de la del paciente; no asuma la misma vía ni los mismos días.',
        'Cuando una persona permanece ingresada y otra regresa antes, suelen hacer falta entradas o salidas escalonadas; contraste ambos itinerarios con las normas oficiales.',
        'Deje claro quién decide y quién es el contacto de emergencia, y conserve copias separadas de la documentación de cada viajero.',
        'Si un familiar escribe en nombre del paciente, no hay problema: un coordinador identificado responde por escrito a quien escribe.'
      ],
      note: 'Solo planteamos la cuestión de planificación; la elegibilidad, categoría y duración del acompañante las deciden los canales oficiales.'
    },
    materials: {
      h2: 'Orientaciones documentales y límites de coste',
      lead: 'Solo orientaciones: prevalece siempre la lista oficial vigente para su pasaporte e itinerario.',
      groups: [
        { title: 'Validez del pasaporte', items: ['Validez residual y páginas en blanco suficientes según las normas oficiales.', 'Coherencia entre el nombre del pasaporte y el de los informes médicos.'] },
        { title: 'Resumen médico', items: ['Un resumen escrito breve y los informes clave, traducidos cuando el servicio lo exija.', 'No introduzca números completos de documento o pasaporte en el formulario inicial; un coordinador indicará por canal seguro qué necesita el servicio.'] },
        { title: 'Intención de viaje', items: ['Intención de vuelo y alojamiento, ventana aproximada de viaje y quién viaja.', 'Confirmación de cita, invitación o nota de recepción del hospital cuando la vía oficial lo requiera.'] },
        { title: 'Nota de recepción hospitalaria', items: ['Si procede, la emite el hospital tras la revisión previa por escrito; nosotros la trasladamos, no la elaboramos.'] }
      ],
      feeTitle: 'Límite de costes',
      feeItems: [
        'Las tasas consulares o de solicitud las fijan y cobran los canales oficiales.',
        'Los costes de gestoría, traducción, legalización, mensajería y seguro se liquidan a coste real con cada proveedor.',
        'Nada de lo anterior forma parte de la tarifa de coordinación de SinoMedDesk, que se presupuesta por caso y por escrito por separado.'
      ],
      feeNote: 'Aquí no se publica un tarifario consular, ni una tabla de precios por país, ni una biblioteca de descargas: las normas y tasas cambian según pasaporte y misión diplomática.'
    },
    cta: {
      kicker: 'Siguiente paso',
      title: 'Que un coordinador compruebe por escrito viabilidad y tiempos',
      body: 'Cuéntenos el diagnóstico y su ventana aproximada de viaje. Un coordinador identificado responde con una valoración escrita sincera, también cuando los tiempos o la vía no encajan.',
      primary: 'Evaluación gratuita del caso',
      small: 'Sin pago para empezar · las tarifas hospitalarias se pagan directamente al hospital · la confirmación escrita prevalece sobre el chat',
      optionalLabel: 'Datos opcionales que ayudan (también puede añadirlos en el formulario)',
      optional: [
        { label: 'País / región del pasaporte', placeholder: 'p. ej., España' },
        { label: 'Ventana prevista de estancia', placeholder: 'p. ej., unas dos semanas, flexible' },
        { label: '¿Viaja con familia?', placeholder: 'p. ej., un acompañante' }
      ]
    },
    relatedLabel: 'Lecturas relacionadas',
    related: [
      { key: 'guide-visa', label: 'Visado médico y pago dentro de un hospital chino' },
      { key: 'guide-costs', label: 'Costes de turismo médico en China' },
      { key: 'contact', label: 'Evaluación gratuita del caso' }
    ]
  }
};
