/**
 * SinoMedDesk — front-end behaviour
 *  - mobile navigation
 *  - accessible tabs
 *  - hero condition matcher + ?need= fallback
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

  /* ---------------- hospital network directory ---------------- */

  var networkTools = document.querySelector('[data-network-tools]');

  if (networkTools) {
    var cityBlocks = Array.prototype.slice.call(document.querySelectorAll('.network-city'));
    var cityChips = Array.prototype.slice.call(networkTools.querySelectorAll('[data-network-chip]'));
    var citySearch = networkTools.querySelector('[data-network-search]');
    var noResults = document.querySelector('[data-network-noresults]');
    var activeCity = 'all';

    function normalize(s) {
      return String(s || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    cityBlocks.forEach(function (block) {
      block.setAttribute('data-search', normalize(block.textContent));
    });

    function applyNetworkFilter(scrollToCity) {
      var query = normalize(citySearch ? citySearch.value : '');
      var visible = 0;

      cityBlocks.forEach(function (block) {
        var cityOk = activeCity === 'all' || block.getAttribute('data-city') === activeCity;
        var textOk = !query || block.getAttribute('data-search').indexOf(query) !== -1;
        var show = cityOk && textOk;
        block.hidden = !show;
        if (show) visible++;
      });

      if (noResults) noResults.hidden = visible !== 0;

      if (scrollToCity && activeCity !== 'all') {
        var first = cityBlocks.filter(function (b) {
          return !b.hidden;
        })[0];
        if (first && first.scrollIntoView) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    cityChips.forEach(function (chip) {
      chip.addEventListener('click', function (e) {
        e.preventDefault();
        activeCity = chip.getAttribute('data-network-chip');
        cityChips.forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        applyNetworkFilter(true);
      });
    });

    if (citySearch) {
      citySearch.addEventListener('input', function () {
        applyNetworkFilter(false);
      });
    }
  }

  /* ---------------- gateway city filters ---------------- */

  var hubTools = document.querySelector('[data-hub-tools]');

  if (hubTools) {
    var hubCards = Array.prototype.slice.call(document.querySelectorAll('[data-hub-card]'));
    var hubGroups = Array.prototype.slice.call(document.querySelectorAll('[data-tier-group]'));
    var kindBtns = Array.prototype.slice.call(hubTools.querySelectorAll('[data-hub-kind]'));
    var specBtns = Array.prototype.slice.call(hubTools.querySelectorAll('[data-hub-specialty]'));
    var hubSearch = hubTools.querySelector('[data-hub-search]');
    var hubNoResults = document.querySelector('[data-hub-noresults]');
    var hubReset = document.querySelector('[data-hub-reset]');
    var activeKind = 'all';
    var activeSpec = 'all';
    var hubQuery = '';

    // Accent-folded lowercase so "Chengdu" and "Chengdú" (or "Nanjing" /
    // "Nankín") find the same card.
    var foldHub = function (str) {
      return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    };

    var applyHubFilter = function () {
      var visible = 0;
      var q = foldHub(hubQuery.trim());

      hubCards.forEach(function (card) {
        var kindOk = activeKind === 'all' || card.getAttribute('data-kind') === activeKind;
        var specs = (card.getAttribute('data-specialties') || '').split(' ');
        var specOk = activeSpec === 'all' || specs.indexOf(activeSpec) !== -1;
        var haystack = foldHub(card.getAttribute('data-search'));
        var queryOk = !q || haystack.indexOf(q) !== -1;
        var show = kindOk && specOk && queryOk;
        card.hidden = !show;
        if (show) visible++;
      });

      hubGroups.forEach(function (group) {
        var any = Array.prototype.slice
          .call(group.querySelectorAll('[data-hub-card]'))
          .some(function (c) {
            return !c.hidden;
          });
        group.hidden = !any;
      });

      if (hubNoResults) hubNoResults.hidden = visible !== 0;
    };

    var setHubChips = function (btns, attr, value) {
      btns.forEach(function (b) {
        var on = b.getAttribute(attr) === value;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    };

    var bindHubChips = function (btns, attr, setter) {
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var value = btn.getAttribute(attr);
          setter(value);
          setHubChips(btns, attr, value);
          applyHubFilter();
        });
      });
    };

    bindHubChips(kindBtns, 'data-hub-kind', function (v) {
      activeKind = v;
    });
    bindHubChips(specBtns, 'data-hub-specialty', function (v) {
      activeSpec = v;
    });

    if (hubSearch) {
      hubSearch.addEventListener('input', function () {
        hubQuery = hubSearch.value || '';
        applyHubFilter();
      });
    }

    var resetHubFilters = function () {
      activeKind = 'all';
      activeSpec = 'all';
      hubQuery = '';
      if (hubSearch) hubSearch.value = '';
      setHubChips(kindBtns, 'data-hub-kind', 'all');
      setHubChips(specBtns, 'data-hub-specialty', 'all');
      applyHubFilter();
    };

    if (hubReset) {
      hubReset.addEventListener('click', resetHubFilters);
    }

    // Deep link from /treatments/ ("compare cities and hospitals for this
    // specialty"): /cities/?specialty=oncology preselects the specialty chip.
    var hubParams = new URLSearchParams(window.location.search);
    var presetSpec = hubParams.get('specialty');
    if (presetSpec) {
      var specKnown = specBtns.some(function (b) {
        return b.getAttribute('data-hub-specialty') === presetSpec;
      });
      if (specKnown && presetSpec !== 'all') {
        activeSpec = presetSpec;
        setHubChips(specBtns, 'data-hub-specialty', presetSpec);
      }
    }
    // Legacy ?city=<id> links narrow the list to that city.
    var presetCity = hubParams.get('city');
    if (presetCity) {
      var cityCard = hubCards.filter(function (c) {
        return c.getAttribute('data-city') === presetCity;
      })[0];
      hubQuery = presetCity;
      if (hubSearch) {
        var nameEl = cityCard && cityCard.querySelector('.hub-city-name');
        hubSearch.value = nameEl ? nameEl.childNodes[0].textContent.trim() : presetCity;
      }
    }

    applyHubFilter();
  }

  /* ---------------- guides hub: search + stage filter ---------------- */

  var guideTools = document.querySelector('[data-guide-tools]');

  if (guideTools) {
    var guideCards = Array.prototype.slice.call(document.querySelectorAll('[data-guide-card]'));
    var guideGroups = Array.prototype.slice.call(document.querySelectorAll('[data-guide-group]'));
    var guideChips = Array.prototype.slice.call(guideTools.querySelectorAll('[data-guide-filter]'));
    var guideInput = guideTools.querySelector('[data-guide-search]');
    var guideNoResults = Array.prototype.slice.call(document.querySelectorAll('[data-guide-noresults]'));
    var guideFeatured = document.getElementById('featured-guides');
    var guideDirectory = document.getElementById('guides-directory');
    var activeGuideCat = 'all';

    var applyGuideFilter = function () {
      var term = ((guideInput && guideInput.value) || '').trim().toLowerCase();
      var visible = 0;

      guideCards.forEach(function (card) {
        var catOk = activeGuideCat === 'all' || card.getAttribute('data-category') === activeGuideCat;
        var text = card.getAttribute('data-search') || '';
        var termOk = !term || text.indexOf(term) !== -1;
        var show = catOk && termOk;
        card.hidden = !show;
        if (show) visible++;
      });

      guideGroups.forEach(function (group) {
        var any = Array.prototype.slice
          .call(group.querySelectorAll('[data-guide-card]'))
          .some(function (c) {
            return !c.hidden;
          });
        group.hidden = !any;
      });

      // The Clinical Updates / Case Notes chips swap the stage directory for
      // their own sub-column block.
      var subColumn = activeGuideCat === 'updates' || activeGuideCat === 'cases' ? activeGuideCat : null;
      if (guideFeatured) guideFeatured.hidden = activeGuideCat !== 'all';
      if (guideDirectory) guideDirectory.hidden = !!subColumn;

      guideNoResults.forEach(function (n) {
        var kind = n.getAttribute('data-guide-noresults');
        if (kind === 'updates' || kind === 'cases') {
          n.hidden = !(subColumn === kind && visible === 0);
        } else {
          n.hidden = !!subColumn || visible !== 0;
        }
      });
    };

    guideChips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGuideCat = btn.getAttribute('data-guide-filter');
        guideChips.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        applyGuideFilter();
      });
    });

    if (guideInput) guideInput.addEventListener('input', applyGuideFilter);
  }

  /* ---------------- clinical updates list: search + topic filter ---------------- */

  var updateTools = document.querySelector('[data-updates-tools]');

  if (updateTools) {
    var updateCards = Array.prototype.slice.call(document.querySelectorAll('[data-update-card]'));
    var updateChips = Array.prototype.slice.call(updateTools.querySelectorAll('[data-update-filter]'));
    var updateInput = updateTools.querySelector('[data-update-search]');
    var updateNoResults = document.querySelector('[data-update-noresults]');
    var activeUpdateTopic = 'all';

    var applyUpdateFilter = function () {
      var term = ((updateInput && updateInput.value) || '').trim().toLowerCase();
      var visible = 0;

      updateCards.forEach(function (card) {
        var topicOk = activeUpdateTopic === 'all' || card.getAttribute('data-vertical') === activeUpdateTopic;
        var text = card.getAttribute('data-search') || '';
        var termOk = !term || text.indexOf(term) !== -1;
        var show = topicOk && termOk;
        card.hidden = !show;
        if (show) visible++;
      });

      if (updateNoResults) updateNoResults.hidden = visible !== 0;
    };

    updateChips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeUpdateTopic = btn.getAttribute('data-update-filter');
        updateChips.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        applyUpdateFilter();
      });
    });

    if (updateInput) updateInput.addEventListener('input', applyUpdateFilter);
  }

  /* ---------------- case notes list: search + specialty + city filter ---------------- */

  var caseTools = document.querySelector('[data-cases-tools]');

  if (caseTools) {
    var caseCards = Array.prototype.slice.call(document.querySelectorAll('[data-case-card]'));
    var caseSpecChips = Array.prototype.slice.call(caseTools.querySelectorAll('[data-case-specialty]'));
    var caseCityChips = Array.prototype.slice.call(caseTools.querySelectorAll('[data-case-city]'));
    var caseInput = caseTools.querySelector('[data-case-search]');
    var caseNoResults = document.querySelector('[data-case-noresults]');
    var activeCaseSpec = 'all';
    var activeCaseCity = 'all';

    var syncChipGroup = function (chips, attr, active) {
      chips.forEach(function (b) {
        var on = b.getAttribute(attr) === active;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    };

    var applyCaseFilter = function () {
      var term = ((caseInput && caseInput.value) || '').trim().toLowerCase();
      var visible = 0;

      caseCards.forEach(function (card) {
        var specOk = activeCaseSpec === 'all' || card.getAttribute('data-specialty') === activeCaseSpec;
        var cityOk = activeCaseCity === 'all' || card.getAttribute('data-city') === activeCaseCity;
        var text = card.getAttribute('data-search') || '';
        var termOk = !term || text.indexOf(term) !== -1;
        var show = specOk && cityOk && termOk;
        card.hidden = !show;
        if (show) visible++;
      });

      if (caseNoResults) caseNoResults.hidden = visible !== 0;
    };

    caseSpecChips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCaseSpec = btn.getAttribute('data-case-specialty');
        syncChipGroup(caseSpecChips, 'data-case-specialty', activeCaseSpec);
        applyCaseFilter();
      });
    });

    caseCityChips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCaseCity = btn.getAttribute('data-case-city');
        syncChipGroup(caseCityChips, 'data-case-city', activeCaseCity);
        applyCaseFilter();
      });
    });

    if (caseInput) caseInput.addEventListener('input', applyCaseFilter);
  }

  /* ---------------- guide TOC: collapsed by default on small screens ---------------- */

  var tocDetails = document.querySelectorAll('details[data-toc]');

  if (tocDetails.length && window.matchMedia) {
    var tocMq = window.matchMedia('(max-width: 1024px)');
    var syncToc = function () {
      if (!tocMq.matches) return;
      if (window.location.hash) return;
      Array.prototype.forEach.call(tocDetails, function (d) {
        d.open = false;
      });
    };
    syncToc();
    if (tocMq.addEventListener) tocMq.addEventListener('change', syncToc);
  }

  /* ---------------- TOC scrollspy: highlight the section currently in view ---------------- */

  Array.prototype.forEach.call(tocDetails, function (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var entries = [];

    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      try {
        id = decodeURIComponent(id);
      } catch (e) {
        /* keep raw fragment */
      }
      var section = id ? document.getElementById(id) : null;
      if (section) entries.push({ id: id, link: a, section: section });
    });
    if (!entries.length) return;

    var activeId = null;
    var offset = 140;

    var setActive = function (id) {
      if (id === activeId) return;
      activeId = id;
      entries.forEach(function (en) {
        var on = en.id === id;
        en.link.classList.toggle('is-active', on);
        if (on) en.link.setAttribute('aria-current', 'location');
        else en.link.removeAttribute('aria-current');
      });
    };

    var compute = function () {
      var current = entries[0].id;
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].section.getBoundingClientRect().top - offset <= 0) current = entries[i].id;
      }
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = entries[entries.length - 1].id;
      }
      setActive(current);
    };

    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        compute();
      });
    };

    links.forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('href').slice(1);
        try {
          id = decodeURIComponent(id);
        } catch (e) {
          /* keep raw fragment */
        }
        if (document.getElementById(id)) setActive(id);
      });
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', onScroll);
    compute();
  });

  /* ---------------- hero need matcher (front-end only) ---------------- */

  Array.prototype.forEach.call(document.querySelectorAll('[data-hero-matcher]'), function (mf) {
    mf.addEventListener('submit', function (e) {
      var sel = mf.querySelector('select[name="need"]');
      var val = sel ? sel.value : '';
      if (!val || !/^[a-z-]+$/.test(val)) {
        e.preventDefault();
        if (sel) sel.focus();
        return;
      }
      // Jump straight to the matching card instead of reloading with ?need=…
      e.preventDefault();
      var base = (mf.getAttribute('action') || window.location.pathname).replace(/#.*$/, '');
      window.location.href = base + '#' + val;
    });
  });

  /* ---------------- /treatments/: resolve ?need=<card-id> (no-JS fallback) ---------------- */

  if (window.URLSearchParams && !window.location.hash) {
    var needId = new URLSearchParams(window.location.search).get('need');
    if (needId && /^[a-z-]+$/.test(needId)) {
      var needCard = document.getElementById(needId);
      if (needCard) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + '#' + needId);
        }
        needCard.scrollIntoView();
      }
    }
  }

  /* ---------------- preselect city from ?city= ---------------- */

  var citySelect = document.getElementById('f-city');
  if (citySelect && window.URLSearchParams) {
    var wantedCity = new URLSearchParams(window.location.search).get('city');
    if (wantedCity && /^[a-z]+$/.test(wantedCity)) {
      var wantedOpt = citySelect.querySelector('option[data-city-id="' + wantedCity + '"]');
      if (wantedOpt) citySelect.value = wantedOpt.value;
    }
  }

  /* ---------------- preselect treatment category from ?category= ---------------- */

  var categorySelect = document.getElementById('f-category');
  if (categorySelect && window.URLSearchParams) {
    var wantedCategory = new URLSearchParams(window.location.search).get('category');
    if (wantedCategory && /^[a-z]+$/.test(wantedCategory)) {
      var wantedCatOpt = categorySelect.querySelector(
        'option[data-category-id="' + wantedCategory + '"]'
      );
      if (wantedCatOpt) categorySelect.value = wantedCatOpt.value;
    }
  }

  /* ---------------- inquiry form ---------------- */

  var form = document.getElementById('inquiry-form');
  if (!form) return;

  /* ---------------- preselect intent from ?intent= ---------------- */

  if (window.URLSearchParams) {
    var wantedIntent = new URLSearchParams(window.location.search).get('intent');
    if (wantedIntent && /^[a-z-]+$/.test(wantedIntent)) {
      var intentRadio = form && form.querySelector('input[name="intent"][value="' + wantedIntent + '"]');
      if (intentRadio) intentRadio.checked = true;
    }
  }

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
    mailHref: form.getAttribute('data-mail-href') || '#',
    sensitiveWarning: form.getAttribute('data-msg-sensitive') || '',
    consentVersion: form.getAttribute('data-consent-version') || ''
  };

  var ERRORS = {};
  try {
    ERRORS = JSON.parse(form.getAttribute('data-errors') || '{}');
  } catch (e) {
    ERRORS = {};
  }

  var consentBox = fieldEl('consent');
  var consentNote = form.querySelector('[data-consent-gate-note]');
  var warningEl = document.getElementById('w-inquiry');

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
      case 'phone': {
        var digits = v.replace(/[\s\-().]/g, '');
        if (!/^\+?\d{7,15}$/.test(digits)) msg = ERRORS.phone;
        break;
      }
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

  /* Consent gate: the checkbox is never pre-ticked. The submit button is not
     natively disabled (that would prevent showing an inline explanation), but
     submission is always blocked and the gate note is shown next to the box. */
  function syncConsentGate() {
    var accepted = !!(consentBox && consentBox.checked);
    submitBtn.setAttribute('aria-disabled', String(!accepted));
    submitBtn.classList.toggle('is-gated', !accepted);
    if (consentNote) consentNote.classList.toggle('is-urgent', !accepted);
  }
  if (consentBox) {
    consentBox.addEventListener('change', function () {
      syncConsentGate();
      if (consentBox.checked) setError('consent', 'e-consent', '');
    });
    syncConsentGate();
  }

  /* Friendly, non-blocking warning for疑似 full ID / document numbers. */
  var inquiryEl = fieldEl('inquiry');
  if (inquiryEl && warningEl && MESSAGES.sensitiveWarning) {
    inquiryEl.addEventListener('input', function () {
      var t = inquiryEl.value || '';
      var looksSensitive = /\d{13,}/.test(t.replace(/[\s\-]/g, '')) || /(身份证号|护照号|证件号|ID number|passport number|número de pasaporte|documento de identidad)\s*[:：]?\s*[A-Za-z0-9]{6,}/i.test(t);
      warningEl.textContent = looksSensitive ? MESSAGES.sensitiveWarning : '';
      warningEl.hidden = !looksSensitive;
    });
  }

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
      syncConsentGate();
      if (consentNote) consentNote.classList.add('is-urgent');
      if (typeof firstInvalid.scrollIntoView === 'function') {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      firstInvalid.focus({ preventScroll: true });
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
      // Consent audit trail (additive: the /api/inquiry contract is unchanged).
      consent_accepted: fieldEl('consent').checked === true,
      consent_version: MESSAGES.consentVersion,
      consent_timestamp: new Date().toISOString(),
      locale: form.getAttribute('data-lang') || 'en',
      // Optional travel details, transparently forwarded when provided.
      passport_country: (fieldEl('passport_country') && fieldEl('passport_country').value.trim()) || '',
      stay_window: (fieldEl('stay_window') && fieldEl('stay_window').value.trim()) || '',
      family_companion: (fieldEl('family_companion') && fieldEl('family_companion').value.trim()) || '',
      // Optional stage-of-intent radio group (additive; defaults to free-triage).
      intent: (function () {
        var r = form.querySelector('input[name="intent"]:checked');
        return r ? r.value : 'free-triage';
      })(),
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
