# SinoMedDesk

International medical travel coordination site — a static, conversion-focused trust site for overseas patients seeking treatment at China's top-tier tertiary hospitals and JCI-accredited international hospitals.

**Stack:** plain Node build script (zero dependencies) → static HTML → **Cloudflare Workers with static assets** (one Worker serves the site and handles the form). No servers, no databases, no payment gateways. Everything runs on Cloudflare's free tier.

---

## 1. What is in this repository

```
sinomeddesk/
├── build.mjs                     # static site generator + SEO/structure checks
├── package.json
├── wrangler.toml                 # Worker config: entry point, assets, vars, bindings
├── README.md
├── .gitignore
│
├── public/                       # copied verbatim into dist/
│   └── assets/
│       ├── css/styles.css
│       ├── js/main.js            # nav, tabs, guide + city + hospital filters, form, cookie consent
│       └── img/{logo.svg, logo-light.svg, favicon.svg, favicon.ico, apple-touch-icon.png, og-cover.svg}
│
├── src/
│   ├── worker.js                 # Worker entry point (routing: /api/inquiry + assets)
│   ├── inquiry.js                # POST /api/inquiry — validation + email forwarding
│   ├── site.config.mjs           # brand, domain, contacts, routes, verification tokens
│   ├── content/
│   │   ├── en.js                 # all English copy
│   │   ├── zh.js                 # all Simplified Chinese copy
│   │   ├── es.js                 # all Spanish copy
│   │   ├── facts.js              # single source of truth: fees, triage SLA, pre-review turnaround, hubs, fact normaliser
│   │   ├── legal-docs.js         # legal-doc registry, placeholder variables, draft notice, CONSENT_VERSION, LEGAL_ROUTES
│   │   ├── legal-en.js           # EN text of the five legal documents
│   │   ├── legal-zh.js           # Simplified Chinese text of the five legal documents
│   │   ├── legal-es.js           # Spanish text of the five legal documents
│   │   ├── visa-entry.js         # /guides/visa-entry/ trilingual copy (single source)
│   │   ├── pretavel.js           # optional pre-travel consultation coordination: trilingual copy + fee + intent allowlist
│   │   ├── hospitals.js          # hospital dataset used for counts + shortlists (no standalone directory route)
│   │   ├── cities-data.js        # gateway-city hub data + named hospital shortlists (SH/BJ/GZ)
│   │   ├── guides-data.js        # guides hub structure: featured guides, 4 stages, 8 cards, links
│   │   ├── treatments-data.js    # condition-first hospital registry for /treatments/ (zh/en names, city, tags)
│   │   ├── updates-data.js       # Clinical Updates registry: slug, route, dates, vertical, tags (copy lives in en/zh/es)
│   │   ├── cases-data.js         # Case Notes registry: slug, route, specialty, city, status, dates (copy lives in en/zh/es)
│   │   ├── city-guides.js        # tier-2 city guide generator (trilingual, derived from CITY_HUB)
│   │   └── media.js              # 13 visual slots: ratios, AVIF/WebP/JPEG specs, trilingual alt + caption
│   └── lib/
│       ├── layout.mjs            # <head>, header, footer, legal footer row, consent banner, Organization JSON-LD
│       ├── pages.mjs             # home / treatments / guides hub / guide / cities hub / city / independence / legal / visa-entry renderers
│       ├── media.mjs             # mediaSlot() renderer (placeholder <-> <picture>) + asset guard
│       ├── errors.mjs            # 404 / 500 / 403 / maintenance (trilingual)
│       └── html.mjs              # escaping, tables, FAQ (with optional link), JSON-LD helpers
│
└── dist/                         # build output (git-ignored; generated in CI)
```

### Generated output

| File | Purpose |
| --- | --- |
| `/`, `/zh/`, `/es/` | Home (two-column hero fitting one laptop screen: left = eyebrow, H1, 2-line lead, two CTAs, four trust marks; right = white matcher card with a condition/need selector — 8 options, links to `/treatments/#<id>` with a `?need=<id>` no-JS fallback — and one line of deliverable preview. Eight quick specialty chips moved below the fold to `#services`; privacy warning and fee detail removed from the hero. Service tabs, cities, 6-step timeline, cost tables, FAQ, closing CTA band to the contact page — no embedded form) |
| `/treatments/` | Treatments & specialties: eight condition-first direction cards (oncology & CAR-T, orthopedics & joint replacement, neurosurgery & neurological conditions incl. ALS assessment, cardiovascular, fertility & IVF, executive screening & imaging, TCM & rehabilitation, dental & ophthalmology). Each card closes the loop **conditions → why China → representative hospitals → next step**: typical conditions covered, why China fits, an illustrative (non-ranked, no exclusive affiliation — verify accreditation and case acceptance per case) shortlist of Grade 3A / JCI hospitals with bilingual names and city links, three key considerations (typical stay, implant brand transparency, MDT pre-review, etc.), a restrained note (e.g. no cure promise for ALS), and **two exits**: a solid primary `Ask about this condition →` CTA that pre-selects the category on `/contact/?category=…#contact-form`, and a ghost secondary `Compare cities and hospitals for this specialty →` that deep-links to `/cities/?specialty=<key>#gateway-cities` so a visitor can keep researching without touching a form (a one-line note explains the split); plus a page-level 4-step flow, disclaimer, "serious but not an emergency" section and FAQ |
| `/guides/` | Guides overview: search + filter chips (four stages plus **Clinical Updates** and **Case Notes**), two featured core guides, four stages covering eight guides (live, chapter anchors, in preparation), a standalone **Clinical Updates** block ("China's innovative drugs and clinical progress: selected explainers" — article card + how-we-verify panel + link to the list view) and a standalone **Case Notes** block (two anonymised notes, how-we-publish principles, link to the list view), coming-soon CTA. Choosing a sub-column chip swaps the stage directory for that block; choosing any stage hides the featured cards |
| `/guides/china-medical-tourism-costs/` | Cost guide: sticky/collapsible TOC, US / Europe / China comparison table with data-basis note, two sample trip budgets, inline + end conversion cards, FAQ |
| `/guides/china-medical-visa-and-payment/` | Visa-free entry, 240-hour transit, S2 visa, hospital payment (chapter anchor `#payment-methods`) |
| `/guides/updates/` | Clinical Updates list / filter view (low-frequency, source-verified sub-column under Guides — not in the top navigation): hero with editorial principles, search + topic chips (`?` no — pure JS: All topics · drug approvals & access · therapy breakthroughs · policy & access), article cards with publication date, Last Verified date, tags, reading time, plus "what this column tracks" cards and the standard closing CTA band |
| `/guides/updates/{slug}/` | Clinical Updates article template (one route per entry in `GUIDE_UPDATES`; sample article `pancreatic-cancer-drug-approval` is a labelled template to be replaced before publishing). Six modular blocks: (1) hero metadata — published date, Last Verified date, category tags, reading time; (2) core fact snapshot — comparison table of approval status and time gap across Japan (PMDA), mainland China (NMPA), US (FDA) and EU (EMA) with status pills and time-gap cards, plus a template notice; (3) what it means for international patients — who may want to pay attention, what to prepare before travelling (pathology, genomic reports, imaging…),"not every patient is eligible"; (4) departments and cities in China — city chips, department types, representative Grade 3A hospitals (bilingual names, illustrative shortlist, non-ranked, no affiliation) with disclaimer; (5) compliance disclaimer + public source list (NMPA / FDA / PMDA / EMA / journal DOI placeholders with "link to replace" tags); (6) low-interference CTA card (`Submit a case summary — free check of department acceptance` → `/contact/?category=oncology#contact-form`) and related links. Sticky/collapsible TOC; JSON-LD `Article` (datePublished, dateModified, publisher SinoMedDesk) + `BreadcrumbList`; no dark closing band on article pages |
| `/guides/cases/` | Case Notes / Patient Journeys list & filter view (sibling sub-column to Clinical Updates, never in the top navigation): hero with anonymisation principles, search + specialty chips (oncology & CAR-T · orthopedics · neurology assessment · fertility & IVF · health screening) + coordination-city chips (Shanghai · Beijing · Guangzhou), anonymised case cards (specialty, city, Anonymized / De-identified badge, authenticity status, last-updated date, reading time), a "how we publish case notes" guardrail section, and the closing CTA band |
| `/guides/cases/{slug}/` | Case Notes detail template (one route per entry in `GUIDE_CASES`; five launch-phase workflow examples, all labelled `sample`). Every note opens with the **Anonymized / De-identified** badge and an authenticity notice (authorised de-identified real coordination vs launch-phase workflow example; no cure claims), top metadata (published, last updated, specialty + city, reading time) and five blocks: (1) anonymised profile — region, age band, diagnosis category only, plus a "deliberately omitted" note; (2) coordination actions; (3) timeline with pre-review cycle / days in China figures; (4) fee & invoice boundaries — hospital direct-pay vs coordination fee on separate invoices, every figure marked historical reference, not a current quote; (5) boundary record — including one note where the verified advice is to defer the trip (`defer` verdict); closes with a non-medical disclaimer, a restrained CTA (`Free evaluation for a similar situation →` → `/contact/?category=<specialty>#contact-form`) and related links. JSON-LD `Article` (datePublished, dateModified, publisher SinoMedDesk) + `BreadcrumbList` |
| `/cities/` | Gateway-city overview: tier 1 / tier 2 cards with a keyword search plus specialty and hub-type filters (Major international gateways / Specialist regional hubs — the old administrative-region filter was removed), a geographic subtitle inside each card, comparison table, accreditation guide, FAQ, evaluation form. Every card links to its city guide with one label (`Read the city guide`) |
| `/cities/{shanghai,beijing,guangzhou,shenzhen,chengdu,hangzhou,chongqing,wuhan,nanjing,xian}/` | City guides — one per gateway city in `CITY_HUB` (ten routes × three languages). Named representative hospital shortlist with a non-ranked / no-exclusive-affiliation / verify-per-case note, one-line direct-flight coverage hint + service boundary + CTA where a `CITY_TRAVEL` slot is authored (no flight timetable or fare comparison), logistics, FAQ. Body column is 980px (vs the 780px prose column) to shorten the page; running text keeps a 76ch cap |
| `/guides/visa-entry/` | Visa & entry planning guide (trilingual, not a top-level nav item): verification-boundary bar with official links (NIA / MFA) and a non-approval-promise, four entry-channel comparison cards by scenario, a standalone "visa-free does not mean clinically suitable" reminder, accompanying-family view, general document directions and fee boundaries, optional-entry-field hints and a low-friction screening CTA |
| `/guides/{china-medical-tourism-costs, china-medical-visa-and-payment}/` | Cost guide and visa/payment guide, each with `Indicative range` note (not a live pharmacy quote) and a USD-primary / EUR & GBP-secondary currency hint with an FX disclaimer |
| `/independence/` | Independence & pricing: three-way split of money and responsibility, no-kickback policy, 5-row fee schedule (table → cards on mobile, including the optional pre-travel consultation coordination) plus a standalone pre-travel fee note, four explicit cost boundaries, invoice vs fapiao note, written-terms rules, declined cases, currency hint |
| `/about/` | About us: three patient groups, six key figures with stated basis, three-stage workflow with fixed outputs, three written commitments, do / never-do table, languages and the "not a fit" boundary |
| `/contact/` | Contact us: conversion-first two-column hero (details left, evaluation form right on desktop; form first on mobile), trust anchors, privacy reminder, first-message tips, response expectations, five-city fast links, compliance line, visa FAQ short answers linking to `/guides/visa-entry/`. The inquiry form posts to `POST /api/inquiry` and carries an explicitly unchecked consent gate, field-level validation, a sensitive-information warning, an optional stage-of-intent radio group (`intent`, defaulting to `free-triage`) plus three optional trip fields and a legal-links row |
| `/legal/{terms,privacy,health-consent,disclaimer,cookies}/` | Five trilingual legal documents (terms, privacy / GDPR & UK GDPR lawful bases & data-subject rights / HIPAA boundary / U.S. state privacy laws / Mexico LFPDPPP-ARCO / GDPR Art. 9 & Art. 49, health-data & cross-border consent notice, non-medical-provider disclaimer, cookies). Each page carries a lawyer-review draft notice, `Last verified` and the list of placeholder variables still to be filled |
| `404.html`, `500.html`, `403.html`, `maintenance.html` | Trilingual error pages |
| `robots.txt`, `sitemap.xml`, `llms.txt` | SEO + GEO (AI-citation) files |
| `_headers` | Security headers, CSP, cache policy (`/*` revalidates HTML; `/assets/*` is immutable and versioned with `?v=`; `sitemap.xml` / `robots.txt` / `llms.txt` cached 1h) |
| `_redirects` | 301 redirects for retired URLs: `/independence-and-pricing/`, `/pricing/` → `/independence/`; `/about-us/` → `/about/`; `/contact-us/` → `/contact/`; `/clinical-updates/`, `/guides/clinical-updates/` → `/guides/updates/`; `/case-notes/`, `/guides/case-notes/` → `/guides/cases/`; `/privacy/`, `/terms/`, `/disclaimer/`, `/cookies/` → `/legal/.../`; `/hospital-network/` → `/cities/` (all three languages, mirrored in `src/worker.js`) |

Every route exists in three languages with reciprocal `hreflang` (including `x-default`).

The shared header (built in `src/lib/layout.mjs`) carries four links in patient decision order — Treatments (`/treatments/`), Cities & Hospitals (`/cities/`), Pricing & Transparency (`/independence/`), Guides (`/guides/`) — followed by the language switch and the highlighted **Free Case Evaluation** button (`/contact/#contact-form`). About (`/about/`) lives in the footer and is cross-linked from the pricing page, keeping its page and SEO while freeing a top-level slot. On narrow screens the same list collapses into the hamburger menu.

---

## 2. Deploy to Cloudflare Workers (free)

This project is a **Worker with static assets**: `src/worker.js` handles `POST /api/inquiry` and delegates everything else to the files in `dist/`. The `wrangler.toml` already declares `main`, `[assets]` and `pages_build_output_dir` is **not** used.

### 2.1 Push to GitHub

```bash
cd sinomeddesk
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-user>/sinomeddesk.git
git push -u origin main
```

### 2.2 Connect the repository

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** (Workers Builds).
2. Authorize GitHub and pick the `sinomeddesk` repository.
3. Build settings:

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Root directory | `/` |

4. Click **Save and Deploy**. The first build takes about a minute.

Every push to `main` redeploys automatically.

> If your build fails with `Missing entry-point to Worker script or to assets directory`, the project is missing `main` / `[assets]` in `wrangler.toml` — this repository already includes both.

### 2.3 Attach your domain

**Workers & Pages → your project → Settings → Domains & Routes → Add → Custom domain**, then add the CNAME record Cloudflare shows you. SSL is provisioned automatically.

> After attaching a domain, update `origin` in `src/site.config.mjs` and redeploy — canonical URLs, `hreflang`, sitemap and `llms.txt` all derive from it.

### 2.4 Deploy from the CLI instead (optional)

```bash
npm install -g wrangler
npm run build
npx wrangler deploy
```

### 2.5 Local preview

```bash
npm run build
npx wrangler dev              # http://localhost:8787
```

---

## 3. Email forwarding for the inquiry form

The form posts JSON to `/api/inquiry`. The Worker validates it, rejects bots, and emails you.

### 3.1 Enable Cloudflare Email Routing

1. Dashboard → **Email** → **Email Routing** → enable it for your domain (Cloudflare adds the MX and TXT records for you).
2. **Destination addresses** → add `contact@sinomeddesk.com` (or your real inbox) → click the verification link in the email you receive.
3. **Routing rules** → create a rule so that `contact@sinomeddesk.com` delivers to your verified destination.

### 3.2 Bind email sending to the Worker

Uncomment the block at the bottom of `wrangler.toml` and set your real destination address:

```toml
[[send_email]]
name = "SEND_EMAIL"
destination_address = "contact@sinomeddesk.com"
```

Then redeploy. `src/inquiry.js` picks the binding up automatically as `env.SEND_EMAIL`.

### 3.3 Environment variables

Already set as placeholders in `wrangler.toml` under `[vars]` — replace them with your real addresses. Secrets go in **Settings → Variables and Secrets**:

| Variable | Value | Required |
| --- | --- | --- |
| `TO_EMAIL` | `contact@sinomeddesk.com` | Yes |
| `FROM_EMAIL` | `inquiry@sinomeddesk.com` | Yes |
| `ALLOWED_ORIGIN` | `https://www.sinomeddesk.com` | Optional — leave commented until the custom domain is live, otherwise submissions from the `*.workers.dev` URL are rejected with 403 |
| `TURNSTILE_SECRET_KEY` | *(secret)* | Optional |
| `RESEND_API_KEY` | *(secret)* | Optional fallback |

`FROM_EMAIL` must be on a domain with Email Routing enabled. If `TO_EMAIL` / `FROM_EMAIL` are missing, the endpoint returns `200` without sending — convenient for local UI testing, but it will silently drop real inquiries in production, so set them before launch.

### 3.4 Anti-spam

Already implemented in `src/inquiry.js`:

- **Honeypot** — a hidden `website` field; any non-empty value gets a fake `200`.
- **Rate limiting** — 5 requests per IP per 10 minutes, in memory. For durable limits, bind a KV namespace (commented block in `wrangler.toml`).
- **Origin check** — rejects cross-origin posts when `ALLOWED_ORIGIN` is set.
- **Payload size cap** — 20 KB.
- **Turnstile (optional)** — create a widget at Cloudflare → **Turnstile**, put the *site key* in `SITE.turnstileSiteKey` in `src/site.config.mjs`, the *secret key* in `TURNSTILE_SECRET_KEY`, then rebuild. The widget markup and token verification are already wired; leave the site key empty to disable it.

### 3.5 Test the form

Submit the form on your deployed URL, then check the Cloudflare **Logs** tab for the Worker. You should receive an email with the case details and a `Reply-To` set to the patient's address.

If delivery fails, the visitor sees a fallback panel offering direct email and WhatsApp links — the lead is never silently lost.

---

## 4. Customize before launch

Edit `src/site.config.mjs`:

```js
export const SITE = {
  name: 'SinoMedDesk',
  origin: 'https://www.sinomeddesk.com',   // ← your domain, no trailing slash
  email: 'contact@sinomeddesk.com',          // ← your inbox
  whatsappDisplay: '+86-000-0000-0000',     // ← display format
  whatsappNumber: '860000000000',           // ← digits only, for wa.me links
  ga4Id: 'G-XXXXXXXXXX',                    // ← GA4 measurement ID
  gscVerification: 'REPLACE_...',           // ← Google Search Console token
  bingVerification: 'REPLACE_...',          // ← Bing msvalidate.01 token
  turnstileSiteKey: '',                      // ← optional Turnstile site key
  social: {                                   // ← footer social icons; leave '' to hide that icon
    youtube: process.env.SITE_SOCIAL_YOUTUBE || '',
    tiktok: process.env.SITE_SOCIAL_TIKTOK || '',
    instagram: process.env.SITE_SOCIAL_INSTAGRAM || ''
  },
  lastmod: '2026-12-24',                     // ← bump when content changes
  lastmodHuman: 'December 24, 2026',
  assetVersion: '2026-12-24'                 // ← bump when CSS/JS/assets change (appended as ?v=)
};
```

**Commercial facts live in `src/content/facts.js` — change them once.** `FACTS` holds the pre-review fee range (US$99–US$299), the first written triage window (2–12 hours), the hospital pre-review turnaround (3–5 business days), the ordered hub-city list (first five entries of `CITY_HUB`) and the refund-boundary rules. `normalizeContent()` runs over all three language bundles during `node build.mjs`, rewriting any older literal in editorial copy — any USD range under US$500 in a pre-review/translation context (or standing alone), any hour range under 48h, and any "business days" range — into the canonical wording derived from `FACTS`. That covers every page, meta description, JSON-LD string, case note and both `sitemap.xml` / `llms.txt`. The build also asserts that the editorial city lists in `home.cities.items` and `contact.cities.items` follow the `CITY_HUB` hub order, and fails if a legacy fee notation or a cross-language triage literal survives in any HTML file. Long-form legal wording stays authoritative in `/legal/terms/`, the costs guide and `/independence/`; other pages only show the shared summary or link back.

**Top navigation is a locked six-slot IA.** `Home`, `Treatments`, `Cities`, `Costs & Independence`, `Guides` in the link list plus **Free Case Evaluation** as the CTA button (`data-nav-slot="free-evaluation"`). The `Home` link uses `routePath('home', lang)` (`/`, `/zh/`, `/es/`) and gets `aria-current="page"` on the home page only. `About` lives in the footer and is cross-linked from `/independence/`; Clinical Updates and Case Notes are sub-columns under `/guides/` and never take a top-level slot. Every link carries a `data-nav-slot` attribute so tests can assert the structure. Nav labels are `nav.*` in the language files (`nav.home`, `nav.cities`, `nav.pricing`, `nav.guides`, `nav.freeEval`).

**Optional pre-travel consultation coordination (`src/content/pretravel.js`, `pretravelBlock()` in `src/lib/pages.mjs`).** A low-threshold transitional step before booking a flight: record summary & translation, submission to the matching specialist through a legitimate Chinese internet healthcare platform or a tertiary hospital's specialist outpatient service, and written relay of the physician's comments on feasibility / further tests / general direction. Rendered as a highlighted optional pre-step above the six standard steps on home `#process` (`variant: 'step'`) and as a compact band under the 4-step flow on `/treatments/` (`variant: 'compact'`); the same trilingual source also drives the standalone fee note inside `/independence/` (`s.pretravelFee: true`), the `/contact/` intent radio group and the `llms.txt` descriptions. Compliance red lines are fixed in that one file: decision support only, no formal diagnosis / treatment commitment / emergency triage / prescription, final plan only after in-person consultation, and no named third-party app endorsement. `intent` is additive to the `POST /api/inquiry` contract (allowlisted in `src/inquiry.js`, forwarded in `public/assets/js/main.js`, included in notification emails) and can be preselected with `?intent=remote-preassessment#contact-form`. No new top-level navigation slot.

**Shared conversion components (`src/lib/pages.mjs`).** `deliverableLine()` renders the one-line "what you get back" preview from `shared.deliverable` on the home final band, the contact form title, the city-page form and both article CTA cards (the home hero uses its own short `hero.matcher.note` inside the white card instead); `factStrip()` renders the four-item fee/SLA/refund summary from `shared.facts` above the home pricing table; the written-confirmation rule (`shared.written`: written confirmation prevails over phone or chat) appears above every submit button and on the `/independence/` hero; `shared.dataSafety` is collected once at the `/contact/` textarea as `.form-data-safety` (wired into `aria-describedby`) and no longer appears in the hero. All strings are localised under the top-level `shared` key in `en.js` / `zh.js` / `es.js`, and the footer / home cards / contact city links render their hub names and routes from `facts.js`. `llms.txt` opens with a `## Canonical facts (single source of truth)` block generated from the same data.

**CTA hover hierarchy (shared CSS contract in `public/assets/css/styles.css`).** `.btn-primary` is the highest-weight action: solid `#007F66`, white label at `font-weight: 600`, `--btn-radius: 10px`; hover **settles** to `#006350` with `box-shadow: 0 6px 16px rgba(0,127,102,.24)` and `transform: translateY(-1px)` (never lighter, never grey), active `#005A48`, `:focus-visible` a 3px `#007F66` ring. `.btn-outline` / `.btn-ghost` are restrained hairline ghosts: transparent, `1px solid #C5D1CE`, charcoal `#2B3235`; hover is only a faint `#EBF3F0` wash with the border moving toward `#007F66` — no solid fill, no white highlight, no shadow, no lift. On dark bands (`.hero`, `.cta-band`, `.home-cta`, `.site-footer`) the same contract is inverted for white ink: a **static** 62% white hairline ring that never brightens on hover, secondary hover `rgba(235,243,240,.12)`, and focus rings use the same-hue high-contrast `#A5E6D3` (because `#007F66` is only 1.00:1 on `--primary-deep`). `.hero-card .hero-matcher-btn` follows the primary settle rule. All three locales share these classes — there is no per-language button CSS. Assert the contract with `node verify-cta-hierarchy.mjs`.

**Footer social icons (`SITE.social`).** Three monochrome SVG links — YouTube, TikTok, Instagram — render as a small row under the email / WhatsApp links in the footer contact column (never above them, and never in the top navigation). Set each value to a full `https://…` profile URL, either directly in `src/site.config.mjs` or at build time via `SITE_SOCIAL_YOUTUBE` / `SITE_SOCIAL_TIKTOK` / `SITE_SOCIAL_INSTAGRAM`. Anything empty, a placeholder like `#`, or a non-URL value is ignored: that icon is not rendered at all, so launch with empty values and no dead links appear. The same filtered list is written into the `Organization` JSON-LD `sameAs` array — the property is omitted entirely when nothing is configured. Per-language `aria-label`s and the group label live under `footer.socialNav` / `footer.social` in `src/content/{en,zh,es}.js`. Icons inherit `currentColor` (`#2B3235` on a light chip; `#007F66` on hover/focus) and open in a new tab with `rel="noopener noreferrer"`.

Then `npm run build` (or just push — Cloudflare rebuilds).

**All visible copy lives in `src/content/{en,zh,es}.js`.** Templates never contain hard-coded text, so translators can work without touching HTML. If you add a key to `en.js`, add it to `zh.js` and `es.js` too — the build will fail loudly otherwise.

**Hospital and city data lives in `src/content/hospitals.js`.** Each city has `id`, `zh`/`en`/`es` names, an optional `guide` route key, and a `hospitals` array of `{ zh, en }` official names. Counts (`{hospitals}`, `{cities}`, `{citiesWithHospitals}`) in copy, meta titles, the trust bar, about-page stats and `llms.txt` are filled from this file at build time — edit the list and rerun `node build.mjs`, never hard-code the numbers.

**Gateway-city hub data lives in `src/content/cities-data.js`.** `CITY_HUB` lists the ten cities shown on `/cities/` (tier, region, airport codes, guide route key, a trilingual `position` cue used only as an in-card subtitle, specialty filter keys, typical time to a first visit); listed hospital counts come from `hospitals.js` automatically. `HUB_KIND_KEYS` / `HUB_KIND_BY_TIER` map tier 1 to `gateway` (Major international gateways) and tier 2 to `regional` (Specialist regional hubs) — the hub-type filter that replaced the old north/east/south region chips. `CITY_HOSPITALS` holds the named shortlist for all ten city guides (bilingual official names, type key, accreditation tags, per-language strengths and international services; type labels live in each language file under `cities.hospitalTypes`). Hub copy, comparison table, accreditation cards and FAQ live in `citiesHub` in `src/content/{en,zh,es}.js`.

**Tier-2 city guides live in `src/content/city-guides.js`.** `buildCityGuides(lang)` returns the `cities.<id>` blocks for Shenzhen, Chengdu, Hangzhou, Chongqing, Wuhan, Nanjing and Xi'an (positioning line, specialty strengths, practical logistics, three FAQs, shared section labels); stats are derived from `CITY_HUB` / `HOSPITAL_NETWORK` so hospital counts and airport codes never drift. `build.mjs` merges them into each language bundle before `normalizeContent()`, and routes, breadcrumbs (localised via `hubName()`), FAQ JSON-LD and `llms.txt` are generated from `CITY_HUB`.

**Lightweight travel coverage hint (`renderCityTravel()` in `src/lib/pages.mjs`).** Where a `CITY_TRAVEL` slot is authored (currently Guangzhou only; Shanghai and Beijing are reserved `null` slots), the city guide shows a single sentence of direct-flight coverage (airport code + region line), a service-boundary sentence and a city-preselecting CTA to `/contact/?city=<id>#contact-form`. All three city guides carry the non-ranked / no-exclusive-affiliation shortlist note. The former `CITY_TRAVEL` stamina module, the flight timetable and the fare-comparison card were deliberately removed as a low-cost subtraction; the trilingual `flights` copy blocks in `src/content/{en,zh,es}.js` are gone. No flight numbers, frequencies or fares are listed anywhere.

**Legal & compliance documents (`src/content/legal-docs.js`, `legal-{en,zh,es}.js`).** `LEGAL_DOC_KEYS` (`terms`, `privacy`, `health-consent`, `disclaimer`, `cookies`) plus `LEGAL_ROUTES` generate the five `/legal/{key}/` trilingual routes; `LEGAL_NAV`, `LEGAL_META_EN`, `LEGAL_DOCS` and `CONSENT_VERSION` drive navigation labels, EN meta titles/descriptions, document bodies and the consent version stamp. `LEGAL_PLACEHOLDERS` and `LEGAL_DRAFT_NOTICE` render a lawyer-review notice, `Last verified` and the outstanding variable list on every legal page. Fill `LEGAL` in `src/site.config.mjs` (`entity`, `registeredAddress`, `registrationNo`, `governingLaw`, `disputeChannel`, `dataController`, `dpoContact`, `retentionPeriod`, `transferMechanism`, `lastVerified`) before launch — these are drafting placeholders, not legal advice. `legalFooterRow()` in `layout.mjs` and `legalLinksRow()` in `pages.mjs` keep the footer, legal pages and form footer in sync.

**Consent gate & form validation (`inquiryFormHtml()` + `public/assets/js/main.js` + `src/inquiry.js`).** The consent checkbox is explicitly unchecked and covers three statements: not a medical provider, agreement to the privacy policy for a health summary, and informed acknowledgement of cross-border transfer; two inline links point to the privacy policy and the health-data consent notice (`target="_blank" rel="noopener noreferrer"`). Submitting is gated (`aria-disabled` / `.is-gated` / `.consent-note.is-urgent`) until it is ticked. Validation is field-level on blur and submit with `aria-invalid` / `aria-describedby` and `.field-error` under each field; the first invalid field is scrolled into view and focused. A non-blocking `.field-warning` warns when the message looks like a full ID / passport number, and the honeypot `website` field is preserved. The payload adds `consent_accepted`, `consent_version`, `consent_timestamp`, `locale` and three optional fields (`passport_country`, `stay_window`, `family_companion`) inside a collapsed `<details>` block. `src/inquiry.js` reads these additively — old `consent !== true` validation and the existing email contract are unchanged.

**Fee boundaries, indicative ranges & currency hints.** `shared.costBoundaries` splits four explicit boundaries (basic care / surgery / hospitalisation; medicines & consumables; coordination service fee; accommodation & local transport) and `costBoundaryStrip()` renders them on the home pricing summary and `/independence/`. `indicativeNote()` states "indicative range, not a live pharmacy quote" on the home summary, `/independence/` and every guide page; `currencyHint()` prints a USD-primary / EUR & GBP-secondary reference conversion with an FX disclaimer. There is deliberately no fixed drug price list. All wording lives under `shared` in `src/content/{en,zh,es}.js`.

**Visa & entry planning (`src/content/visa-entry.js`, `renderVisaEntry()`).** `VISA_ENTRY[lang]` is the single source for `/guides/visa-entry/`. The page is organised by scenario, not by exhaustive country lists: verification-boundary bar (NIA / MFA official links + non-approval-promise), four entry-channel cards, a standalone visa-free-is-not-clinical-suitability reminder, accompanying-family view, general document directions and fee boundaries, and a screening CTA with three optional hints. There is no per-country policy filter, no consular fee table, no downloadable document library and no approval promise. `visaFaqItems()` feeds short answers into the home FAQ (2), the Guides hub (3) and `/contact/` (3), each linking back to the topic page via the `linkHref` / `linkLabel` support added to `faqBlock()`.

**Deliberate subtractions.** The standalone hospital directory route (`network`) was removed from `ROUTES` and aliased to `cities` via `ROUTE_ALIASES`; `/hospital-network/` 301-redirects to `/cities/`. `renderNetwork()` remains in `pages.mjs` but is not wired into `BODIES`. Hospital information is now a short named list on city / specialty pages with a "non-ranked, no exclusive affiliation, verify accreditation and case acceptance per case" note. No named-expert portrait, title or physician biography module exists; copy uses department sub-specialty directions and "team / hospital verifies per case" language instead.

**Condition-first hospital registry lives in `src/content/treatments-data.js`.** `TREATMENT_HOSPITALS` maps a stable id to each hospital's `zh` / `en` official name, `city` id and accreditation `tags` (`Grade 3A`, `JCI`); `treatmentHospital(id)` resolves a reference at build time and throws on an unknown id, so a typo fails the build. The eight direction cards (id order: `oncology`, `orthopedics`, `neurology`, `cardiology`, `fertility`, `screening`, `tcm`, `dental-eye`) live under `treatments.cards` in `src/content/{en,zh,es}.js` — each with `conditions[]`, `why[]`, `hospitals[{ id, note, field? }]`, `focus[{ k, v }]`, `note`, and either `category` (single consult CTA) or `categories[]` (dental and eye split into two consult CTAs). The secondary "compare cities and hospitals" link is derived from the card id via `CITY_SPECIALTY_FOR_CARD` in `src/lib/pages.mjs` (`neurology → neurosurgery`, `cardiology → cardiology`, `dental-eye → dental`, …) and mapped to the `/cities/` specialty filter keys, so both exits stay in sync with the hub filters. Card ids double as the `/treatments/#<id>` anchors used by the home-page matcher card and the below-the-fold specialty chips; `main.js` also scrolls to a card for `?need=<id>`, and `/treatments/` emits `CollectionPage` + `ItemList` JSON-LD built from the same data. Hospital shortlists are illustrative and non-ranked — edit the registry to change them, never hard-code names in templates.

**Clinical Updates registry lives in `src/content/updates-data.js`.** `GUIDE_UPDATES` lists each published explainer with a language-neutral `slug`, unique `route` key (`update-<short>`), `published` / `verified` ISO dates (emitted as `datePublished` / `dateModified`), `minutes`, `vertical` (`drugs` | `therapy` | `policy`, drives the list-view filter chips), `tags` (card/article labels) and the contact-form `category` used by the article CTA. `src/site.config.mjs` appends `/guides/updates/` and one route per entry to `ROUTES`, so canonical, hreflang, sitemap (`lastmod` = `verified`), breadcrumbs, the Guides nav highlight and `llms.txt` pick new articles up automatically. All visible copy — card title/description, hero, the six article blocks (metadata labels, comparison table rows with `statusKey`, meaning panels, departments and hospital refs, compliance sources with `status: 'placeholder'`, CTA, related links) — lives under `updates` in `src/content/{en,zh,es}.js`. To add an article: push an entry to `GUIDE_UPDATES`, add `updates.articles[slug]` in all three language files, run `node build.mjs --check`. The sample article `pancreatic-cancer-drug-approval` is a labelled template: replace the placeholder statuses/dates, update the source URLs and the Last Verified date before publishing. The `/guides/` hub reads `guidesHub.clinicalUpdates` and emits update cards as `data-guide-card` items with category `updates`.

**Case Notes registry lives in `src/content/cases-data.js`.** `GUIDE_CASES` lists every published case note with a language-neutral `slug` (`/guides/cases/{slug}/`), unique `route` key (`case-<short>`), `specialty` (`oncology` | `orthopedics` | `neuro` | `fertility` | `screening` — drives the specialty chips), `city` (`shanghai` | `beijing` | `guangzhou` — drives the city chips), contact-form `category` (used by the CTA link), `status` (`authorized` = authorised, de-identified real coordination, or `sample` = launch-phase workflow example), `published` / `updated` ISO dates (emitted as `datePublished` / `dateModified`) and `minutes`. `src/site.config.mjs` appends `/guides/cases/` and one route per entry to `ROUTES`, so canonical, hreflang, sitemap (`lastmod` = `updated`), breadcrumbs, the Guides nav highlight and `llms.txt` pick new notes up automatically. All visible copy — badges, status labels and notices, tools, principles, the five article blocks, disclaimer, CTA and related links — lives under `cases` in `src/content/{en,zh,es}.js` (including `cases.articles[slug]`). To add a note: push an entry to `GUIDE_CASES`, add `cases.articles[slug]` in all three language files, run `node build.mjs --check`. Never put names, ID or passport numbers, exact addresses, specific hospitals/physicians or re-identifiable combinations in a note, and never write a cure claim; the five launch notes are workflow examples and are labelled as such. The `/guides/` hub reads `cases.teaser` and emits case cards as `data-guide-card` items with category `cases`.

**Guides hub structure lives in `src/content/guides-data.js`.** `GUIDE_FEATURED` lists the two featured guides; `GUIDE_GROUPS` lists the four stages and their cards (`kind: 'guide' | 'section' | 'soon'`, `route`, optional `hash`, `minutes`). Card copy, stage headings, search/filter labels and the "in preparation" notice live in `guidesHub` in `src/content/{en,zh,es}.js`. On the cost guide, `guides.costs.ctaCard` drives the inline + end conversion card and any section with `ctaAfter: true` gets the card appended; a section with `type: 'budgets'` renders the sample trip budget cards.


---

## 5. Launch checklist

### Search & analytics

- [ ] Create a GA4 property → copy the Measurement ID into `SITE.ga4Id` → rebuild.
- [ ] Verify the tag fires: GA4 → **Reports → Realtime**, then accept cookies in the banner and load a page. Confirm no request to `googletagmanager.com` when choosing "Essential only".
- [ ] Google Search Console → add a **Domain** property → copy the `google-site-verification` token into `SITE.gscVerification` → rebuild → verify.
- [ ] Bing Webmaster Tools → add your site → copy the `msvalidate.01` token into `SITE.bingVerification` → rebuild → verify.
- [ ] GSC → **Sitemaps** → submit `https://www.sinomeddesk.com/sitemap.xml`.
- [ ] Bing → **Sitemaps** → submit the same URL.
- [ ] GSC → **URL inspection** → request indexing for `/`, `/zh/`, `/es/`, both guides and the ten city pages.
- [ ] GSC → **International Targeting / Links** → confirm the hreflang cluster reports no errors.

### Email & form

- [ ] Email Routing enabled and destination address verified.
- [ ] `[[send_email]]` binding uncommented in `wrangler.toml` and redeployed.
- [ ] `TO_EMAIL`, `FROM_EMAIL` set to real addresses; `ALLOWED_ORIGIN` uncommented only after the custom domain is live.
- [ ] Submit a real test inquiry from each language version; confirm the email arrives and `Reply-To` is correct.
- [ ] Submit with the honeypot filled (via DevTools) and confirm a `200` with no email sent.
- [ ] Optionally enable Turnstile and confirm the widget renders.

### Content & legal

- [ ] Replace all placeholder contacts (email, WhatsApp) and the brand name if needed.
- [ ] Review every hospital description, cost range and accreditation statement against current public information. City pages are deliberately written as templates and carry a verification notice.
- [ ] Have counsel review all five `/legal/.../` documents for the jurisdictions you actually serve, fill every `LEGAL` placeholder in `src/site.config.mjs` (entity, registered address, registration no., governing law, data controller, DPO contact, retention period, transfer mechanism), update `lastVerified` / "Last verified" dates and remove the draft notice only after sign-off.
- [ ] Confirm the consent checkbox is unchecked by default, that the submit button is visibly gated, and that `consent_version` / `consent_timestamp` arrive in test inquiries.
- [ ] Replace the illustrative visa-entry scenarios, hospital shortlists and sample case notes / clinical-update article with verified content; keep the non-approval-promise and non-ranking wording.
- [ ] Set `lastmod` / `lastmodHuman` and `assetVersion` in `src/site.config.mjs` whenever you change content or CSS/JS.
- [ ] If you ever change a fee, SLA or hub list, edit `src/content/facts.js` only, then rebuild and spot-check `/`, `/contact/`, `/independence/` and `llms.txt`.
- [ ] Optional: add real profile URLs to `SITE.social` (or the `SITE_SOCIAL_*` build env vars) — icons stay hidden for every platform left empty.
- [ ] Confirm the 404 page works by visiting a non-existent URL.

### Security & performance

- [ ] Confirm `_headers` is deployed (check response headers for `Content-Security-Policy` and `Strict-Transport-Security`).
- [ ] If you add third-party scripts, extend the CSP in `buildHeaders()` inside `build.mjs`.
- [ ] Run `node build.mjs` locally — the build fails on any page with zero or multiple `<h1>`, a missing canonical, an incomplete hreflang set or missing JSON-LD.

---

## 6. GEO / AI citation

`/llms.txt` summarizes the service scope, core cities, the fee-separation principle, the non-medical-provider disclaimer and the key page URLs, so ChatGPT, Gemini, Perplexity, Claude and DeepSeek can cite the site accurately.

`robots.txt` explicitly allows the major AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Google-Extended, PerplexityBot, Applebot-Extended, CCBot and others) while blocking `/api/`.

Each page carries JSON-LD: `Organization` + `MedicalBusiness` on every page, plus `Service` + `FAQPage` on the home page, `Article` + `FAQPage` + `BreadcrumbList` on guides and city pages, `WebPage` (`dateModified`, `about` → `#organization`) + `FAQPage` + `BreadcrumbList` on the independence page, `AboutPage` (`dateModified`, `about` / `publisher` → `#organization`, `breadcrumb`) + `FAQPage` + `BreadcrumbList` on the about page, and `WebPage` + `BreadcrumbList` on the five legal pages and the visa-entry page. `llms.txt` also carries `Canonical facts`, `Fee separation` (four cost boundaries + indicative ranges / currency hints), the `Visa & entry planning` topic and a `Legal & compliance documents` section.

---

## 7. Notes and limits

- **No payment processing anywhere.** No cart, no checkout, no gateway. Billing happens through the written PDF service confirmation, and written confirmation prevails over phone or chat, exactly as described on `/independence/` and above every submit button. Legacy URLs 301-redirect via `_redirects` and `src/worker.js`: `/independence-and-pricing/` and `/pricing/` → `/independence/`, `/about-us/` → `/about/`, `/contact-us/` → `/contact/`, `/clinical-updates/` and `/guides/clinical-updates/` → `/guides/updates/`, `/case-notes/` and `/guides/case-notes/` → `/guides/cases/`, `/privacy/`, `/terms/`, `/disclaimer/`, `/cookies/` → `/legal/.../`, and `/hospital-network/` → `/cities/` (all three languages).
- **Caching baseline.** `_headers` marks HTML (`/*`) `no-cache, must-revalidate`, keeps `/assets/*` immutable for a year because every CSS/JS URL carries `?v=<assetVersion>`, and caches `sitemap.xml`, `robots.txt` and `llms.txt` for one hour. Bump `assetVersion` whenever `styles.css` or `main.js` changes.
- **Not a healthcare provider.** The site states this on every page, in the footer, in the form consent checkbox and in the legal pages.
- **Cost figures are indicative.** They are compiled from public price schedules and reported experience. The build does not verify them — you must.
- **Visual slots are placeholders by design.** 13 low-density slots (1 home workbench, 10 city hub scenes, 1 treatments flow diagram, 1 guides cover) live in `src/content/media.js` and render via `src/lib/media.mjs` as `#EBF3F0` hairline frames with abstract line art and trilingual `alt` / captions — no stock photography, no identifiable patients, no hospital branding. To publish authorised photos, fill `avif` / `webp` / `src` for a slot with hashed `/assets/img/` filenames and rebuild; the fixed `aspect-ratio` frame and `<picture>` markup keep layout identical. See `SinoMedDesk-visual-slots.md` in the workspace root for the full trilingual mapping.
- **Hospital information is illustrative.** Accreditation status and department capabilities change; the city pages carry a verification notice and no hospital is named as an exclusive partner. `src/content/hospitals.js` still drives counts and shortlists, but there is no standalone hospital directory page: the route was removed and `/hospital-network/` redirects to `/cities/`. Review the shortlists and the "no ranking, no paid inclusion, verify per case" wording before launch.
- The build script has no npm dependencies, so Cloudflare's build step needs no `npm install` and no `node_modules`.
