/**
 * SinoMedDesk — legal & compliance document drafts (EN / 简体中文 / Español).
 *
 * IMPORTANT — DRAFTING BASE ONLY
 * These texts are a website compliance skeleton and drafting starting point.
 * They are NOT legal advice. Before going live, a qualified lawyer admitted in
 * each relevant jurisdiction must review them and fill in the real operating
 * entity, registered address, registration number, governing law and contact
 * details. See LEGAL_PLACEHOLDERS below and `LEGAL` in src/site.config.mjs.
 *
 * Structure per document: { h1, lead, sections: [{ h2, p: [], ul: [], table,
 * note, id }] }. `renderSection()` in src/lib/pages.mjs renders it, so the
 * legal pages share the same prose styles, TOC and single-H1 layout as the rest
 * of the site. `normalizeContent()` in facts.js is NOT applied to this module;
 * fee figures here use the canonical wording from FACTS deliberately.
 */

/** Version stamped into the consent audit trail of every inquiry payload. */
export const CONSENT_VERSION = '2026-12-24';

/**
 * Placeholder variables that must be replaced by counsel before publication.
 * Rendered as a visible "draft notice" block on every legal page so the site
 * never silently implies that the skeleton is a final legal instrument.
 */
export const LEGAL_PLACEHOLDERS = [
  { key: 'LEGAL_ENTITY', en: 'Registered operating entity', zh: '实际运营主体', es: 'Entidad operadora registrada' },
  { key: 'REGISTERED_ADDRESS', en: 'Registered address', zh: '注册地', es: 'Domicilio registrado' },
  { key: 'REGISTRATION_NO', en: 'Company / registration number', zh: '公司注册号', es: 'Número de registro' },
  { key: 'GOVERNING_LAW', en: 'Governing law and venue', zh: '适用法域与争议解决地', es: 'Legislación aplicable y fuero' },
  { key: 'DATA_CONTROLLER', en: 'Data controller identity for GDPR / UK GDPR', zh: 'GDPR / UK GDPR 数据控制者身份', es: 'Responsable del tratamiento (GDPR / UK GDPR)' },
  { key: 'DPO_CONTACT', en: 'Data protection / privacy contact', zh: '数据保护联络方式', es: 'Contacto de protección de datos' },
  { key: 'RETENTION_PERIOD', en: 'Concrete retention periods', zh: '具体数据保留期限', es: 'Plazos concretos de conservación' },
  { key: 'TRANSFER_MECHANISM', en: 'Cross-border transfer mechanism (SCCs / adequacy / consent)', zh: '跨境传输机制（标准合同条款／充分性／明示同意）', es: 'Mecanismo de transferencia internacional' }
];

/** Draft / lawyer-review notice shown at the top of every legal page. */
export const LEGAL_DRAFT_NOTICE = {
  en: {
    label: 'Drafting notice',
    text: 'This document is a website compliance skeleton and drafting base, not formal legal advice. Before publication it must be reviewed by a qualified lawyer in each relevant jurisdiction, and the operating entity, registered address, governing law and contact details below must be completed.',
    placeholdersLabel: 'Placeholders to complete',
    lastVerifiedLabel: 'Last verified'
  },
  zh: {
    label: '起草说明',
    text: '本文档仅为网站合规骨架与起草底稿，不构成正式法律意见。上线前须由对应法域的执业律师审阅，并补全下方实际运营主体、注册地、适用法域与联系信息。',
    placeholdersLabel: '待补全占位变量',
    lastVerifiedLabel: '最后核验'
  },
  es: {
    label: 'Aviso de borrador',
    text: 'Este documento es un esqueleto de cumplimiento y una base de redacción, no constituye asesoramiento jurídico formal. Antes de su publicación debe ser revisado por un abogado colegiado en cada jurisdicción pertinente y deben completarse la entidad operadora, el domicilio registrado, la legislación aplicable y los datos de contacto.',
    placeholdersLabel: 'Variables pendientes',
    lastVerifiedLabel: 'Última verificación'
  }
};

export const LEGAL_DOC_KEYS = ['terms', 'privacy', 'health-consent', 'disclaimer', 'cookies'];

/** Nav / short labels used in the footer and form legal row. */
export const LEGAL_NAV = {
  en: { terms: 'Terms of Service', privacy: 'Privacy Policy', 'health-consent': 'Health Data & Cross-Border Consent', disclaimer: 'Medical & Non-Affiliation Disclaimer', cookies: 'Cookie Notice', group: 'Legal' },
  zh: { terms: '用户协议 / 服务条款', privacy: '隐私政策', 'health-consent': '健康数据与跨境传输同意书', disclaimer: '医疗免责与非隶属声明', cookies: 'Cookie 与追踪说明', group: '法律文件' },
  es: { terms: 'Términos del servicio', privacy: 'Política de privacidad', 'health-consent': 'Consentimiento de datos de salud y transferencia internacional', disclaimer: 'Aviso médico y de no vinculación', cookies: 'Aviso de cookies', group: 'Documentación legal' }
};

import { LEGAL_EN } from './legal-en.js';
import { LEGAL_ZH } from './legal-zh.js';
import { LEGAL_ES } from './legal-es.js';

/** Full three-language document set, keyed by language then document key. */
export const LEGAL_DOCS = { en: LEGAL_EN, zh: LEGAL_ZH, es: LEGAL_ES };

/** Route key for a legal document key, e.g. 'health-consent' -> 'legal-health-consent'. */
export const legalRouteKey = (docKey) => `legal-${docKey}`;

/** Ordered list of { docKey, routeKey, path, label } used by the build & footer. */
export const LEGAL_ROUTES = LEGAL_DOC_KEYS.map((docKey) => ({
  docKey,
  routeKey: legalRouteKey(docKey),
  path: `/legal/${docKey}/`
}));

/**
 * English-only SEO metadata for the legal pages. Titles are kept in the
 * 45–65 char band and descriptions in the 130–170 char band enforced by
 * runChecks() in build.mjs; CJK / Spanish titles are exempt from that check.
 */
export const LEGAL_META_EN = {
  terms: {
    title: 'Terms of Service: Coordination Scope, Fees & Liability',
    description: 'The scope of independent medical travel coordination, the split between hospital bills and coordination fees, refund boundaries and liability limits.'
  },
  privacy: {
    title: 'Privacy Policy: GDPR, HIPAA Boundary & Data Rights',
    description: 'How we collect, use, disclose, transfer and delete personal data, including health summaries, under GDPR, UK GDPR, US state privacy laws and Mexico LFPDPPP.'
  },
  'health-consent': {
    title: 'Health Data & Cross-Border Consent Notice | SinoMedDesk',
    description: 'Explicit consent for special-category health data under GDPR Article 9, and the risks and boundaries of sending a health summary to recipients in mainland China.'
  },
  disclaimer: {
    title: 'Medical Disclaimer & Non-Affiliation | SinoMedDesk',
    description: 'SinoMedDesk is not a healthcare provider, does not practice medicine, has no exclusive hospital affiliation and promises no clinical outcome, visa result or price.'
  },
  cookies: {
    title: 'Cookie Notice: Essential Storage & Consent Settings',
    description: 'Which essential storage keeps the site and form working, how optional analytics and marketing tracking follow consent, and how to change your preference at any time.'
  }
};
