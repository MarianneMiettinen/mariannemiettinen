/* ═══════════════════════════════════════════════════════════════════════
   Portfolio landing page — the three case studies
   Plain ES5-compatible JS, like app.js. Loaded after app.js.

   What it does:
   - the three case-study tabs (only one study shows at a time)
   - numbers every slide and fills each study's chapter list
   - the slim "study bar" under the top bar: which study, which chapter,
     a segmented progress line, previous / next
   - ← / → keys move a whole slide, like a slideshow
   - v1 / v2 compare sliders, and the v1 → v2 explorer
   - a lightbox for every screenshot (click to enlarge)
   - the one-tap check-in mini game (kept from the old walkthrough)
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var stage = document.getElementById('stage');
  if (!stage) return;

  document.documentElement.classList.add('pf-js');

  var calm = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  var live = document.getElementById('liveRegion');

  function say(text) { if (live) live.textContent = text; }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }

  /* The page's fixed chrome above a slide: the top bar + the study bar. */
  function chromeHeight() {
    var top = document.querySelector('.topbar');
    var bar = document.getElementById('pfStudybar');
    return (top ? top.offsetHeight : 62) + (bar ? bar.offsetHeight : 60);
  }

  function scrollToY(y, smooth) {
    window.scrollTo({ top: Math.max(0, y), behavior: (smooth && !calm) ? 'smooth' : 'auto' });
  }

  /* ─────────────────────────────────────────────── Studies & tabs ─── */

  var tabs    = $$('.pf-tab');
  var studies = $$('.pf-cs');
  var work    = document.getElementById('case-studies');
  var HASH    = { otso: '#otso', omnia: '#youth-research', castifai: '#castifai' };
  var active  = null;      // the visible .pf-cs
  var slides  = [];        // its .pf-slide sections
  var current = -1;        // index into slides

  function studyIndex(id) {
    for (var i = 0; i < studies.length; i++) if (studies[i].dataset.study === id) return i;
    return 0;
  }

  /* Number the slides, and build each study's list of chapters. */
  studies.forEach(function (cs) {
    var own = $$('.pf-slide', cs);
    var list = $('.pf-chapters__list', cs);
    own.forEach(function (s, i) {
      if (i === 0) return;                       // the cover is "Overview"
      var k = $('.pf-kicker', s);
      if (k && !$('.pf-kicker__n', k)) {
        var n = document.createElement('span');
        n.className = 'pf-kicker__n';
        n.textContent = pad(i);
        k.insertBefore(n, k.firstChild);
      }
      if (list) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pf-chapter';
        b.innerHTML = '<b>' + pad(i) + '</b>';
        b.appendChild(document.createTextNode(s.dataset.title));
        b.addEventListener('click', function () { goToSlide(i, true); });
        li.appendChild(b);
        list.appendChild(li);
      }
    });
  });

  function selectStudy(id, opts) {
    opts = opts || {};
    var idx = studyIndex(id);
    var cs = studies[idx];
    studies.forEach(function (s, i) { s.hidden = i !== idx; });
    tabs.forEach(function (t, i) {
      var on = i === idx;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    $$('.pf-sbtab').forEach(function (b, i) { b.setAttribute('aria-current', i === idx ? 'true' : 'false'); });

    active = cs;
    slides = $$('.pf-slide', cs);
    current = -1;
    buildSegments();
    observeSlides();
    if (opts.hash !== false && window.history && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search + HASH[cs.dataset.study]);
    }
    if (opts.scroll) {
      var y = work.getBoundingClientRect().top + window.pageYOffset - (document.querySelector('.topbar').offsetHeight + 12);
      scrollToY(y, opts.smooth !== false);
    }
    if (opts.announce) {
      say('Case study ' + (idx + 1) + ' of ' + studies.length + ': ' + cs.dataset.name + '.');
    }
    update();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectStudy(t.dataset.study, { announce: true }); });
    // Arrow keys between tabs (the standard tab-list pattern).
    t.addEventListener('keydown', function (e) {
      var to = null;
      if (e.key === 'ArrowRight') to = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft')  to = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') to = 0;
      if (e.key === 'End')  to = tabs.length - 1;
      if (to === null) return;
      e.preventDefault();
      e.stopPropagation();
      selectStudy(tabs[to].dataset.study, { announce: true });
      tabs[to].focus();
    });
  });

  // "Case Study 2 →" at the end of each study.
  $$('[data-go-study]').forEach(function (b) {
    b.addEventListener('click', function () {
      selectStudy(b.dataset.goStudy, { scroll: true, announce: true });
    });
  });

  // "See my case studies ↓" — scroll, don't jump.
  $$('[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var el = document.getElementById(a.dataset.scroll);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.pageYOffset - (document.querySelector('.topbar').offsetHeight + 12);
      scrollToY(y, true);
    });
  });

  // Footer links that open the About / Other projects pages.
  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var btn = document.getElementById(b.dataset.open === 'about' ? 'aboutBtn' : 'workBtn');
      if (btn) btn.click();
    });
  });

  /* ───────────────────────────────────────────────── The study bar ─── */

  var bar      = document.getElementById('pfStudybar');
  var sbTabs   = $('.pf-studybar__tabs', bar);
  var sbSegs   = document.getElementById('pfSbSegs');
  var sbCount  = document.getElementById('pfSbCount');
  var sbTitle  = document.getElementById('pfSbTitle');
  var sbStudy  = document.getElementById('pfSbStudy');
  var sbPrev   = document.getElementById('pfSbPrev');
  var sbNext   = document.getElementById('pfSbNext');

  studies.forEach(function (cs, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pf-sbtab';
    b.title = 'Case study ' + (i + 1) + ': ' + cs.dataset.name;
    b.setAttribute('aria-label', 'Case study ' + (i + 1) + ': ' + cs.dataset.name);
    b.innerHTML = '<b>' + (i + 1) + '</b><span></span>';
    b.lastChild.textContent = cs.dataset.short;
    b.addEventListener('click', function () { selectStudy(cs.dataset.study, { scroll: true, announce: true }); });
    sbTabs.appendChild(b);
  });

  function buildSegments() {
    sbSegs.innerHTML = '';
    slides.forEach(function (s, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pf-seg';
      b.title = (i === 0 ? 'Overview' : pad(i) + ' · ' + s.dataset.title);
      b.setAttribute('aria-label', 'Go to ' + b.title);
      b.addEventListener('click', function () { goToSlide(i, true); });
      li.appendChild(b);
      sbSegs.appendChild(li);
    });
  }

  function goToSlide(i, smooth) {
    if (!slides.length) return;
    if (i < 0) {           // before the first slide: back up to the tabs
      var y0 = work.getBoundingClientRect().top + window.pageYOffset - (document.querySelector('.topbar').offsetHeight + 12);
      scrollToY(y0, smooth);
      return;
    }
    if (i >= slides.length) {   // past the last: the "next case study" button
      var end = $('.pf-cs__end', active);
      if (end) {
        scrollToY(end.getBoundingClientRect().top + window.pageYOffset - window.innerHeight * 0.45, smooth);
        var btn = $('.pf-next', end);
        if (btn) setTimeout(function () { btn.focus({ preventScroll: true }); }, calm ? 0 : 450);
      }
      return;
    }
    var s = slides[i];
    var y = s.getBoundingClientRect().top + window.pageYOffset - chromeHeight() + 1;
    scrollToY(y, smooth);
  }

  sbPrev.addEventListener('click', function () { goToSlide(current - 1, true); });
  sbNext.addEventListener('click', function () { goToSlide(current + 1, true); });

  /* Which slide is "current": the last one whose top has passed a line a
     third of the way down the visible area. Cheap — a handful of rects. */
  function update() {
    if (!active || stage.hidden) return;
    var chrome = chromeHeight();
    var line = chrome + (window.innerHeight - chrome) * 0.33;
    var idx = 0;
    for (var i = 0; i < slides.length; i++) {
      if (slides[i].getBoundingClientRect().top <= line) idx = i;
    }
    if (idx !== current) {
      current = idx;
      [].forEach.call(sbSegs.querySelectorAll('.pf-seg'), function (b, i) {
        b.classList.toggle('is-done', i < idx);
        b.classList.toggle('is-current', i === idx);
        if (i === idx) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      sbCount.textContent = idx === 0 ? 'Overview' : pad(idx) + ' / ' + pad(slides.length - 1);
      sbTitle.textContent = idx === 0 ? active.dataset.name : slides[idx].dataset.title;
      sbStudy.textContent = 'Case study ' + (studies.indexOf(active) + 1) + ' · ' + active.dataset.short;
      sbPrev.disabled = false;
      sbNext.setAttribute('aria-label', idx === slides.length - 1 ? 'To the next case study' : 'Next chapter');
    }

    // The bar shows while you are inside a case study, below its tabs.
    var tabsBottom = $('.pf-tabs').getBoundingClientRect().bottom;
    var endBottom = active.getBoundingClientRect().bottom;
    var top = document.querySelector('.topbar').offsetHeight;
    var on = tabsBottom < top && endBottom > top + 140;
    bar.classList.toggle('is-on', on);
    bar.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (!on && bar.contains(document.activeElement)) document.activeElement.blur();
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; update(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* Slides rise in as they arrive (CSS does the motion). */
  var io = null;
  function observeSlides() {
    if (!('IntersectionObserver' in window)) {
      slides.forEach(function (s) { s.classList.add('is-in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    }
    slides.forEach(function (s) { if (!s.classList.contains('is-in')) io.observe(s); });
  }

  /* ← / → move a whole slide, like a slideshow. Only on the landing page,
     never while typing, in a slider, or with a page or picture open. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (stage.hidden || document.body.classList.contains('about-open')) return;
    if (lightbox && lightbox.open) return;
    var t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, [role="tab"], .pf-explorer__tabs, .topnav')) return;
    // Only once you are actually in the case studies.
    if ($('.pf-tabs').getBoundingClientRect().bottom > window.innerHeight * 0.6) return;
    e.preventDefault();
    goToSlide(current + (e.key === 'ArrowRight' ? 1 : -1), true);
  });

  /* Snap slides into place on big screens with a mouse (CSS: html.pf-snap). */
  var snapMq = window.matchMedia ? window.matchMedia('(min-width: 961px) and (min-height: 640px) and (pointer: fine)') : null;
  function setSnap() {
    var on = !calm && snapMq && snapMq.matches && document.body.getAttribute('data-view') === 'study';
    document.documentElement.classList.toggle('pf-snap', !!on);
  }
  if (snapMq && snapMq.addEventListener) snapMq.addEventListener('change', setSnap);
  document.addEventListener('pf:view', function () { setSnap(); onScroll(); });

  /* ───────────────────────────────────────────── Compare sliders ─── */

  function setPos(cmp, v) { cmp.style.setProperty('--pos', v + '%'); }
  $$('.pf-compare').forEach(function (cmp) {
    var r = $('.pf-compare__range', cmp);
    r.addEventListener('input', function () { setPos(cmp, r.value); });
    setPos(cmp, r.value);
  });

  /* The v1 → v2 explorer: one slider, five screens to choose from. */
  $$('.pf-explorer').forEach(function (ex) {
    var cmp = $('.pf-compare', ex);
    var before = $('.pf-compare__before', ex);
    var after = $('.pf-compare__after', ex);
    var range = $('.pf-compare__range', ex);
    var what = $('.pf-explorer__what', ex);
    var why = $('.pf-explorer__why', ex);
    var chips = $$('.pf-chip', ex);
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (o) {
          o.classList.toggle('is-on', o === c);
          o.setAttribute('aria-pressed', o === c ? 'true' : 'false');
        });
        before.src = c.dataset.before; before.alt = c.dataset.beforeAlt;
        after.src = c.dataset.after;   after.alt = c.dataset.afterAlt;
        what.textContent = c.dataset.what;
        why.textContent = c.dataset.why;
        range.value = 50; setPos(cmp, 50);
      });
    });
  });

  /* ───────────────────────────────────────────────────── Lightbox ─── */

  var lightbox = document.getElementById('pfLightbox');
  var lbImg = document.getElementById('pfLbImg');
  var lbCap = document.getElementById('pfLbCap');
  var lbPrev = document.getElementById('pfLbPrev');
  var lbNext = document.getElementById('pfLbNext');
  var lbGroup = [];
  var lbAt = 0;
  var lbReturn = null;

  function zoomInfo(el) {
    if (el.hasAttribute('data-zoom-src')) {
      return { src: el.getAttribute('data-zoom-src'), cap: el.getAttribute('data-caption') || '', alt: (el.querySelector('img') || {}).alt || '' };
    }
    var fig = el.closest('figure');
    var cap = fig && fig.querySelector('figcaption');
    return { src: el.currentSrc || el.src, cap: cap ? cap.textContent : el.alt, alt: el.alt };
  }

  function showLb(i) {
    lbAt = i;
    var info = zoomInfo(lbGroup[i]);
    lbImg.src = info.src;
    lbImg.alt = info.alt;
    lbCap.textContent = info.cap;
    lbPrev.hidden = lbNext.hidden = lbGroup.length < 2;
  }

  function openLb(el) {
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
    var g = el.getAttribute('data-gallery');
    lbGroup = g ? $$('[data-gallery="' + g + '"]', active || document).filter(function (x) { return x.offsetParent !== null; }) : [el];
    if (!lbGroup.length) lbGroup = [el];
    lbReturn = el;
    showLb(Math.max(0, lbGroup.indexOf(el)));
    lightbox.showModal();
  }

  if (lightbox) {
    stage.addEventListener('click', function (e) {
      var el = e.target.closest('[data-zoom], [data-zoom-src]');
      if (!el) return;
      openLb(el);
    });
    // Screenshots are images, not buttons: make them reachable by keyboard.
    $$('img[data-zoom]', stage).forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Enlarge: ' + img.alt);
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(img); }
      });
    });
    document.getElementById('pfLbClose').addEventListener('click', function () { lightbox.close(); });
    lbPrev.addEventListener('click', function () { showLb((lbAt - 1 + lbGroup.length) % lbGroup.length); });
    lbNext.addEventListener('click', function () { showLb((lbAt + 1) % lbGroup.length); });
    lightbox.addEventListener('keydown', function (e) {
      if (lbGroup.length < 2) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); showLb((lbAt + 1) % lbGroup.length); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); showLb((lbAt - 1 + lbGroup.length) % lbGroup.length); }
    });
    // A click on the dark backdrop (outside the picture) closes it.
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', function () {
      lbImg.removeAttribute('src');
      if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true });
    });
  }

  /* ──────────────────────────────────── The one-tap check-in game ───
     Ported from the old walkthrough (app.js): click a feeling, it ricochets
     off the window edges and drops into the next slot. */

  var IDEAS = [
    { e: '😟', label: 'Anxious' },
    { e: '🤩', label: 'Excited' },
    { e: '😑', label: 'Bored' },
    { e: '😌', label: 'Calm' },
    { e: '🤔', label: 'Procrastinating' },
    { e: '🧐', label: 'Curious' },
    { e: '😴', label: 'Tired' },
    { e: '😊', label: 'Happy' }
  ];
  var SPOTS = [[10,22],[31,38],[55,16],[78,32],[19,72],[44,80],[68,62],[88,76]];

  var sky = document.getElementById('sky');
  var holes = document.getElementById('holes');
  var gameWin = document.getElementById('gameWin');
  var gameTxt = document.getElementById('gameText');
  var landed = 0;
  var busy = false;

  function buildGame() {
    if (!sky) return;
    $$('.orb.is-loose').forEach(function (o) { o.remove(); });
    sky.innerHTML = '';
    holes.innerHTML = '';
    gameWin.hidden = true;
    landed = 0;
    busy = false;
    gameTxt.textContent = 'Good feelings and hard ones. Click each one to catch it — that single tap is the entire check-in.';

    IDEAS.forEach(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'orb';
      b.textContent = item.e;
      b.setAttribute('aria-label', 'Catch "' + item.label + '"');
      b.style.left = SPOTS[i][0] + '%';
      b.style.top = SPOTS[i][1] + '%';
      b.style.setProperty('--dur', (2.4 + i * 0.35) + 's');
      b.style.setProperty('--delay', (i * 0.18) + 's');
      b.addEventListener('click', function () { land(b, item); });
      sky.appendChild(b);

      var slot = document.createElement('div');
      slot.className = 'slot';
      var h = document.createElement('div');
      h.className = 'hole';
      var lab = document.createElement('span');
      lab.className = 'slot__lab';
      slot.appendChild(h);
      slot.appendChild(lab);
      holes.appendChild(slot);
    });
  }

  /* A real reflection off the window edges, like a pinball. Deterministic
     (seeded by how many have landed), so no two flights look alike. */
  function bouncePath(cx, cy, seed, bounces) {
    var p = 34;
    var maxX = window.innerWidth - p, minX = p, maxY = window.innerHeight - p, minY = p;
    var deg = -(38 + (seed * 29) % 44);
    var rad = deg * Math.PI / 180;
    var vx = Math.cos(rad) * (seed % 2 === 0 ? 1 : -1);
    var vy = Math.sin(rad);
    var x = cx, y = cy, pts = [];
    for (var i = 0; i < bounces; i++) {
      var tx = vx > 0 ? (maxX - x) / vx : (minX - x) / vx;
      var ty = vy > 0 ? (maxY - y) / vy : (minY - y) / vy;
      if (!isFinite(tx) || tx <= 0) tx = Infinity;
      if (!isFinite(ty) || ty <= 0) ty = Infinity;
      var t = Math.min(tx, ty);
      if (!isFinite(t)) break;
      x += vx * t; y += vy * t;
      pts.push([x, y]);
      if (tx < ty) vx = -vx; else vy = -vy;
    }
    return pts;
  }

  function land(orb, item) {
    if (busy || orb.classList.contains('is-flying')) return;
    busy = true;
    orb.classList.add('is-flying');

    var slot = holes.children[landed];
    var hole = slot.firstChild;
    var o = orb.getBoundingClientRect();
    var r = o.width / 2;
    var cx = o.left + r, cy = o.top + r;

    // On <body> with position:fixed, the whole window is the table.
    orb.classList.add('is-loose');
    orb.style.left = o.left + 'px';
    orb.style.top = o.top + 'px';
    orb.style.width = o.width + 'px';
    orb.style.height = o.height + 'px';
    document.body.appendChild(orb);

    var path = bouncePath(cx, cy, landed, calm ? 1 : 5);
    var h = hole.getBoundingClientRect();
    path.push([h.left + h.width / 2, h.top + h.height / 2]);

    var frames = [{ transform: 'translate(0px,0px) scale(1)', easing: 'linear' }];
    path.forEach(function (pt, i) {
      var last = i === path.length - 1;
      frames.push({
        transform: 'translate(' + (pt[0] - cx) + 'px,' + (pt[1] - cy) + 'px) scale(' + (last ? 0.8 : 1.05) + ')',
        easing: last ? 'cubic-bezier(.45,0,.9,.75)' : 'linear',
        offset: (i + 1) / path.length
      });
    });

    var ms = calm ? 200 : 1150;
    var flight = calm
      ? orb.animate([frames[0], frames[frames.length - 1]], { duration: ms, fill: 'forwards' })
      : orb.animate(frames, { duration: ms, fill: 'forwards' });

    var settled = false;
    function settle() {
      if (settled) return;
      settled = true;
      orb.remove();
      slot.classList.add('is-filled');
      hole.classList.add('is-filled', 'is-hit');
      var s = document.createElement('span');
      s.textContent = item.e;
      hole.appendChild(s);
      slot.lastChild.textContent = item.label;
      landed++;
      busy = false;
      say(landed + ' of 8 named: ' + item.label + '.');
      if (landed === IDEAS.length) {
        gameTxt.textContent = 'That is the whole check-in: one tap, and the feeling has a name.';
        setTimeout(function () { gameWin.hidden = false; }, 500);
      }
    }
    flight.onfinish = settle;
    setTimeout(settle, ms + 600);   // safety net if onfinish never fires
  }

  var again = document.getElementById('gameAgain');
  if (again) again.addEventListener('click', buildGame);
  buildGame();

  /* ───────────────────────────────────────────────────── Start ─── */

  // A link like mariannemiettinen.com/#castifai opens that case study.
  var start = 'otso';
  Object.keys(HASH).forEach(function (k) { if (location.hash === HASH[k]) start = k; });
  selectStudy(start, { hash: start !== 'otso' });
  if (start !== 'otso') {
    // after layout and fonts, so the position is right
    window.addEventListener('load', function () { selectStudy(start, { scroll: true, smooth: false }); });
  }
  setSnap();
  update();
})();
