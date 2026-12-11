/* ═══════════════════════════════════════════════════════════════════════
   Portfolio landing page — minimal version (Dec 2026)
   Plain ES5-compatible JS, like app.js. Loaded after app.js and i18n.js.

   - three case-study tabs (one study shows at a time; links #otso,
     #youth-research, #castifai open the right one)
   - the thin progress line under the tabs
   - ↓ on every slide (and ← / → keys) move one slide; "Case study 2 →"
     at the end of a study opens the next one
   - proximity scroll snap on big screens with a mouse
   - click any screenshot to enlarge it
   - the current page as the green pill in the top bar
   - EN / FI switch (texts in i18n.js)
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var stage = document.getElementById('stage');
  if (!stage) return;
  document.documentElement.classList.add('pf-js');

  var calm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }
  function topbarH() { var t = $('.topbar'); return t ? t.offsetHeight : 68; }
  function chromeH() { var b = document.getElementById('pfTabsbar'); return topbarH() + (b ? b.offsetHeight : 56); }
  function scrollToY(y, smooth) { window.scrollTo({ top: Math.max(0, y), behavior: (smooth && !calm) ? 'smooth' : 'auto' }); }
  function pageY(el) { return el.getBoundingClientRect().top + window.pageYOffset; }

  /* ─────────────────────────────────────────────── Studies & tabs ─── */
  var studiesEl = document.getElementById('case-studies');
  var tabs = $$('.pf-tab');
  var studies = $$('.pf-cs');
  var HASH = { otso: '#otso', omnia: '#youth-research', castifai: '#castifai' };
  var active = null, slides = [];

  function scrollToStudies(smooth) { scrollToY(pageY(studiesEl) - topbarH(), smooth); }

  function selectStudy(id, opts) {
    opts = opts || {};
    var idx = 0;
    studies.forEach(function (s, i) { if (s.dataset.study === id) idx = i; });
    studies.forEach(function (s, i) { s.hidden = i !== idx; });
    tabs.forEach(function (t, i) {
      t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      t.tabIndex = i === idx ? 0 : -1;
    });
    // On phones the tab row can scroll sideways: keep the chosen tab in view.
    if (tabs[idx].scrollIntoView && tabs[idx].parentNode.scrollWidth > tabs[idx].parentNode.clientWidth) {
      tabs[idx].parentNode.scrollLeft = tabs[idx].offsetLeft - (tabs[idx].parentNode.clientWidth - tabs[idx].offsetWidth) / 2;
    }
    active = studies[idx];
    slides = $$('.pf-slide', active);
    observeSlides();
    if (opts.hash !== false && window.history && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search + HASH[active.dataset.study]);
    }
    if (opts.scroll) scrollToStudies(opts.smooth !== false);
    update();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      // Inside the case studies already? Start the new one from its top.
      var inside = pageY(studiesEl) - topbarH() < window.pageYOffset - 4;
      selectStudy(t.dataset.study, { scroll: inside });
    });
    t.addEventListener('keydown', function (e) {
      var to = null;
      if (e.key === 'ArrowRight') to = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') to = (i - 1 + tabs.length) % tabs.length;
      if (to === null) return;
      e.preventDefault(); e.stopPropagation();
      selectStudy(tabs[to].dataset.study);
      tabs[to].focus();
    });
  });

  $$('[data-go-study]').forEach(function (b) {
    b.addEventListener('click', function () { selectStudy(b.dataset.goStudy, { scroll: true }); });
  });
  $$('[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); scrollToStudies(true); });
  });

  /* ──────────────────────────────────────────────── Slide to slide ─── */
  function currentIndex() {
    var line = chromeH() + (window.innerHeight - chromeH()) * 0.33, idx = -1;
    slides.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) idx = i; });
    return idx;
  }
  function goToSlide(i) {
    if (i < 0) { scrollToY(0, true); return; }
    if (i >= slides.length) {
      var nxt = $('.pf-next', slides[slides.length - 1]);
      if (nxt) nxt.focus({ preventScroll: true });
      return;
    }
    scrollToY(pageY(slides[i]) - chromeH() + 1, true);
  }
  stage.addEventListener('click', function (e) {
    var down = e.target.closest('[data-next]');
    if (!down) return;
    var s = down.closest('.pf-slide');
    goToSlide(slides.indexOf(s) + 1);
  });

  // ← / → move a whole slide — only on the landing page, never while typing.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (stage.hidden || document.body.classList.contains('about-open')) return;
    if (lightbox && lightbox.open) return;
    var t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, [role="tab"], .topnav, [data-deck]')) return;
    if (studiesEl.getBoundingClientRect().top > window.innerHeight * 0.6) return;
    e.preventDefault();
    goToSlide(currentIndex() + (e.key === 'ArrowRight' ? 1 : -1));
  });

  /* The thin line under the tabs: how far through this case study you are. */
  var fill = document.getElementById('pfProgress');
  function update() {
    if (!active || stage.hidden || !fill) return;
    var top = pageY(active) - chromeH();
    var len = Math.max(1, active.offsetHeight - (window.innerHeight - chromeH()));
    var p = Math.min(1, Math.max(0, (window.pageYOffset - top) / len));
    fill.style.transform = 'scaleX(' + p + ')';
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', update);

  var io = null;
  function observeSlides() {
    if (!('IntersectionObserver' in window)) { slides.forEach(function (s) { s.classList.add('is-in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    slides.forEach(function (s) { if (!s.classList.contains('is-in')) io.observe(s); });
  }

  var snapMq = window.matchMedia ? window.matchMedia('(min-width: 961px) and (min-height: 640px) and (pointer: fine)') : null;
  function setSnap() {
    var on = !calm && snapMq && snapMq.matches && document.body.getAttribute('data-view') === 'study';
    document.documentElement.classList.toggle('pf-snap', !!on);
  }
  if (snapMq && snapMq.addEventListener) snapMq.addEventListener('change', setSnap);

  /* ───────────────────────── The current page = the green pill in the bar ─── */
  var about = document.getElementById('about'), work = document.getElementById('work');
  function markNav() {
    var cur = !about.hidden ? 'aboutBtn' : !work.hidden ? 'workBtn'
      : document.body.getAttribute('data-view') === 'home' ? 'challenge' : 'study';
    $$('.topnav .navlink').forEach(function (b) {
      var on = b.id === cur || (cur === 'study' && b.classList.contains('navlink--study')) ||
               (cur === 'challenge' && b.classList.contains('navlink--challenge'));
      b.classList.toggle('is-current', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  if (window.MutationObserver) {
    new MutationObserver(markNav).observe(about, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(markNav).observe(work, { attributes: true, attributeFilter: ['hidden'] });
  }
  document.addEventListener('pf:view', function () { setSnap(); markNav(); update(); });

  /* ───────────────────────────────────────────────────── Lightbox ─── */
  var lightbox = document.getElementById('pfLightbox');
  var lbImg = document.getElementById('pfLbImg'), lbCap = document.getElementById('pfLbCap');
  var lbPrev = document.getElementById('pfLbPrev'), lbNext = document.getElementById('pfLbNext');
  var lbGroup = [], lbAt = 0, lbReturn = null;
  function showLb(i) {
    lbAt = i;
    var el = lbGroup[i];
    lbImg.src = el.currentSrc || el.src;
    lbImg.alt = el.alt;
    lbCap.textContent = el.alt;
    lbPrev.hidden = lbNext.hidden = lbGroup.length < 2;
  }
  function openLb(el) {
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
    var g = el.getAttribute('data-gallery');
    lbGroup = g ? $$('[data-gallery="' + g + '"]', active || document) : [el];
    lbReturn = el;
    showLb(Math.max(0, lbGroup.indexOf(el)));
    lightbox.showModal();
  }
  if (lightbox) {
    stage.addEventListener('click', function (e) {
      var el = e.target.closest('img[data-zoom]');
      if (el) openLb(el);
    });
    $$('img[data-zoom]', stage).forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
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
      if (e.key === 'ArrowLeft') { e.preventDefault(); showLb((lbAt - 1 + lbGroup.length) % lbGroup.length); }
    });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', function () {
      lbImg.removeAttribute('src');
      if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true });
    });
  }

  /* ───────────────────── Case study 2: the results deck (EN / FI) ─── */
  var deck = $('[data-deck]'), deckAt = 0;
  function renderDeck() {
    if (!deck) return;
    var n = +deck.dataset.count, img = $('.pf-deck__img', deck), fi = lang === 'fi';
    var num = deckAt + 1 < 10 ? '0' + (deckAt + 1) : String(deckAt + 1);
    img.src = 'images/omnia/slides/' + (fi ? 'fi' : 'en') + '/' + num + '.webp';
    img.alt = fi ? 'Tulosdia ' + (deckAt + 1) + ' / ' + n : 'Results slide ' + (deckAt + 1) + ' of ' + n;
    $('.pf-deck__count', deck).textContent = (deckAt + 1) + ' / ' + n;
    $('[data-deck-prev]', deck).disabled = deckAt === 0;
    $('[data-deck-next]', deck).disabled = deckAt === n - 1;
    $('[data-deck-prev]', deck).setAttribute('aria-label', fi ? 'Edellinen dia' : 'Previous slide');
    $('[data-deck-next]', deck).setAttribute('aria-label', fi ? 'Seuraava dia' : 'Next slide');
  }
  function stepDeck(d) {
    var n = +deck.dataset.count;
    deckAt = Math.max(0, Math.min(n - 1, deckAt + d));
    renderDeck();
  }
  if (deck) {
    $('[data-deck-prev]', deck).addEventListener('click', function () { stepDeck(-1); });
    $('[data-deck-next]', deck).addEventListener('click', function () { stepDeck(1); });
    // ← / → page through the deck while its buttons have focus.
    deck.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); e.stopPropagation();
      stepDeck(e.key === 'ArrowRight' ? 1 : -1);
    });
    // Phones: swipe sideways on the slide.
    var sx = null;
    deck.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    deck.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) stepDeck(dx < 0 ? 1 : -1);
    });
  }

  /* ─────────────────────────────────────────────── EN / FI switch ─── */
  var FLAG_FI = '<svg viewBox="0 0 18 11" aria-hidden="true"><rect width="18" height="11" fill="#FFFFFF"/><rect x="5" width="3" height="11" fill="#002F6C"/><rect y="4" width="18" height="3" fill="#002F6C"/></svg>';
  var FLAG_GB = '<svg viewBox="0 0 60 30" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#FFFFFF" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" stroke-width="2"/><path d="M30 0V30M0 15H60" stroke="#FFFFFF" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#C8102E" stroke-width="6"/></svg>';
  var langBtn = document.getElementById('pfLang');
  var lang = 'en';
  try { lang = localStorage.getItem('pfLang') === 'fi' ? 'fi' : 'en'; } catch (e) {}
  function renderLang() {
    if (!langBtn) return;
    var fi = lang === 'fi';
    langBtn.innerHTML = (fi ? FLAG_FI : FLAG_GB) + '<span>' + (fi ? 'FI' : 'EN') + '</span>';
    langBtn.setAttribute('aria-label', fi ? 'Kieli: suomi. Vaihda englanniksi (English)' : 'Language: English. Switch to Finnish (suomi)');
    langBtn.title = fi ? 'In English' : 'Suomeksi';
  }
  function setLang(l) {
    lang = l === 'fi' ? 'fi' : 'en';
    try { localStorage.setItem('pfLang', lang); } catch (e) {}
    if (window.PfI18n) window.PfI18n.apply(lang);
    renderLang();
    renderDeck();
    renderTheme();
  }
  if (langBtn) langBtn.addEventListener('click', function () { setLang(lang === 'fi' ? 'en' : 'fi'); });

  /* ─────────────────────────────── Sign in: far right, or in the menu ─── */
  /* Wide screens: Sign in is the last thing in the top bar (MM, 2 Dec 2026).
     Phones (≤ 720px): no room beside the menu button, so it moves back to
     the end of the menu. app.js finds it by id, so moving it is safe. */
  var authWrapEl = document.getElementById('authWrap');
  var toolsEl = document.querySelector('.topbar .pf-tools');
  var menuEl = document.getElementById('topnav');
  var phoneMq = window.matchMedia('(max-width: 1020px)');
  function placeSignIn() {
    if (!authWrapEl || !toolsEl || !menuEl) return;
    var home = phoneMq.matches ? menuEl : toolsEl;
    if (authWrapEl.parentNode !== home) home.appendChild(authWrapEl);
  }
  placeSignIn();
  if (phoneMq.addEventListener) phoneMq.addEventListener('change', placeSignIn);
  else if (phoneMq.addListener) phoneMq.addListener(placeSignIn);

  /* ───────────────────────────────────────────── Dark mode switch ─── */
  var themeBtn = document.getElementById('pfTheme');
  function renderTheme() {
    if (!themeBtn) return;
    var dark = document.documentElement.classList.contains('pf-dark'), fi = lang === 'fi';
    themeBtn.setAttribute('aria-checked', dark ? 'true' : 'false');
    var label = dark ? (fi ? 'Vaalea tila' : 'Light mode') : (fi ? 'Tumma tila' : 'Dark mode');
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('pf-dark');
    try { localStorage.setItem('pfDark', dark ? '1' : '0'); } catch (e) {}
    renderTheme();
  });
  renderTheme();

  /* ───────────────────────────────────────────────────────── Start ─── */
  var start = 'otso';
  Object.keys(HASH).forEach(function (k) { if (location.hash === HASH[k]) start = k; });
  selectStudy(start, { hash: start !== 'otso' });
  if (start !== 'otso') window.addEventListener('load', function () { selectStudy(start, { scroll: true, smooth: false }); });
  setSnap();
  markNav();
  setLang(lang);
  update();
})();
