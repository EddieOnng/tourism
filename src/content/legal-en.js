/** EN — legal document drafts. See legal-docs.js for the drafting notice. */
export const LEGAL_EN = {
  terms: {
    h1: 'Terms of Service',
    lead: 'The scope of our independent medical travel coordination service, the boundary between hospital bills and coordination fees, and the limits of our responsibility.',
    sections: [
      {
        h2: '1. Who we are and what this agreement covers',
        p: [
          'These Terms of Service ("Terms") govern your use of the SinoMedDesk website and any coordination services you ask us to provide. The operating entity, its registered address and registration number are placeholders listed on this page under "Placeholders to complete" and must be confirmed by counsel before publication.',
          'SinoMedDesk is an independent medical travel coordination service. We are not a hospital, clinic, medical group, physician practice or other healthcare provider. We do not provide diagnosis, prescriptions, treatment, second medical opinions, clinical decision-making or emergency care, and we do not employ or contract the physicians who treat you.',
          'By submitting an inquiry or engaging us you confirm that you have read these Terms, the Privacy Policy, the Health Data & Cross-Border Consent Notice, the Medical & Non-Affiliation Disclaimer and the Cookie Notice.'
        ]
      },
      {
        h2: '2. Scope of the coordination service',
        ul: [
          'Structuring and translating the medical information you choose to share, and submitting it for a written pre-review by the relevant hospital department.',
          'Checking which department and subspecialty actually handles your diagnosis, and re-verifying accreditation, department status and case acceptance on a per-case basis.',
          'Appointment scheduling, on-site accompaniment and medical interpretation, and archiving an English discharge summary for your physician at home.',
          'Written, itemised service confirmation of scope, fees and next steps before any payment is due.'
        ],
        note: 'Any clinical decision, treatment plan, prescription or admission decision is made independently by the hospital and its licensed physicians. We do not influence, guarantee or substitute for that judgement.'
      },
      {
        h2: '3. Fees, invoices and the payment boundary',
        table: {
          caption: 'Who bills what',
          head: ['Item', 'Billed by', 'How it is settled'],
          rows: [
            ['Basic consultation, surgery, hospitalisation and inpatient care', 'The hospital', 'Paid directly by you to the hospital at the hospital\'s own prices, against the hospital\'s official invoice (fapiao). We never collect, hold or mark up these amounts.'],
            ['Medicines, implants and consumables', 'The hospital / pharmacy', 'Varies with the prescription, dosage, treatment course, batch and hospital settlement rules; paid to the hospital or its designated pharmacy.'],
            ['Coordination service fee', 'SinoMedDesk', 'Quoted per case in writing on a separate service confirmation and invoiced separately. Never blended into a hospital invoice.'],
            ['Accommodation, local transport and personal expenses', 'Third-party providers', 'Settled at actual cost for the days and standard you choose; not included in the hospital medical invoice.']
          ]
        },
        p: [
          'The free initial case evaluation carries no charge. A written record and hospital pre-review, where requested, is a separately quoted service (US$99–US$299). Any coordination fee is quoted per case in writing before you accept it; there is no checkout, cart or online payment gateway on this website.',
          'Consular fees, visa agency or translation/notarisation charges, flights, insurance and similar third-party costs are always additional and are never part of the coordination service fee.'
        ]
      },
      {
        h2: '4. Emergencies, declines and written confirmation',
        p: [
          'We do not handle medical emergencies and we decline cases that are too urgent to travel, that lack a stable travel picture, or that are better handled by local care. If you have a medical emergency, call your local emergency number immediately.',
          'Written confirmation prevails over phone calls, chat messages or informal notes: service scope, fees, refund boundaries and next steps are binding only as set out in the written service confirmation or written reply from a named coordinator. If it is not in writing, it is not agreed.'
        ]
      },
      {
        h2: '5. Refund boundaries',
        p: [
          'The pre-review fee corresponds to work already performed and is not refundable once the written hospital responses have been delivered; it is refundable in full if we cannot start the pre-review. The coordination fee is refundable in full if you cancel before your arrival day, and pro-rata if we fail to deliver the services confirmed in writing. Hospital charges, medicines, travel and third-party costs follow the provider\'s own rules and are outside our control.',
          'The authoritative, long-form statement of the refund boundary is on the Independence & Pricing page and in the written service confirmation; other pages show only a summary and link back to it.'
        ]
      },
      {
        h2: '6. Responsibility for clinical care and limitation of liability',
        p: [
          'Responsibility for diagnosis, treatment, clinical outcomes, hospital acts or omissions, and the quality of care rests solely with the hospital and its licensed physicians. We are responsible only for performing the coordination services expressly confirmed in writing, with reasonable care.',
          'To the extent permitted by applicable law, we are not liable for indirect or consequential loss, loss of opportunity, or for clinical outcomes, visa decisions, border-entry decisions, bed availability, physician availability or changes in hospital pricing and scheduling. Nothing in these Terms limits liability that cannot lawfully be limited, including liability for fraud or for death or personal injury caused by our own negligence.'
        ]
      },
      {
        h2: '7. Force majeure',
        p: ['Neither party is liable for failure or delay caused by events beyond reasonable control, including epidemics, border closures, flight cancellations, natural disasters, strikes, changes in law or official policy, and network or infrastructure outages. Where possible we will give written notice and discuss a reasonable reschedule or refund in line with section 5.']
      },
      {
        h2: '8. Governing law and dispute communication',
        p: [
          'The governing law, venue and formal dispute-resolution channel are placeholders to be completed by counsel (see "Placeholders to complete"). Before any formal proceeding, please write to contact@sinomeddesk.com with your case reference; a named coordinator will acknowledge and respond in writing within a stated window.',
          'If you are a consumer, nothing in these Terms removes mandatory protections available to you under the law of your country of residence.'
        ]
      },
      {
        h2: '9. Changes and contact',
        p: [
          'We may update these Terms as the service or applicable law changes. The "Last verified" date on this page and the version in the consent notice indicate the current drafting basis; material changes will be reflected in a new written service confirmation rather than applied retroactively.',
          'Questions about these Terms: contact@sinomeddesk.com. Data-protection requests and consent withdrawal are handled under the Privacy Policy and the Health Data & Cross-Border Consent Notice.'
        ]
      }
    ]
  },
  privacy: {
    h1: 'Privacy Policy',
    lead: 'How we collect, use, disclose, transfer and delete personal information — including the health summary you choose to send us — across the main English- and Spanish-speaking jurisdictions we serve.',
    sections: [
      {
        h2: '1. Controller, scope and drafting status',
        p: [
          'SinoMedDesk is the controller of the personal information described in this policy. The legal identity of the controller, its registered address, its data-protection contact and, where required, its representative in the EU / UK are placeholders to be completed by counsel before publication.',
          'This policy covers the website, the free case evaluation form (POST /api/inquiry), email and WhatsApp correspondence, and the coordination services described in the Terms of Service.'
        ]
      },
      {
        h2: '2. Not a healthcare provider — HIPAA boundary',
        p: [
          'We are not a hospital, clinic, physician practice, health plan or healthcare clearinghouse, and we are not a covered entity or business associate under the U.S. Health Insurance Portability and Accountability Act (HIPAA). HIPAA therefore does not govern the information you send us.',
          'We nevertheless apply a high standard to health summaries: minimisation, encrypted transmission, restricted access, purpose limitation and deletion on request. Once a hospital in China receives your records, that hospital becomes the controller of its own patient records and handles them under Chinese law and its own privacy notice. U.S. state privacy laws (for example the CCPA/CPRA in California and comparable state statutes) may apply to the personal information we hold about their residents; the rights described in section 6 are extended to those residents.'
        ]
      },
      {
        h2: '3. Lawful bases under GDPR and UK GDPR',
        ul: [
          'Contract and pre-contractual steps (Art. 6(1)(b)) — responding to your inquiry, preparing a written service confirmation and delivering the coordination services you request.',
          'Explicit consent for special-category health data (Art. 9(2)(a), and Art. 49(1)(a) for transfers) — collected by a separate, unticked checkbox at the point of submission, with a version and timestamp recorded.',
          'Legitimate interests (Art. 6(1)(f)) — site security, abuse prevention, and keeping an accurate written record of what was agreed; balanced against your rights and expectations.',
          'Legal obligation (Art. 6(1)(c)) — record-keeping and responses required by applicable law.'
        ],
        p: ['See the Health Data & Cross-Border Consent Notice for the explicit-consent wording, the categories of health data and the specific transfer risks.']
      },
      {
        h2: '4. Minimisation at the first-contact form',
        p: [
          'The initial evaluation form collects only a name, email address, WhatsApp or phone number, country or region of residence, treatment category, an optional preferred city, and a short written description of your situation. We ask you not to include full passport or national ID numbers, complete identity document numbers, or raw imaging files in this form; a coordinator will tell you later, through a secure channel, exactly which documents a department requires.',
          'A hidden honeypot field and, where enabled, Cloudflare Turnstile protect the form from automated submissions. Rate limiting is applied per IP.'
        ]
      },
      {
        h2: '5. What we do with the information',
        table: {
          caption: 'Purposes and disclosure',
          head: ['Purpose', 'Data used', 'Recipients'],
          rows: [
            ['First written triage', 'Contact details, category, short health summary', 'Named coordinator only'],
            ['Hospital pre-review', 'Translated records and summaries you approve', 'Only the relevant departments of the hospital(s) you instruct us to approach'],
            ['Appointment, interpretation, discharge archiving', 'Logistics and clinical correspondence', 'Hospital administrative staff and interpreters bound by confidentiality'],
            ['Site security and, with consent, analytics', 'IP address, device and page data', 'Hosting / analytics providers under contract'],
            ['Legal and accounting records', 'Invoices, written confirmations', 'Professional advisers and authorities where legally required']
          ]
        },
        p: ['We do not sell personal information, do not use health summaries for advertising, and do not share them with unrelated third parties. Authorised disclosure to a hospital department happens only after you instruct us to proceed.']
      },
      {
        h2: '6. Your rights',
        ul: [
          'GDPR / UK GDPR: access, rectification, erasure, restriction, portability, objection, and the right not to be subject to solely automated decisions; you may lodge a complaint with your supervisory authority (or the UK ICO).',
          'U.S. state privacy laws: know / access, delete, correct, opt out of sale or sharing, limit use of sensitive personal information, and non-discrimination for exercising your rights.',
          'Mexico (LFPDPPP) and the wider Spanish-speaking region: the ARCO rights (Acceso, Rectificación, Cancelación, Oposición) and the principles of lawfulness, consent, information, quality, purpose, loyalty, proportionality and accountability. Requests may be submitted to the privacy contact listed in the placeholders.',
          'Withdrawing consent: you may withdraw explicit consent to health-data processing and cross-border transfer at any time by writing to contact@sinomeddesk.com. Withdrawal does not affect processing already lawfully carried out, but we will stop further disclosure and delete or return the material as described in section 8.'
        ]
      },
      {
        h2: '7. International transfers',
        p: [
          'Responding to your inquiry involves transferring a de-identified or minimised health summary to our coordination team and, when you instruct us, to hospital departments in mainland China. That is a transfer to a jurisdiction whose data-protection framework differs from the GDPR / UK GDPR and from U.S. state laws, and where a receiving hospital becomes an independent controller.',
          'The specific transfer mechanism (explicit consent under Art. 49(1)(a), EU standard contractual clauses, adequacy decisions, or a combination) is a placeholder for counsel to confirm. We apply data minimisation, encrypted transmission, restricted access and contractual confidentiality regardless of the mechanism. The risks and boundaries are restated in plain language in the Health Data & Cross-Border Consent Notice.'
        ]
      },
      {
        h2: '8. Security, retention and deletion',
        p: [
          'Information is transmitted over an encrypted connection (TLS). Access is limited to authorised coordinators, and written confirmations and correspondence are retained to keep an accurate record of what was agreed.',
          'Concrete retention periods are a placeholder for counsel; the intended baseline is to keep inquiry data only as long as needed to answer you and to meet legal or accounting obligations, then delete or anonymise it. To request deletion, correction, a copy of your data, or to withdraw consent, write to contact@sinomeddesk.com with the email address you used. We will acknowledge in writing and explain any legally required retention.'
        ]
      },
      {
        h2: '9. Cookies, children and changes',
        p: [
          'Essential storage keeps the site and your consent preferences working; analytics and any marketing tracking run only where consent is given in the applicable jurisdiction. See the Cookie Notice and the cookie settings control in the footer.',
          'Our services are intended for adults. If a minor\'s information has been submitted by a parent or guardian, the same rights and deletion path apply.',
          'Material changes to this policy will be reflected by a new "Last verified" date and, where consent is the lawful basis, by a refreshed consent version. Contact: contact@sinomeddesk.com.'
        ]
      }
    ]
  },
  'health-consent': {
    h1: 'Health Data & Cross-Border Consent Notice',
    lead: 'Explicit consent for special-category health data under GDPR Article 9 and comparable rules, and the risks and boundaries of sending a health summary to recipients in mainland China.',
    sections: [
      {
        h2: '1. Why this notice exists',
        p: [
          'Information about your health is a special category of personal data under Article 9 of the GDPR and UK GDPR, sensitive personal information under several U.S. state privacy laws, and sensitive data under the Mexican LFPDPPP and comparable Spanish-speaking frameworks. Processing it generally requires your explicit consent, which we collect through a separate, unticked checkbox on the inquiry form.',
          'This notice is the plain-language explanation of what that checkbox means. It is referenced by the consent gate on the form and can be read independently at any time.'
        ]
      },
      {
        h2: '2. What you are consenting to',
        ul: [
          'That SinoMedDesk is an independent coordination service and not a medical provider, and that the form is not a diagnosis, prescription or clinical consultation.',
          'That we may process the health summary you choose to write for the purpose of replying to your inquiry, translating records and conducting a written hospital pre-review.',
          'That, only when you later instruct us to, a minimised and translated summary may be disclosed to the relevant department of a hospital in mainland China, and that cross-border transfer to that jurisdiction is part of the service.',
          'That the consent record (version, timestamp, locale and the fact of acceptance) is retained as evidence of your decision.'
        ]
      },
      {
        h2: '3. Information flows and recipients',
        table: {
          caption: 'Where the health summary goes',
          head: ['Stage', 'Recipient', 'Location'],
          rows: [
            ['Form submission', 'SinoMedDesk coordination desk (named coordinator)', 'Operating entity location — placeholder'],
            ['Written triage', 'Your own email / WhatsApp', 'Your country of residence'],
            ['Hospital pre-review (only on your instruction)', 'Relevant clinical department of the hospital you choose', 'Mainland China'],
            ['Care and discharge records', 'Hospital, then your physician at home', 'Mainland China → your country']
          ]
        },
        p: ['Once a hospital receives the records, it becomes the controller of its own patient records under Chinese law and its own privacy notice.']
      },
      {
        h2: '4. Risks you should understand',
        ul: [
          'Mainland China is not covered by an EU / UK adequacy decision; its legal framework, supervisory authorities and remedies differ from those in your home jurisdiction.',
          'A receiving hospital becomes an independent controller, and its internal handling of records is outside our direct control.',
          'Electronic transmission and translation carry residual risks of interception, mis-transcription or unauthorised access, which we reduce through minimisation, TLS and restricted access but cannot eliminate entirely.',
          'Explicit consent under Art. 49(1)(a) is one possible transfer basis; the final mechanism (including any standard contractual clauses) must be confirmed by counsel before publication.'
        ]
      },
      {
        h2: '5. Boundaries of the consent',
        p: [
          'Consent is limited to the purposes in section 2. We do not use health summaries for advertising, profiling, automated decision-making or sale, and we do not disclose them to unrelated third parties. Please do not enter full passport or national ID numbers or upload raw imaging files at this first step; a coordinator will specify the exact documents a department requires through a secure channel.',
          'This consent does not authorise treatment, does not create a doctor-patient relationship, and is not a substitute for the hospital\'s own informed-consent process.'
        ]
      },
      {
        h2: '6. Withdrawal, rights and the consent record',
        p: [
          'You may withdraw consent at any time by writing to contact@sinomeddesk.com from the address you used. Withdrawal stops further processing and disclosure and triggers deletion or return of the material, subject to legally required retention; it does not undo processing already lawfully performed. Your access, rectification, erasure, portability and objection rights, and the complaint routes, are described in the Privacy Policy.',
          'Each submission records consent_accepted, consent_version, consent_timestamp, locale, and the form language, so that we can demonstrate which version of this notice you accepted and when. The consent gate is never pre-ticked and cannot be bypassed by replacing it with plain text.'
        ]
      }
    ]
  },
  disclaimer: {
    h1: 'Medical & Non-Affiliation Disclaimer',
    lead: 'What this website is, what it is not, and the boundaries of the hospital information published here.',
    sections: [
      {
        h2: '1. Not medical advice, not a provider',
        p: [
          'SinoMedDesk is a medical travel coordination service. We are not a hospital, clinic, physician practice or other healthcare provider. We do not diagnose, prescribe, treat, perform surgery, give second opinions or make clinical decisions, and using this website or speaking with a coordinator does not create a doctor-patient relationship.',
          'All content on this site — including condition pages, city guides, cost comparisons, clinical updates and case notes — is public-information summary and travel-planning reference. It is not a diagnosis, treatment plan, prescription, or substitute for the advice of your own physician. Always follow your treating physician\'s guidance.'
        ]
      },
      {
        h2: '2. Not for emergencies',
        p: ['We do not handle emergencies, urgent deteriorations or cases too unstable for long-haul travel. If you have a medical emergency, call your local emergency number immediately. We decline cases that are too urgent to travel or better handled by local care, and say so in writing.']
      },
      {
        h2: '3. No guarantees',
        ul: [
          'No promise or implication of any cure, remission, survival benefit, functional improvement, fertility outcome or length of stay.',
          'No guarantee that a hospital will accept your case, that a particular physician will be available, that a specific treatment, drug, bed or date will be available, or that accreditation status will not change.',
          'No guarantee of visa issuance, border entry, or that a visa-free or transit exemption covers your clinical pathway; entry permission is separate from clinical suitability, hospital stay and follow-up windows.',
          'No guarantee of any price: indicative ranges are not quotes and never constitute a pharmacy or hospital tariff.'
        ]
      },
      {
        h2: '4. Hospital information: shortlists, not rankings',
        p: [
          'Hospital and department names on this site are illustrative shortlists of publicly known institutions, grouped for planning purposes. They are not a ranking, not an official accreditation list and not an endorsement. We have no exclusive, official, agency or partnership relationship with any hospital, international department, medical group or physician named here, and we receive no referral fees, kickbacks or revenue share from them.',
          'We do not employ the physicians who treat you. Accreditation, department capability, subspecialty direction, physician availability and case acceptance are re-verified with the hospital on a per-case basis before any referral is proposed. A named coordinator confirms the department and team in writing rather than presenting a personal physician roster.'
        ]
      },
      {
        h2: '5. Prices, currencies and third-party costs',
        p: [
          'Cost figures are indicative self-pay ranges for planning only; dosage, treatment course, indication, implant or medicine batch, length of stay and hospital settlement rules all change the final amount. Currency conversions are illustrative and subject to exchange-rate and settlement-rule disclaimers. The final amount is always the one on the hospital\'s or receiving party\'s own invoice.',
          'We do not maintain real-time bed availability, physician schedules, drug price lists or consular fee schedules; nothing here should be read as official, current or binding.'
        ]
      },
      {
        h2: '6. Your decisions and contact',
        p: ['You remain responsible for deciding whether to travel, which hospital to approach and whether to proceed with treatment, in consultation with your own physicians. For questions about this disclaimer, write to contact@sinomeddesk.com. See also the Terms of Service, Privacy Policy and Health Data & Cross-Border Consent Notice.']
      }
    ]
  },
  cookies: {
    h1: 'Cookie Notice',
    lead: 'The difference between essential functional storage and optional analytics or marketing tracking, and how your consent preference is respected.',
    sections: [
      {
        h2: '1. What we store',
        table: {
          caption: 'Storage categories',
          head: ['Category', 'Examples', 'Consent'],
          rows: [
            ['Essential functional storage', 'Consent preference (smd_cookie_consent), language selection, Turnstile / anti-abuse tokens needed to submit the form', 'Not optional — required to deliver the site and the form you requested'],
            ['Analytics', 'Aggregate page views, referral sources, device class; only where an analytics ID is actually configured', 'Optional, activated only after consent in applicable jurisdictions'],
            ['Marketing / tracking', 'No advertising or retargeting tags are enabled in the default configuration', 'Optional; a placeholder until any such tool is deployed']
          ]
        }
      },
      {
        h2: '2. Consent preference',
        p: [
          'The consent banner distinguishes essential from optional storage. Your choice is stored locally so the banner does not reappear on every page, and can be changed at any time through the cookie settings control in the footer. Where local law requires prior consent, optional scripts are not loaded until you opt in.',
          'Browsers also let you delete or block cookies. Blocking essential storage may prevent the evaluation form or language switch from working, but the site content remains readable.'
        ]
      },
      {
        h2: '3. Third parties and retention',
        p: [
          'The site is served on Cloudflare Pages / Workers. Where Cloudflare Turnstile is enabled for form protection, its own anti-abuse storage applies under Cloudflare\'s notice. If analytics is configured in future, the provider and retention period will be listed here before activation.',
          'Retention periods for optional storage are a placeholder for counsel; essential preference storage lasts until you clear it or change the setting.'
        ]
      },
      {
        h2: '4. Changes and contact',
        p: ['Material changes to this notice will be reflected by a new "Last verified" date. Questions about cookies or your preference: contact@sinomeddesk.com. For how personal information more broadly is handled, see the Privacy Policy.']
      }
    ]
  }
};

export default LEGAL_EN;
