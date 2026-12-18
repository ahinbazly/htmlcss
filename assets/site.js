/* SubX Player — Shared Site Interactions (Zero-Dependency Vanilla JS)
   Handles: scroll-aware header, progressive reveal, focus-trapped mobile drawer,
   QR popover, Lite YouTube facade, 3-state Practice Stage, and legal TOC spy. */
(function () {
  'use strict';

  var docEl = document.documentElement;

  /* 1. Scroll-Aware Sticky Header */
  var header = document.querySelector('.site-header');
  if (header) {
    var syncHeader = function () {
      header.setAttribute('data-scrolled', window.scrollY > 12 ? 'true' : 'false');
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* 2. Progressive-Enhancement Scroll Reveal
     Hidden state is CSS-only after data-motion="ready". Honors prefers-reduced-motion
     so content renders immediately with zero motion when requested. */
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (revealNodes.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    var REVEAL_OFFSET_PX = 80;
    var STAGGER_STEP_MS = 50;

    var groups = document.querySelectorAll('.reveal-stagger');
    groups.forEach(function (group) {
      var children = Array.prototype.slice.call(group.querySelectorAll('.reveal'));
      children.forEach(function (el, idx) {
        var step = Math.min(idx, 3);
        el.style.setProperty('--reveal-delay', step * STAGGER_STEP_MS + 'ms');
      });
    });

    var pendingReveal = [];
    var motionPrimed = false;

    var revealNow = function (node) {
      node.classList.add('is-visible');
    };

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (!motionPrimed) {
            pendingReveal.push(entry.target);
          } else {
            revealNow(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -' + REVEAL_OFFSET_PX + 'px 0px', threshold: 0 }
    );

    docEl.setAttribute('data-motion', 'ready');

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        motionPrimed = true;
        pendingReveal.forEach(revealNow);
        pendingReveal.length = 0;
      });
    });
  }

  /* 3. Accessible Mobile Navigation Drawer (Escape + Focus Trap) */
  var navToggle = document.querySelector('.nav-toggle');
  var navDrawer = document.getElementById('mobile-nav');

  if (navToggle && navDrawer) {
    var getDrawerFocusables = function () {
      var items = Array.prototype.slice.call(
        navDrawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      return [navToggle].concat(items);
    };

    var setDrawerOpen = function (open, restoreFocus) {
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      navDrawer.hidden = !open;
      if (open) {
        var firstLink = navDrawer.querySelector('a[href]');
        if (firstLink) firstLink.focus();
      } else if (restoreFocus) {
        navToggle.focus();
      }
    };

    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen, false);
    });

    navDrawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        setDrawerOpen(false, false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (navDrawer.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setDrawerOpen(false, true);
        return;
      }
      if (e.key === 'Tab') {
        var focusables = getDrawerFocusables();
        if (focusables.length < 2) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener('click', function (e) {
      if (navDrawer.hidden) return;
      if (!navDrawer.contains(e.target) && !navToggle.contains(e.target)) {
        setDrawerOpen(false, false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900 && !navDrawer.hidden) {
        setDrawerOpen(false, false);
      }
    });
  }

  /* 4. Desktop QR Popover */
  var qrToggle = document.getElementById('qr-toggle');
  var qrPopover = document.getElementById('qr-popover');

  if (qrToggle && qrPopover) {
    var closeQr = function (restoreFocus) {
      qrToggle.setAttribute('aria-expanded', 'false');
      qrPopover.hidden = true;
      if (restoreFocus) qrToggle.focus();
    };

    qrToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = qrToggle.getAttribute('aria-expanded') === 'true';
      qrToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      qrPopover.hidden = open;
    });

    document.addEventListener('click', function (e) {
      if (!qrPopover.hidden && !qrPopover.contains(e.target) && !qrToggle.contains(e.target)) {
        closeQr(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !qrPopover.hidden) {
        e.preventDefault();
        closeQr(true);
      }
    });
  }

  /* 5. Lite YouTube Video Facade (Zero YouTube JS Until Click) */
  var facade = document.getElementById('yt-facade');
  var facadeBtn = document.getElementById('yt-facade-btn');

  if (facade && facadeBtn) {
    facadeBtn.addEventListener('click', function () {
      var vid = facade.getAttribute('data-video-id');
      if (!vid) return;
      var iframe = document.createElement('iframe');
      iframe.src =
        'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0';
      iframe.title = 'SubX Player — 30-Second Product Demo';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      facade.innerHTML = '';
      facade.appendChild(iframe);
    });
  }

  /* 6. Interactive 3-State Subtitle Practice Stage (Tokyo Train Scene) */
  var stage = document.getElementById('subtitle-demo');
  if (stage) {
    var modeBtns = Array.prototype.slice.call(stage.querySelectorAll('[data-demo-state]'));
    var cueRows = Array.prototype.slice.call(stage.querySelectorAll('.sub-cue-row'));
    var scrubberTime = document.getElementById('scrubber-time');
    var scrubberBadge = document.getElementById('scrubber-badge');
    var scrubberFill = document.getElementById('scrubber-fill');
    var scrubberKnob = document.getElementById('scrubber-knob');
    var exportCard = document.getElementById('demo-export-card');
    var exportTarget = document.getElementById('export-card-target');
    var exportNative = document.getElementById('export-card-native');
    var statusText = document.getElementById('demo-status-text');
    var statusTag = document.getElementById('demo-status-tag');

    var cues = [
      {
        time: '05:48',
        pos: 22,
        target: 'もう少しで次の駅に着くよ。',
        native: 'We’ll reach the next station soon.'
      },
      {
        time: '05:52',
        pos: 50,
        target: '着く頃には止むかな',
        native: 'I wonder if it’ll stop by the time we arrive.'
      },
      {
        time: '05:55',
        pos: 78,
        target: '傘、持ってきたから大丈夫だよ。',
        native: 'It’s okay, I brought an umbrella.'
      }
    ];

    var activeCue = 1;

    var setPlayhead = function (pct, timeStr) {
      if (scrubberFill) scrubberFill.style.width = pct + '%';
      if (scrubberKnob) scrubberKnob.style.left = pct + '%';
      if (scrubberTime) scrubberTime.textContent = timeStr + ' / 12:14';
    };

    var applyStage = function (mode, cueIdx) {
      if (typeof cueIdx === 'number') activeCue = cueIdx;
      var cue = cues[activeCue] || cues[1];

      stage.setAttribute('data-mode', mode);
      modeBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-demo-state') === mode;
        btn.setAttribute('aria-selected', String(active));
        btn.setAttribute('tabindex', active ? '0' : '-1');
      });

      cueRows.forEach(function (row, idx) {
        var isActive = mode !== 'repeat' && idx === activeCue;
        var isLooped = mode === 'repeat' && (idx === 1 || idx === 2);
        row.classList.toggle('is-active', isActive);
        row.classList.toggle('is-looped', isLooped);
      });

      if (mode === 'seek') {
        setPlayhead(cue.pos, cue.time);
        if (scrubberBadge) scrubberBadge.textContent = 'Tap-to-seek · Free';
        if (exportCard) exportCard.hidden = true;
        if (statusText) statusText.textContent = 'Jumped straight to ' + cue.time + ' by tapping the line';
        if (statusTag) statusTag.textContent = 'Free';
      } else if (mode === 'repeat') {
        setPlayhead(50, '05:52');
        if (scrubberBadge) scrubberBadge.textContent = 'A–B loop · Subtitle-Based Navigation';
        if (exportCard) exportCard.hidden = true;
        if (statusText) statusText.textContent = 'Looping 05:52 → 05:58 with Auto Pause, Auto Repeat & Auto Skip for shadowing';
        if (statusTag) statusTag.textContent = 'SubX+';
      } else if (mode === 'export') {
        setPlayhead(cue.pos, cue.time);
        if (scrubberBadge) scrubberBadge.textContent = 'Audio clip ready · 1.4s';
        if (exportTarget) exportTarget.textContent = cue.target;
        if (exportNative) exportNative.textContent = cue.native;
        if (exportCard) exportCard.hidden = false;
        if (statusText) statusText.textContent = 'Bilingual line and trimmed audio ready for spaced repetition';
        if (statusTag) statusTag.textContent = 'AnkiDroid · Share Sheet';
      }
    };

    modeBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        applyStage(btn.getAttribute('data-demo-state'));
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var nextIdx = e.key === 'ArrowRight' ? (idx + 1) % modeBtns.length : (idx - 1 + modeBtns.length) % modeBtns.length;
        modeBtns[nextIdx].focus();
        applyStage(modeBtns[nextIdx].getAttribute('data-demo-state'));
      });
    });

    cueRows.forEach(function (row, idx) {
      row.addEventListener('click', function () {
        var currentMode = stage.getAttribute('data-mode') || 'seek';
        applyStage(currentMode === 'export' ? 'export' : 'seek', idx);
      });
    });

    applyStage('seek', 1);
  }

  /* 7. Legal Page TOC Scrollspy */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.legal-toc-list a'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );

    tocLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section) tocObserver.observe(section);
    });
  }
})();
