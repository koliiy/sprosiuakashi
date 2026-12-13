/* Unified Navigation, Progress Bar, Active Nav, Lightbox, Copy Helper, Cookie Banner & Article TOC */
(function () {
  var nav = document.getElementById('site-nav');
  var burger = document.getElementById('nav-burger');
  var drawer = document.getElementById('nav-mobile-drawer');
  var progress = document.getElementById('reading-progress');

  // Visually hidden live region for screen-reader feedback
  var liveRegion = document.getElementById('akashi-live-status');
  if (!liveRegion && document.body) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'akashi-live-status';
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
  }
  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    setTimeout(function () {
      liveRegion.textContent = msg;
    }, 30);
  }

  // Scroll Progress & Nav Scrolled State (rAF-throttled, cached docHeight)
  var cachedDocHeight = 0;
  function updateDocHeight() {
    cachedDocHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  function renderScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) {
      if (y > 24) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
    if (progress) {
      if (cachedDocHeight <= 0) updateDocHeight();
      var pct = cachedDocHeight > 0 ? Math.min(100, Math.max(0, (y / cachedDocHeight) * 100)) : 0;
      progress.style.width = pct.toFixed(1) + '%';
    }
  }
  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      scrollTicking = false;
      renderScroll();
    });
  }
  updateDocHeight();
  window.addEventListener('resize', updateDocHeight, { passive: true });
  window.addEventListener('load', updateDocHeight, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  renderScroll();

  // Mobile Drawer with Escape, Focus Trap & Resize Sync
  function getFocusable(container) {
    if (!container) return [];
    return Array.prototype.slice.call(
      container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return !el.hasAttribute('disabled') && el.offsetParent !== null;
    });
  }

  function setDrawerOpen(open, restoreFocus) {
    if (!burger || !drawer) return;
    drawer.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('drawer-open', open);

    if (open) {
      var links = getFocusable(drawer);
      if (links.length) {
        setTimeout(function () {
          links[0].focus();
        }, 20);
      }
    } else if (restoreFocus) {
      burger.focus();
    }
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      setDrawerOpen(!drawer.classList.contains('open'), true);
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setDrawerOpen(false, false);
      });
    });

    var desktopMq = window.matchMedia('(min-width: 981px)');
    function handleDesktopChange(e) {
      if (e.matches && drawer.classList.contains('open')) {
        setDrawerOpen(false, false);
      }
    }
    if (typeof desktopMq.addEventListener === 'function') {
      desktopMq.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopMq.addListener === 'function') {
      desktopMq.addListener(handleDesktopChange);
    }
  }

  // Active Navigation Indicator for Internal Pages
  var path = window.location.pathname.split('/').pop() || '';
  var matchedNav = false;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    var hrefPath = href.replace(/^\//, '').split('#')[0];
    if (path && hrefPath && hrefPath === path) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
      matchedNav = true;
    }
  });
  if (!matchedNav && path && path !== 'index.html' && path !== '404.html' && path !== 'policy.html') {
    var kbLink = document.querySelector('.nav-links a[href*="#articles"]');
    if (kbLink) {
      kbLink.classList.add('active');
    }
  }

  // Automatic Table of Contents for Articles
  var article = document.querySelector('article.page-wrap');
  if (article && !document.getElementById('article-toc')) {
    var headings = Array.prototype.slice.call(article.querySelectorAll('h2')).filter(function (h) {
      return !h.closest('.cta-block') && !h.closest('.quiz-card') && !h.closest('.calc-dob-card') && !h.closest('.related');
    });
    if (headings.length >= 3) {
      var toc = document.createElement('nav');
      toc.className = 'article-toc';
      toc.id = 'article-toc';
      toc.setAttribute('aria-label', 'Содержание статьи');

      var title = document.createElement('div');
      title.className = 'article-toc-title';
      title.textContent = 'Содержание статьи';
      toc.appendChild(title);

      var list = document.createElement('ol');
      list.className = 'article-toc-list';

      headings.forEach(function (h, idx) {
        if (!h.id) {
          var n = idx + 1;
          var candidate = 'section-' + n;
          while (document.getElementById(candidate)) {
            n += 1;
            candidate = 'section-' + n;
          }
          h.id = candidate;
        }
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent.replace(/^\s+|\s+$/g, '');
        li.appendChild(a);
        list.appendChild(li);
      });

      toc.appendChild(list);
      var firstH2 = headings[0];
      firstH2.parentNode.insertBefore(toc, firstH2);
      updateDocHeight();
    }
  }

  // Click-to-Zoom Lightbox for Telegram Review Screenshots (with Focus Trap & Restoration)
  var lbOverlay = document.getElementById('lightbox-overlay');
  var lbImg = document.getElementById('lightbox-img');
  var lbCaption = document.getElementById('lightbox-caption');
  var lbClose = document.getElementById('lightbox-close');
  var lastFocusedEl = null;

  function closeLightbox() {
    if (!lbOverlay) return;
    lbOverlay.classList.remove('open');
    lbOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  document.querySelectorAll('.tg-review-img img, .tg-review-card img').forEach(function (img) {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    function openImg() {
      if (!lbOverlay || !lbImg) return;
      lastFocusedEl = document.activeElement;
      lbImg.removeAttribute('width');
      lbImg.removeAttribute('height');
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.getAttribute('alt') || 'Скриншот отзыва из Telegram';
      var card = img.closest('.tg-review-card');
      var author = card ? (card.querySelector('.tg-review-author') || card.querySelector('.tg-review-title')) : null;
      if (lbCaption) lbCaption.textContent = author ? author.textContent : (img.getAttribute('alt') || '');
      lbOverlay.classList.add('open');
      lbOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }
    img.addEventListener('click', openImg);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openImg();
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbOverlay) {
    lbOverlay.addEventListener('click', function (e) {
      if (e.target === lbOverlay) closeLightbox();
    });
  }

  // Global keyboard handlers for Lightbox & Mobile Drawer (Escape + Focus Trap)
  document.addEventListener('keydown', function (e) {
    var lbOpen = lbOverlay && lbOverlay.classList.contains('open');
    var drawerOpen = drawer && drawer.classList.contains('open');

    if (e.key === 'Escape') {
      if (lbOpen) {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (drawerOpen) {
        e.preventDefault();
        setDrawerOpen(false, true);
        return;
      }
    }

    if (e.key === 'Tab') {
      if (lbOpen) {
        var lbFocusables = getFocusable(lbOverlay);
        if (!lbFocusables.length) return;
        var first = lbFocusables[0];
        var last = lbFocusables[lbFocusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !lbOverlay.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !lbOverlay.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      } else if (drawerOpen) {
        var drawerLinks = getFocusable(drawer);
        var focusOrder = burger ? [burger].concat(drawerLinks) : drawerLinks;
        if (!focusOrder.length) return;
        var dFirst = focusOrder[0];
        var dLast = focusOrder[focusOrder.length - 1];
        var idx = focusOrder.indexOf(document.activeElement);
        if (idx === -1) {
          e.preventDefault();
          dFirst.focus();
        } else if (e.shiftKey && document.activeElement === dFirst) {
          e.preventDefault();
          dLast.focus();
        } else if (!e.shiftKey && document.activeElement === dLast) {
          e.preventDefault();
          dFirst.focus();
        }
      }
    }
  });

  function copyTextWithFallback(text, onSuccess, onFail) {
    function legacyCopy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return !!ok;
      } catch (err) {
        return false;
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
        if (legacyCopy()) {
          onSuccess();
        } else {
          onFail();
        }
      });
    } else if (legacyCopy()) {
      onSuccess();
    } else {
      onFail();
    }
  }
  window.akashiCopyText = copyTextWithFallback;
  window.akashiAnnounce = announce;

  // Backup Copy Button for @sprosiuakashi
  document.querySelectorAll('[data-copy-tg]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var handle = btn.getAttribute('data-copy-tg') || '@sprosiuakashi';
      var span = btn.querySelector('span');
      var orig = span ? (span.getAttribute('data-orig') || span.textContent) : '';
      if (span && !span.getAttribute('data-orig')) span.setAttribute('data-orig', orig);
      if (btn._copyTimer) clearTimeout(btn._copyTimer);
      function done() {
        btn.classList.add('copied');
        if (span) span.textContent = '✓ Ник @sprosiuakashi скопирован в буфер обмена';
        announce('Ник @sprosiuakashi скопирован в буфер обмена');
        btn._copyTimer = setTimeout(function () {
          btn.classList.remove('copied');
          if (span) span.textContent = orig;
        }, 3200);
      }
      function fail() {
        btn.classList.remove('copied');
        if (span) span.textContent = 'Скопируйте вручную: ' + handle;
        announce('Не удалось скопировать автоматически. Скопируйте вручную: ' + handle);
        btn._copyTimer = setTimeout(function () {
          if (span) span.textContent = orig;
        }, 4000);
      }
      copyTextWithFallback(handle, done, fail);
    });
  });

  // Prayer / Text Block Copy Buttons ([data-copy-target])
  document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;
      if (!btn.getAttribute('data-orig')) {
        btn.setAttribute('data-orig', btn.innerHTML);
      }
      var origHtml = btn.getAttribute('data-orig');
      if (btn._copyTimer) clearTimeout(btn._copyTimer);
      var text = (targetEl.innerText || targetEl.textContent || '').trim();

      function done() {
        btn.classList.add('copied');
        btn.innerHTML = '<span>✓ Текст скопирован!</span>';
        announce('Текст молитвы скопирован в буфер обмена');
        btn._copyTimer = setTimeout(function () {
          btn.classList.remove('copied');
          btn.innerHTML = origHtml;
        }, 2200);
      }
      function fail() {
        btn.classList.remove('copied');
        btn.innerHTML = '<span>Выделите текст выше и нажмите Ctrl+C</span>';
        announce('Выделите текст молитвы вручную и скопируйте');
        btn._copyTimer = setTimeout(function () {
          btn.innerHTML = origHtml;
        }, 3500);
      }
      copyTextWithFallback(text, done, fail);
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        var b = i.querySelector('.faq-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Share URL Copy & Micro-Conversion Tracking
  document.querySelectorAll('[data-copy-url]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-copy-url') || window.location.href;
      var span = btn.querySelector('span');
      var orig = span ? (span.getAttribute('data-orig') || span.textContent) : '';
      if (span && !span.getAttribute('data-orig')) span.setAttribute('data-orig', orig);
      if (btn._copyTimer) clearTimeout(btn._copyTimer);
      function done() {
        btn.classList.add('copied');
        if (span) span.textContent = '✓ Ссылка скопирована';
        announce('Ссылка на статью скопирована');
        btn._copyTimer = setTimeout(function () {
          btn.classList.remove('copied');
          if (span) span.textContent = orig;
        }, 3000);
      }
      function fail() {
        btn.classList.remove('copied');
        if (span) span.textContent = 'Скопируйте адрес из строки браузера';
        announce('Скопируйте адрес статьи из строки браузера');
        btn._copyTimer = setTimeout(function () {
          if (span) span.textContent = orig;
        }, 3500);
      }
      copyTextWithFallback(url, done, fail);
    });
  });

  // Cookie Consent State & Analytics Opt-Out
  var analyticsDisabled = false;
  function applyAnalyticsPreference(choice) {
    if (choice === 'declined') {
      analyticsDisabled = true;
      window['ga-disable-G-16QP49BT7J'] = true;
      window['disableYaCounter112518581'] = true;
    } else {
      analyticsDisabled = false;
      window['ga-disable-G-16QP49BT7J'] = false;
      window['disableYaCounter112518581'] = false;
    }
  }

  function trackGoal(goalName, extraParams) {
    if (analyticsDisabled) return;
    var params = Object.assign({ path: window.location.pathname }, extraParams || {});
    if (typeof gtag === 'function') {
      gtag('event', goalName === 'lead' ? 'generate_lead' : goalName, Object.assign({
        'event_category': 'conversion',
        'event_label': params.cta_location || window.location.pathname,
        'transport_type': 'beacon'
      }, extraParams || {}));
    }
    if (typeof ym === 'function') {
      ym(112518581, 'reachGoal', goalName, params);
    }
  }
  window.akashiTrackGoal = trackGoal;

  function getCtaLocation(link) {
    if (link.closest('#nav-mobile-drawer')) return 'mobile_drawer';
    if (link.closest('#site-nav')) return 'nav';
    if (link.closest('.mobile-sticky-cta')) return 'mobile_sticky';
    if (link.closest('.hero')) return 'hero';
    if (link.closest('#calculator, #dob-calculator')) return 'calculator';
    if (link.closest('#home-diagnostic-quiz, #diagnostic-quiz')) return 'quiz';
    if (link.closest('#formats')) return 'formats';
    if (link.closest('#faq, .faq-block')) return 'faq';
    if (link.closest('#contact')) return 'final_cta';
    if (link.closest('.cta-block')) return 'article_cta';
    if (link.closest('.site-footer')) return 'footer';
    return 'article_inline';
  }

  document.addEventListener('click', function (e) {
    var tgLink = e.target.closest('a[href*="t.me/sprosiuakashi"]');
    if (tgLink) {
      var ctaLocation = getCtaLocation(tgLink);
      trackGoal('lead', { cta_location: ctaLocation });
      trackGoal('lead_' + ctaLocation, { cta_location: ctaLocation });
    } else if (e.target.closest('[data-copy-tg]')) {
      trackGoal('copy_tg_handle');
    } else if (e.target.closest('.btn-share-tg') || e.target.closest('[data-copy-url]')) {
      trackGoal('share_article');
    } else if (e.target.closest('.quiz-opt-btn[data-step="3"], #quiz-step-3 .quiz-opt')) {
      trackGoal('quiz_complete');
    }
  });

  // Cookie Consent Banner
  var cookieBanner = document.getElementById('cookie-banner');
  var cookieAccept = document.getElementById('cookie-accept-btn');
  var cookieDecline = document.getElementById('cookie-decline-btn');
  try {
    var savedConsent = localStorage.getItem('akashi_cookie_accepted');
    if (savedConsent) {
      applyAnalyticsPreference(savedConsent);
    } else if (cookieBanner) {
      setTimeout(function () {
        cookieBanner.classList.add('visible');
      }, 900);
    }
    if (cookieAccept && cookieBanner) {
      cookieAccept.addEventListener('click', function () {
        localStorage.setItem('akashi_cookie_accepted', 'accepted');
        applyAnalyticsPreference('accepted');
        cookieBanner.classList.remove('visible');
      });
    }
    if (cookieDecline && cookieBanner) {
      cookieDecline.addEventListener('click', function () {
        localStorage.setItem('akashi_cookie_accepted', 'declined');
        applyAnalyticsPreference('declined');
        cookieBanner.classList.remove('visible');
      });
    }
  } catch (err) {}
})();
