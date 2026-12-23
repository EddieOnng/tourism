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
│       ├── js/main.js            # nav, tabs, form, cookie consent
│       └── img/{logo.svg, logo-light.svg, favicon.svg, favicon.ico, apple-touch-icon.png, og-cover.svg}
│
├── src/
│   ├── worker.js                 # Worker entry point (routing: /api/inquiry + assets)
│   ├── inquiry.js                # POST /api/inquiry — validation + email forwarding
│   ├── site.config.mjs           # brand, domain, contacts, routes, verification tokens
│   ├── content/
│   │   ├── en.js                 # all English copy
│   │   ├── zh.js                 # all Simplified Chinese copy
│   │   └── es.js                 # all Spanish copy
│   └── lib/
│       ├── layout.mjs            # <head>, header, footer, consent banner
│       ├── pages.mjs             # home / guide / city / independence / legal renderers
│       ├── errors.mjs            # 404 / 500 / 403 / maintenance (trilingual)
│       └── html.mjs              # escaping, tables, FAQ, JSON-LD helpers
│
└── dist/                         # build output (git-ignored; generated in CI)
```

### Generated output

| File | Purpose |
| --- | --- |
| `/`, `/zh/`, `/es/` | Home (hero, service tabs, cities, 6-step timeline, cost tables, FAQ, evaluation form) |
| `/guides/china-medical-tourism-costs/` | Cost comparison & billing transparency |
| `/guides/china-medical-visa-and-payment/` | Visa-free entry, 240-hour transit, S2 visa, hospital payment |
| `/cities/{shanghai,beijing,guangzhou}/` | City hospital matrix templates |
| `/independence-and-pricing/` | No-kickback policy, fee schedule, refund boundaries |
| `/privacy/`, `/terms/`, `/disclaimer/`, `/cookies/` | Legal pages (GDPR/UK GDPR/FADP/CCPA-CPRA/PIPEDA/APPs/Privacy Act 2020/PDPA) |
| `404.html`, `500.html`, `403.html`, `maintenance.html` | Trilingual error pages |
| `robots.txt`, `sitemap.xml`, `llms.txt` | SEO + GEO (AI-citation) files |
| `_headers` | Security headers, CSP, cache policy |

Every route exists in three languages with reciprocal `hreflang` (including `x-default`).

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
  lastmod: '2026-12-21',                     // ← bump when content changes
  lastmodHuman: 'December 21, 2026'
};
```

Then `npm run build` (or just push — Cloudflare rebuilds).

**All visible copy lives in `src/content/{en,zh,es}.js`.** Templates never contain hard-coded text, so translators can work without touching HTML. If you add a key to `en.js`, add it to `zh.js` and `es.js` too — the build will fail loudly otherwise.

---

## 5. Launch checklist

### Search & analytics

- [ ] Create a GA4 property → copy the Measurement ID into `SITE.ga4Id` → rebuild.
- [ ] Verify the tag fires: GA4 → **Reports → Realtime**, then accept cookies in the banner and load a page. Confirm no request to `googletagmanager.com` when choosing "Essential only".
- [ ] Google Search Console → add a **Domain** property → copy the `google-site-verification` token into `SITE.gscVerification` → rebuild → verify.
- [ ] Bing Webmaster Tools → add your site → copy the `msvalidate.01` token into `SITE.bingVerification` → rebuild → verify.
- [ ] GSC → **Sitemaps** → submit `https://www.sinomeddesk.com/sitemap.xml`.
- [ ] Bing → **Sitemaps** → submit the same URL.
- [ ] GSC → **URL inspection** → request indexing for `/`, `/zh/`, `/es/`, both guides and the three city pages.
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
- [ ] Have counsel review `/privacy`, `/terms`, `/disclaimer` and `/cookies` for the jurisdictions you actually serve, and update the "last updated" dates.
- [ ] Set `lastmod` / `lastmodHuman` in `src/site.config.mjs` whenever you change content.
- [ ] Confirm the 404 page works by visiting a non-existent URL.

### Security & performance

- [ ] Confirm `_headers` is deployed (check response headers for `Content-Security-Policy` and `Strict-Transport-Security`).
- [ ] If you add third-party scripts, extend the CSP in `buildHeaders()` inside `build.mjs`.
- [ ] Run `node build.mjs` locally — the build fails on any page with zero or multiple `<h1>`, a missing canonical, an incomplete hreflang set or missing JSON-LD.

---

## 6. GEO / AI citation

`/llms.txt` summarizes the service scope, core cities, the fee-separation principle, the non-medical-provider disclaimer and the key page URLs, so ChatGPT, Gemini, Perplexity, Claude and DeepSeek can cite the site accurately.

`robots.txt` explicitly allows the major AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Google-Extended, PerplexityBot, Applebot-Extended, CCBot and others) while blocking `/api/`.

Each page carries JSON-LD: `MedicalBusiness` on every page, plus `Service` + `FAQPage` on the home page, `Article` + `FAQPage` + `BreadcrumbList` on guides and city pages, and `BreadcrumbList` on legal pages.

---

## 7. Notes and limits

- **No payment processing anywhere.** No cart, no checkout, no gateway. Billing happens through the written PDF service confirmation, exactly as described on `/independence-and-pricing`.
- **Not a healthcare provider.** The site states this on every page, in the footer, in the form consent checkbox and in the legal pages.
- **Cost figures are indicative.** They are compiled from public price schedules and reported experience. The build does not verify them — you must.
- **Hospital information is illustrative.** Accreditation status and department capabilities change; the city pages carry a verification notice and no hospital is named as an exclusive partner.
- The build script has no npm dependencies, so Cloudflare's build step needs no `npm install` and no `node_modules`.
