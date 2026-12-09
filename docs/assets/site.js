// Home-page category filter. Cards are real links; this only shows/hides them.
(function () {
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-filter]');
    if (!chip) return;
    var key = chip.getAttribute('data-filter');
    document.querySelectorAll('[data-filter]').forEach(function (c) {
      var on = c.getAttribute('data-filter') === key;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-group]').forEach(function (card) {
      card.hidden = !(key === 'all' || card.getAttribute('data-group') === key);
    });
  });
})();

// Fantastic hero video: play muted while on screen (never with reduced motion);
// chapter / "Watch" buttons and #t=SECONDS links seek it.
(function () {
  var video = document.querySelector('[data-autoplay]');
  if (!video) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var userPaused = false;
  video.addEventListener('pause', function () { if (video.dataset.auto !== '1') userPaused = true; video.dataset.auto = ''; });
  video.addEventListener('play', function () { userPaused = false; });
  if (!reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !userPaused) { video.play().catch(function () {}); }
        else if (!e.isIntersecting && !video.paused) { video.dataset.auto = '1'; video.pause(); }
      });
    }, { threshold: 0.35 }).observe(video);
  }
  var chapters = document.querySelectorAll('.fx-chapter');
  function mark() {
    var t = video.currentTime, cur = null;
    chapters.forEach(function (c) { if (parseFloat(c.dataset.seek) <= t + 0.05) cur = c; });
    chapters.forEach(function (c) { c.classList.toggle('is-active', c === cur); });
  }
  video.addEventListener('timeupdate', mark);
  function seek(t, scroll) {
    var go = function () { video.currentTime = t; mark(); video.play().catch(function () {}); };
    if (video.readyState >= 1) go(); else { video.preload = 'auto'; video.addEventListener('loadedmetadata', go, { once: true }); video.load(); }
    if (scroll) video.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-seek]');
    if (b) seek(parseFloat(b.dataset.seek), !b.classList.contains('fx-chapter'));
  });
  var m = /^#t=(\d+(?:\.\d+)?)$/.exec(location.hash);
  if (m) seek(parseFloat(m[1]), true);
})();

// Copy buttons.
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b || !navigator.clipboard) return;
    navigator.clipboard.writeText(b.dataset.copy).then(function () {
      b.textContent = 'Copied';
      setTimeout(function () { b.textContent = 'Copy'; }, 1600);
    });
  });
})();

// /fantastic/ reel: a tabbed carousel. Each tab's bar fills over 8.5s and its
// animationend advances the reel, so hover, keyboard focus, the pause button and
// scrolling it off screen pause it simply by pausing the bar. No autoplay with
// reduced motion.
(function () {
  var reel = document.querySelector('[data-reel]');
  if (!reel) return;
  var slides = reel.querySelectorAll('.fl-reel__slide');
  var tabs = reel.querySelectorAll('[role="tab"]');
  var pause = reel.querySelector('[data-reel-pause]');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = 0;
  // Morph between slides with View Transitions where the browser has them.
  var vt = !!document.startViewTransition && !reduce;
  if (vt) reel.classList.add('has-vt');
  function show(i, focus) {
    var next = (i + slides.length) % slides.length;
    if (next === cur) return;
    if (!vt) return swap(next, focus);
    reel.classList.add('is-morphing');
    var t = document.startViewTransition(function () { swap(next, focus); });
    t.finished.then(done, done);
    function done() { reel.classList.remove('is-morphing'); }
  }
  function swap(next, focus) {
    cur = next;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === cur); });
    tabs.forEach(function (t, k) {
      var on = k === cur;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tabs[cur].focus();
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { show(k); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(cur + (e.key === 'ArrowRight' ? 1 : -1), true); }
    });
    t.querySelector('.fl-reel__fill').addEventListener('animationend', function () { if (k === cur) show(cur + 1); });
  });
  var stage = reel.querySelector('.fl-reel__stage');
  var x0 = null;
  // Swipe on touch and pen only; a mouse drag keeps selecting text as usual.
  stage.addEventListener('pointerdown', function (e) { x0 = e.pointerType === 'mouse' ? null : e.clientX; });
  stage.addEventListener('pointerup', function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
  if (reduce) return;
  reel.classList.add('is-autoplay', 'is-playing');
  pause.addEventListener('click', function () {
    var p = reel.classList.toggle('is-paused');
    pause.setAttribute('aria-label', p ? 'Play the slideshow' : 'Pause the slideshow');
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { reel.classList.toggle('is-offscreen', !e.isIntersecting); });
    }, { threshold: 0.3 }).observe(reel);
  }
})();

// Scroll reveal: only what starts below the fold fades in, so nothing on screen
// at load ever flashes or shifts. No JS or reduced motion: everything is visible.
(function () {
  var els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.remove('is-pending');
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) {
    if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add('is-pending');
    io.observe(el);
  });
})();

// Bento tiles: a soft spotlight follows the pointer.
(function () {
  document.addEventListener('pointermove', function (e) {
    var t = e.target.closest && e.target.closest('.fl-tile');
    if (!t) return;
    var r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    t.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
})();

// Cookie banner for Google Analytics (Consent Mode v2; the tag and its default consent are in <head>).
// Shown until the visitor chooses; the choice lives in localStorage. Cookie settings reopens it.
// Declining (or withdrawing) denies analytics storage and deletes any _ga cookies.
(function () {
  var KEY = 'aisixteen-consent';
  var get = function () { try { return localStorage.getItem(KEY) } catch (e) { return null } };
  var put = function (v) { try { localStorage.setItem(KEY, v) } catch (e) {} };
  function clearGa() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^_ga/.test(n)) return;
      ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  function apply(v) {
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
    if (v !== 'granted') clearGa();
  }
  var bar;
  function show() {
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'consent';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Cookie choice');
      bar.innerHTML = '<p>This website uses Google Analytics cookies to count visits, only if you accept. Our apps never track you. <a href="/#privacy">Privacy</a></p>' +
        '<div class="consent__btns"><button type="button" class="consent__btn" data-consent="denied">Decline</button>' +
        '<button type="button" class="consent__btn" data-consent="granted">Accept</button></div>';
      document.body.appendChild(bar);
    }
    bar.hidden = false;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-consent]');
    if (b) { var v = b.getAttribute('data-consent'); put(v); apply(v); bar.hidden = true; return; }
    if (e.target.closest('[data-consent-open]')) { show(); bar.querySelector('button').focus(); }
  });
  if (!get()) show();
})();

// Outbound click events for Google Analytics (sent with the visitor's consent state; before Accept
// they are cookieless pings). App Store links to our apps -> one event per app, appstore_<slug>
// (appstore_kerf_calc, appstore_marine_nav, …), with app_id and app_name;
// the developer page -> app_store_developer_click; other App Store apps (the comparison guides) ->
// competitor_app_click; GitHub -> github_click; crates.io -> crates_click. `placement` says where on
// the page the link was. window.aisApps (id -> [event name, app name]) is written into <head> at build time.
(function () {
  function placement(a) {
    if (a.closest('.sticky-cta')) return 'sticky_bar';
    if (a.classList.contains('btn--appstore')) return 'store_button';
    if (a.closest('footer')) return 'footer';
    if (a.closest('header')) return 'header';
    if (a.closest('article')) return 'article';
    return 'page';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || typeof window.gtag !== 'function') return;
    var u; try { u = new URL(a.href) } catch (err) { return }
    var p = { placement: placement(a), link_url: u.href };
    if (u.hostname === 'apps.apple.com') {
      if (/\/developer\//.test(u.pathname)) return window.gtag('event', 'app_store_developer_click', p);
      var m = /\/id(\d+)/.exec(u.pathname); if (!m) return;
      var own = (window.aisApps || {})[m[1]];
      p.app_id = m[1];
      if (own) { p.app_name = own[1]; window.gtag('event', own[0], p); }
      else { p.app_name = (/\/app\/([^/]+)\/id/.exec(u.pathname) || [])[1] || m[1]; window.gtag('event', 'competitor_app_click', p); }
    } else if (u.hostname === 'github.com') {
      p.repo = u.pathname.replace(/^\/|\/$/g, '') || '/';
      window.gtag('event', 'github_click', p);
    } else if (u.hostname === 'crates.io') {
      window.gtag('event', 'crates_click', p);
    }
  });
})();

// Foundations clips: muted loops that play while on screen. With reduced motion nothing plays
// on its own: the poster shows, with the play button under it. Without JS the native
// controls stay and the button stays hidden (it is in the layout either way, so nothing moves).
(function () {
  var vids = document.querySelectorAll('[data-fd-video]');
  if (!vids.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  vids.forEach(function (v) {
    var b = document.querySelector('[data-fd-toggle="' + v.id.replace(/-video$/, '') + '"]');
    if (!b) return;
    var name = (v.getAttribute('aria-label') || 'Animation').replace(/^Animation: /, '');
    b.setAttribute('aria-controls', v.id);
    function sync() {
      var playing = !v.paused;
      b.classList.toggle('is-playing', playing);
      b.setAttribute('aria-label', (playing ? 'Pause the animation: ' : 'Play the animation: ') + name);
    }
    function toggle() {
      if (v.paused) { v.dataset.user = 'play'; v.play().catch(function () {}); }
      else { v.dataset.user = 'pause'; v.pause(); }
    }
    v.removeAttribute('controls');
    b.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    b.classList.add('is-ready');
    sync();
  });
  if (reduce || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (v.dataset.user !== 'pause') v.play().catch(function () {}); }
      else if (!v.paused) v.pause();
    });
  }, { threshold: 0.5 });
  vids.forEach(function (v) { io.observe(v); });
})();

// Foundations: mark the section being read in the article's menu.
(function () {
  var links = document.querySelectorAll('.fd-toc a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('is-active'); });
      var a = byId[e.target.id];
      if (a) a.classList.add('is-active');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
})();
