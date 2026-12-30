/* ==========================================================================
   ROX LAVA — app.js
   Interactions only. No layout numbers here: every position lives in
   index.html as inline --x / --y / --w / --h design-pixel variables.
   ========================================================================== */

(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 首页 Vision 轮播右侧文案（与 8 张图一一对应；文案可按设计稿替换） */
  var VISION_COPY = [
    { title: 'EXPLORE FURTHER', body: 'To create luxury all-terrain SUVs that expand human experience — connecting people with nature, people with each other, and people with the world.' },
    { title: 'DESIGN WITHOUT LIMITS', body: 'Capability and refinement engineered for terrain where the road ends, without compromising comfort or presence.' },
    { title: 'INTO THE WILD', body: 'Spaces and stance built to carry people further, in quiet confidence, whether the trail climbs or the water rises.' },
    { title: 'BUILT FOR ALL TERRAIN', body: 'Water, sand, rock and forest — one composed stance across every surface an all-terrain journey can meet.' },
    { title: 'BEYOND THE WATERLINE', body: 'Freshwater crossings and hidden trails — engineered to keep going where rivers still define the road.' },
    { title: 'URBAN TO OUTBACK', body: 'A composed presence on wet city streets, ready to leave the pavement behind the moment the trail calls.' },
    { title: 'CHASE THE HORIZON', body: 'Dust behind, peaks ahead — long-range comfort and stable poise on open mountain routes.' },
    { title: 'PACK FOR FREEDOM', body: 'Room for boards, gear and people — every weekend adventure packed in and carried further.' }
  ];

  /* 横向标签滚动：点击非末项时露出下一项至少一半；末项滚到最右全部展示 */
  function alignTab(btn) {
    var v = btn.parentElement;
    if (!v) return;
    var arr = $$('button', v);
    var i = arr.indexOf(btn);
    if (i === arr.length - 1) { v.scrollTo({ left: v.scrollWidth - v.clientWidth }); return; }
    var next = arr[i + 1];
    var right = next.offsetLeft + next.offsetWidth / 2;
    var view = v.clientWidth;
    var target = right > view ? right - view : 0;
    v.scrollTo({ left: target });
  }

  /* ----------------------------------------------------------- toast */
  var toastEl = $('#cfgToast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    if (!reduceMotion) {
      toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2800);
    }
  }

  /* ------------------------------------------------------------------ unit */
  function setUnit() {
    var w = Math.max(document.documentElement.clientWidth || 1920, 320);
    document.documentElement.style.setProperty('--u', (w / 1920) + 'px');
  }
  setUnit();
  window.addEventListener('resize', setUnit);
  window.addEventListener('orientationchange', setUnit);

  /* ------------------------------------------------------------------ nav */
  var nav = $('#nav');
  var modelsBtn = $('#modelsBtn');
  var modelsMenu = $('#modelsMenu');
  var langBtn = $('#langBtn');
  var langPanel = $('#langPanel');
  var currentName = 'home';

  function navSolid() {
    var open = (langPanel && langPanel.classList.contains('is-open')) ||
               (modelsMenu && modelsMenu.classList.contains('is-open'));
    var forced = currentName === 'details' || currentName === 'network' || currentName === 'article';
    /* details/network 顶部保持强制白底 */
    var solid = forced;
    if (!solid) {
      var isMobile = (document.documentElement.clientWidth || 0) <= 900;
      if (isMobile) {
        /* 手机端与 PC 不同：只要向下滑动（离开首屏顶部）即切纯白底、图标与 logo 转黑 */
        solid = window.pageYOffset > 0;
      } else {
        var hero = document.querySelector('#' + currentName + ' .hero-media, #' + currentName + ' .detail-hero');
        if (hero) {
          solid = hero.getBoundingClientRect().bottom <= nav.getBoundingClientRect().bottom;
        } else {
          solid = window.pageYOffset >= window.innerHeight;
        }
      }
    }
    nav.classList.toggle('is-solid', solid);
    nav.classList.toggle('is-overlay', !!open && !solid);
    /* 白底导航态下，语言弹窗同步切白底、文字转黑 */
    if (langPanel) langPanel.classList.toggle('is-light', solid);
  }

  function setOverlay() { navSolid(); }

  /* ---------------------------------------------------------------- router */
  var PAGES = ['home', 'models', 'details', 'network', 'article'];
  var sections = {};

  PAGES.forEach(function (n) { sections[n] = document.getElementById(n); });

  function parseHash() {
    var raw = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (PAGES.indexOf(raw) > -1) return { page: raw, anchor: raw };
    if (raw === 'specifications') return { page: 'models', anchor: raw };
    return { page: 'home', anchor: 'home' };  }

  function setPage(name, opts) {
    opts = opts || {};
    if (!sections[name]) name = 'home';
    currentName = name;

    PAGES.forEach(function (n) {
      var el = sections[n];
      if (!el) return;
      if (n === name) { el.hidden = false; } else { el.hidden = true; }
    });

    $$('.nav-link').forEach(function (a) {
      var target = a.getAttribute('data-nav');
      if (target === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (name === 'models') modelsBtn.setAttribute('aria-current', 'page');
    else modelsBtn.removeAttribute('aria-current');

    closeMenu();
    closeLang();

    if (opts.scroll !== false) {
      if (opts.anchor === 'specifications') {
        var spec = document.getElementById('specifications') || document.getElementById('stats');
        var y = spec ? spec.getBoundingClientRect().top + window.pageYOffset : 0;
        window.scrollTo({ top: y, behavior: opts.instant ? 'auto' : 'smooth' });
      } else {
        window.scrollTo(0, 0);
      }
    }

    navSolid();
    if (name === 'models') runStatsOnce();
    document.body.classList.toggle('is-dark-page', name === 'details');
  }

  function route(instant) {
    var p = parseHash();
    setPage(p.page, { anchor: p.anchor, scroll: true, instant: !!instant });
  }

  window.addEventListener('hashchange', function () { route(false); });

  /* links that only change the hash of the current page shouldn't reload */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (h === '#') { e.preventDefault(); return; }
    if (h === '#' + currentName) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  /* --------------------------------------------------------- models menu */
  var menuTimer = null;

  function openMenu() {
    stampOpen();
    clearTimeout(menuTimer);
    modelsMenu.classList.add('is-open');
    modelsBtn.setAttribute('aria-expanded', 'true');
    modelsBtn.classList.add('is-open');
    nav.classList.add('is-menu');
    setOverlay();
  }
  function closeMenu() {
    clearTimeout(menuTimer);
    if (!modelsMenu.classList.contains('is-open')) return;
    modelsMenu.classList.remove('is-open');
    modelsBtn.setAttribute('aria-expanded', 'false');
    modelsBtn.classList.remove('is-open');
    nav.classList.remove('is-menu');
    if (!langPanel.classList.contains('is-open')) setOverlay(false);
  }
  function hoverClose() {
    clearTimeout(menuTimer);
    menuTimer = setTimeout(closeMenu, 180);
  }

  modelsBtn.addEventListener('mouseenter', openMenu);
  modelsBtn.addEventListener('focus', openMenu);
  modelsBtn.addEventListener('mouseleave', hoverClose);
  modelsMenu.addEventListener('mouseenter', function () { clearTimeout(menuTimer); });
  modelsMenu.addEventListener('mouseleave', hoverClose);
  modelsBtn.addEventListener('click', function (e) {
    e.preventDefault();
    closeMenu();
    if (location.hash === '#models') window.scrollTo({ top: 0, behavior: 'smooth' });
    else location.hash = '#models';
  });

  /* --------------------------------------------------------- mobile drawer */
  var navToggle = $('#navToggle');
  var drawer = $('#navDrawer');
  var drawerModelsBtn = $('#drawerModelsBtn');
  var drawerModelsSub = $('#drawerModelsSub');

  function openDrawer() {
    if (!drawer) return;
    closeMenu(); closeLang();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (navToggle) { navToggle.classList.add('is-open'); navToggle.setAttribute('aria-expanded', 'true'); navToggle.setAttribute('aria-label', 'Close menu'); }
    nav.classList.add('is-solid');
    document.body.classList.add('is-locked');
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (navToggle) { navToggle.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); navToggle.setAttribute('aria-label', 'Open menu'); }
    document.body.classList.remove('is-locked');
    nav.classList.remove('is-solid');
    navSolid();
  }
  if (navToggle && drawer) {
    navToggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    $$('[data-drawer-close]', drawer).forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });
    $$('.drawer-link[href], .drawer-card, .drawer-lang__i', drawer).forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(); });
    });
  }
  if (drawerModelsBtn && drawerModelsSub) {
    drawerModelsBtn.addEventListener('click', function () {
      var open = drawerModelsSub.classList.toggle('is-open');
      drawerModelsBtn.setAttribute('aria-expanded', String(open));
    });
  }
  var drawerLangBtn = $('#drawerLangBtn');
  var drawerLang = $('#drawerLang');
  if (drawerLangBtn && drawerLang) {
    drawerLangBtn.addEventListener('click', function () {
      var open = drawerLang.classList.toggle('is-open');
      drawerLangBtn.setAttribute('aria-expanded', String(open));
    });
  }

  /* -------------------------------------------------------- language panel */
  function openLang() {
    stampOpen();
    closeMenu();
    langPanel.classList.add('is-open');
    langBtn.setAttribute('aria-expanded', 'true');
    setOverlay();
  }
  function closeLang() {
    if (!langPanel.classList.contains('is-open')) return;
    langPanel.classList.remove('is-open');
    langBtn.setAttribute('aria-expanded', 'false');
    setOverlay();
  }
  langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (langPanel.classList.contains('is-open')) closeLang(); else openLang();
  });
  /* 菜单 / 语言面板展开后：页面一滚动或任何操作就收起 */
  var menuOpenedAt = 0;
  var menuOpenY = 0;
  function stampOpen() { menuOpenedAt = Date.now(); menuOpenY = window.pageYOffset; }
  function menuOpen() {
    return (langPanel && langPanel.classList.contains('is-open')) ||
           (modelsMenu && modelsMenu.classList.contains('is-open'));
  }
  window.addEventListener('scroll', function () {
    navSolid();
    if (!menuOpen()) return;
    if (Math.abs(window.pageYOffset - menuOpenY) > 6) { closeMenu(); closeLang(); }
  }, { passive: true });
  window.addEventListener('wheel', function () {
    if (menuOpen() && Date.now() - menuOpenedAt > 200) { closeMenu(); closeLang(); }
  }, { passive: true });
  window.addEventListener('touchmove', function () {
    if (menuOpen() && Date.now() - menuOpenedAt > 200) { closeMenu(); closeLang(); }
  }, { passive: true });

  /* ------------------------------------------------------------------ misc */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#nav') && !e.target.closest('#modelsMenu') && !e.target.closest('#langPanel')) {
      closeMenu(); closeLang();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenu(); closeLang(); closeDrawer();
      if (gallery && gallery.classList.contains('is-open')) closeGallery();
    }
  });

  window.addEventListener('scroll', function () {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      navSolid();
      parallax();
    });
  }, { passive: true });

  var scrollTick = false;

  /* --------------------------------------------------------------- reveal */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* -------------------------------------------------------------- parallax */
  var pxEls = $$('[data-parallax]');
  function parallax() {
    if (reduceMotion || !pxEls.length) return;
    var vh = window.innerHeight;
    pxEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var rel = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.setProperty('--py', (rel * -34).toFixed(2) + 'px');
    });
  }
  parallax();

  /* ------------------------------------------------------- stats count-up */
  var statsDone = false;
  function runStatsOnce() {
    if (statsDone) return;
    var wrap = document.getElementById('stats');
    if (!wrap) return;
    var nums = $$('.stats__num', wrap);

    function animate() {
      statsDone = true;
      nums.forEach(function (el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
        if (reduceMotion) { el.textContent = target.toFixed(dec); return; }
        var start = performance.now();
        var dur = 1100;
        function step(t) {
          var p = Math.min(1, (t - start) / dur);
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * e).toFixed(dec);
          if (p < 1) requestAnimationFrame(step);
        }
        el.textContent = (0).toFixed(dec);
        requestAnimationFrame(step);
      });
    }

    if ('IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { animate(); sio.disconnect(); } });
      }, { threshold: 0.4 });
      sio.observe(wrap);
    } else { animate(); }
  }

  /* ------------------------------------------------------------- carousels */
  function initCarousel(root) {
    var name = root.getAttribute('data-carousel');
    var track = $('.carousel__track', root);
    if (!track) return;
    /* 手机端设计卡组走原生横滑（同首页 home-track），不接管 PC 轮播位移/拖拽 */
    if ((document.documentElement.clientWidth || 0) <= 900 && root.classList.contains('design-carousel')) return;
    var slides = $$('.cslide', track);
    var visible = parseInt(root.getAttribute('data-visible') || '1', 10);
    var max = Math.max(0, slides.length - visible);
    var index = Math.max(0, Math.min(max, parseInt(root.getAttribute('data-start') || '0', 10) || 0));
    var ctrl = document.querySelector('[data-controls="' + name + '"]');
    var idxEl = ctrl ? $('[data-car-index]', ctrl) : null;
    var totEl = ctrl ? $('[data-car-total]', ctrl) : null;
    var prevBtn = ctrl ? $('[data-car-prev]', ctrl) : null;
    var nextBtn = ctrl ? $('[data-car-next]', ctrl) : null;
    var dots = document.querySelector('[data-dots="' + name + '"]');
    var aside = document.getElementById('visionAside');
    var asideTitle = $('#visionTitle');
    var asideBody = $('#visionBody');

    if (totEl) totEl.textContent = slides.length;

    function syncDots() {
      if (!dots) return;
      var spans = $$('span', dots);
      if (!spans.length) return;
      var active = spans.length === 1 ? 0 : Math.round(index / max * (spans.length - 1));
      spans.forEach(function (s, i) { s.classList.toggle('is-active', i === active); });
    }

    function updateAside(i) {
      if (!aside || !asideTitle) return;
      var copy = VISION_COPY[i] || VISION_COPY[0];
      asideTitle.textContent = copy.title;
      if (asideBody) asideBody.textContent = copy.body;
      aside.classList.remove('is-in');
      void aside.offsetWidth; /* 强制回流以重播浮出动画 */
      aside.classList.add('is-in');
    }

    function metrics() {
      var cs = getComputedStyle(root);
      var sw = parseFloat(cs.getPropertyValue('--sw')) || 0;
      var gap = parseFloat(cs.getPropertyValue('--gap')) || 0;
      var padR = parseFloat(cs.getPropertyValue('--pad-r')) || 0;
      var u = (document.documentElement.clientWidth || window.innerWidth) / 1920;
      if ((document.documentElement.clientWidth || 0) <= 900) {
        /* mobile: vision 横滑卡宽 315px、间距 12px；其余轮播整宽铺满 */
        if (root.classList.contains('vision-carousel')) {
          sw = 315 / (u || 1);
          gap = 12 / (u || 1);
        } else {
          sw = root.clientWidth / (u || 1);
          gap = 0;
        }
        padR = 0;
      }
      var viewW = root.clientWidth / (u || 1) - padR;
      var total = slides.length * sw + Math.max(0, slides.length - 1) * gap;
      return { sw: sw, gap: gap, step: sw + gap, viewW: viewW, total: total };
    }

    var designDir = 0;
    var prevRoles = [];
    var prevSlots = [];
    function syncDesignRoles() {
      if (!root.classList.contains('design-carousel')) return;
      var L = slides.length;
      var prev = (index - 1 + L) % L;
      var next = (index + 1) % L;
      slides.forEach(function (sl, i) {
        var oldRole = prevRoles[i] || 'hidden';
        var oldSlot = prevSlots[i] || null;
        sl.classList.remove('is-active', 'is-side-l', 'is-side-r', 'is-hidden', 'is-hidden--l', 'is-hidden--r');
        var nowRole, nowSlot = null;
        if (i === index) { sl.classList.add('is-active'); nowRole = 'active'; }
        else if (i === prev) { sl.classList.add('is-side-l'); nowRole = 'side-l'; }
        else if (i === next) { sl.classList.add('is-side-r'); nowRole = 'side-r'; }
        else {
          sl.classList.add('is-hidden');
          nowSlot = designDir < 0 ? 'l' : 'r';
          sl.classList.add(nowSlot === 'l' ? 'is-hidden--l' : 'is-hidden--r');
          nowRole = 'hidden';
        }
        /* 横穿主视区的卡（退到对侧外槽、或从对侧外槽补进侧槽）瞬切淡入淡出；
           同侧外槽↔侧槽、主副槽之间随整排连续横移 */
        var cross = false;
        if (nowRole === 'hidden' && oldRole !== 'hidden') {
          cross = (designDir === 1 && oldRole === 'side-l') || (designDir === -1 && oldRole === 'side-r');
        } else if (oldRole === 'hidden' && nowRole !== 'hidden') {
          cross = (oldSlot === 'r' && nowRole === 'side-l') || (oldSlot === 'l' && nowRole === 'side-r');
        }
        sl.classList.toggle('is-teleport', cross);
        prevRoles[i] = nowRole;
        prevSlots[i] = nowSlot;
      });
      setTimeout(function () { slides.forEach(function (sl) { sl.classList.remove('is-teleport'); }); }, 700);
    }

    function paint() {
      var m = metrics();
      var off = index * m.step;
      /* 末屏位移按“轨道总宽 - 视口宽”收敛，避免最后一张右侧留大片空白 */
      if (m.step > 0 && m.viewW > 0) {
        var maxOff = Math.max(0, m.total - m.viewW);
        if (off > maxOff) off = maxOff;
      }
      if ((document.documentElement.clientWidth || 0) <= 900) {
        root.style.setProperty('--sw', m.sw);
        root.style.setProperty('--gap', m.gap);
      }
      if (root.classList.contains('design-carousel')) {
        /* PC 主副轮播：按角色绝对定位，不做轨道整体平移 */
        syncDesignRoles();
      } else {
        root.style.setProperty('--i', m.step > 0 ? (off / m.step).toFixed(4) : index);
      }
      root.style.setProperty('--drag', 0);
      if (idxEl) idxEl.textContent = index + 1;
      var isLoop = root.classList.contains('design-carousel');
      if (prevBtn) prevBtn.disabled = !isLoop && index <= 0;
      if (nextBtn) nextBtn.disabled = !isLoop && index >= max;
      syncDots();
      if (root.classList.contains('vision-carousel')) updateAside(index);
    }
    function go(n) {
      if (root.classList.contains('design-carousel')) {
        var ni = ((n % slides.length) + slides.length) % slides.length;
        if (ni === (index + 1) % slides.length) designDir = 1;
        else if (ni === (index - 1 + slides.length) % slides.length) designDir = -1;
        else designDir = 0;
        index = ni;
      } else {
        designDir = 0;
        index = Math.max(0, Math.min(max, n));
      }
      paint();
    }
    window.addEventListener('resize', paint);

    if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1); });

    /* drag / swipe — listeners live on the document while dragging so that
       pointer capture and child <img> elements cannot interrupt the gesture */
    var down = false, startX = 0, delta = 0, moved = false, unitPx = 1;

    function onMove(e) {
      if (!down) return;
      delta = e.clientX - startX;
      if (Math.abs(delta) > 6) moved = true;
      root.style.setProperty('--drag', (delta / unitPx).toFixed(2));
    }

    function endDrag() {
      if (!down) return;
      down = false;
      document.removeEventListener('pointermove', onMove, true);
      document.removeEventListener('pointerup', endDrag, true);
      document.removeEventListener('pointercancel', endDrag, true);
      root.classList.remove('is-dragging');
      var threshold = 55;
      if (delta <= -threshold) go(index + 1);
      else if (delta >= threshold) go(index - 1);
      else paint();
      delta = 0;
      setTimeout(function () { moved = false; }, 0);
    }

    root.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true;
      startX = e.clientX;
      delta = 0;
      moved = false;
      unitPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')) || 1;
      root.classList.add('is-dragging');
      document.addEventListener('pointermove', onMove, true);
      document.addEventListener('pointerup', endDrag, true);
      document.addEventListener('pointercancel', endDrag, true);
    });

    /* never let the browser start a native image drag inside the carousel */
    root.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* clicking a card after a drag should not navigate */
    root.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    /* keyboard */
    root.setAttribute('tabindex', '0');
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    paint();
    root.__go = go;
    return root;
  }

  $$('[data-carousel]').forEach(initCarousel);

  /* 横滑卡组：分页点跟随滚动位置（news / vision-cards 等通用） */
  $$('[data-dots-track]').forEach(function (track) {
    var name = track.getAttribute('data-dots-track');
    var dots = $('[data-dots="' + name + '"]');
    if (!dots) return;
    var spans = $$('span', dots);
    function onScroll() {
      var card = track.querySelector('.cslide, .vision-card, .news-card, .model-card') || track.firstElementChild;
      if (!card || !spans.length) return;
      var step = card.offsetWidth + 12;
      var idx = Math.max(0, Math.min(spans.length - 1, Math.round(track.scrollLeft / step)));
      spans.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
    }
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  });

  /* ----------------------------------------------------------- hero slider */
  (function heroSlider() {
    var root = $('[data-hero-slider]');
    if (!root) return;
    var slides = $$('.hero-slide', root);
    var dots = $$('[data-hero-dots] span', root);
    if (slides.length < 2) return;
    var idx = 0, timer = null, delay = 3000;

    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
    }
    function start() {
      stop();
      if (!reduceMotion) timer = setInterval(function () { go(idx + 1); }, delay);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { go(i); start(); });
    });

    /* 手动滑动 / 拖拽：左右滑过阈值即切到相邻张，循环 */
    var startX = 0, deltaX = 0, dragging = false, pointerId = null;
    var THRESHOLD = 60;

    function onDown(e) {
      if (e.target.closest('.hero-dots')) return;
      dragging = true; pointerId = e.pointerId;
      startX = e.clientX; deltaX = 0;
      stop();
      root.classList.add('is-dragging');
      if (root.setPointerCapture) { try { root.setPointerCapture(e.pointerId); } catch (err) {} }
    }
    function onMove(e) {
      if (!dragging || e.pointerId !== pointerId) return;
      deltaX = e.clientX - startX;
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      pointerId = null;
      root.classList.remove('is-dragging');
      if (Math.abs(deltaX) > THRESHOLD) go(idx + (deltaX < 0 ? 1 : -1));
      start();
    }

    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('mouseleave', function () { if (dragging) onUp(); else start(); });
    root.addEventListener('mouseenter', stop);

    start();
  })();

  /* ------------------------------------------------ pre-installation detail carousel */
  function bindDetailScroll(view) {
    if (!view) return;

    function pitch() {
      var first = view.querySelector('.pre-detail__slide');
      var gap = parseFloat(getComputedStyle(view).gap) || 20;
      return first ? first.offsetHeight + gap : view.clientHeight;
    }

    /* 滚轮：右栏内部有空间时拦截滚动；到上/下边界后不拦截，交还给整页滚动 */
    view.addEventListener('wheel', function (e) {
      var atTop = view.scrollTop <= 0;
      var atBottom = view.scrollTop >= view.scrollHeight - view.clientHeight - 1;
      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) return;
      e.preventDefault();
      view.scrollTop += e.deltaY;
    }, { passive: false });

    /* 键盘：按一张步长滚动；到上下边界后原生滚动自然交还给整页 */
    view.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); view.scrollBy({ top: -pitch(), behavior: 'smooth' }); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); view.scrollBy({ top: pitch(), behavior: 'smooth' }); }
    });

    /* 鼠标拖拽滚动；触屏走原生滚动。边界方向不再拦截，交还给整页滚动 */
    var dragging = false, startY = 0, startScroll = 0, moved = false;
    function onMove(e) {
      if (!dragging) return;
      var dy = e.clientY - startY;
      if (Math.abs(dy) > 6) moved = true;
      var atTop = startScroll <= 0;
      var atBottom = startScroll >= view.scrollHeight - view.clientHeight - 1;
      if (dy > 0 && atTop) return;
      if (dy < 0 && atBottom) return;
      view.scrollTop = startScroll - dy;
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      document.removeEventListener('pointermove', onMove, true);
      document.removeEventListener('pointerup', onUp, true);
      document.removeEventListener('pointercancel', onUp, true);
      view.classList.remove('is-dragging');
      setTimeout(function () { moved = false; }, 0);
    }
    view.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; startY = e.clientY; startScroll = view.scrollTop; moved = false;
      view.classList.add('is-dragging');
      document.addEventListener('pointermove', onMove, true);
      document.addEventListener('pointerup', onUp, true);
      document.addEventListener('pointercancel', onUp, true);
    });
    view.addEventListener('dragstart', function (e) { e.preventDefault(); });
    view.addEventListener('selectstart', function (e) { if (moved) e.preventDefault(); });
    view.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  bindDetailScroll(document.getElementById('preDetailViewport'));
  bindDetailScroll(document.getElementById('postDetailViewport'));

  /* MORE button inside design slides → detail modal (bound in detailModal) */

  /* ------------------------------------------------------- LAVA Album masonry */
  (function albumGrid() {
    var grid = document.getElementById('albumGrid');
    if (!grid || !window.ROX) return;
    /* 设计稿 1920：3 列 × 3 行，格宽 522、高 294，列隙 17、行隙 16 */
    var cells = [
      [0, 0, 522, 294], [539, 0, 522, 294], [1078, 0, 522, 294],
      [0, 310, 522, 294], [539, 310, 522, 294], [1078, 310, 522, 294],
      [0, 620, 522, 294], [539, 620, 522, 294], [1078, 620, 522, 294]
    ];
    var items = window.ROX.album.slice(0, cells.length);
    function cell(it, i) {
      var c = cells[i];
      return '<button class="album-cell" type="button" data-gallery-open data-gallery-idx="' + i + '" ' +
        'style="left:calc(' + c[0] + ' * var(--u));top:calc(' + c[1] + ' * var(--u));' +
        'width:calc(' + c[2] + ' * var(--u));height:calc(' + c[3] + ' * var(--u))" ' +
        'aria-label="' + (it.title || 'LAVA gallery image') + '">' +
        '<img src="' + it.img + '" alt="' + (it.title || '') + '">' +
        '<span class="album-fs" aria-hidden="true">' +
          '<svg viewBox="0 0 20 20"><path d="M10 1h9v9M10 19H1v-9" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>' +
        '</span>' +
        '<div class="album-cell__ov" aria-hidden="true">' +
          '<span class="album-cell__t">' + (it.title || '') + '</span>' +
          '<span class="album-cell__arrow"><svg viewBox="0 0 18 16"><path d="M0 8h16M11 1l5 7-5 7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></span>' +
        '</div></button>';
    }
    /* 手机端：3 行，每行一个横滑轨道；PC 端 .album-row 用 display:contents 消除包裹层 */
    var rows = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
    grid.innerHTML = rows.map(function (row) {
      return '<div class="album-row">' + row.map(function (i) { return cell(items[i], i); }).join('') + '</div>';
    }).join('');
  })();

  /* ------------------------------------------------------------ configurator */
  (function configurator() {
    var tabs = $$('.cfg-tabs button');
    var panels = {
      exterior: document.getElementById('panel-exterior'),
      accessories: document.getElementById('panel-accessories'),
      interior: document.getElementById('panel-interior')
    };

    var car = $('.cfg-car');
    var CAR_DEFAULT = 'images/models/pre-car.webp';
    var CAR_INTERIOR = 'images/models/pre-interior.webp';
    var CAR_INTERIOR_RED = 'images/models/pre-interior-red.webp';
    var currentTrim = 'burgundy';

    /* 手机端：各面板等高，以内容最多的面板高度为准，切换 Tab 时页面不跳动 */
    function equalizePanels() {
      if (document.documentElement.clientWidth > 900) return;
      var modelsEl = document.getElementById('models');
      if (modelsEl && modelsEl.hidden) return;
      var list = Object.keys(panels).map(function (k) { return panels[k]; }).filter(Boolean);
      /* 手机端面板按内容自然高度，不做等高拉伸，避免面板下方留白 */
      list.forEach(function (p) { p.style.minHeight = ''; });
    }
    if (document.readyState === 'complete') { requestAnimationFrame(equalizePanels); }
    else { window.addEventListener('load', equalizePanels); }
    window.addEventListener('resize', equalizePanels);
    setTimeout(equalizePanels, 300);
    setTimeout(equalizePanels, 800);
    var _eqModels = document.getElementById('models');
    var _eqTimer = setInterval(function () {
      if (_eqModels && !_eqModels.hidden) { equalizePanels(); clearInterval(_eqTimer); }
    }, 200);
    var _eqExt = document.getElementById('panel-exterior');
    if (_eqExt && 'IntersectionObserver' in window) {
      var _eqIO = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) equalizePanels();
      }, { threshold: 0 });
      _eqIO.observe(_eqExt);
    }

    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-tab');
        tabs.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) panels[k].hidden = k !== key;
        });
        equalizePanels();
        alignTab(btn);
        if (car) {
          if (key === 'interior') {
            car.classList.add('is-interior');
            car.style.filter = 'none';
            car.src = currentTrim === 'burgundy' ? CAR_INTERIOR_RED : CAR_INTERIOR;
          } else {
            car.classList.remove('is-interior');
            car.src = CAR_DEFAULT;
            car.style.filter = filters[currentColor] || 'none';
          }
        }
      });
    });

    var filters = {
      obsidian: 'none',
      forest: 'grayscale(1) sepia(1) hue-rotate(58deg) saturate(2.1) brightness(.82)',
      graphite: 'grayscale(1) brightness(.72) contrast(1.05)',
      silver: 'grayscale(1) brightness(1.45) contrast(1.02)',
      midnight: 'grayscale(1) brightness(.5) contrast(1.1)'
    };

    /* 颜色 — 轮毂搭配规则：不可选项直接从版式隐藏，可选项自然补位 */
    var BLACK = 'midnight';
    var LIGHT_WHEELS = [0, 1, 2];
    var BLACK_WHEELS = [2, 3];

    /* 通用：向选项注入 hover 提示气泡（标题 + 可选描述） */
    function attachTip(el, tip) {
      if (!el || !tip) return;
      var box = document.createElement('span');
      box.className = 'color-tip';
      box.setAttribute('role', 'tooltip');
      var tt = document.createElement('span'); tt.className = 'color-tip__t'; tt.textContent = tip.t;
      box.appendChild(tt);
      if (tip.d) { var dd = document.createElement('span'); dd.className = 'color-tip__d'; dd.textContent = tip.d; box.appendChild(dd); }
      el.appendChild(box);
    }

    /* 外观颜色 hover 提示文案（标题 + 描述） */
    var COLOR_TIPS = {
      champagne: { t: 'Desert Gold', d: '如落日余晖下的雄浑壮阔的金色沙丘' },
      forest: { t: 'Emerald Green', d: '祖母绿般高级绿,且带宝石般细腻光泽' },
      graphite: { t: 'Basalt Gray', d: '玄武岩的深灰,色调沉稳、内敛' },
      silver: { t: 'Polar White', d: '如极地冰雪般纯净、明亮的白色' },
      midnight: { t: 'Obsidian Black', d: '黑曜石般深邃且带有天然光泽的黑色调' }
    };
    $$('.swatch[data-color]').forEach(function (sw) { attachTip(sw, COLOR_TIPS[sw.getAttribute('data-color')]); });

    /* 内饰颜色 hover 提示文案（标题 + 描述） */
    var TRIM_TIPS = {
      burgundy: { t: 'Agate Red', d: '玛瑙般矜贵深邃的红色' },
      orange: { t: 'Amber Orange', d: '琥珀般的橙色' },
      light: { t: 'Jade White', d: '如白玉般的白色' },
      purple: { t: 'Amethyst Purple', d: '紫水晶般的紫色' },
      graphite: { t: 'Pearl Black', d: '黑珍珠般的黑色' }
    };
    $$('.swatch[data-opt="trim"]').forEach(function (sw) { attachTip(sw, TRIM_TIPS[sw.getAttribute('data-value')]); });

    var wheels = $$('.wheel');
    var WHEEL_TIPS = [
      { t: '21" Two-tone Starlight' },
      { t: '21" Two-tone Starlight' },
      { t: '21" Black Starlight' },
      { t: '21" Black Nebula' }
    ];
    wheels.forEach(function (w, i) { attachTip(w, WHEEL_TIPS[i]); });
    var colorCaption = document.getElementById('colorCaption');
    var wheelCaption = document.getElementById('wheelCaption');
    function setCaption(el, tip) {
      if (!el) return;
      var t = el.querySelector('.cfg-caption__t');
      var d = el.querySelector('.cfg-caption__d');
      if (t) t.textContent = tip ? (tip.t || '') : '';
      if (d) d.textContent = tip ? (tip.d || '') : '';
    }
    function syncCaptions() {
      if (colorCaption) setCaption(colorCaption, COLOR_TIPS[currentColor]);
      if (wheelCaption) {
        var wi = wheels.findIndex(function (w) { return w.classList.contains('is-active'); });
        setCaption(wheelCaption, WHEEL_TIPS[wi]);
      }
    }
    var activeSwatch = $$('.swatch[data-color]').filter(function (s) { return s.classList.contains('is-active'); })[0];
    var currentColor = activeSwatch ? activeSwatch.getAttribute('data-color') : 'champagne';

    function refreshWheelRules() {
      var black = currentColor === BLACK;
      var allowed = black ? BLACK_WHEELS : LIGHT_WHEELS;
      wheels.forEach(function (w, i) {
        var ok = allowed.indexOf(i) > -1;
        w.style.display = ok ? '' : 'none';
        w.classList.toggle('is-disabled', !ok);
        w.setAttribute('aria-disabled', ok ? 'false' : 'true');
      });
      /* 默认落在当前颜色下第一个可选轮毂；若已选中项被隐藏，则切到第一个可见项 */
      var active = wheels.filter(function (w) { return w.classList.contains('is-active'); })[0];
      if (active && active.style.display === 'none') {
        active.classList.remove('is-active');
        active.setAttribute('aria-pressed', 'false');
      }
      if (!wheels.some(function (w) { return w.classList.contains('is-active'); })) {
        var first = wheels.filter(function (w) { return w.style.display !== 'none'; })[0];
        if (first) {
          first.classList.add('is-active');
          first.setAttribute('aria-pressed', 'true');
        }
      }
      syncCaptions();
    }

    $$('.swatch').forEach(function (sw) {
      sw.addEventListener('click', function () {
        $$('.swatch').forEach(function (s) { s.classList.remove('is-active'); s.setAttribute('aria-pressed', 'false'); });
        sw.classList.add('is-active');
        sw.setAttribute('aria-pressed', 'true');

        var color = sw.getAttribute('data-color');
        currentColor = color;
        refreshWheelRules();

        if (!car) return;

        /* If you have one photo per colour, put it on the swatch as
           data-src="<colour-photo>.webp" and it will be swapped in.
           Otherwise the placeholder car is tinted with a CSS filter. */
        var src = sw.getAttribute('data-src');
        if (src) {
          car.style.filter = 'none';
          car.src = src;
        } else {
          car.style.filter = filters[color] || 'none';
        }
      });
    });

    $$('[data-opt]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var group = opt.getAttribute('data-opt');
        /* OEM 配件支持多选：点击仅切换当前项，不清除同组其他项 */
        if (group === 'oem') {
          var on = opt.classList.toggle('is-active');
          opt.setAttribute('aria-pressed', String(on));
          return;
        }
        $$('[data-opt="' + group + '"]').forEach(function (o) {
          o.classList.remove('is-active');
          o.setAttribute('aria-pressed', 'false');
        });
        opt.classList.add('is-active');
        opt.setAttribute('aria-pressed', 'true');

        if (group === 'trim') {
          currentTrim = opt.getAttribute('data-value');
          if (car) {
            car.classList.add('is-interior');
            car.style.filter = 'none';
            car.src = currentTrim === 'burgundy' ? CAR_INTERIOR_RED : CAR_INTERIOR;
          }
        }
      });
    });

    wheels.forEach(function (w, i) {
      w.addEventListener('click', function () {
        if (w.style.display === 'none') return;
        wheels.forEach(function (x) { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
        w.classList.add('is-active');
        w.setAttribute('aria-pressed', 'true');
        syncCaptions();
      });
    });

    refreshWheelRules();
  })();

  /* -------------------------------------------------- post-installation tab */
  (function post() {
    var tabs = $$('.post-tabs button');
    var grid = document.getElementById('postGrid');
    if (!grid || !window.ROX) return;

    /* 缩略图 → 对应大图映射（data-big 预留） */
    var BIG = {
      'images/models/thumb-01.webp': 'images/models/post-car.webp',
      'images/models/thumb-02.webp': 'images/models/album-06.webp',
      'images/models/thumb-03.webp': 'images/models/album-07.webp'
    };
    function bigOf(it) { return BIG[it.img] || it.img; }

    /* 一次性渲染全部组合，切换只改显示，避免点击时重新加载图片产生位移 */
    grid.innerHTML = window.ROX.posts.map(function (pack, gi) {
      var cards = pack.items.map(function (it, k) {
        return '<button class="post-card' + (k === 0 ? ' is-active' : '') + '" type="button" aria-label="' + it.label + '" data-big="' + bigOf(it) + '">' +
          '<span class="post-card__img"><img src="' + it.img + '" alt="' + it.label + '"></span>' +
          '<span>' + it.label + '</span>' +
          '</button>';
      }).join('');
      return '<div class="post-thumb-group' + (gi === 0 ? ' is-on' : '') + '">' + cards + '</div>';
    }).join('');

    function render(n) {
      $$('.post-thumb-group', grid).forEach(function (g, gi) {
        g.classList.toggle('is-on', gi === n);
      });
      /* 切换到该组合时，主图回到选中的第一张 */
      var first = $$('.post-card', grid)[n] ? $$('.post-thumb-group', grid)[n].querySelector('.post-card') : null;
    }

    $$('.post-card', grid).forEach(function (c) {
      c.addEventListener('click', function () {
        var group = c.closest('.post-thumb-group');
        $$('.post-card', group).forEach(function (x) { x.classList.remove('is-active'); });
        c.classList.add('is-active');
      });
    });

    tabs.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        tabs.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        render(i);
        alignTab(btn);
      });
    });

    var active = tabs.findIndex(function (b) { return b.classList.contains('is-active'); });
    render(active > -1 ? active : 0);
  })();

  /* ----------------------------------------------------------------- gallery */
  var gallery = document.getElementById('gallery');
  var galleryStage = document.getElementById('galleryStage');
  var galleryThumbs = document.getElementById('galleryThumbs');
  var galleryCount = document.getElementById('galleryCount');
  var galleryDots = document.getElementById('galleryDots');
  var galleryIndex = 0;

  function buildGallery() {
    if (!window.ROX || galleryStage.children.length) return;
    galleryStage.innerHTML = window.ROX.gallery.map(function (g, i) {
      return '<img class="gallery__img' + (i === 0 ? ' is-active' : '') + '" src="' + g.img + '" alt="' + g.caption + '">';
    }).join('');
    galleryThumbs.innerHTML = window.ROX.gallery.map(function (g, i) {
      return '<button type="button" data-thumb="' + i + '" aria-label="' + g.caption + '"><img src="' + g.img + '" alt=""></button>';
    }).join('');
    $$('[data-thumb]', galleryThumbs).forEach(function (b) {
      b.addEventListener('click', function () { showGallery(parseInt(b.getAttribute('data-thumb'), 10)); });
    });
    if (galleryDots) {
      galleryDots.innerHTML = window.ROX.gallery.map(function (g, i) {
        return '<button type="button" class="gallery__dot' + (i === 0 ? ' is-active' : '') + '" data-dot="' + i + '" aria-label="' + g.caption + '"></button>';
      }).join('');
      $$('[data-dot]', galleryDots).forEach(function (b) {
        b.addEventListener('click', function () { showGallery(parseInt(b.getAttribute('data-dot'), 10)); });
      });
    }
  }

  function showGallery(n) {
    var list = $$('.gallery__img', galleryStage);
    if (!list.length) return;
    galleryIndex = (n + list.length) % list.length;
    var gMobile = window.matchMedia && window.matchMedia('(max-width:900px)').matches;
    if (gMobile) {
      galleryStage.style.transition = '';
      galleryStage.style.transform = 'translateX(-' + (galleryIndex * 100) + '%)';
    } else {
      galleryStage.style.transform = '';
    }
    list.forEach(function (img, i) { img.classList.toggle('is-active', i === galleryIndex); });
    $$('[data-thumb]', galleryThumbs).forEach(function (b, i) { b.classList.toggle('is-active', i === galleryIndex); });
    if (galleryDots) $$('[data-dot]', galleryDots).forEach(function (b, i) { b.classList.toggle('is-active', i === galleryIndex); });
    if (galleryCount) {
      var gPad = !(window.matchMedia && window.matchMedia('(max-width:900px)').matches);
      var gFmt = function (n) { return gPad ? String(n).padStart(2, '0') : String(n); };
      galleryCount.textContent = gFmt(galleryIndex + 1) + ' / ' + gFmt(list.length);
    }
    var activeThumb = $$('[data-thumb]', galleryThumbs)[galleryIndex];
    if (activeThumb) {
      var wrap = galleryThumbs;
      var padL = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
      var padR = parseFloat(getComputedStyle(wrap).paddingRight) || 0;
      var wRect = wrap.getBoundingClientRect();
      var bRect = activeThumb.getBoundingClientRect();
      if (bRect.left < wRect.left + padL) {
        wrap.scrollTo({ left: wrap.scrollLeft - (wRect.left + padL - bRect.left), behavior: 'smooth' });
      } else if (bRect.right > wRect.right - padR) {
        wrap.scrollTo({ left: wrap.scrollLeft + (bRect.right - (wRect.right - padR)), behavior: 'smooth' });
      }
    }
  }

  function openGallery(e) {
    if (e) e.preventDefault();
    buildGallery();
    gallery.hidden = false;
    requestAnimationFrame(function () { gallery.classList.add('is-open'); });
    document.body.classList.add('is-locked');
    closeMenu(); closeLang();
    showGallery(0);
  }
  function closeGallery() {
    gallery.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(function () {
      if (!gallery.classList.contains('is-open')) gallery.hidden = true;
    }, 420);
  }

  $$('[data-gallery-open]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      b.blur();
      openGallery(e);
      var k = parseInt(b.getAttribute('data-gallery-idx'), 10);
      if (!isNaN(k)) showGallery(k);
    });
  });
  var gClose = $('#galleryClose'); if (gClose) gClose.addEventListener('click', closeGallery);
  var gPrev = $('#galleryPrev'); if (gPrev) gPrev.addEventListener('click', function () { showGallery(galleryIndex - 1); });
  var gNext = $('#galleryNext'); if (gNext) gNext.addEventListener('click', function () { showGallery(galleryIndex + 1); });

  document.addEventListener('keydown', function (e) {
    if (!gallery.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight') showGallery(galleryIndex + 1);
    if (e.key === 'ArrowLeft') showGallery(galleryIndex - 1);
  });

  /* swipe inside gallery */
  (function swipe() {
    var sx = 0, sy = 0, offset = 0, width = 0, tracking = false;
    var gMob = function () { return window.matchMedia && window.matchMedia('(max-width:900px)').matches; };
    gallery.addEventListener('touchstart', function (e) {
      if (!gallery.classList.contains('is-open')) return;
      var t = e.changedTouches[0];
      sx = t.clientX; sy = t.clientY; tracking = true;
      width = galleryStage.clientWidth || 1;
      offset = -galleryIndex * width;
    }, { passive: true });
    gallery.addEventListener('touchmove', function (e) {
      if (!tracking || !gMob()) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx;
      galleryStage.style.transition = 'none';
      galleryStage.style.transform = 'translateX(' + (offset + dx) + 'px)';
    }, { passive: true });
    gallery.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (!gMob()) {
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          showGallery(galleryIndex + (dx < 0 ? 1 : -1));
        }
        return;
      }
      galleryStage.style.transition = '';
      if (Math.abs(dx) > width * 0.22) {
        showGallery(galleryIndex + (dx < 0 ? 1 : -1));
      } else {
        showGallery(galleryIndex);
      }
    }, { passive: true });
  })();

  /* ------------------------------------------- Detail modal (pre / post) */
  (function detailModal() {
    var modal = document.getElementById('detailModal');
    if (!modal || !window.ROX) return;
    var track = document.getElementById('detailTrack');
    var title = document.getElementById('detailTitle');
    var desc = document.getElementById('detailDesc');
    var headTitle = document.getElementById('detailHeadTitle');
    var count = document.getElementById('detailCount');
    var textWrap = modal.querySelector('.detail-modal__text');
    var idx = 0;
    var set = 'post';
    var data = window.ROX.postDetail || [];
    var fixed = null;
    var head = '';
    var timer = null;

    function currentData() { return window.ROX[set + 'Detail'] || []; }

    function buildSlides() {
      track.innerHTML = data.map(function (it) {
        return '<div class="detail-modal__slide"><img src="' + it.img + '" alt="' + (it.title || '') + '"></div>';
      }).join('');
    }
    function place() { track.style.transform = 'translateX(-' + (idx * 100) + '%)'; }
    function renderText() {
      var it = fixed || data[idx] || {};
      title.textContent = it.title || '';
      desc.textContent = it.desc || '';
      if (headTitle) {
        headTitle.textContent = head || '';
        if (headTitle.parentElement) headTitle.parentElement.classList.toggle('is-empty', !head);
      }
      if (count) count.textContent = (idx + 1) + ' / ' + data.length;
    }
    function open(n, setName, headLabel) {
      set = setName || 'post';
      fixed = null;
      head = headLabel || '';
      data = currentData();
      idx = ((n % data.length) + data.length) % data.length;
      track.innerHTML = '';
      buildSlides();
      track.style.transition = 'none';
      place();
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { track.style.transition = ''; });
      });
      renderText();
      textWrap.classList.remove('is-hide');
      modal.classList.remove('is-single');
      modal.hidden = false;
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
      document.body.classList.add('is-locked');
      closeMenu(); closeLang();
    }
    function openGallery(imgs, t, d, headLabel) {
      set = 'gallery';
      fixed = { title: t || '', desc: d || '' };
      head = headLabel || '';
      data = (imgs || []).map(function (img) { return { img: img }; });
      idx = 0;
      track.innerHTML = '';
      buildSlides();
      track.style.transition = 'none';
      place();
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { track.style.transition = ''; });
      });
      renderText();
      textWrap.classList.remove('is-hide');
      modal.classList.remove('is-single');
      modal.hidden = false;
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
      document.body.classList.add('is-locked');
      closeMenu(); closeLang();
    }
    function switchTo(n) {
      if (!data.length) return;
      var next = (n + data.length) % data.length;
      var wrapped = Math.abs(next - idx) > 1;
      idx = next;
      if (wrapped) {
        track.style.transition = 'none';
        place();
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { track.style.transition = ''; });
        });
      } else {
        place();
      }
      if (set === 'gallery') {
        if (count) count.textContent = (idx + 1) + ' / ' + data.length;
        return;
      }
      textWrap.classList.add('is-hide');
      clearTimeout(timer);
      timer = setTimeout(function () {
        renderText();
        textWrap.classList.remove('is-hide');
      }, 300);
    }
    function close() {
      clearTimeout(timer);
      modal.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      setTimeout(function () { if (!modal.classList.contains('is-open')) modal.hidden = true; }, 300);
    }

    $$('[data-detail-idx]').forEach(function (el) {
      el.addEventListener('click', function () {
        el.blur();
        var setName = el.getAttribute('data-detail-set') || 'post';
        var headEl = setName === 'pre' ? document.getElementById('pre-install') : document.getElementById('post-install');
        var headLabel = headEl ? headEl.textContent.trim() : '';
        open(parseInt(el.getAttribute('data-detail-idx'), 10), setName, headLabel);
      });
    });
    $$('.cslide__more').forEach(function (b) {
      b.addEventListener('click', function () {
        b.blur();
        var card = b.closest('.cslide');
        var t = card && card.querySelector('.cslide__title') ? card.querySelector('.cslide__title').textContent : '';
        var d = card && card.querySelector('.cslide__body') ? card.querySelector('.cslide__body').textContent : '';
        var label = '';
        var car = card && card.closest('.carousel');
        if (car) label = car.getAttribute('data-labels') || '';
        openGallery(window.ROX.lifeGallery || [], (t || '').trim(), (d || '').trim(), label.trim());
      });
    });
    var c = $('#detailClose'); if (c) c.addEventListener('click', close);
    var p = $('#detailPrev'); if (p) p.addEventListener('click', function () { switchTo(idx - 1); });
    var n = $('#detailNext'); if (n) n.addEventListener('click', function () { switchTo(idx + 1); });
    /* 弹窗图片：触摸左右横划切换，页码随动 */
    var media = modal.querySelector('.detail-modal__media');
    var dragX = null, dragMoved = false;
    function dragStart(e) {
      if (data.length < 2) { dragX = null; return; }
      var t = e.touches ? e.touches[0] : e;
      dragX = t.clientX; dragMoved = false;
    }
    function dragMove(e) {
      if (dragX === null) return;
      var t = e.touches ? e.touches[0] : e;
      if (Math.abs(t.clientX - dragX) > 8) dragMoved = true;
    }
    function dragEnd(e) {
      if (dragX === null) return;
      var t = e.changedTouches ? e.changedTouches[0] : e;
      var dx = t.clientX - dragX;
      dragX = null;
      if (!dragMoved || data.length < 2) return;
      if (dx < -50) switchTo(idx + 1);
      else if (dx > 50) switchTo(idx - 1);
    }
    if (media) {
      media.addEventListener('touchstart', dragStart, { passive: true });
      media.addEventListener('touchmove', dragMove, { passive: true });
      media.addEventListener('touchend', dragEnd);
      media.addEventListener('pointerdown', dragStart);
      media.addEventListener('pointermove', dragMove);
      document.addEventListener('pointerup', dragEnd);
      document.addEventListener('pointercancel', function () { dragX = null; });
    }
    var bd = modal.querySelector('[data-detail-close]'); if (bd) bd.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (modal.hidden || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') switchTo(idx + 1);
      else if (e.key === 'ArrowLeft') switchTo(idx - 1);
    });
  })();

  /* ------------------------------------------- Specifications sheet modal */
  (function specModal() {
    var modal = document.getElementById('specModal');
    if (!modal || !window.ROX || !window.ROX.spec) return;
    var S = window.ROX.spec;
    var body = document.getElementById('specBody');
    var scroll = document.getElementById('specScroll');

    function esc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
    function cell(v) {
      var t = String(v == null ? '' : v);
      var sym = { S: '●', O: '○', N: '—' }[t.charAt(0)];
      var mark = sym ? '<span class="spec-mark">' + sym + '</span>' : '';
      if (sym) t = t.slice(1).trim();
      return mark + '<span>' + esc(t) + '</span>';
    }
    function rowHtml(r) {
      var swatch = r.sw ? '<span class="spec-swatch" style="background:' + esc(r.sw) + '"></span>' : '';
      var note = r.note ? '<span class="spec-row__note">' + esc(r.note) + '</span>' : '';
      var label = '<div class="spec-row__label">' + swatch +
        '<span class="spec-row__label-text">' + esc(r.label) + note + '</span></div>';
      return '<div class="spec-row">' + label +
        '<div class="spec-row__cell">' + cell(r.a) + '</div>' +
        '<div class="spec-row__cell">' + cell(r.b) + '</div></div>';
    }
    function sectionHtml(sec) {
      var head = sec.title ? '<div class="spec-section__title">' + esc(sec.title) + '</div>' : '';
      return head + sec.rows.map(rowHtml).join('');
    }
    function groupHtml(g) {
      var chev = g.chevron ? '<svg class="spec-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>' : '';
      var bar = '<div class="spec-group__bar">' + chev + '<span>' + esc(g.title) + '</span></div>';
      return '<div class="spec-group">' + bar + g.sections.map(sectionHtml).join('') + '</div>';
    }

    document.getElementById('specTitle').textContent = S.title;
    document.getElementById('specCol0').textContent = S.cols[0];
    document.getElementById('specCol1').textContent = S.cols[1];
    body.innerHTML = S.groups.map(groupHtml).join('');

    function open() {
      modal.hidden = false;
      if (scroll) scroll.scrollTop = 0;
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
      document.body.classList.add('is-locked');
      closeMenu(); closeLang();
    }
    function close() {
      modal.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      setTimeout(function () { if (!modal.classList.contains('is-open')) modal.hidden = true; }, 500);
    }

    $$('[data-spec-open]').forEach(function (b) { b.addEventListener('click', function () { b.blur(); open(); }); });
    var c = $('#specClose'); if (c) c.addEventListener('click', function () { c.blur(); close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  })();

  /* ----------------------------------------------------------------- video modal */
  (function videoModal() {
    var modal = document.getElementById('videoModal');
    if (!modal) return;
    var video = document.getElementById('videoPlayer');
    var closeBtn = $('#videoClose');

    function open() {
      modal.hidden = false;
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
      document.body.classList.add('is-locked');
      closeMenu(); closeLang();
      if (video) {
        try { video.currentTime = 0; } catch (err) {}
        var p = video.play(); if (p && p.catch) p.catch(function () {});
      }
    }
    function close() {
      modal.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      if (video) video.pause();
      setTimeout(function () {
        if (!modal.classList.contains('is-open')) modal.hidden = true;
      }, 500);
    }

    $$('[data-video-open]').forEach(function (b) {
      b.addEventListener('click', function () { b.blur(); open(); });
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeBtn.blur(); close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  })();

  /* ----------------------------------------------------------------- article */
  (function articlePage() {
    var titleEl = $('#articleTitle');
    if (!titleEl) return;
    var bulletsEl = $('#articleBullets');
    var bodyEl = $('#articleBody');
    var shareBtn = $('#articleShare');
    var copyBtn = $('#articleCopy');
    var pop = $('#articlePop');
    var D = (window.ROX && window.ROX.articleDetail) || { title: '', bullets: [], blocks: [] };

    function esc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function render() {
      titleEl.textContent = D.title;
      bulletsEl.innerHTML = D.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
      bodyEl.innerHTML = D.blocks.map(function (bl) {
        if (bl.img) return '<img src="' + esc(bl.img) + '" alt="">';
        return '<p>' + esc(bl.p) + '</p>';
      }).join('');
      pop.hidden = true;
      shareBtn.setAttribute('aria-expanded', 'false');
    }
    function openArticle() {
      render();
      if (location.hash === '#article') setPage('article', { scroll: true });
      else location.hash = '#article';
    }

    render();

    $$('[data-article-idx]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        b.blur();
        openArticle();
      });
    });

    shareBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var show = pop.hidden;
      pop.hidden = !show;
      shareBtn.setAttribute('aria-expanded', String(show));
    });
    document.addEventListener('click', function (e) {
      if (!pop.hidden && !pop.contains(e.target) && !shareBtn.contains(e.target)) {
        pop.hidden = true;
        shareBtn.setAttribute('aria-expanded', 'false');
      }
    });

    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }
    copyBtn.addEventListener('click', function () {
      var url = location.href.split('#')[0] + '#article';
      var done = function () { showToast('链接已复制'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
      } else {
        fallbackCopy(url); done();
      }
    });
  })();

  /* ----------------------------------------------------------------- network */
  var dealers = (window.ROX && window.ROX.dealers) || [];
  var filtersState = { region: 'all', type: 'all', q: '' };
  var pinsWrap = document.getElementById('pins');
  var panelResults = document.getElementById('panelResults');
  var panelCount = document.getElementById('panelCount');
  var dealerList = document.getElementById('dealerList');

  /* 设计稿图钉：黑色圆底 + 金色 ROX 标 + 白色细环 + 尖脚 + 下方定位点 */
  function pinSvg() {
    return '<svg viewBox="0 0 24 40" aria-hidden="true">' +
      '<polygon points="6.4,20.6 17.6,20.6 12,30" fill="#111"/>' +
      '<circle cx="12" cy="11" r="10.5" fill="#111" stroke="#fff" stroke-width="1.4"/>' +
      '<rect x="6.3" y="7.6" width="11.4" height="3" fill="#dbb16c"/>' +
      '<rect x="6.3" y="7.6" width="2.2" height="6.8" fill="#dbb16c"/>' +
      '<rect x="9.2" y="11.4" width="8.5" height="3" fill="#dbb16c"/>' +
      '<circle cx="12" cy="35" r="3.2" fill="#111"/>' +
      '</svg>';
  }

  function buildPins() {
    if (!pinsWrap) return;
    var spots = (window.ROX && window.ROX.mapPins) || [];
    var live = dealers.filter(function (d) { return d.pin; });
    /* 装饰针（不可交互），与 dealer 针重合的自动跳过 */
    var deco = spots.filter(function (p) {
      return !live.some(function (d) {
        return Math.abs(d.pin.x - p[0]) < 1.2 && Math.abs(d.pin.y - p[1]) < 1.6;
      });
    }).map(function (p) {
      return '<span class="pin pin--spot" aria-hidden="true" style="left:' + p[0] + '%;top:' + p[1] + '%">' + pinSvg() + '</span>';
    }).join('');

    pinsWrap.innerHTML = deco + dealers.map(function (d, i) {
      if (!d.pin) return '';
      return '<button class="pin" type="button" data-pin="' + i + '" style="left:' + d.pin.x + '%;top:' + d.pin.y + '%" aria-label="' + d.name + ' — ' + d.address + '">' + pinSvg() + '</button>';
    }).join('');

    $$('.pin', pinsWrap).forEach(function (p) {
      var i = parseInt(p.getAttribute('data-pin'), 10);
      var label = null;
      function enter() {
        label = document.createElement('div');
        label.className = 'pin-label is-visible';
        label.style.left = dealers[i].pin.x + '%';
        label.style.top = 'calc(' + dealers[i].pin.y + '% - ' + (12) + 'px)';
        label.textContent = dealers[i].name;
        pinsWrap.appendChild(label);
        p.classList.add('is-active');
      }
      function leave() {
        if (label && label.parentNode) label.parentNode.removeChild(label);
        label = null;
        p.classList.remove('is-active');
      }
      p.addEventListener('mouseenter', enter);
      p.addEventListener('mouseleave', leave);
      p.addEventListener('focus', enter);
      p.addEventListener('blur', leave);
      p.addEventListener('click', function () {
        var row = document.querySelector('.dealer-row[data-idx="' + i + '"]');
        if (row) {
          row.scrollIntoView({ behavior: 'smooth', block: 'center' });
          row.style.background = '#f2f2f2';
          setTimeout(function () { row.style.background = ''; }, 1600);
        }
      });
    });
  }

  function filtered() {
    var q = filtersState.q.trim().toLowerCase();
    return dealers.filter(function (d) {
      if (filtersState.region !== 'all' && d.region !== filtersState.region) return false;
      if (filtersState.type !== 'all' && d.type !== filtersState.type) return false;
      if (q) {
        var hay = (d.name + ' ' + d.address + ' ' + d.email + ' ' + d.phone).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderNetwork() {
    var list = filtered();

    if (panelCount) panelCount.textContent = list.length + (list.length === 1 ? ' dealer' : ' dealers');

    if (panelResults) {
      panelResults.innerHTML = list.length ? list.map(function (d) {
        return '<article class="net-card">' +
          '<h4>' + d.name + '</h4>' +
          '<p class="i-addr">' + d.address + '</p>' +
          '<p class="i-type">' + d.region + ' · ' + d.type + '</p>' +
          '<p class="hours">' + d.hours.replace(/\n/g, '<br>') + '</p>' +
          '</article>';
      }).join('') : '<p class="net-empty">No dealers match your filters.</p>';
    }

    if (dealerList) {
      dealerList.innerHTML = list.length ? list.map(function (d) {
        var idx = dealers.indexOf(d);
        return '<article class="dealer-row" data-idx="' + idx + '">' +
          '<div>' +
            '<h3>' + d.name + '</h3>' +
            '<p class="i-mail">' + d.email + '</p>' +
            '<p class="i-addr">' + d.address + '</p>' +
            '<p class="i-phone">' + d.phone + '</p>' +
          '</div>' +
          '<div class="hours">' + d.hours.replace(/\n/g, '<br>') + '</div>' +
          '</article>';
      }).join('') : '<p class="net-empty">No dealers match your filters.</p>';
    }

    $$('.pin', pinsWrap).forEach(function (p) {
      if (p.classList.contains('pin--spot')) return;   /* 装饰针不参与筛选 */
      var i = parseInt(p.getAttribute('data-pin'), 10);
      p.classList.toggle('is-dim', list.indexOf(dealers[i]) === -1);
    });
  }

  function syncSelects(value, except) {
    ['panelRegion', 'listRegion'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el !== except) el.value = value;
    });
  }
  function syncType(value, except) {
    ['panelType', 'listType'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el !== except) el.value = value;
    });
  }

  if (dealerList) {
    buildPins();

    [['panelRegion', 'listRegion'], ['listRegion', 'panelRegion']].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener('change', function () {
        filtersState.region = el.value;
        syncSelects(el.value, el);
        renderNetwork();
      });
    });

    [['panelType', 'listType'], ['listType', 'panelType']].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (!el) return;
      el.addEventListener('change', function () {
        filtersState.type = el.value;
        syncType(el.value, el);
        renderNetwork();
      });
    });

    var searchTimer = null;
    ['panelSearch', 'listSearch'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          filtersState.q = el.value;
          ['panelSearch', 'listSearch'].forEach(function (other) {
            var o = document.getElementById(other);
            if (o && o !== el) o.value = el.value;
          });
          renderNetwork();
        }, 160);
      });
    });

    var toggle = document.getElementById('netToggle');
    var panel = document.getElementById('netPanel');
    if (toggle && panel) {
      toggle.addEventListener('click', function () {
        var collapsed = panel.classList.toggle('is-collapsed');
        toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        toggle.setAttribute('aria-label', collapsed ? 'Expand dealer list' : 'Collapse dealer list');
      });
    }

    renderNetwork();
  }

  /* --------------------------------------------------- footer copy to clipboard */
  $$('.footer__icopy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      function done() {
        btn.classList.add('is-copied');
        setTimeout(function () { btn.classList.remove('is-copied'); }, 1200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var t = document.createElement('textarea');
        t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(t); done();
      }
    });
  });

  /* ------------------------------------------------------------------ boot */
  document.body.classList.add('is-ready');
  route(true);
  navSolid();

  /* make sure reveal items already in view on load are shown */
  setTimeout(function () {
    $$('.reveal').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
    });
  }, 60);

})();
