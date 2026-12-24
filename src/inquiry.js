/**
 * Inquiry handler — POST /api/inquiry
 *
 * Receives the free case evaluation form, validates it, and forwards it by email.
 * Used by the Worker entry point (src/worker.js).
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * 1) Email binding (recommended, free, no third party)
 *    Enable Email Routing for your domain, create a destination address
 *    (e.g. contact@sinomeddesk.com), then uncomment the [[send_email]] block in
 *    wrangler.toml:
 *
 *      [[send_email]]
 *      name = "SEND_EMAIL"
 *      destination_address = "contact@sinomeddesk.com"
 *
 *    The sender address (FROM_EMAIL) must be an address in a domain you control
 *    with Email Routing enabled.
 *
 * 2) Environment variables (wrangler.toml [vars], or dashboard → Settings → Variables)
 *
 *      TO_EMAIL              contact@sinomeddesk.com   inbox that receives inquiries
 *      FROM_EMAIL            inquiry@sinomeddesk.com   sender, must be on your routed domain
 *      ALLOWED_ORIGIN        https://www.sinomeddesk.com   optional; leave unset until the
 *                                                            custom domain is live
 *      TURNSTILE_SECRET_KEY  <secret>  optional; enables Turnstile verification
 *
 * 3) Optional fallback
 *    If you cannot use the Email Routing binding, set RESEND_API_KEY as a secret
 *    and the handler will send via the Resend HTTP API instead.
 *
 * 4) Anti-spam
 *    - Honeypot field `website` must be empty.
 *    - Turnstile token is verified when TURNSTILE_SECRET_KEY is set.
 *    - Basic per-IP rate limiting (in-memory; add a KV namespace for durable limits).
 */

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const INTENT_VALUES = ['free-triage', 'remote-preassessment', 'full-coordination'];
const MAX_BODY_BYTES = 20 * 1024;
const RATE_LIMIT_MAX = 5; // requests
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const hits = new Map(); // ip -> number[] (timestamps)

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extraHeaders
    }
  });
}

function clean(value, max = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

function isPhone(v) {
  return /^[+()\d][\d\s()\-.]{6,22}$/.test(v);
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (list.length >= RATE_LIMIT_MAX) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  // keep the map from growing without bound
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (!v.some((t) => now - t < RATE_LIMIT_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

async function verifyTurnstile(token, ip, secret) {
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token || '');
  if (ip) form.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form
  });
  const data = await res.json().catch(() => ({ success: false }));
  return data.success === true;
}

/** Encode a string as base64 for MIME headers/bodies. */
function b64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function buildMime({ from, to, replyTo, subject, text, html }) {
  const boundary = '----smd' + Math.random().toString(36).slice(2);
  return [
    `From: ${from}`,
    `To: ${to}`,
    `Reply-To: ${replyTo}`,
    `Subject: =?UTF-8?B?${b64(subject)}?=`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64(text),
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64(html),
    '',
    `--${boundary}--`,
    ''
  ].join('\r\n');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ------------------------------------------------------------------ */
/* Handler                                                             */
/* ------------------------------------------------------------------ */

export async function handleInquiry(request, env) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405, { allow: 'POST' });
  }

  // Same-origin check
  const origin = request.headers.get('origin');
  const allowed = env.ALLOWED_ORIGIN;
  if (allowed && origin && origin !== allowed) {
    return json({ ok: false, error: 'origin_not_allowed' }, 403);
  }

  // Size guard
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'payload_too_large' }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot — pretend success so bots do not retry
  if (clean(body.website, 100) !== '') {
    return json({ ok: true });
  }

  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  if (rateLimited(ip)) {
    return json({ ok: false, error: 'rate_limited' }, 429);
  }

  // Turnstile (optional)
  if (env.TURNSTILE_SECRET_KEY) {
    const passed = await verifyTurnstile(body.turnstileToken, ip, env.TURNSTILE_SECRET_KEY).catch(() => false);
    if (!passed) {
      return json({ ok: false, error: 'turnstile_failed' }, 400);
    }
  }

  // Validation
  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const country = clean(body.country, 80);
  const category = clean(body.category, 120);
  const city = clean(body.city, 80);
  const inquiry = clean(body.inquiry, 4000);
  const lang = clean(body.lang, 10) || 'en';
  const sourceUrl = clean(body.sourceUrl, 300);
  // Additive consent-audit metadata and optional travel fields. Older clients
  // that do not send them keep working: every value is optional and clamped.
  const consentVersion = clean(body.consent_version, 40);
  const consentTimestamp = clean(body.consent_timestamp, 40);
  const locale = clean(body.locale, 10) || lang;
  const passportCountry = clean(body.passport_country, 80);
  const stayWindow = clean(body.stay_window, 80);
  const familyCompanion = clean(body.family_companion, 80);
  const intent = INTENT_VALUES.indexOf(clean(body.intent, 40)) !== -1 ? clean(body.intent, 40) : 'free-triage';

  const errors = [];
  if (name.length < 2) errors.push('name');
  if (!isEmail(email)) errors.push('email');
  if (!isPhone(phone)) errors.push('phone');
  if (country.length < 2) errors.push('country');
  if (!category) errors.push('category');
  if (inquiry.length < 20) errors.push('inquiry');
  if (body.consent !== true) errors.push('consent');

  if (errors.length) {
    return json({ ok: false, error: 'validation_failed', fields: errors }, 400);
  }

  // Build the notification
  const subject = `[Case Evaluation] ${category} — ${country} — ${name}`;
  const text = [
    'New free case evaluation request',
    '----------------------------------',
    `Name:        ${name}`,
    `Email:       ${email}`,
    `WhatsApp:    ${phone}`,
    `Country:     ${country}`,
    `Category:    ${category}`,
    `City:        ${city || '(no preference)'}`,
    `Intent:      ${intent}`,
    `Language:    ${lang}`,
    `Source:      ${sourceUrl}`,
    `Submitted:   ${new Date().toISOString()}`,
    '',
    'Inquiry:',
    inquiry,
    '',
    'Consent: privacy & non-medical consent confirmed by the submitter.',
    `Consent record: accepted=${body.consent === true}; version=${consentVersion || 'n/a'}; timestamp=${consentTimestamp || 'n/a'}; locale=${locale}`,
    passportCountry ? `Passport country / region (optional): ${passportCountry}` : '',
    stayWindow ? `Expected stay window (optional): ${stayWindow}` : '',
    familyCompanion ? `Family / companion (optional): ${familyCompanion}` : ''
  ].filter(Boolean).join('\n');

  const html = `<div style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:#2B3235">
  <h2 style="color:#007F66;margin:0 0 12px">New free case evaluation request</h2>
  <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px">
    <tr><td style="color:#6B7377;width:120px">Name</td><td><strong>${escapeHtml(name)}</strong></td></tr>
    <tr><td style="color:#6B7377">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
    <tr><td style="color:#6B7377">WhatsApp</td><td>${escapeHtml(phone)}</td></tr>
    <tr><td style="color:#6B7377">Country</td><td>${escapeHtml(country)}</td></tr>
    <tr><td style="color:#6B7377">Category</td><td>${escapeHtml(category)}</td></tr>
    <tr><td style="color:#6B7377">City</td><td>${escapeHtml(city || '—')}</td></tr>
    <tr><td style="color:#6B7377">Intent</td><td>${escapeHtml(intent)}</td></tr>
    <tr><td style="color:#6B7377">Language</td><td>${escapeHtml(lang)}</td></tr>
    <tr><td style="color:#6B7377">Source</td><td>${escapeHtml(sourceUrl)}</td></tr>
    <tr><td style="color:#6B7377">Submitted</td><td>${new Date().toISOString()}</td></tr>
    <tr><td style="color:#6B7377">Consent record</td><td>accepted=${body.consent === true} · version=${escapeHtml(consentVersion || 'n/a')} · ${escapeHtml(consentTimestamp || 'n/a')} · locale=${escapeHtml(locale)}</td></tr>
    ${passportCountry ? `<tr><td style="color:#6B7377">Passport country</td><td>${escapeHtml(passportCountry)}</td></tr>` : ''}
    ${stayWindow ? `<tr><td style="color:#6B7377">Stay window</td><td>${escapeHtml(stayWindow)}</td></tr>` : ''}
    ${familyCompanion ? `<tr><td style="color:#6B7377">Family / companion</td><td>${escapeHtml(familyCompanion)}</td></tr>` : ''}
  </table>
  <h3 style="color:#007F66;margin:18px 0 6px">Inquiry</h3>
  <p style="white-space:pre-wrap;background:#F6FAF8;border-left:4px solid #007F66;padding:12px 14px;margin:0">${escapeHtml(inquiry)}</p>
  <p style="color:#6B7377;font-size:13px;margin-top:16px">The submitter confirmed the privacy &amp; non-medical consent checkbox.</p>
</div>`;

  const to = env.TO_EMAIL;
  const from = env.FROM_EMAIL;

  // Local dev / missing configuration — accept without sending
  if (!to || !from) {
    console.warn('[inquiry] TO_EMAIL / FROM_EMAIL not configured — email not sent.');
    return json({ ok: true, dev: true });
  }

  const mime = buildMime({ from, to, replyTo: email, subject, text, html });

  // 1) Cloudflare Email Routing binding
  if (env.SEND_EMAIL && typeof env.SEND_EMAIL.send === 'function') {
    try {
      const { EmailMessage } = await import('cloudflare:email');
      await env.SEND_EMAIL.send(new EmailMessage(from, to, mime));
      return json({ ok: true });
    } catch (err) {
      console.error('[inquiry] send_email binding failed:', err && err.message);
      return json({ ok: false, error: 'send_failed' }, 502);
    }
  }

  // 2) Resend fallback
  if (env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, text, html })
    }).catch(() => null);

    if (res && res.ok) return json({ ok: true });
    console.error('[inquiry] Resend send failed');
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  // Nothing configured
  console.error('[inquiry] No email transport configured (SEND_EMAIL binding or RESEND_API_KEY).');
  return json({ ok: false, error: 'not_configured' }, 500);
}
