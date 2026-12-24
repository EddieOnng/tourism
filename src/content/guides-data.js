/**
 * Guides hub structure (order, filters, links, reading times).
 * All visible copy lives in src/content/{en,zh,es}.js under `guidesHub`.
 *
 * kind:
 *   'guide'   → full guide page (route)
 *   'section' → a chapter anchor inside another page (route + hash)
 *   'soon'    → guide in preparation, links to the #coming-soon placeholder
 */
export const GUIDE_FEATURED = [
  { key: 'costs', route: 'guide-costs' },
  { key: 'visa', route: 'guide-visa' }
];

export const GUIDE_GROUPS = [
  {
    topic: 'costs',
    cards: [
      { id: 'cost-compare', category: 'costs', kind: 'guide', route: 'guide-costs', minutes: 9 },
      { id: 'independence', category: 'costs', kind: 'guide', route: 'independence', minutes: 6 }
    ]
  },
  {
    topic: 'visa',
    cards: [
      { id: 'visa-entry', category: 'visa', kind: 'guide', route: 'guide-visa', minutes: 8 },
      {
        id: 'hospital-payment',
        category: 'visa',
        kind: 'section',
        route: 'guide-visa',
        hash: '#payment-methods',
        minutes: 4
      }
    ]
  },
  {
    topic: 'hospital',
    cards: [
      { id: 'credentials', category: 'hospital', kind: 'section', route: 'cities', hash: '#accreditation', minutes: 5 },
      { id: 'dicom', category: 'hospital', kind: 'soon', minutes: 5 }
    ]
  },
  {
    topic: 'insurance',
    cards: [
      { id: 'discharge-pack', category: 'insurance', kind: 'soon', minutes: 4 },
      { id: 'insurance-claim', category: 'insurance', kind: 'soon', minutes: 6 }
    ]
  }
];

/** Filter chips on /guides/: the four stages plus the two sub-columns. */
export const GUIDE_UPDATES_TOPIC = 'updates';
export const GUIDE_CASES_TOPIC = 'cases';

export const GUIDE_CATEGORY_KEYS = [
  ...GUIDE_GROUPS.map((g) => g.topic),
  GUIDE_UPDATES_TOPIC,
  GUIDE_CASES_TOPIC
];

export const GUIDE_TOTAL = GUIDE_GROUPS.reduce((n, g) => n + g.cards.length, 0);
