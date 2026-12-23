/**
 * English content (default language).
 * All visible copy lives here so translators can work without touching templates.
 */

export default {
  lang: 'en',

  meta: {
    home: {
      title: 'China Medical Tourism: Free Case Review & Top Hospitals',
      description:
        'Independent coordination for treatment at China\'s top tertiary and JCI-accredited hospitals. Free case review in 2-12 hours, with clear fees.'
    },
    'guide-costs': {
      title: 'China Medical Tourism Costs vs. US & Europe (2026 Guide)',
      description:
        'Compare real treatment costs in China, the US and Europe. See how hospital fees, coordination fees and travel costs stay separate, with no hidden markup.'
    },
    'guide-visa': {
      title: 'China Medical Visa, 240-Hour Transit & Hospital Payment Guide',
      description:
        'Practical guide to entering China for medical treatment: visa-free entry, the 240-hour transit exemption, the S2 medical visa, and paying at Chinese hospitals.'
    },
    'city-shanghai': {
      title: 'Shanghai Medical Tourism: Top Hospitals & International Care',
      description:
        'Shanghai hospitals for international patients: tertiary international departments, JCI-accredited facilities, key specialties, costs and logistics.'
    },
    'city-beijing': {
      title: 'Beijing Medical Tourism: Top Hospitals & International Care',
      description:
        'Beijing hospitals for international patients: tertiary international departments, JCI-accredited facilities, key specialties, costs and logistics.'
    },
    'city-guangzhou': {
      title: 'Guangzhou Medical Tourism: Top Hospitals & International Care',
      description:
        'Guangzhou hospitals for international patients: tertiary international departments, JCI-accredited facilities, key specialties, costs and logistics.'
    },
    independence: {
      title: 'Independence & Pricing: No Hospital Kickbacks, Clear Fees',
      description:
        'How SinoMedDesk is paid, why we refuse hospital referral commissions, and what our coordination fee covers. We are not a medical provider or a hospital agent.'
    },
    about: {
      title: 'About SinoMedDesk: Independent Medical Travel Coordination',
      description:
        'Who SinoMedDesk is, how our coordination desk works, and why we refuse hospital referral commissions. Independent medical travel coordination, not a provider.'
    },
    contact: {
      title: 'Contact SinoMedDesk: Talk to a Medical Travel Coordinator',
      description:
        'Reach a coordinator by email, WhatsApp or the free case evaluation form. Written reply within 2-12 hours, with coordination desks in five Chinese medical hubs.'
    },
    privacy: {
      title: 'Privacy Policy: How We Handle Your Health Inquiry Data',
      description:
        'How SinoMedDesk collects, uses, transfers and deletes personal and health information, including GDPR, UK GDPR, Swiss FADP, CCPA/CPRA, PIPEDA and PDPA rights.'
    },
    terms: {
      title: 'Terms of Service: Medical Travel Coordination Agreement',
      description:
        'The contract between you and SinoMedDesk: our role as a non-medical coordinator, fee separation, the pre-review fee and refund boundaries, and liability limits.'
    },
    disclaimer: {
      title: 'Medical Disclaimer & Non-Affiliation Notice | SinoMedDesk',
      description:
        'SinoMedDesk is not a healthcare provider, does not practice medicine, and has no exclusive affiliation with the hospitals listed. No outcome is ever guaranteed.'
    },
    cookies: {
      title: 'Cookie Policy & Analytics Consent Settings | SinoMedDesk',
      description:
        'Which cookies this site uses, why we ask for consent before loading Google Analytics, and how to change or withdraw your choice at any time.'
    }
  },

  nav: {
    skip: 'Skip to main content',
    home: 'Home',
    guides: 'Guides',
    cities: 'Cities',
    pricing: 'Pricing & Independence',
    about: 'About Us',
    contact: 'Contact Us',
    privacy: 'Privacy',
    terms: 'Terms',
    disclaimer: 'Disclaimer',
    cookies: 'Cookies',
    freeEval: 'Free Case Evaluation',
    menu: 'Menu',
    close: 'Close'
  },

  common: {
    freeEval: 'Free Case Evaluation',
    howItWorks: 'How It Works',
    whatsapp: 'Chat on WhatsApp',
    whatsappMsg:
      'Hello SinoMedDesk, I would like a free case evaluation. My condition/treatment interest is: ',
    lastUpdated: 'Last updated',
    readMore: 'Read the full guide',
    backHome: 'Back to homepage',
    contactCoordinator: 'Contact a coordinator',
    popularGuides: 'Popular guides',
    languageSwitch: 'Language',
    breadcrumbHome: 'Home',
    onThisPage: 'On this page',
    notMedicalAdvice: 'Not medical advice. Not a medical provider.',
    emergencyNote:
      'Medical emergency? Call your local emergency number immediately. SinoMedDesk does not provide emergency care.'
  },

  trust: {
    hospitals: '20+ Partnered Top-Tier Hospitals',
    response: '2–12h Triage Response',
    prep: '12–21 Days Avg. Preparation',
    billing: 'Direct Hospital Billing'
  },

  home: {
    hero: {
      eyebrow: 'Independent medical travel coordination',
      h1: 'Treatment at China\'s top-tier hospitals, coordinated end to end',
      lead:
        'We help international patients access oncology, cardiac, orthopedic, fertility and preventive care at China\'s leading tertiary hospitals and JCI-accredited international hospitals. Hospital fees are paid by you directly to the hospital — we never mark them up.',
      primary: 'Free Case Evaluation',
      secondary: 'How It Works',
      note: 'No payment required to start. You only pay a coordination fee once you accept a written plan.'
    },

    tabs: {
      heading: 'Choose your care track',
      sub: 'Two distinct pathways, each with its own timeline, hospital shortlist and cost structure.',
      serious: {
        label: 'Serious Medical',
        intro:
          'Complex, condition-specific treatment. We route your records to the department with the highest case volume for your diagnosis, not to a generic international desk.',
        items: [
          {
            name: 'Oncology & CAR-T',
            desc: 'Solid tumor surgery, chemotherapy, targeted therapy, immunotherapy and CAR-T cell therapy. We arrange pathology review and MDT (multidisciplinary team) assessment before you travel.',
            tags: ['Pathology review', 'MDT assessment', 'CAR-T centers']
          },
          {
            name: 'Cardiovascular',
            desc: 'Coronary intervention, structural heart procedures, arrhythmia ablation and bypass surgery, with pre-operative imaging reviewed by the operating team.',
            tags: ['Interventional cardiology', 'Cardiac surgery', 'Pre-op imaging']
          },
          {
            name: 'Orthopedics',
            desc: 'Joint replacement, spine surgery, sports medicine and trauma reconstruction, including implant sourcing transparency and post-operative rehabilitation planning.',
            tags: ['Joint replacement', 'Spine', 'Rehabilitation']
          },
          {
            name: 'Fertility & IVF',
            desc: 'IVF, ICSI, PGT-A/PGT-M, egg and embryo freezing, and treatment for recurrent implantation failure. Cycle scheduling is planned around your travel dates.',
            tags: ['IVF / ICSI', 'PGT', 'Cycle scheduling']
          },
          {
            name: 'Neurosurgery',
            desc: 'Brain and spine tumor resection, cerebrovascular surgery, epilepsy surgery and deep brain stimulation, with neuronavigation and intraoperative monitoring.',
            tags: ['Neuro-oncology', 'Cerebrovascular', 'DBS']
          }
        ]
      },
      wellness: {
        label: 'Wellness & Preventive',
        intro:
          'Short-stay, high-value programs that fit into a 3–10 day trip. Ideal as a standalone visit or as a complement to a treatment trip.',
        items: [
          {
            name: 'Executive Health Screening & Imaging',
            desc: 'Comprehensive checkups with low-dose CT, MRI, ultrasound, endoscopy and tumor marker panels, plus specialist consultations in a single 1–3 day itinerary.',
            tags: ['Low-dose CT', 'MRI', 'Endoscopy']
          },
          {
            name: 'TCM & Rehabilitation',
            desc: 'Acupuncture, herbal therapy, tuina and structured physical rehabilitation for chronic pain, post-operative recovery and neurological rehabilitation.',
            tags: ['Acupuncture', 'Herbal medicine', 'Post-op rehab']
          },
          {
            name: 'Dental Implants',
            desc: 'Implant placement, full-arch restoration and cosmetic dentistry with digital smile design, CBCT planning and transparent material options.',
            tags: ['Implants', 'Full-arch', 'CBCT planning']
          },
          {
            name: 'Ophthalmology',
            desc: 'Cataract surgery with premium intraocular lenses, refractive surgery (SMILE/LASIK/ICL) and retinal care, with pre-travel suitability screening.',
            tags: ['Cataract', 'Refractive', 'Retina']
          }
        ]
      }
    },

    cities: {
      heading: 'Core cities and hospital network',
      sub:
        'We coordinate care in five medical hubs. Each has tertiary (Grade A, Class 3) hospitals with dedicated international departments, and several hold JCI accreditation.',
      note:
        'Hospital listings are illustrative of the networks we work with. Accreditation status and department capabilities are re-verified for every case before any referral.',
      items: [
        {
          name: 'Shanghai',
          slug: 'city-shanghai',
          strength: 'Oncology, hematology & CAR-T, cardiology, fertility, executive screening',
          intl: 'Long-established international medical centers and English-speaking specialist teams',
          cert: 'Multiple JCI-accredited facilities; tertiary hospitals with dedicated international departments',
          blurb: 'China\'s most complete private and international hospital ecosystem, with the deepest bench for complex oncology.'
        },
        {
          name: 'Beijing',
          slug: 'city-beijing',
          strength: 'Neurosurgery, orthopedics, cardiovascular, oncology, rare disease',
          intl: 'National referral centers with international patient services and interpreter support',
          cert: 'Tertiary hospitals with international departments; JCI-accredited international hospitals available',
          blurb: 'Home to the national referral centers — the strongest choice for rare and complex multi-system cases.'
        },
        {
          name: 'Guangzhou',
          slug: 'city-guangzhou',
          strength: 'Oncology, respiratory, fertility, dental, ophthalmology',
          intl: 'International departments with Cantonese, Mandarin and English support',
          cert: 'Tertiary hospitals with international departments; JCI-accredited facilities in the region',
          blurb: 'Southern China\'s medical hub with excellent air links to Southeast Asia, the Middle East and Africa.'
        },
        {
          name: 'Shenzhen',
          slug: null,
          strength: 'Executive screening, dental, ophthalmology, rehabilitation',
          intl: 'Modern international hospitals with short waiting times',
          cert: 'JCI-accredited private hospitals; tertiary public hospitals with international departments',
          blurb: 'A technology-forward city with fast scheduling — best suited to preventive and short-stay care.'
        },
        {
          name: 'Chengdu',
          slug: null,
          strength: 'TCM & rehabilitation, orthopedics, executive screening',
          intl: 'International patient desks at major tertiary hospitals',
          cert: 'Tertiary hospitals with international departments',
          blurb: 'Strong traditional Chinese medicine and rehabilitation programs at a lower overall cost of stay.'
        }
      ]
    },

    process: {
      heading: 'How it works: six standardized steps',
      sub: 'Every case follows the same documented path. You always know what has happened, what is next, and what it costs.',
      steps: [
        {
          n: '01',
          title: 'Private case submission',
          time: 'Day 0',
          desc: 'You send a short summary of your condition, diagnosis and treatment goals through our encrypted form or WhatsApp. No payment, no commitment, no obligation to proceed.'
        },
        {
          n: '02',
          title: 'Human triage in 2–12 hours',
          time: '2–12 hours',
          desc: 'A coordinator with medical translation training reviews your case, identifies the right specialty and city, and tells you honestly if we cannot help.'
        },
        {
          n: '03',
          title: 'Hospital pre-review in 3–5 business days',
          time: '3–5 business days',
          desc: 'After you approve the medical record translation and pre-review fee, we submit your records to 2–3 candidate departments and obtain written feasibility responses.'
        },
        {
          n: '04',
          title: 'Written assessment and transparent quote',
          time: 'With the pre-review',
          desc: 'You receive the hospital\'s written assessment, an itemized hospital fee estimate and our separate coordination fee. Nothing is bundled and nothing is marked up.'
        },
        {
          n: '05',
          title: 'Medical visa and pre-departure preparation',
          time: '2–4 weeks',
          desc: 'We prepare the hospital invitation letter and supporting documents for your visa, confirm appointment dates, and walk you through payment, arrival and admission.'
        },
        {
          n: '06',
          title: 'Arrival, accompaniment and records archive',
          time: 'On the ground',
          desc: 'Airport pickup, accompanied consultations with an interpreter, English-labeled medication instructions, and an English discharge summary for your home physician.'
        }
      ]
    },

    pricing: {
      heading: 'Transparent costs: what you pay, and to whom',
      sub: 'Two separate payments, never blended. The hospital bills you for medical care. We bill you only for coordination.',
      table: {
        caption: 'Cost separation at SinoMedDesk',
        head: ['Item', 'Paid to', 'Typical range', 'Notes'],
        rows: [
          ['Medical treatment, surgery, drugs, implants, hospital stay', 'The hospital, directly', 'Per hospital estimate', 'Official hospital invoice. We never mark up or rebate medical fees.'],
          ['Medical record translation & hospital pre-review fee', 'SinoMedDesk', '$99 – $299', 'Fixed, quoted before you pay. Covers translation, submission and written responses.'],
          ['Coordination service fee', 'SinoMedDesk', 'Quoted per case', 'Covers accompaniment, interpretation, logistics and records. Settled on arrival day 1.'],
          ['Travel, hotel, local transport', 'Third-party vendors', 'At cost', 'Optional. Booked at your request, never marked up.']
        ]
      },
      compare: {
        caption: 'Indicative self-pay comparison (USD, 2026)',
        head: ['Procedure', 'United States', 'Europe (private)', 'China (tertiary hospital)'],
        rows: [
          ['Coronary angioplasty with stent', '$28,000 – $45,000', '$9,000 – $18,000', '$4,000 – $9,000'],
          ['Total knee replacement', '$35,000 – $60,000', '$12,000 – $22,000', '$6,000 – $12,000'],
          ['Robotic radical prostatectomy', '$30,000 – $55,000', '$13,000 – $24,000', '$7,000 – $14,000'],
          ['IVF cycle with ICSI', '$14,000 – $22,000', '$5,500 – $10,000', '$3,500 – $6,500'],
          ['Executive health screening (full imaging)', '$3,500 – $8,000', '$1,800 – $4,500', '$600 – $1,800'],
          ['CAR-T cell therapy (total program)', '$400,000 – $525,000', '$250,000 – $400,000', '$120,000 – $220,000']
        ],
        note:
          'Figures are indicative self-pay ranges compiled from public hospital price schedules and international patient reports. Actual cost depends on diagnosis, comorbidities, implant choice and length of stay. You receive the hospital\'s own written estimate before you commit.'
      }
    },

    faq: {
      heading: 'Frequently asked questions',
      sub: 'Straight answers about payment, language, hospital quality, visas and privacy.',
      items: [
        {
          q: 'Do I have to pay anything before I get an answer?',
          a: 'No. The initial case evaluation is free and carries no obligation. You only pay the medical record translation and pre-review fee ($99–$299) once you decide you want us to formally submit your case to hospitals — and that fee is quoted in writing before you pay it.'
        },
        {
          q: 'How do you handle the language barrier?',
          a: 'Every case is assigned an English-speaking coordinator. Medical records are translated by medical translators, consultations are attended with a professional medical interpreter, medication is labeled in English, and you receive an English discharge summary you can hand to your physician at home.'
        },
        {
          q: 'Are these hospitals really top-tier?',
          a: 'We work with tertiary hospitals (Grade A, Class 3 — the highest national classification) and JCI-accredited international hospitals. For each case we check the specific department\'s annual case volume, the treating team\'s subspecialty focus and current accreditation status before we refer you. If a department is not the right fit, we tell you.'
        },
        {
          q: 'What about visas, and how do I pay the hospital?',
          a: 'Many nationalities now enter China visa-free, and the 240-hour transit exemption covers many medical itineraries. For longer treatment we arrange the hospital invitation letter for an S2 medical visa. Hospitals accept international cards, Alipay and WeChat Pay linked to a foreign card, bank transfer and cash — you pay the hospital directly, at the hospital\'s own prices.'
        },
        {
          q: 'How is my medical information protected?',
          a: 'The evaluation form asks for a summary only — please do not upload full ID numbers or raw imaging files. Records are transmitted over encrypted channels, shared with a hospital only after you instruct us to, and limited to the departments relevant to your case. You can request deletion at any time. See our Privacy Policy for the full detail.'
        },
        {
          q: 'Are you a hospital agent? Do you take referral commissions?',
          a: 'No to both. We are an independent coordinator. We do not accept referral fees, kickbacks or revenue share from hospitals, and we do not employ the physicians who treat you. Our only income is the fee you pay us. That is why our hospital shortlist can be honest.'
        }
      ]
    }
  },

  form: {
    heading: 'Free case evaluation',
    sub: 'A coordinator replies within 2–12 hours with a realistic assessment — including an honest "this is not the right destination for you" when that is the truth.',
    fields: {
      name: 'Full name',
      email: 'Email address',
      phone: 'WhatsApp / Phone',
      country: 'Country / region of residence',
      category: 'Treatment category',
      city: 'Preferred city',
      inquiry: 'Brief inquiry',
      consent: 'Privacy & non-medical consent'
    },
    placeholders: {
      name: 'Jane Doe',
      email: 'you@example.com',
      phone: '+1 555 000 0000',
      country: 'United States',
      inquiry:
        'Diagnosis, current treatment, what you are looking for, and your preferred travel window. Please do not include full ID numbers or attach raw medical files here.'
    },
    options: {
      category: [
        'Select a category…',
        'Oncology & CAR-T',
        'Cardiovascular',
        'Orthopedics',
        'Fertility & IVF',
        'Neurosurgery',
        'Executive Health Screening & Imaging',
        'TCM & Rehabilitation',
        'Dental Implants',
        'Ophthalmology',
        'Other / Not sure'
      ],
      city: ['No preference — advise me', 'Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen', 'Chengdu']
    },
    consent:
      'I understand that SinoMedDesk is a medical travel coordination service, not a healthcare provider, and does not provide diagnosis or medical advice. I consent to the processing of the information I submit, including health information, for the purpose of responding to my inquiry, as described in the Privacy Policy.',
    honeypot: 'Leave this field empty',
    submit: 'Request free evaluation',
    submitting: 'Submitting…',
    required: 'Required',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid WhatsApp or phone number.',
      country: 'Please enter your country or region.',
      category: 'Please choose a treatment category.',
      inquiry: 'Please describe your case in at least 20 characters.',
      consent: 'Please confirm the privacy and non-medical consent.',
      network: 'Network error. Please try again, or contact us directly below.'
    },
    success: {
      title: 'Thank you — your request has been received.',
      body: 'A coordinator will review your case and reply within 2–12 hours. If your situation is urgent, message us on WhatsApp now.',
      again: 'Submit another inquiry'
    },
    failure: {
      title: 'We could not submit the form just now.',
      body: 'Nothing is lost — please email us directly or message us on WhatsApp and we will pick it up immediately.',
      emailCta: 'Email contact@sinomeddesk.com',
      whatsappCta: 'Chat on WhatsApp'
    },
    privacyNote:
      'Submitted over an encrypted connection. Please do not include full ID numbers, passport numbers or raw medical files in this form.'
  },

  guides: {
    costs: {
      eyebrow: 'Cost guide',
      h1: 'China medical tourism costs: what you actually pay, and to whom',
      lead:
        'A line-by-line breakdown of hospital fees, coordination fees and travel costs — plus how China compares with the United States and Europe for the same procedures.',
      sections: [
        {
          h2: 'The one rule that makes Chinese medical costs legible',
          p: [
            'Every legitimate medical travel arrangement has two separate invoices: one from the hospital for medical care, and one from the coordinator for coordination services. If a provider blends them — "all-inclusive package, $19,800" — you have no way to know whether the medical fee was marked up.',
            'At SinoMedDesk the hospital bills you directly, at the hospital\'s own price, and you receive the official Chinese invoice (fapiao). Our coordination fee is quoted separately, in writing, before you commit to anything.'
          ]
        },
        {
          h2: 'What the hospital charges',
          p: ['Chinese tertiary hospitals publish price schedules and bill on a fee-for-service basis. Your written estimate will typically include:'],
          ul: [
            'Registration and specialist consultation fees — usually the smallest line item.',
            'Diagnostics: blood panels, CT, MRI, ultrasound, endoscopy, pathology and genetic testing.',
            'Procedure or surgery fees, including operating room, anesthesia and surgical team.',
            'Implants and consumables: stents, prostheses, intraocular lenses, catheters. Brand and model are itemized.',
            'Pharmaceuticals, including targeted agents, biologics and CAR-T products where applicable.',
            'Inpatient bed, nursing and ICU days.'
          ]
        },
        {
          h2: 'What SinoMedDesk charges',
          p: ['Our fees are fixed or quoted per case — never a percentage of your medical bill, which would create an incentive to steer you toward more expensive care.'],
          table: {
            caption: 'SinoMedDesk fee schedule',
            head: ['Fee', 'Amount', 'When paid', 'What it covers'],
            rows: [
              ['Initial case evaluation', 'Free', '—', 'Triage, feasibility opinion, city and department shortlist'],
              ['Medical record translation & pre-review', '$99 – $299', 'Before hospital submission', 'Medical translation, submission to 2–3 departments, written responses'],
              ['Coordination service fee', 'Quoted per case', 'Arrival day 1', 'Visa documents, appointment booking, accompaniment, interpretation, medication labeling, English discharge records'],
              ['Optional add-ons', 'At cost', 'As incurred', 'Airport transfer, hotel, local transport, companion logistics']
            ]
          }
        },
        {
          h2: 'China vs. the United States and Europe',
          p: ['The gap is widest for procedures driven by device cost, hospital bed days and specialist labor, and narrowest for consumables that are priced globally.'],
          table: {
            caption: 'Indicative self-pay comparison (USD, 2026)',
            head: ['Procedure', 'United States', 'Europe (private)', 'China (tertiary)'],
            rows: [
              ['Coronary angioplasty with stent', '$28,000 – $45,000', '$9,000 – $18,000', '$4,000 – $9,000'],
              ['Total knee replacement', '$35,000 – $60,000', '$12,000 – $22,000', '$6,000 – $12,000'],
              ['Spinal decompression with fusion', '$45,000 – $90,000', '$15,000 – $28,000', '$8,000 – $18,000'],
              ['Robotic radical prostatectomy', '$30,000 – $55,000', '$13,000 – $24,000', '$7,000 – $14,000'],
              ['IVF cycle with ICSI', '$14,000 – $22,000', '$5,500 – $10,000', '$3,500 – $6,500'],
              ['Executive screening (full imaging)', '$3,500 – $8,000', '$1,800 – $4,500', '$600 – $1,800'],
              ['CAR-T cell therapy (total program)', '$400,000 – $525,000', '$250,000 – $400,000', '$120,000 – $220,000']
            ]
          },
          note: 'Indicative ranges only. Your actual cost depends on diagnosis, comorbidities, implant choice and length of stay. You receive the hospital\'s own written estimate before you commit.'
        },
        {
          h2: 'Costs that catch people off guard',
          ul: [
            'Pre-travel diagnostics in your home country. Many hospitals require recent imaging and pathology; bringing them avoids paying twice in China.',
            'Length of stay. A complication that adds four inpatient days changes the total more than any negotiation would.',
            'Implant and drug choice. A domestic implant and an imported implant can differ by several thousand dollars for the same procedure.',
            'Companion costs. Visa, flights, hotel and meals for a family member are usually 20–30% of a mid-length trip.',
            'Currency and card fees. Alipay and WeChat Pay linked to a foreign card usually beat bank wire fees for small payments.',
            'Follow-up at home. Budget for a local physician visit and any imaging after you return.'
          ]
        },
        {
          h2: 'How to read a Chinese hospital estimate',
          p: ['Estimates are itemized by category. Ask for the following before you accept any plan:'],
          ul: [
            'The written estimate on the hospital\'s letterhead, with a validity date.',
            'Whether the figure is an estimate or a cap — and what happens if the actual cost exceeds it.',
            'The implant brand and model, with the option to choose an alternative.',
            'The expected length of stay, and the daily cost of an extended stay.',
            'The deposit required on admission and the refund process at discharge.'
          ]
        },
        {
          h2: 'Refunds and boundaries',
          p: [
            'The pre-review fee is for work already performed — translation, submission and written hospital responses. It is non-refundable once we have delivered those responses, but it is fully refundable if we cannot obtain any written response at all.',
            'The coordination fee is refundable in full if you cancel before your arrival day, and pro-rata if we fail to deliver a service we committed to in writing. Medical fees are governed by the hospital\'s own policies, not ours.'
          ]
        }
      ],
      faq: [
        {
          q: 'Is it really cheaper, or is that marketing?',
          a: 'For device-heavy and bed-heavy procedures the difference is real and large. For consultations, imaging and laboratory work the difference is smaller, and for some imported drugs the price can be similar or higher. We show you the hospital\'s own numbers rather than a marketing figure.'
        },
        {
          q: 'Do I pay the hospital or you?',
          a: 'The hospital, directly, for all medical care. You pay us only the coordination fee, and you receive both invoices separately.'
        },
        {
          q: 'Can I use my insurance?',
          a: 'Chinese tertiary hospitals generally do not bill foreign insurers directly. We provide an itemized English invoice, a diagnosis code list and a full English discharge summary so you can file a reimbursement claim with your insurer at home. Check your policy for out-of-network and overseas coverage.'
        }
      ],
      related: ['guide-visa', 'independence']
    },

    visa: {
      eyebrow: 'Visa & payment guide',
      h1: 'China medical visa, visa-free entry and paying at the hospital',
      lead:
        'Current entry rules for medical travelers, the 240-hour transit exemption, the S2 medical visa for longer treatment, and exactly how payment works inside a Chinese hospital.',
      sections: [
        {
          h2: 'Three ways to enter China for treatment',
          p: ['Which route applies to you depends on your nationality, the length of your stay and whether you are already in transit.'],
          table: {
            caption: 'Entry routes at a glance',
            head: ['Route', 'Typical stay', 'Best for', 'Key requirement'],
            rows: [
              ['Visa-free entry (unilateral policy)', 'Up to 30 days, varies by nationality', 'Short treatment, screening, dental, ophthalmology', 'Passport from an eligible country; return or onward ticket'],
              ['240-hour transit visa-free', 'Up to 240 hours (10 days)', 'Short procedures and screening during a long-haul transit', 'Onward ticket to a third country or region; entry through a designated port'],
              ['S2 medical visa', 'Up to 90 days, extendable in China', 'Surgery, inpatient treatment, IVF cycles, CAR-T programs', 'Hospital invitation letter and supporting medical documents']
            ]
          },
          note: 'Entry rules change frequently and differ by nationality. Always confirm with the Chinese embassy or consulate in your country, or the National Immigration Administration, before booking non-refundable travel.'
        },
        {
          h2: 'Visa-free entry',
          p: [
            'China has expanded unilateral visa-free entry for many countries, with stay periods that vary by nationality. For eligible passports this is the simplest route for short treatment — screening, dental work, ophthalmology and consultations.',
            'You will still need a passport valid for at least six months, proof of onward travel, and a confirmed address in China. Border officers may ask about the purpose of your trip; carry your appointment confirmation and our coordinator\'s contact details.'
          ]
        },
        {
          h2: 'The 240-hour transit visa-free exemption',
          p: [
            'Citizens of many countries transiting through China to a third country or region can enter without a visa for up to 240 hours, through designated ports of entry. For medical travelers this works well for a screening program, a dental course or a short procedure scheduled around an existing long-haul itinerary.',
            'The exemption is tied to your onward ticket and to the port of entry. You must leave within the permitted window, and you cannot use the exemption to begin a multi-week treatment program.'
          ],
          ul: [
            'Carry your onward ticket and the appointment confirmation.',
            'Confirm that your port of entry is on the designated list.',
            'Do not schedule your procedure on the final day of the window — build in a buffer.',
            'If your treatment plan may extend, apply for an S2 visa instead.'
          ]
        },
        {
          h2: 'The S2 medical visa',
          p: [
            'The S2 visa is issued for short-term private affairs, including medical treatment. It is the right choice for surgery, inpatient stays, IVF cycles and cell therapy programs that run longer than a visa-free stay allows.',
            'We prepare the hospital invitation letter, the appointment confirmation and the medical summary translation. You submit the application yourself at the Chinese embassy or consulate in your country, or through the authorized visa center.'
          ],
          ul: [
            'Passport valid for at least six months with blank visa pages.',
            'Completed visa application form and a recent photo.',
            'Hospital invitation letter and appointment confirmation from the treating hospital.',
            'Medical summary and diagnosis documentation, translated.',
            'Proof of funds and travel insurance covering the trip.',
            'Return or onward ticket.'
          ],
          note: 'If your treatment requires a longer stay, an extension can be applied for in China through the local public security bureau, supported by the hospital. Plan for this before you travel.'
        },
        {
          h2: 'Paying at a Chinese hospital',
          p: ['Hospitals bill in stages. Understanding the sequence removes most of the anxiety.'],
          ul: [
            'Registration: you open a patient record at the international department or the specialty clinic, using your passport.',
            'Deposit: for inpatient admission, hospitals typically require a deposit before the procedure. This is a prepayment against your final bill, not an extra fee.',
            'Interim billing: during a long stay you may be asked to top up the deposit as charges accrue.',
            'Settlement: at discharge, charges are reconciled. Any unused deposit is refunded to you.',
            'Invoice: you receive the official fapiao, which is the document your insurer will want.'
          ]
        },
        {
          h2: 'Payment methods that actually work',
          table: {
            caption: 'Practical payment options',
            head: ['Method', 'Where it works', 'Notes'],
            rows: [
              ['Alipay / WeChat Pay with a foreign card', 'Most hospitals, pharmacies and shops', 'Link a Visa, Mastercard or other international card; small transaction fees may apply'],
              ['International credit or debit card', 'International departments, larger private hospitals', 'Not accepted everywhere; bring a backup method'],
              ['Bank wire to the hospital account', 'Large deposits and long stays', 'Allow 3–5 business days; confirm the beneficiary details by phone before sending'],
              ['Cash (RMB)', 'Everywhere', 'Declare large amounts at customs; keep receipts'],
              ['UnionPay card', 'Nationwide', 'Useful if you bank in a jurisdiction that issues UnionPay cards']
            ]
          }
        },
        {
          h2: 'What to carry in your hand luggage',
          ul: [
            'Passport, visa or visa-free eligibility documentation, and printed copies.',
            'Appointment confirmation and the hospital invitation letter.',
            'Your coordinator\'s direct phone and WhatsApp number.',
            'A printed summary of your diagnosis, medications, allergies and prior surgery.',
            'Original imaging and pathology reports on a USB drive or CD, plus paper copies.',
            'Travel insurance policy details and emergency contact numbers.'
          ]
        }
      ],
      faq: [
        {
          q: 'Can I extend my stay if treatment takes longer than planned?',
          a: 'Usually yes. The hospital provides supporting documentation and you apply at the local public security bureau. Tell us early — we coordinate the paperwork with the hospital\'s international department.'
        },
        {
          q: 'Will my bank card work in China?',
          a: 'Most international Visa and Mastercard cards work in major cities, and Alipay or WeChat Pay linked to a foreign card covers most everyday payments. Bring two methods and some cash as a backup.'
        },
        {
          q: 'Can I bring my own medication into China?',
          a: 'Bring medications in original packaging with a prescription or a doctor\'s letter. Controlled substances and certain injectable drugs may require an import permit — check with the embassy before you travel.'
        }
      ],
      related: ['guide-costs', 'independence']
    }
  },

  cities: {
    shanghai: {
      eyebrow: 'City guide',
      h1: 'Shanghai medical tourism: hospitals, specialties and logistics',
      lead:
        'Shanghai combines China\'s deepest oncology and hematology bench with a mature international hospital ecosystem — the most common first choice for complex cases.',
      stats: [
        { v: '40+', k: 'Tertiary (Grade A, Class 3) hospitals' },
        { v: '1–2', k: 'Days to first specialist consultation' },
        { v: '2', k: 'International airports (PVG / SHA)' }
      ],
      strengths: {
        h2: 'Where Shanghai is strongest',
        ul: [
          'Oncology, hematology and CAR-T cell therapy, with high-volume transplant and cell therapy centers.',
          'Cardiology and cardiac surgery, including complex structural heart procedures.',
          'Fertility medicine, with multiple long-established IVF programs and PGT capability.',
          'Executive health screening and advanced imaging, often completed in a single day.',
          'Ophthalmology and refractive surgery with short scheduling windows.'
        ]
      },
      hospitals: {
        h2: 'Representative hospital network',
        note:
          'This is an illustrative shortlist, not a ranking. We re-verify accreditation status, department case volume and the treating team\'s subspecialty for each individual case before any referral. We have no exclusive affiliation with any facility listed.',
        items: [
          {
            name: 'Tertiary public hospital international departments',
            type: 'Public tertiary (Grade A, Class 3)',
            strength: 'Oncology, hematology & CAR-T, cardiology, neurology, orthopedics, endocrinology',
            intl: 'Dedicated international medical centers with appointment booking, interpreters and English records',
            cert: 'National tertiary classification; accreditation status verified per case'
          },
          {
            name: 'JCI-accredited international hospitals',
            type: 'Private / international',
            strength: 'Executive screening, surgery, maternity, pediatrics, dental, ophthalmology',
            intl: 'English-first environment, international insurance billing, hotel-style inpatient rooms',
            cert: 'JCI accreditation (verify current status directly with the hospital)'
          },
          {
            name: 'Specialty cancer and hematology centers',
            type: 'Public specialty',
            strength: 'Solid tumors, lymphoma, leukemia, CAR-T and stem cell transplantation',
            intl: 'International patient pathways with translated records and MDT review',
            cert: 'National tertiary classification; accreditation verified per case'
          },
          {
            name: 'Reproductive medicine centers',
            type: 'Public and private',
            strength: 'IVF, ICSI, PGT-A/PGT-M, fertility preservation, recurrent implantation failure',
            intl: 'Cycle planning for international patients, English treatment summaries',
            cert: 'Licensed reproductive medicine centers; verify current licensing per case'
          }
        ]
      },
      practical: {
        h2: 'Practical logistics',
        ul: [
          'Arrival: Pudong (PVG) for most international flights, Hongqiao (SHA) for regional routes. Both are within 60–90 minutes of the main hospital districts.',
          'Typical stay: 3–5 days for screening, 10–14 days for a major surgical procedure, 4–8 weeks for a CAR-T program.',
          'Language: Mandarin is the clinical language. We provide medical interpretation for every consultation and English-labeled medication instructions.',
          'Records: bring original imaging and pathology. We arrange translation and submission before you fly.',
          'Payment: hospital deposit on admission; Alipay, WeChat Pay, international cards, wire and cash all used in practice.'
        ]
      },
      faq: [
        {
          q: 'Is Shanghai better than Beijing for my case?',
          a: 'It depends on the diagnosis. Shanghai has particular depth in oncology, hematology and fertility; Beijing is strongest for neurosurgery, rare disease and national referral cases. Send us your summary and we will tell you which city has the better department for your specific condition.'
        },
        {
          q: 'How long do I need to be in Shanghai before treatment starts?',
          a: 'For most surgical cases, plan on arriving 2–4 days before admission for pre-operative assessment. For screening, one day is usually enough. Cell therapy programs have their own timelines, which we map out in writing.'
        }
      ],
      related: ['guide-costs', 'guide-visa']
    },

    beijing: {
      eyebrow: 'City guide',
      h1: 'Beijing medical tourism: hospitals, specialties and logistics',
      lead:
        'Beijing hosts China\'s national referral centers — the first choice for rare disease, complex neurosurgery and cases that need a definitive second opinion.',
      stats: [
        { v: '50+', k: 'Tertiary (Grade A, Class 3) hospitals' },
        { v: '3–5', k: 'Days to a definitive second opinion' },
        { v: '2', k: 'International airports (PEK / PKX)' }
      ],
      strengths: {
        h2: 'Where Beijing is strongest',
        ul: [
          'Neurosurgery and neuro-oncology, including skull base and cerebrovascular surgery.',
          'Orthopedics and spine surgery, with high-volume joint replacement centers.',
          'Cardiovascular medicine and surgery, including complex structural heart procedures.',
          'Rare disease and complex multi-system diagnosis, supported by national referral centers.',
          'Oncology, with strong multidisciplinary teams for difficult cases.'
        ]
      },
      hospitals: {
        h2: 'Representative hospital network',
        note:
          'This is an illustrative shortlist, not a ranking. We re-verify accreditation status, department case volume and the treating team\'s subspecialty for each individual case before any referral. We have no exclusive affiliation with any facility listed.',
        items: [
          {
            name: 'National tertiary referral hospitals',
            type: 'Public tertiary (Grade A, Class 3)',
            strength: 'Neurosurgery, orthopedics, cardiology, oncology, rare disease, endocrinology',
            intl: 'International medical departments with appointment booking, interpretation and English records',
            cert: 'National tertiary classification; accreditation verified per case'
          },
          {
            name: 'Specialty neurosurgery and neuro-oncology centers',
            type: 'Public specialty',
            strength: 'Brain and spine tumors, cerebrovascular surgery, epilepsy surgery, DBS',
            intl: 'International patient pathways with translated imaging and pathology review',
            cert: 'National tertiary classification; accreditation verified per case'
          },
          {
            name: 'JCI-accredited international hospitals',
            type: 'Private / international',
            strength: 'Executive screening, surgery, maternity, pediatrics, dental, ophthalmology',
            intl: 'English-first environment, international insurance billing, hotel-style inpatient rooms',
            cert: 'JCI accreditation (verify current status directly with the hospital)'
          },
          {
            name: 'Cardiovascular specialty centers',
            type: 'Public specialty',
            strength: 'Interventional cardiology, arrhythmia ablation, cardiac surgery, structural heart',
            intl: 'Pre-operative imaging review and international patient coordination',
            cert: 'National tertiary classification; accreditation verified per case'
          }
        ]
      },
      practical: {
        h2: 'Practical logistics',
        ul: [
          'Arrival: Capital (PEK) and Daxing (PKX) both serve international routes; the main hospital districts are 45–90 minutes from either.',
          'Typical stay: 3–5 days for a second opinion, 10–14 days for major surgery, longer for complex neuro-rehabilitation.',
          'Language: Mandarin is the clinical language. We provide medical interpretation for every consultation and English-labeled medication instructions.',
          'Records: for neurosurgical cases, bring all imaging in DICOM format. We arrange translation and submission before you fly.',
          'Payment: hospital deposit on admission; Alipay, WeChat Pay, international cards, wire and cash all used in practice.'
        ]
      },
      faq: [
        {
          q: 'Can I get a second opinion without traveling to Beijing?',
          a: 'Often yes. We submit your records for a written pre-review, and many departments will provide a written assessment before you commit to travel. If a remote opinion is not sufficient for your case, we will tell you so.'
        },
        {
          q: 'Is Beijing suitable for a short wellness trip?',
          a: 'Yes, but Shanghai and Shenzhen are often more convenient for screening-only itineraries. Beijing\'s real advantage is depth in complex and rare conditions.'
        }
      ],
      related: ['guide-costs', 'guide-visa']
    },

    guangzhou: {
      eyebrow: 'City guide',
      h1: 'Guangzhou medical tourism: hospitals, specialties and logistics',
      lead:
        'Southern China\'s medical hub, with strong oncology, respiratory medicine, fertility and dental programs and convenient air links to Southeast Asia, the Middle East and Africa.',
      stats: [
        { v: '30+', k: 'Tertiary (Grade A, Class 3) hospitals' },
        { v: '2–3', k: 'Days to first specialist consultation' },
        { v: '1', k: 'Major international airport (CAN)' }
      ],
      strengths: {
        h2: 'Where Guangzhou is strongest',
        ul: [
          'Oncology, with high-volume surgical and medical oncology programs.',
          'Respiratory medicine and thoracic surgery, including complex airway procedures.',
          'Fertility medicine, with established IVF and PGT programs.',
          'Dental implants and full-arch restoration at competitive pricing.',
          'Ophthalmology, including cataract and refractive surgery.'
        ]
      },
      hospitals: {
        h2: 'Representative hospital network',
        note:
          'This is an illustrative shortlist, not a ranking. We re-verify accreditation status, department case volume and the treating team\'s subspecialty for each individual case before any referral. We have no exclusive affiliation with any facility listed.',
        items: [
          {
            name: 'Tertiary public hospital international departments',
            type: 'Public tertiary (Grade A, Class 3)',
            strength: 'Oncology, respiratory medicine, cardiology, orthopedics, general surgery',
            intl: 'International medical centers with appointment booking, interpretation and English records',
            cert: 'National tertiary classification; accreditation verified per case'
          },
          {
            name: 'Specialty cancer centers',
            type: 'Public specialty',
            strength: 'Surgical oncology, medical oncology, radiation oncology, MDT care',
            intl: 'International patient pathways with translated pathology and imaging review',
            cert: 'National tertiary classification; accreditation verified per case'
          },
          {
            name: 'JCI-accredited international hospitals',
            type: 'Private / international',
            strength: 'Executive screening, surgery, maternity, dental, ophthalmology',
            intl: 'English-first environment, international insurance billing, hotel-style inpatient rooms',
            cert: 'JCI accreditation (verify current status directly with the hospital)'
          },
          {
            name: 'Reproductive medicine and dental centers',
            type: 'Public and private',
            strength: 'IVF, ICSI, PGT, implants, full-arch restoration, cosmetic dentistry',
            intl: 'Cycle and treatment scheduling for international patients, English summaries',
            cert: 'Licensed specialty centers; verify current licensing per case'
          }
        ]
      },
      practical: {
        h2: 'Practical logistics',
        ul: [
          'Arrival: Baiyun (CAN) is 40–60 minutes from the main hospital districts, with strong connections across Asia, the Middle East and Africa.',
          'Typical stay: 3–5 days for screening, 7–14 days for dental or surgical work, 2–4 weeks for an IVF cycle.',
          'Language: Cantonese and Mandarin are the clinical languages. We provide medical interpretation for every consultation and English-labeled medication instructions.',
          'Records: bring original imaging and pathology. We arrange translation and submission before you fly.',
          'Payment: hospital deposit on admission; Alipay, WeChat Pay, international cards, wire and cash all used in practice.'
        ]
      },
      faq: [
        {
          q: 'Why would I choose Guangzhou over Shanghai?',
          a: 'Guangzhou is often the better fit for respiratory medicine, dental work and fertility treatment, and it is usually more convenient for travelers from Southeast Asia, the Middle East and Africa. For complex oncology and hematology, Shanghai often has deeper subspecialty coverage.'
        },
        {
          q: 'Is dental work in Guangzhou a good value?',
          a: 'Implant and restorative dentistry in Guangzhou is typically 50–70% less expensive than in the United States, with digital planning and CBCT available. The main risk is a treatment plan that does not allow enough time for healing — we build a realistic schedule before you book.'
        }
      ],
      related: ['guide-costs', 'guide-visa']
    }
  },

  independence: {
    eyebrow: 'Independence & pricing',
    h1: 'Independence and pricing: no kickbacks, no blended invoices',
    lead:
      'Why our hospital shortlist can be honest, exactly how we are paid, and where our obligations stop.',
    sections: [
      {
        h2: 'We are an independent coordinator',
        p: [
          'SinoMedDesk is a medical travel coordination service. We arrange medical record translation, hospital submission, appointment scheduling, visa documentation, interpretation, accompaniment and records archiving.',
          'We are not a hospital, not a clinic, not a medical group and not a physician employer. We do not diagnose, prescribe, treat, or make clinical decisions. Every clinical decision is made by a licensed physician at the hospital you choose.'
        ]
      },
      {
        h2: 'We do not accept hospital referral commissions',
        p: [
          'Many medical travel intermediaries are paid a percentage of the patient\'s medical bill by the receiving hospital. That creates a direct financial incentive to send you to the highest-billing facility, and to prefer expensive treatments.',
          'We refuse that model. We accept no referral fee, no kickback, no revenue share, no marketing allowance and no free or discounted treatment from any hospital. Our only income is the fee you pay us.'
        ],
        ul: [
          'Our shortlist is based on department case volume, subspecialty fit and accreditation — not on who pays us.',
          'If a department is not right for your case, we say so, even when that means no coordination fee at all.',
          'If a better option exists outside China, we tell you.'
        ]
      },
      {
        h2: 'We are not affiliated with the hospitals we list',
        p: [
          'We have no exclusive, official or agency relationship with any hospital or international department named on this site, and no physician who treats you is employed by, contracted to, or paid by SinoMedDesk.',
          'Hospital names and descriptions are provided for informational purposes. Accreditation status, department capabilities and pricing are re-verified for every individual case before any referral, and can change without notice.'
        ]
      },
      {
        h2: 'How we are paid',
        table: {
          caption: 'SinoMedDesk fee schedule',
          head: ['Fee', 'Amount', 'When paid', 'Refund boundary'],
          rows: [
            ['Initial case evaluation', 'Free', '—', 'No payment, so nothing to refund'],
            ['Medical record translation & pre-review', '$99 – $299', 'Before hospital submission', 'Non-refundable once written hospital responses are delivered; fully refundable if no written response is obtained'],
            ['Coordination service fee', 'Quoted per case, in writing', 'Arrival day 1', 'Fully refundable if you cancel before arrival; pro-rata if we fail to deliver a committed service'],
            ['Medical fees', 'Hospital price', 'Paid to the hospital directly', 'Governed by the hospital\'s own policies, not ours']
          ]
        }
      },
      {
        h2: 'What the coordination fee does not include',
        ul: [
          'Medical treatment, drugs, implants, diagnostics and hospital accommodation.',
          'Flights, hotels, travel insurance and personal expenses.',
          'Treatment for complications arising from a pre-existing condition.',
          'Any service not listed in your written service confirmation.'
        ]
      },
      {
        h2: 'The service confirmation document',
        p: [
          'Before you pay anything, you receive a PDF service confirmation that lists: the scope of work, the exact fee, the payment schedule, the refund boundary, and the named coordinator responsible for your case.',
          'If a term is not in that document, it is not part of the agreement. We would rather lose a case than proceed on a verbal promise.'
        ]
      },
      {
        h2: 'When we decline a case',
        p: ['We decline cases where coordination cannot genuinely help, including:'],
        ul: [
          'Medical emergencies, which require immediate local emergency care.',
          'Conditions where the patient cannot safely travel.',
          'Cases where the required treatment is not lawfully available in China.',
          'Cases where a patient is seeking a treatment that the hospital\'s physicians decline to provide.'
        ]
      }
    ],
    faq: [
      {
        q: 'Why not just contact the hospital directly?',
        a: 'You can, and for some cases you should. Our value is triage, translation, department selection, scheduling, interpretation and aftercare coordination. If you already have a confirmed hospital and a fluent Mandarin speaker with you, we will tell you that you do not need us.'
      },
      {
        q: 'Do you get paid if I choose a more expensive hospital?',
        a: 'No. Our coordination fee is quoted per case, not as a percentage of your medical bill, and we receive nothing from the hospital. The cost of your medical care does not affect our fee.'
      }
    ],
    related: ['guide-costs', 'disclaimer']
  },

  about: {
    eyebrow: 'About us',
    h1: 'An independent coordination desk — not a hospital, not an agent',
    lead:
      'SinoMedDesk arranges treatment for international patients at China\'s top-tier hospitals. We translate and submit your records, schedule the right department, prepare visa documentation, interpret on the ground and archive an English discharge summary for your physician at home. Every clinical decision stays with the doctors who treat you.',
    story: {
      h2: 'Why we exist',
      p: [
        'Most patients who contact us have already done the obvious work. They have a diagnosis, a folder of imaging and a hospital name from a forum, a friend or a search engine. What they do not have is a way to tell whether that hospital is the right department for their case — or simply the one that pays intermediaries best.',
        'SinoMedDesk was built to remove that uncertainty. We work as a coordination desk: one named coordinator takes your case from the first message to the discharge summary, and our only income is the fee you pay us.',
        'We do not practise medicine, we do not employ physicians, and we hold no contract with any hospital. The hospital bills you directly, at its own prices. Our coordination fee is quoted separately, in writing, before you commit to anything.'
      ]
    },
    pillars: {
      h2: 'Three commitments behind every case',
      sub: 'All three are written into the service confirmation you receive before you pay anything.',
      items: [
        {
          title: 'Independent by design',
          desc: 'No referral fees, no revenue share, no discounted treatment from any hospital. Our shortlist follows department case volume, subspecialty fit and accreditation — nothing else.'
        },
        {
          title: 'Written scope before payment',
          desc: 'You receive a service confirmation listing the scope of work, the exact fee, the payment schedule, the refund boundary and your coordinator\'s name. If a term is not in that document, it is not part of the agreement.'
        },
        {
          title: 'One named coordinator',
          desc: 'The person who reviews your records is the person who meets you at the hospital. No call centre, and no hand-off to a local agent you have never spoken to.'
        }
      ]
    },
    stats: [
      { v: '20+', k: 'Tertiary and JCI-accredited hospitals we coordinate with' },
      { v: '2–12h', k: 'First written reply to a case evaluation' },
      { v: '12–21', k: 'Days of average preparation before you travel' },
      { v: '3', k: 'Working languages: English, 简体中文, Español' },
      { v: '100%', k: 'Medical fees billed by the hospital, directly to you' },
      { v: '0', k: 'Referral commissions accepted from any hospital' }
    ],
    vmv: {
      h2: 'Vision, mission and values',
      sub: 'The standard we hold ourselves to when a case is difficult and the honest answer is not the one the patient hoped to hear.',
      items: [
        {
          label: 'Our vision',
          title: 'A patient who can verify every step',
          desc: 'Medical travel should be auditable: who reviewed your records, which department answered, what the hospital charges, what we charge, and what happens if you cancel.'
        },
        {
          label: 'Our mission',
          title: 'Make China\'s top-tier hospitals legible to international patients',
          desc: 'We turn a vague referral into a documented plan — translated records, a named department, a written cost estimate and a coordinator on the ground.'
        },
        {
          label: 'Our values',
          title: 'Five rules we do not bend',
          desc: '',
          values: [
            'The patient\'s interest comes before our fee',
            'Written before verbal — every promise in the confirmation',
            'We say no when coordination cannot genuinely help',
            'Medical fees and coordination fees are never blended',
            'Your health information stays confidential'
          ]
        }
      ]
    },
    scope: {
      h2: 'What we do — and what we never do',
      doTitle: 'What we do',
      doList: [
        'Triage your case and give an honest feasibility opinion, free of charge.',
        'Translate medical records and submit them to two or three departments that actually treat your diagnosis.',
        'Schedule appointments and prepare the documentation your visa application needs.',
        'Accompany you at the hospital, interpret in consultations and label your medication in English.',
        'Archive an English discharge summary so your physician at home can continue your care.'
      ],
      dontTitle: 'What we never do',
      dontList: [
        'Diagnose, prescribe, treat, or give a second opinion — that is your physician\'s job.',
        'Accept referral fees, kickbacks or revenue share from any hospital.',
        'Mark up medical fees, or blend them with our coordination fee in one invoice.',
        'Guarantee a clinical outcome, a hospital admission or a visa approval.',
        'Send you to a department because it is convenient for us rather than right for you.'
      ]
    },
    faq: [
      {
        q: 'Are you a hospital group or a medical tourism agency?',
        a: 'Neither. We are an independent coordination desk. We do not own hospitals, we do not employ the physicians who treat you, and we are not paid by any hospital. You can read exactly how we are paid on the Independence & Pricing page.'
      },
      {
        q: 'Do I have to use your coordination service to be treated in China?',
        a: 'No. You can contact a hospital directly. If you already have a confirmed department and a fluent Mandarin speaker with you, we will tell you that you probably do not need us.'
      },
      {
        q: 'Which languages do you work in?',
        a: 'English, Simplified Chinese and Spanish for written communication. On the ground in China we work in English and Mandarin, with Cantonese available in Guangzhou.'
      }
    ],
    related: ['independence', 'contact']
  },

  contact: {
    eyebrow: 'Contact us',
    h1: 'Talk to a coordinator',
    lead:
      'Every message is answered by a coordinator who can actually read your records — not by an automated queue. Tell us the diagnosis, what you are looking for and your travel window, and we will reply in writing within 2–12 hours.',
    channels: {
      h2: 'How to reach us',
      sub: 'Three ways in. All three end with the same named coordinator.',
      items: [
        {
          key: 'email',
          title: 'Email',
          desc: 'Best for medical records, physician letters and anything that needs a written trail.'
        },
        {
          key: 'whatsapp',
          title: 'WhatsApp',
          desc: 'Best for a quick first question, a scheduling change, or a message while you are already in China.'
        },
        {
          key: 'form',
          title: 'Case evaluation form',
          desc: 'Best for a new case. It asks the questions we would ask anyway, so the first reply is useful.'
        }
      ]
    },
    deskLabels: {
      coverage: 'Main specialties',
      languages: 'Languages'
    },
    desks: {
      h2: 'Coordination desks',
      sub: 'We coordinate on the ground in five medical hubs. We do not run clinics of our own: hospital visits are arranged with the hospital\'s international department, and we accompany you there.',
      items: [
        {
          name: 'Shanghai',
          slug: 'city-shanghai',
          coverage: 'Oncology, hematology & CAR-T, cardiology, fertility, executive screening',
          langs: 'English, Mandarin'
        },
        {
          name: 'Beijing',
          slug: 'city-beijing',
          coverage: 'Neurosurgery, orthopedics, cardiovascular, oncology, rare disease',
          langs: 'English, Mandarin'
        },
        {
          name: 'Guangzhou',
          slug: 'city-guangzhou',
          coverage: 'Oncology, respiratory, fertility, dental, ophthalmology',
          langs: 'English, Mandarin, Cantonese'
        },
        {
          name: 'Shenzhen',
          slug: null,
          coverage: 'Executive screening, dental, ophthalmology, rehabilitation',
          langs: 'English, Mandarin'
        },
        {
          name: 'Chengdu',
          slug: null,
          coverage: 'TCM & rehabilitation, orthopedics, executive screening',
          langs: 'English, Mandarin'
        }
      ],
      note: 'Desks are coordination points, not clinics. Your written plan names the hospital, the department and the coordinator who will meet you there.'
    },
    prepare: {
      h2: 'What to include in your first message',
      sub: 'You do not need a complete file to start. This is enough for a useful first reply.',
      ul: [
        'The diagnosis, when it was made, and whether it has been confirmed by pathology or imaging.',
        'What treatment you have already had, and how you responded to it.',
        'What you are looking for: a second opinion, active treatment, surgery, screening or rehabilitation.',
        'Your preferred city and the travel window you are working with.',
        'Whether you need visa documentation, and the passport you will travel on.',
        'Anything that makes travel difficult: mobility, oxygen, dialysis, a companion, a child.'
      ],
      note: 'Please do not send passport numbers, national ID numbers or raw imaging files in the first message. Once your case is open we give you a secure upload path.'
    },
    hours: {
      h2: 'Response times',
      table: {
        caption: 'What to expect, by channel',
        head: ['Channel', 'Hours', 'First reply', 'Best for'],
        rows: [
          ['Case evaluation form', '24/7', 'Within 2–12 hours', 'New cases'],
          ['Email', 'Mon–Sat, 09:00–19:00 (UTC+8)', 'Same working day', 'Records, letters, written questions'],
          ['WhatsApp', 'Mon–Sat, 09:00–19:00 (UTC+8)', 'Within 4 working hours', 'Quick questions and changes while in China'],
          ['Your coordinator on the ground', 'During your treatment stay', 'By phone, immediately', 'Anything happening at the hospital']
        ]
      }
    },
    scopeNote:
      'SinoMedDesk is a coordination service, not a hospital. We cannot give medical advice, confirm an appointment without a written plan, or arrange a treatment that a physician has not agreed to provide.'
  },

  legal: {
    privacy: {
      h1: 'Privacy Policy',
      lead: 'How we collect, use, share, transfer and delete your personal information — including health information you choose to send us.',
      sections: [
        {
          h2: '1. Who we are and what this policy covers',
          p: [
            'SinoMedDesk ("we", "us", "our") operates this website and provides medical travel coordination services. This policy explains how we handle personal information when you visit our site, submit an inquiry, or use our coordination services.',
            'For data protection law purposes, SinoMedDesk is the controller of the personal information described in this policy. Contact details are in section 14.'
          ]
        },
        {
          h2: '2. Important: we are not a healthcare provider and not a HIPAA covered entity',
          p: [
            'SinoMedDesk is not a hospital, clinic, physician practice or other healthcare provider. We do not create or maintain medical records, and we do not provide treatment.',
            'Because we are not a covered entity or business associate under the U.S. Health Insurance Portability and Accountability Act (HIPAA), HIPAA does not govern the information you send us. Your information is instead protected by the laws listed in section 11, by our contractual commitments to you, and by the security measures in section 12. If you need HIPAA-protected care, you should obtain it from a covered healthcare provider in the United States.',
            'Please note that once your records are received by a hospital in China, that hospital becomes the controller of its own patient records and handles them under Chinese law and its own privacy policy.'
          ]
        },
        {
          h2: '3. Information we collect',
          p: ['We collect only what we need to respond to your inquiry and, if you engage us, to coordinate your care.'],
          table: {
            caption: 'Categories of personal information',
            head: ['Category', 'Examples', 'Source', 'Why we need it'],
            rows: [
              ['Identity and contact information', 'Name, email address, WhatsApp or phone number, country or region of residence', 'You provide it', 'To reply to you and identify you across channels'],
              ['Inquiry details', 'Treatment category, preferred city, your written description of your condition and goals', 'You provide it', 'To triage your case and identify suitable departments'],
              ['Health information (special category / sensitive personal data)', 'Diagnosis, medical history, imaging and pathology reports, medication lists, physician correspondence', 'You provide it, only if you choose to', 'To translate and submit your case for hospital pre-review, and to coordinate your care'],
              ['Travel and logistical information', 'Passport details for visa documentation, flight and hotel details, emergency contacts', 'You provide it, only if you engage us', 'To prepare visa documents and coordinate arrival'],
              ['Technical information', 'IP address, browser type, device type, pages visited, referring URL, approximate location', 'Collected automatically', 'To keep the site secure and, with consent, to measure traffic'],
              ['Communications', 'Emails, WhatsApp messages, call notes, meeting records', 'Generated during our interaction', 'To keep an accurate record of what was agreed']
            ]
          }
        },
        {
          h2: '4. Please do not send more than you need to',
          p: [
            'Our free evaluation form asks for a summary of your condition, not your complete medical file. Please do not include full national ID numbers, passport numbers, insurance policy numbers, or raw imaging files in that form.',
            'If we need complete records for hospital pre-review, we will give you a separate secure upload channel and tell you exactly which documents are required.'
          ]
        },
        {
          h2: '5. Why we process your information and our legal bases',
          p: ['Depending on where you live, we rely on the following legal bases:'],
          table: {
            caption: 'Purposes and legal bases',
            head: ['Purpose', 'Information used', 'Legal basis (GDPR / UK GDPR / Swiss FADP)'],
            rows: [
              ['Respond to your inquiry and provide a free case evaluation', 'Contact information, inquiry details', 'Steps taken at your request prior to entering into a contract; your consent'],
              ['Translate and submit your records for hospital pre-review', 'Contact information, health information', 'Your explicit consent'],
              ['Coordinate appointments, visas, travel and accompaniment', 'Contact information, travel information, health information', 'Performance of a contract with you; your explicit consent for health data'],
              ['Send service messages about your case', 'Contact information', 'Performance of a contract; legitimate interests'],
              ['Improve the site and measure marketing effectiveness', 'Technical information', 'Your consent (analytics cookies); legitimate interests for strictly necessary data'],
              ['Meet legal, tax and accounting obligations', 'Contact information, invoices, communications', 'Compliance with a legal obligation'],
              ['Defend legal claims and enforce our terms', 'All relevant categories', 'Legitimate interests in protecting our rights']
            ]
          },
          note: 'Where we rely on consent, you can withdraw it at any time without affecting the lawfulness of processing carried out before withdrawal.'
        },
        {
          h2: '6. How we share your information',
          p: ['We do not sell your personal information. We do not rent or trade contact lists. We share information only in these circumstances:'],
          ul: [
            'Hospitals and physicians — only after you instruct us to, and only with the departments relevant to your case.',
            'Service providers who help us operate — translation services, secure file storage, email and messaging providers, and our hosting provider (Cloudflare). These providers act on our instructions and are bound by confidentiality obligations.',
            'Travel and logistics vendors — only when you ask us to arrange transport, accommodation or similar services.',
            'Legal and regulatory authorities — when required by law, court order or to protect rights and safety.',
            'In a corporate transaction — if we merge, are acquired or sell assets, in which case we will notify you before your information becomes subject to a different policy.'
          ]
        },
        {
          h2: '7. International transfers',
          p: [
            'We are an international service. Your information may be processed in China, where our coordination work is performed and where hospitals are located, and in other countries where our service providers operate.',
            'For transfers from the European Economic Area, the United Kingdom and Switzerland to countries not covered by an adequacy decision, we rely on the European Commission Standard Contractual Clauses (SCCs), the UK International Data Transfer Agreement or the UK Addendum, and the Swiss recognised equivalent, together with supplementary technical and organisational measures including encryption in transit and at rest, role-based access and data minimisation.',
            'Where required, we also obtain your explicit consent to the transfer of health information to hospitals in China. You will be asked for that consent before we submit your records to any hospital.'
          ]
        },
        {
          h2: '8. How long we keep your information',
          table: {
            caption: 'Retention periods',
            head: ['Category', 'Retention period', 'Why'],
            rows: [
              ['Inquiry that does not proceed', '24 months from last contact', 'To answer follow-up questions and avoid duplicate triage'],
              ['Pre-review case file (translated records, hospital responses)', '24 months from case closure', 'To support follow-up questions and any dispute'],
              ['Active coordination case', 'Duration of the engagement plus 24 months', 'To deliver the service and resolve issues'],
              ['Invoices and payment records', '7 years', 'Tax and accounting obligations'],
              ['Website analytics data', 'As configured in Google Analytics (default 14 months)', 'Traffic measurement only, with consent'],
              ['Cookie consent record', '12 months', 'To remember your choice']
            ]
          },
          p: ['When a retention period ends, we delete or irreversibly anonymise the information. You can ask us to delete it earlier — see section 9.']
        },
        {
          h2: '9. Your rights',
          p: ['Depending on where you live, you have some or all of the following rights:'],
          ul: [
            'To be informed about how your information is used.',
            'To access a copy of the personal information we hold about you.',
            'To correct inaccurate or incomplete information.',
            'To delete your information ("right to be forgotten").',
            'To restrict or object to our processing, including for direct marketing.',
            'To withdraw consent at any time.',
            'To receive your information in a portable, machine-readable format.',
            'Not to be discriminated against for exercising a privacy right.',
            'To complain to a data protection authority.'
          ],
          p: [
            'To exercise a right, email us at the address in section 14 with "Privacy request" in the subject line. We respond within 30 days, or within the shorter period required by your local law. We may ask you to verify your identity before we act. There is no charge for a reasonable request.'
          ]
        },
        {
          h2: '10. Children',
          p: [
            'Our services are intended for adults. We do not knowingly collect personal information from children under 16 (or the applicable age of digital consent in your jurisdiction) without the involvement and consent of a parent or legal guardian. If you believe a child has submitted information to us, contact us and we will delete it.'
          ]
        },
        {
          h2: '11. Region-specific information',
          h3: [
            {
              h: 'European Economic Area and United Kingdom (GDPR / UK GDPR)',
              p: [
                'If you are in the EEA or the UK, you have the rights in section 9, the right to lodge a complaint with your local supervisory authority, and the transfer protections in section 7. Our legal bases are listed in section 5. You may also contact our representative for data protection enquiries at the email in section 14.'
              ]
            },
            {
              h: 'Switzerland (Federal Act on Data Protection, FADP / revDSG)',
              p: [
                'If you are in Switzerland, you have the rights in section 9, the right to complain to the Federal Data Protection and Information Commissioner (FDPIC), and the transfer protections in section 7. We apply the FADP\'s transparency and proportionality requirements to all Swiss residents\' data.'
              ]
            },
            {
              h: 'United States (CCPA/CPRA and other state privacy laws)',
              p: [
                'If you are a resident of California or another U.S. state with a comprehensive privacy law, you have the right to know what personal information we collect and how we use and disclose it, the right to delete it, the right to correct it, the right to opt out of sale or sharing for cross-context behavioral advertising, and the right not to be discriminated against for exercising these rights.',
                'We do not sell your personal information and we do not share it for cross-context behavioral advertising. Because we are not a HIPAA covered entity, medical information you send us is not protected by HIPAA — see section 2. To exercise a right, email us with "Privacy request" in the subject line; you may also designate an authorized agent to make a request on your behalf.'
              ]
            },
            {
              h: 'Canada (PIPEDA and provincial privacy laws)',
              p: [
                'If you are in Canada, we handle your personal information in accordance with the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable provincial laws, including Alberta, British Columbia and Quebec. You have the right to access and correct your information, to withdraw consent, and to complain to the Office of the Privacy Commissioner of Canada or your provincial commissioner. We obtain meaningful consent for the collection, use and disclosure of health information, and we do not transfer information outside Canada without appropriate safeguards.'
              ]
            },
            {
              h: 'Australia (Privacy Act 1988 and the Australian Privacy Principles)',
              p: [
                'If you are in Australia, we handle your personal information in accordance with the Privacy Act 1988 and the Australian Privacy Principles (APPs). You have the right to access and correct your information, and to complain to the Office of the Australian Information Commissioner (OAIC). We will not use or disclose your health information for a secondary purpose without your consent, except where permitted by the APPs.'
              ]
            },
            {
              h: 'New Zealand (Privacy Act 2020)',
              p: [
                'If you are in New Zealand, we handle your personal information in accordance with the Privacy Act 2020 and the Information Privacy Principles. You have the right to access and correct your information and to complain to the Office of the Privacy Commissioner. We only disclose health information to a hospital with your consent, and we will notify you and the Office of the Privacy Commissioner of any serious privacy breach that causes, or is likely to cause, significant harm.'
              ]
            },
            {
              h: 'Singapore (Personal Data Protection Act, PDPA)',
              p: [
                'If you are in Singapore, we handle your personal data in accordance with the PDPA. We obtain your consent before collecting, using or disclosing your personal data, we protect it with reasonable security arrangements, and we will notify you and the Personal Data Protection Commission of any notifiable data breach. You may withdraw consent at any time and request access to and correction of your personal data.'
              ]
            }
          ]
        },
        {
          h2: '12. Security',
          p: ['We use measures appropriate to the sensitivity of the information:'],
          ul: [
            'TLS encryption for all data in transit, including the inquiry form and any upload channel.',
            'Encryption at rest for stored case files, and access limited to coordinators assigned to your case.',
            'Role-based access control, with no shared accounts.',
            'Retention limits and scheduled deletion, as described in section 8.',
            'Vendors assessed for security posture before onboarding.'
          ],
          p: [
            'No system is perfectly secure. If we become aware of a breach affecting your personal information, we will notify you and any regulator required by law without undue delay.'
          ]
        },
        {
          h2: '13. Cookies and analytics',
          p: [
            'We use strictly necessary cookies to remember your language and cookie choice. We load Google Analytics 4 only after you give consent, and only in regions where consent is required. See our Cookie Policy for details and for how to change your choice.'
          ]
        },
        {
          h2: '14. Contact us and complaints',
          p: [
            'Privacy questions, requests and complaints: contact@sinomeddesk.com — please put "Privacy request" in the subject line.',
            'We will acknowledge a complaint within 5 business days and respond substantively within 30 days. If you are not satisfied, you have the right to complain to the data protection authority in your country or region.'
          ]
        },
        {
          h2: '15. Changes to this policy',
          p: [
            'We update this policy when our practices change. The "last updated" date at the top of the page always reflects the current version. For material changes, we will notify you by email if we have an active relationship with you.'
          ]
        }
      ]
    },

    terms: {
      h1: 'Terms of Service',
      lead: 'The agreement between you and SinoMedDesk. Please read it before submitting an inquiry or engaging our services.',
      sections: [
        {
          h2: '1. Agreement to these terms',
          p: [
            'By using this website, submitting an inquiry or engaging SinoMedDesk, you agree to these Terms of Service. If you do not agree, do not use the website or our services. If you are acting on behalf of another person, you confirm that you are authorised to do so.'
          ]
        },
        {
          h2: '2. What we are — and what we are not',
          p: [
            'SinoMedDesk is an independent medical travel coordination, translation and logistics service. We arrange: medical record translation, submission of records for hospital pre-review, appointment scheduling, visa documentation support, interpretation, accompaniment, medication labeling in English, and archiving of English discharge records.',
            'We do not provide medical diagnosis, medical advice, prescriptions, treatment, clinical decision-making or second opinions. We are not a healthcare provider, we are not a hospital agent, and we do not employ or contract the physicians who treat you. Nothing on this website constitutes medical advice.'
          ]
        },
        {
          h2: '3. No doctor-patient relationship',
          p: [
            'Using this website or communicating with our coordinators does not create a doctor-patient relationship between you and SinoMedDesk or any of our personnel. A clinical relationship is formed only between you and the hospital and physicians you choose to engage, under their own terms and consent forms.'
          ]
        },
        {
          h2: '4. Separation of fees',
          p: [
            'Medical fees and coordination fees are separate and are never blended. All medical treatment, diagnostics, drugs, implants and hospital accommodation are billed by the hospital to you directly, at the hospital\'s own prices, and we do not mark them up or receive any portion of them.',
            'We accept no referral fee, commission, kickback or revenue share from any hospital, and our coordination fee is not calculated as a percentage of your medical bill.'
          ]
        },
        {
          h2: '5. The pre-review fee',
          p: [
            'The medical record translation and pre-review fee ($99–$299, quoted in writing before payment) covers work performed on your behalf: medical translation of your records, submission to candidate hospital departments, and delivery of their written responses.',
            'Once we have delivered the written hospital responses, the fee is earned and non-refundable, because the work has been performed. If we are unable to obtain any written response at all, the fee is refunded in full. A hospital\'s decision not to accept your case, or to propose a different treatment plan, is not a failure to deliver and does not trigger a refund.'
          ]
        },
        {
          h2: '6. The coordination service fee',
          p: [
            'The coordination service fee is quoted per case in your written service confirmation. It is payable on your arrival day in China, unless the confirmation states otherwise. It covers the services listed in that document and nothing more.',
            'If you cancel before your arrival day, the coordination fee is refundable in full. If we fail to deliver a service we committed to in writing, you may request a pro-rata refund for that service.'
          ]
        },
        {
          h2: '7. Hospital fees and clinical responsibility',
          p: [
            'Hospitals set their own prices, deposit requirements and refund policies. Any dispute about medical charges, clinical decisions, treatment outcomes or hospital services is between you and the hospital, and is governed by the hospital\'s terms and applicable law.',
            'We do not guarantee that a hospital will accept your case, that a particular physician will treat you, that a specific treatment will be available, or that any clinical outcome will be achieved.'
          ]
        },
        {
          h2: '8. Your responsibilities',
          ul: [
            'Provide accurate, complete and current information about your condition, medications, allergies and prior treatment.',
            'Follow the instructions of your treating physicians, including pre-operative and post-operative guidance.',
            'Obtain and maintain any visa, passport or entry authorisation required for your travel.',
            'Arrange travel and medical insurance appropriate to your condition, including evacuation cover where appropriate.',
            'Tell us promptly about any change in your health status before or during travel.',
            'Pay the hospital and other vendors directly and on time.'
          ]
        },
        {
          h2: '9. Travel, visas and entry',
          p: [
            'Entry rules change frequently and vary by nationality. We provide visa documentation support, but we cannot guarantee that a visa will be granted or that you will be admitted at the border. The final decision rests with the embassy, consulate and border authorities.',
            'We are not responsible for flights, accommodation or local transport unless we have expressly agreed in writing to arrange them, in which case we act as your agent with the relevant vendor.'
          ]
        },
        {
          h2: '10. Intellectual property',
          p: [
            'The content, design, text, graphics and code of this website are owned by SinoMedDesk or our licensors and are protected by copyright and other intellectual property laws. You may view and print content for personal, non-commercial use. You may not copy, reproduce, republish or create derivative works without our written permission.',
            'Hospital names and trademarks belong to their respective owners and are used for identification only.'
          ]
        },
        {
          h2: '11. Limitation of liability',
          p: [
            'To the fullest extent permitted by applicable law:',
          ],
          ul: [
            'We provide this website and our coordination services "as is" and "as available", without warranties of any kind, whether express or implied.',
            'We are not liable for medical outcomes, clinical decisions, hospital acts or omissions, or the quality of care provided by any hospital or physician.',
            'We are not liable for indirect, incidental, consequential, special or punitive damages, or for loss of profits, arising out of or relating to these terms or our services.',
            'Our total aggregate liability to you for any claim relating to our services is limited to the total coordination and pre-review fees you actually paid to us in the 12 months preceding the claim.',
            'Nothing in these terms limits liability that cannot be limited by law, including liability for death or personal injury caused by our negligence, or for fraud.'
          ]
        },
        {
          h2: '12. Indemnity',
          p: [
            'You agree to indemnify and hold harmless SinoMedDesk and our personnel from any claim, loss, liability or expense arising out of your breach of these terms, your provision of inaccurate information, or your failure to follow medical or travel instructions.'
          ]
        },
        {
          h2: '13. Term, termination and survival',
          p: [
            'You may stop using our services at any time. We may decline or terminate a case if we cannot serve you safely or lawfully, if information provided is materially inaccurate, or if conduct is abusive or unlawful. Sections relating to fees, liability, intellectual property, governing law and dispute resolution survive termination.'
          ]
        },
        {
          h2: '14. Governing law and dispute resolution',
          p: [
            'These terms are governed by the laws of the jurisdiction in which SinoMedDesk is established, without regard to conflict-of-law rules. Mandatory consumer protection and data protection laws in your country of residence continue to apply where they cannot be excluded.',
            'Before bringing a formal claim, you agree to contact us in writing and give us 30 days to resolve the matter. Where permitted by law, disputes are subject to the exclusive jurisdiction of the courts of our place of establishment. Nothing here prevents you from using mandatory consumer dispute mechanisms available in your country.'
          ]
        },
        {
          h2: '15. Changes and contact',
          p: [
            'We may update these terms. The version in effect when you engage us governs that engagement. Questions about these terms: contact@sinomeddesk.com.'
          ]
        }
      ]
    },

    disclaimer: {
      h1: 'Medical Disclaimer & Non-Affiliation Notice',
      lead: 'Please read this carefully. It explains what we do not do, and what we cannot promise.',
      sections: [
        {
          h2: '1. We are not a healthcare provider',
          p: [
            'SinoMedDesk is a medical travel coordination service. We do not practice medicine, we are not licensed to diagnose or treat any condition, and we do not provide medical advice, prescriptions or clinical opinions. Information on this website is general information about medical travel logistics and is not a substitute for evaluation by a qualified physician.'
          ]
        },
        {
          h2: '2. No affiliation with the hospitals we list',
          p: [
            'We have no exclusive, official, agency or partnership relationship with any hospital, international department, medical group or physician named or described on this website. No physician who treats you is employed by, contracted to, or paid by SinoMedDesk.',
            'Hospital names, descriptions and specialty information are provided for identification and general reference only. They do not constitute an endorsement, and they may be incomplete or out of date. Accreditation status, department capabilities, pricing and availability are re-verified for each individual case before any referral, and can change without notice.',
            'All hospital names and trademarks belong to their respective owners.'
          ]
        },
        {
          h2: '3. No guarantee of outcomes',
          p: [
            'We do not guarantee, promise or imply any clinical result, cure, remission, survival benefit, fertility outcome, functional improvement or length of stay. Outcomes depend on your diagnosis, comorbidities, treatment choices and many factors outside our control. Any statement about expected results comes from the treating hospital and physicians, not from us.',
            'Statistics, cost ranges and comparisons on this site are indicative and illustrative. They are compiled from public sources and reported experience, and are not a quote, an offer or a prediction of your individual cost or outcome.'
          ]
        },
        {
          h2: '4. Medical emergencies',
          p: [
            'Do not use this website or our services for a medical emergency. If you or someone with you has severe chest pain, difficulty breathing, stroke symptoms, heavy bleeding, loss of consciousness or any other emergency, call your local emergency number immediately.',
            'In China, the emergency number is 120 for ambulance services and 110 for police. Elsewhere, use your national emergency number.'
          ]
        },
        {
          h2: '5. No emergency or urgent care capability',
          p: [
            'We do not provide emergency care, urgent care, crisis intervention or after-hours clinical triage. Our response time is 2–12 hours for case evaluations, and messages are not monitored continuously. If your condition is deteriorating, seek immediate local medical attention.'
          ]
        },
        {
          h2: '6. Travel and health risks',
          p: [
            'International travel for medical treatment carries risks, including complications related to flying, differences in clinical practice, language barriers, differences in legal remedies, and limited recourse if something goes wrong. You should discuss travel fitness with your own physician before booking, and obtain travel and medical insurance that covers your condition, including medical evacuation where appropriate.'
          ]
        },
        {
          h2: '7. Regulatory status',
          p: [
            'We are not regulated as a healthcare provider, medical device manufacturer, pharmaceutical distributor or insurance intermediary. Where local law requires a licence or registration for medical travel facilitation, we operate only in a manner consistent with our status as a coordination service and do not hold ourselves out as anything more.'
          ]
        },
        {
          h2: '8. Third-party links',
          p: [
            'Links to third-party websites, including hospital websites and government immigration portals, are provided for convenience. We do not control and are not responsible for their content, accuracy, availability or privacy practices.'
          ]
        },
        {
          h2: '9. Questions',
          p: ['If anything on this page is unclear, ask us before you commit to anything: contact@sinomeddesk.com.']
        }
      ]
    },

    cookies: {
      h1: 'Cookie Policy',
      lead: 'What this site stores on your device, why, and how to control it.',
      sections: [
        {
          h2: '1. What cookies are',
          p: [
            'Cookies and similar technologies (local storage, pixels) are small files stored on your device by a website. They are used to remember choices, keep a site working, and — only with your permission — to measure how the site is used.'
          ]
        },
        {
          h2: '2. What we use',
          table: {
            caption: 'Cookie and storage inventory',
            head: ['Name / provider', 'Category', 'Purpose', 'Duration'],
            rows: [
              ['smd_cookie_consent (local storage)', 'Strictly necessary', 'Remembers your cookie choice so we do not ask again', '12 months'],
              ['smd_lang (local storage)', 'Strictly necessary', 'Remembers your preferred language', '12 months'],
              ['_ga, _ga_* (Google Analytics 4)', 'Analytics — loaded only with consent', 'Measures page views, traffic sources and engagement, in aggregate', 'Up to 14 months'],
              ['Cloudflare security cookies', 'Strictly necessary', 'Protects the site against malicious traffic and abuse', 'Session to 24 hours']
            ]
          }
        },
        {
          h2: '3. Analytics and consent',
          p: [
            'We use Google Analytics 4 to understand which pages help visitors. The analytics script is not loaded until you choose "Accept all". If you choose "Essential only", the script is never loaded, and no analytics cookies are set.',
            'Where consent is required by law — including the European Economic Area, the United Kingdom and Switzerland — we ask before loading any non-essential script. Elsewhere we still give you the same choice, so the behaviour is consistent wherever you are.'
          ]
        },
        {
          h2: '4. How to change or withdraw your choice',
          p: [
            'You can change your decision at any time using the "Cookie settings" link in the footer of any page. Choosing "Essential only" immediately stops analytics collection and removes existing analytics cookies.',
            'You can also block or delete cookies in your browser settings. Blocking strictly necessary storage will mean we cannot remember your language or cookie choice, and you will be asked again on each visit.'
          ]
        },
        {
          h2: '5. Do not track and global privacy control',
          p: [
            'Browsers can send a "Do Not Track" or Global Privacy Control (GPC) signal. We do not sell personal information and do not share it for cross-context behavioral advertising, so GPC does not change our behaviour. We still honour your explicit cookie choice.'
          ]
        },
        {
          h2: '6. Third parties',
          p: [
            'The only third party that may set cookies on this site is Google Analytics, and only after you consent. Our hosting provider Cloudflare may set security cookies that are necessary for delivering the site. We do not embed advertising networks, social media pixels or behavioural retargeting tags.'
          ]
        },
        {
          h2: '7. Contact',
          p: ['Questions about cookies: contact@sinomeddesk.com.']
        }
      ]
    }
  },

  errors: {
    notFound: {
      code: '404',
      title: 'Page not found',
      h1: 'We could not find that page',
      body: 'The page may have moved, or the link may be mistyped. Here are the fastest ways to get where you need to go.',
      home: 'Back to homepage',
      contact: 'Contact a coordinator',
      guides: 'Popular guides',
      guideLinks: [
        { key: 'guide-costs', label: 'China medical tourism costs compared' },
        { key: 'guide-visa', label: 'China medical visa & hospital payment guide' },
        { key: 'independence', label: 'Our independence & pricing' }
      ]
    },
    serverError: {
      code: '500',
      title: 'Something went wrong',
      h1: 'We hit a temporary problem',
      body: 'This is our fault, not yours. If you were submitting an inquiry, nothing has been lost — please send it to us directly and we will pick it up immediately.',
      email: 'Email contact@sinomeddesk.com',
      whatsapp: 'Chat on WhatsApp',
      home: 'Back to homepage'
    },
    forbidden: {
      code: '403',
      title: 'Access restricted',
      h1: 'You do not have access to this page',
      body: 'This page is restricted. If you reached this page from a link we sent you, please contact your coordinator and we will sort it out.',
      home: 'Back to homepage',
      contact: 'Contact a coordinator'
    },
    maintenance: {
      title: 'Temporarily unavailable',
      h1: 'We are updating the site',
      body: 'We are making improvements and will be back shortly. Your case is safe — if you need us now, reach us directly below.',
      email: 'Email contact@sinomeddesk.com',
      whatsapp: 'Chat on WhatsApp'
    }
  },

  consent: {
    title: 'Cookies and privacy',
    body: 'We use essential storage to remember your language and cookie choice. We would like to load Google Analytics to measure how the site is used. Analytics is only loaded if you accept, and you can change your choice at any time in the footer.',
    accept: 'Accept all',
    essential: 'Essential only',
    learnMore: 'Read the Cookie Policy',
    settings: 'Cookie settings'
  },

  footer: {
    tagline: 'Independent medical travel coordination for treatment at China\'s top-tier hospitals. Hospital fees are paid by you directly to the hospital.',
    colGuides: 'Guides',
    colCities: 'Cities',
    colCompany: 'Company & legal',
    colContact: 'Contact',
    rights: 'All rights reserved.',
    notProvider: 'SinoMedDesk is a medical travel coordination service, not a healthcare provider. We do not provide medical advice, diagnosis or treatment.',
    noGuarantee: 'No clinical outcome is guaranteed. Hospital information is illustrative and re-verified per case.'
  }
};
