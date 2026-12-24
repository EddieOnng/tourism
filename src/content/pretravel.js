/**
 * Pre-travel consultation coordination — optional, low-threshold transitional
 * service module (EN / 简体中文 / Español).
 *
 * Single trilingual source shared by:
 *   - home #process  (optional pre-step card before the six standard steps)
 *   - /treatments/   (compact optional pre-step band under the 4-step flow)
 *   - /independence/ (standalone fee note inside "How we are paid")
 *   - /contact/      (optional intent radio group inside the optional area)
 *   - build.mjs      (llms.txt consistency)
 *
 * COMPLIANCE RED LINES — never weaken these in any language:
 *   1. The service only helps the patient decide whether to travel to China.
 *   2. It is NOT a formal medical diagnosis, treatment commitment, emergency
 *      triage or prescription. The final diagnosis and treatment plan are
 *      established only after an in-person consultation at the hospital.
 *   3. Wording stays neutral: "a legitimate Chinese internet healthcare
 *      platform or a tertiary hospital's specialist outpatient service".
 *      No specific third-party app is named, endorsed or marketed.
 */
export const PRETRAVEL = {
  en: {
    label: 'Pre-travel consultation coordination',
    optionalTag: 'Optional pre-step · before you fly',
    title: 'Pre-travel specialist consultation / remote records pre-assessment',
    lead:
      'Before booking a flight, have a Chinese specialist look at your records remotely and relay their written first impression — arranged through a legitimate Chinese internet healthcare platform or a tertiary hospital\'s specialist outpatient service.',
    includesLabel: 'What this includes',
    includes: [
      'Summarising and translating your medical records into Chinese for specialist review.',
      'Submitting the case to the matching specialist on your behalf through a legitimate Chinese internet healthcare platform or a tertiary hospital\'s specialist outpatient service.',
      'Organising and relaying the physician\'s written comments on feasibility, whether further tests are needed, and general direction.'
    ],
    boundaryLabel: 'Boundary',
    boundary:
      'This optional step only supports your decision on whether to travel to China. It is not a formal medical diagnosis, a treatment commitment, emergency triage or a prescription. The final diagnosis and treatment plan are established only after an in-person consultation at the hospital. We do not endorse, guarantee or partner with any specific third-party app, platform or department.',
    handoff: 'Once you confirm China is worth the trip, we start in-person consultation and treatment coordination.',
    cta: 'Ask about remote pre-assessment',
    fee: {
      title: 'Pre-travel consultation coordination (optional)',
      note:
        'Quoted per single request or per actual item in writing. The doctor / platform consultation fee is passed through at actual cost, and our coordination and translation service fee is listed separately on its own line. It is never bundled with hospital charges and is never conditional on later treatment in China.'
    },
    form: {
      intentLabel: 'What are you looking for at this stage? (optional)',
      intentHint: 'Optional — helps us route your first reply. Does not change the free initial triage; you can change it later.',
      options: [
        { value: 'free-triage', label: 'Free initial feasibility triage only' },
        { value: 'remote-preassessment', label: 'Interested in pre-travel remote consultation / pre-assessment (not yet decided to travel)' },
        { value: 'full-coordination', label: 'Planning to travel to China soon, need full coordination' }
      ]
    }
  },

  zh: {
    label: '行前代问诊协调',
    optionalTag: '可选前置步骤 · 出行之前',
    title: '行前代问诊 / 远程病历预评估协调',
    lead:
      '在决定买机票之前，先请中国专科医生远程看一遍病历并书面转述初步意见——通过中国正规互联网医疗平台或三甲医院专科门诊代问，不绑定任何特定第三方应用。',
    includesLabel: '包含内容',
    includes: [
      '病历摘要翻译与整理，按对口专科要求组织资料；',
      '代为向对口专科医生发起咨询（中国正规互联网医疗平台或三甲医院专科门诊）；',
      '整理并书面转述医生关于可行性、是否需补充检查及大致方向的意见。'
    ],
    boundaryLabel: '边界说明',
    boundary:
      '本服务仅辅助您判断是否值得赴华，不构成正式医疗诊断、治疗承诺、急诊分诊或开具处方；最终诊疗方案须在患者本人到院面诊后确定。我们不对任何特定第三方应用、平台或科室作背书或接诊保证。',
    handoff: '确认值得赴华后，再启动面诊与治疗协调',
    cta: '了解行前代问诊 / 远程预评估',
    fee: {
      title: '行前代问诊协调（可选）',
      note:
        '按单次或实际项目书面报价；医生／平台问诊规费按实际发生单独列示，协调与翻译服务费另行单列，不混入医院医疗费，也不强制绑定后续赴华治疗。'
    },
    form: {
      intentLabel: '您目前的意向（可选）',
      intentHint: '仅用于分派首轮回复，不改变免费初筛性质，后续可调整。',
      options: [
        { value: 'free-triage', label: '仅先做免费可行性初筛' },
        { value: 'remote-preassessment', label: '希望了解行前代问诊 / 远程预评估（暂未决定出行）' },
        { value: 'full-coordination', label: '已计划近期赴华，需要全程协调' }
      ]
    }
  },

  es: {
    label: 'Coordinación de consulta previa al viaje',
    optionalTag: 'Paso previo opcional · antes de volar',
    title: 'Consulta especializada previa al viaje / preevaluación remota del historial',
    lead:
      'Antes de reservar un vuelo, solicite a un especialista chino una primera lectura remota de su historial y una transcripción escrita de su opinión, a través de una plataforma legítima de atención médica en línea china o del consultorio especializado de un hospital terciario.',
    includesLabel: 'Qué incluye',
    includes: [
      'Resumen y traducción al chino del historial médico, ordenado según lo que solicita la especialidad.',
      'Presentación del caso ante el especialista adecuado a través de una plataforma legítima de salud en línea china o del consultorio especializado de un hospital terciario.',
      'Organización y transcripción escrita de los comentarios del médico sobre viabilidad, posibles pruebas adicionales y orientación general.'
    ],
    boundaryLabel: 'Límite de alcance',
    boundary:
      'Este paso opcional solo ayuda a decidir si merece la pena viajar a China. No constituye un diagnóstico médico formal, un compromiso de tratamiento, un triaje de urgencias ni una prescripción. El diagnóstico y el plan de tratamiento definitivos se establecen únicamente tras una consulta presencial en el hospital. No respaldamos ni garantizamos ninguna aplicación o plataforma de terceros, ni la aceptación de un departamento concreto.',
    handoff: 'Solo si confirma que el viaje a China merece la pena, iniciamos la coordinación de la consulta presencial y del tratamiento.',
    cta: 'Consultar sobre la preevaluación remota',
    fee: {
      title: 'Coordinación de consulta previa al viaje (opcional)',
      note:
        'Presupuestada por escrito por solicitud o por concepto real. La tasa médica o de la plataforma se abona a coste real y nuestra tarifa de coordinación y traducción se detalla en una línea independiente. Nunca se agrupa con los cargos hospitalarios ni se condiciona a un tratamiento posterior en China.'
    },
    form: {
      intentLabel: '¿Qué busca en esta fase? (opcional)',
      intentHint: 'Opcional: ayuda a orientar la primera respuesta; no cambia la evaluación inicial gratuita y puede modificarse después.',
      options: [
        { value: 'free-triage', label: 'Solo una primera valoración gratuita de viabilidad' },
        { value: 'remote-preassessment', label: 'Quiero información sobre la consulta remota previa al viaje (aún no he decidido viajar)' },
        { value: 'full-coordination', label: 'Planeo viajar a China próximamente y necesito coordinación completa' }
      ]
    }
  }
};

/** Stable allowlist shared by the form and the Worker inquiry handler. */
export const INTENT_VALUES = ['free-triage', 'remote-preassessment', 'full-coordination'];
