/**
 * SinoMedDesk — front-end behaviour
 *  - mobile navigation
 *  - accessible tabs
 *  - inquiry form: validation, loading state, success / failure fallback
 *  - cookie consent + consent-gated GA4
 *  - language preference memory
 */
(function () {
  'use strict';

  var STORAGE_CONSENT = 'smd_cookie_consent';
  var STORAGE_LANG = 'smd_lang';

  /* ---------------- storage helpers ---------------- */

  function get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* private mode — silently ignore */
    }
  }

  /* ---------------- language memory ---------------- */

  var lang = document.documentElement.getAttribute('lang') || 'en';
  if (lang.indexOf('zh') === 0) lang = 'zh';
  else if (lang.indexOf('es') === 0) lang = 'es';
  else lang = 'en';
  set(STORAGE_LANG, lang);

  /* ---------------- mobile nav ---------------- */

  var navToggle = document.querySelector('.nav-toggle');
  var primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      primaryNav.classList.toggle('is-open', !open);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        navToggle.focus();
      }
    });
  }

  /* ---------------- tabs ---------------- */

  var tabGroups = document.querySelectorAll('[data-tabs]');

  Array.prototype.forEach.call(tabGroups, function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(group.querySelectorAll('[role="tabpanel"]'));

    function activate(tab, moveFocus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== tab.getAttribute('aria-controls');
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activate(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activate(next, true);
        }
      });
    });
  });

  /* ---------------- cookie consent ---------------- */

  var banner = document.getElementById('consent');

  function applyConsent(choice) {
    set(STORAGE_CONSENT, choice);
    if (choice === 'all' && typeof window.__loadGA4 === 'function') {
      window.__loadGA4();
    } else {
      // Remove any previously set GA cookies when downgrading
      document.cookie.split(';').forEach(function (c) {
        var name = c.split('=')[0].trim();
        if (name === '_ga' || name.indexOf('_ga_') === 0) {
          document.cookie =
            name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=' + location.hostname;
          document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
        }
      });
    }
  }

  function showBanner() {
    if (banner) banner.hidden = false;
  }

  function hideBanner() {
    if (banner) banner.hidden = true;
  }

  if (banner) {
    if (!get(STORAGE_CONSENT)) showBanner();

    Array.prototype.forEach.call(banner.querySelectorAll('[data-consent]'), function (btn) {
      btn.addEventListener('click', function () {
        applyConsent(btn.getAttribute('data-consent'));
        hideBanner();
      });
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-cookie-open]'), function (btn) {
    btn.addEventListener('click', function () {
      showBanner();
      if (banner) banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  /* ---------------- inquiry form ---------------- */

  var form = document.getElementById('inquiry-form');
  if (!form) return;

  var submitBtn = form.querySelector('#f-submit');
  var btnLabel = submitBtn.querySelector('.btn-label');
  var statusEl = document.getElementById('form-status');

  // Messages are injected by the page so translations stay in the content files.
  var MESSAGES = {
    submitting: form.getAttribute('data-msg-submitting') || '',
    successTitle: form.getAttribute('data-msg-success-title') || '',
    successBody: form.getAttribute('data-msg-success-body') || '',
    again: form.getAttribute('data-msg-again') || '',
    failTitle: form.getAttribute('data-msg-fail-title') || '',
    failBody: form.getAttribute('data-msg-fail-body') || '',
    emailCta: form.getAttribute('data-msg-email') || '',
    whatsappCta: form.getAttribute('data-msg-whatsapp') || '',
    waHref: form.getAttribute('data-wa-href') || '#',
    mailHref: form.getAttribute('data-mail-href') || '#'
  };

  var ERRORS = {};
  try {
    ERRORS = JSON.parse(form.getAttribute('data-errors') || '{}');
  } catch (e) {
    ERRORS = {};
  }

  var FIELDS = [
    { name: 'name', errId: 'e-name' },
    { name: 'email', errId: 'e-email' },
    { name: 'phone', errId: 'e-phone' },
    { name: 'country', errId: 'e-country' },
    { name: 'category', errId: 'e-category' },
    { name: 'inquiry', errId: 'e-inquiry' },
    { name: 'consent', errId: 'e-consent' }
  ];

  function fieldEl(name) {
    return form.elements[name];
  }

  function setError(name, errId, message) {
    var el = fieldEl(name);
    var errEl = document.getElementById(errId);
    if (!el) return;
    if (message) {
      el.setAttribute('aria-invalid', 'true');
      if (errEl) {
        errEl.textContent = message;
        errEl.hidden = false;
      }
    } else {
      el.removeAttribute('aria-invalid');
      if (errEl) {
        errEl.textContent = '';
        errEl.hidden = true;
      }
    }
  }

  function validateField(f) {
    var el = fieldEl(f.name);
    if (!el) return true;
    var v = (el.value || '').trim();
    var msg = '';

    switch (f.name) {
      case 'name':
        if (v.length < 2) msg = ERRORS.name;
        break;
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = ERRORS.email;
        break;
      case 'phone':
        if (!/^[+()\d][\d\s()\-.]{6,22}$/.test(v)) msg = ERRORS.phone;
        break;
      case 'country':
        if (v.length < 2) msg = ERRORS.country;
        break;
      case 'category':
        if (!v) msg = ERRORS.category;
        break;
      case 'inquiry':
        if (v.length < 20) msg = ERRORS.inquiry;
        break;
      case 'consent':
        if (!el.checked) msg = ERRORS.consent;
        break;
      default:
        break;
    }

    setError(f.name, f.errId, msg);
    return !msg;
  }

  FIELDS.forEach(function (f) {
    var el = fieldEl(f.name);
    if (!el) return;
    var evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, function () {
      if (el.getAttribute('aria-invalid') === 'true') validateField(f);
    });
    el.addEventListener('blur', function () {
      validateField(f);
    });
  });

  function setStatus(kind, html) {
    statusEl.className = 'form-status ' + (kind === 'success' ? 'is-success' : 'is-error');
    statusEl.innerHTML = html;
    statusEl.hidden = false;
    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderSuccess() {
    setStatus(
      'success',
      '<h3>' + escapeHtml(MESSAGES.successTitle) + '</h3>' +
        '<p>' + escapeHtml(MESSAGES.successBody) + '</p>' +
        '<div class="btn-row">' +
        '<a class="btn btn-outline btn-sm" href="' + MESSAGES.waHref + '" rel="noopener noreferrer" target="_blank">' +
        escapeHtml(MESSAGES.whatsappCta) + '</a>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="f-again">' +
        escapeHtml(MESSAGES.again) + '</button>' +
        '</div>'
    );
    var again = document.getElementById('f-again');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        statusEl.hidden = true;
        FIELDS.forEach(function (f) {
          setError(f.name, f.errId, '');
        });
        fieldEl('name').focus();
      });
    }
  }

  function renderFailure(detail) {
    setStatus(
      'error',
      '<h3>' + escapeHtml(MESSAGES.failTitle) + '</h3>' +
        '<p>' + escapeHtml(MESSAGES.failBody) + '</p>' +
        (detail ? '<p><small>' + escapeHtml(detail) + '</small></p>' : '') +
        '<div class="btn-row">' +
        '<a class="btn btn-primary btn-sm" href="' + MESSAGES.mailHref + '">' +
        escapeHtml(MESSAGES.emailCta) + '</a>' +
        '<a class="btn btn-outline btn-sm" href="' + MESSAGES.waHref + '" rel="noopener noreferrer" target="_blank">' +
        escapeHtml(MESSAGES.whatsappCta) + '</a>' +
        '</div>'
    );
  }

  function setLoading(on) {
    submitBtn.disabled = on;
    submitBtn.classList.toggle('is-loading', on);
    btnLabel.textContent = on ? MESSAGES.submitting : submitBtn.getAttribute('data-label');
    form.setAttribute('aria-busy', String(on));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var firstInvalid = null;
    FIELDS.forEach(function (f) {
      if (!validateField(f) && !firstInvalid) firstInvalid = fieldEl(f.name);
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var payload = {
      name: fieldEl('name').value.trim(),
      email: fieldEl('email').value.trim(),
      phone: fieldEl('phone').value.trim(),
      country: fieldEl('country').value.trim(),
      category: fieldEl('category').value,
      city: fieldEl('city').value,
      inquiry: fieldEl('inquiry').value.trim(),
      consent: fieldEl('consent').checked,
      // honeypot — must stay empty
      website: fieldEl('website').value,
      lang: form.getAttribute('data-lang') || 'en',
      sourceUrl: window.location.href,
      // Cloudflare Turnstile token, if the widget is enabled
      turnstileToken: (function () {
        var t = form.querySelector('[name="cf-turnstile-response"]');
        return t ? t.value : '';
      })()
    };

    statusEl.hidden = true;
    setLoading(true);

    fetch(form.getAttribute('data-endpoint') || '/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res
          .json()
          .catch(function () {
            return {};
          })
          .then(function (data) {
            return { ok: res.ok, data: data };
          });
      })
      .then(function (r) {
        setLoading(false);
        if (r.ok && r.data && r.data.ok) {
          renderSuccess();
          form.reset();
        } else {
          renderFailure((r.data && r.data.error) || '');
        }
      })
      .catch(function () {
        setLoading(false);
        renderFailure(ERRORS.network || '');
      });
  });
})();
