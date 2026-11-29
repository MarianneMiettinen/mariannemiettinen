/* ═══════════════════════════════════════════════════════════════════════
   Marianne Miettinen — portfolio
   Plain ES5-compatible JS. No modules, so it works over file:// too.

   This file: the two views (the portfolio landing page ↔ the 30-app
   challenge page), About Me, Other projects, the mobile menu, the
   challenge grid and sign-in. The case studies on the landing page —
   tabs, slides, the study bar, compare sliders, lightbox, the check-in
   game — live in portfolio.js (Nov 2026 redesign; the old step-by-step
   walkthrough it replaced is in git history).
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var live = document.getElementById('liveRegion');

  var calm = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* ──────────────────────────────────────────────── Views ─────────
     Two top-level views share the page: the portfolio landing page
     (view "study", <main id="stage">) and the 30-app challenge page
     (view "home", <main id="home">, address #challenge). Both are <main>,
     so the inactive one carries the `hidden` attribute rather than only
     being display:none. */

  var homeEl  = document.getElementById('home');
  var stageEl = document.getElementById('stage');
  var currentView = null;

  /* Looks the elements up each time rather than closing over variables that are
     declared further down this file — this runs during start-up, before those
     assignments have happened. */
  function closeOverlays() {
    var ab = document.getElementById('about');
    var wk = document.getElementById('work');
    if (ab && !ab.hidden) ab.hidden = true;
    if (wk && !wk.hidden) wk.hidden = true;
    if (ab || wk) document.body.classList.remove('about-open');
  }

  function setView(name) {
    var changed = name !== currentView;
    currentView = name;
    document.body.setAttribute('data-view', name);
    homeEl.hidden  = name !== 'home';
    stageEl.hidden = name !== 'study';

    // #challenge in the address bar, so the challenge page can be linked to.
    // Other hashes (#castifai, …) belong to the landing page and are kept.
    if (window.history && history.replaceState) {
      if (name === 'home') history.replaceState(null, '', '#challenge');
      else if (location.hash === '#challenge') history.replaceState(null, '', location.pathname + location.search);
    }

    /* The About page and Other projects are full-screen layers that sit above
       both <main>s, so swapping which main is hidden does nothing on its own.
       Closing them here means every route into a view leaves the same clean
       state, rather than each caller having to remember. */
    closeOverlays();

    if (changed) window.scrollTo(0, 0);
    live.textContent = name === 'study' ? 'Portfolio: case studies.' : '30 apps by Sep 30 challenge.';

    // portfolio.js listens: it switches slide snapping on/off with the view.
    var ev;
    try { ev = new CustomEvent('pf:view', { detail: name }); }
    catch (err) { ev = document.createEvent('CustomEvent'); ev.initCustomEvent('pf:view', false, false, name); }
    document.dispatchEvent(ev);
  }

  /* data-goto: "study" = the landing page, "challenge" = the 30-app page,
     "about" = About Me. data-target="case-studies" also scrolls to the case studies. */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-goto]');
    if (!t) return;
    var to = t.getAttribute('data-goto');

    if (to === 'about') { openAbout(); return; }
    if (to === 'study') {
      var was = currentView;
      setView('study');
      var target = t.getAttribute('data-target');
      var el = target && document.getElementById(target);
      if (el) {
        var bar = document.querySelector('.topbar');
        var y = el.getBoundingClientRect().top + window.pageYOffset - (bar ? bar.offsetHeight : 62) - 12;
        window.scrollTo({ top: y, behavior: (was === 'study' && !calm) ? 'smooth' : 'auto' });
      } else if (was === 'study') {
        window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
      }
      return;
    }
    // 'challenge' = the 30-app challenge page (internally the "home" view).
    setView('home');
  });


  /* ─────────────────────────────────────────────────────── About Me ───
     A full page, not a dialog — no focus trap or scroll lock needed.
     It just replaces the view. */

  var about      = document.getElementById('about');
  var aboutBtn   = document.getElementById('aboutBtn');
  var aboutClose = document.getElementById('aboutClose');
  var aboutH1    = document.getElementById('aboutH');
  var lastFocus  = null;

  function openAbout() {
    lastFocus = document.activeElement;
    /* One full-page layer at a time, in both directions — see openWork. */
    var wk = document.getElementById('work');
    if (wk && !wk.hidden) wk.hidden = true;
    about.hidden = false;
    about.scrollTop = 0;
    /* Drives which bits of the fixed bar show: the nav stays, the walkthrough's
       step tracker does not belong on this page. */
    document.body.classList.add('about-open');
    aboutH1.focus();          // land on the heading, like arriving at a new page
  }
  function closeAbout() {
    about.hidden = true;
    document.body.classList.remove('about-open');
    var target = (lastFocus && lastFocus !== document.body && lastFocus.focus)
      ? lastFocus : aboutBtn;
    target.focus();
  }

  aboutBtn.addEventListener('click', openAbout);
  aboutClose.addEventListener('click', closeAbout);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !about.hidden) closeAbout();
  });

  /* ─────────────────────────────────────────────────── Mobile menu ───
     Only meaningful below 720px, where CSS collapses the nav behind the
     hamburger. Above that the panel class is inert, so nothing here needs to
     know the breakpoint. */

  var navToggle = document.getElementById('navToggle');
  var topnav    = document.getElementById('topnav');

  function setNav(open) {
    if (!topnav) return;
    topnav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && topnav) {
    navToggle.addEventListener('click', function () {
      setNav(!topnav.classList.contains('is-open'));
    });

    /* Picking a destination closes the menu — otherwise the panel stays over
       the page you just asked for. The sign-in control is excluded: it opens
       its own form inside the panel rather than navigating away. */
    topnav.addEventListener('click', function (e) {
      var link = e.target.closest('.navlink');
      if (link && !link.closest('.authwrap')) setNav(false);
    });

    document.addEventListener('click', function (e) {
      if (topnav.classList.contains('is-open') &&
          !topnav.contains(e.target) && !navToggle.contains(e.target)) {
        setNav(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && topnav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ──────────────────────────────────────────────── Other projects ───
     Same mechanics as About Me: a full page layered over whatever is
     underneath, closed by its own back button, Escape, or any nav link. */

  var work      = document.getElementById('work');
  var workBtn   = document.getElementById('workBtn');
  var workClose = document.getElementById('workClose');
  var workH1    = document.getElementById('workH');
  var workLastFocus = null;

  function openWork() {
    workLastFocus = document.activeElement;
    /* Only one full-page layer at a time — opening this from the About page
       would otherwise stack them and leave About underneath. */
    if (!about.hidden) closeAbout();
    work.hidden = false;
    work.scrollTop = 0;
    document.body.classList.add('about-open');   // same chrome rules apply
    workH1.focus();
  }
  function closeWork() {
    work.hidden = true;
    document.body.classList.remove('about-open');
    var target = (workLastFocus && workLastFocus !== document.body && workLastFocus.focus)
      ? workLastFocus : workBtn;
    target.focus();
  }

  workBtn.addEventListener('click', openWork);
  workClose.addEventListener('click', closeWork);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !work.hidden) closeWork();
  });


  /* ─────────────────────────────────────────────── Hero hotspot ─────
     "Go to challenge" is painted into the hero artwork, so the real control
     is a transparent button laid over it.

     The coordinates are fractions of the image's OWN pixels, not CSS pixels,
     so re-exporting the art at a different resolution cannot break them. They
     are recomputed from the painted rectangle on every resize, because
     object-fit: cover crops the image by a different amount at every width —
     a fixed percentage offset would drift out of place as the window changes.

     If the hotspot ever sits off the button, these four numbers are the only
     thing to adjust: x/y are the button's top-left corner, w/h its size, each
     as a fraction of the full image. */
  /* Measured off the artwork itself rather than estimated: the painted button
     occupies pixels 70–890 across and 981–1156 down in the 1800x1200 export.
     The earlier hand-guessed x was ~5 rendered pixels too far right, which put
     the hover ring on top of the button's left edge instead of around it. */
  var HERO_HOTSPOT = { x: 0.0389, y: 0.8175, w: 0.4556, h: 0.1458 };

  var heroImg   = document.getElementById('heroImg');
  var heroHot   = document.getElementById('heroHotspot');
  var heroMedia = document.getElementById('heroMedia');
  var heroRo    = null;

  function placeHeroHotspot() {
    if (!heroImg || !heroHot || !heroImg.naturalWidth) return;
    var bw = heroImg.clientWidth, bh = heroImg.clientHeight;
    if (!bw || !bh) return;

    /* Mirror whatever object-fit the stylesheet is actually using, rather than
       assuming one: `contain` scales to the smaller ratio and centres on both
       axes, `cover` to the larger. Reading it back means the two cannot drift
       apart if the CSS changes. */
    var fit = window.getComputedStyle(heroImg).objectFit;
    var rw = bw / heroImg.naturalWidth, rh = bh / heroImg.naturalHeight;
    var scale = fit === 'contain' ? Math.min(rw, rh) : Math.max(rw, rh);
    var dw = heroImg.naturalWidth  * scale;
    var dh = heroImg.naturalHeight * scale;
    var offX = (bw - dw) / 2;
    var offY = (bh - dh) / 2;

    heroHot.style.left   = (offX + HERO_HOTSPOT.x * dw) + 'px';
    heroHot.style.top    = (offY + HERO_HOTSPOT.y * dh) + 'px';
    heroHot.style.width  = (HERO_HOTSPOT.w * dw) + 'px';
    heroHot.style.height = (HERO_HOTSPOT.h * dh) + 'px';
    /* Match the painted button's corner rounding so the hover ring traces its
       edge instead of cutting across the corners. Proportional to height, so
       it stays right at every window size. */
    heroHot.style.borderRadius = Math.round(HERO_HOTSPOT.h * dh * 0.24) + 'px';
    heroHot.hidden = false;
  }

  if (heroImg && heroHot && heroMedia) {
    heroImg.addEventListener('load', placeHeroHotspot);

    /* No artwork saved yet: fall back to the dashed placeholder and drop the
       hotspot, so there is never an invisible button floating over nothing. */
    var heroFailed = false;
    function heroFallback() {
      if (heroFailed) return;
      heroFailed = true;
      heroHot.hidden = true;
      heroImg.remove();
      heroMedia.className = 'hero__media ph';
      heroMedia.setAttribute('role', 'img');
      heroMedia.setAttribute('aria-label', 'Hero image placeholder');
      var lab = document.createElement('span');
      lab.className = 'ph__label';
      lab.textContent = 'Save your hero image to images/hero.png';
      heroMedia.appendChild(lab);
    }

    heroImg.addEventListener('error', heroFallback);

    /* The <img> carries its src in the HTML, so the browser starts fetching it
       during parse — well before this script runs at the end of <body>. A fast
       failure (a 404 from localhost, say) has therefore already fired `error`
       by now, and the listener above would never hear it. `complete` with a
       zero naturalWidth is how you detect that already-failed case. */
    if (heroImg.complete) {
      if (heroImg.naturalWidth) placeHeroHotspot();
      else heroFallback();
    }

    heroHot.addEventListener('click', function () {
      var target = document.querySelector('.challenge');
      if (target) {
        target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      }
    });

    /* The hotspot has to be re-placed every time the painted rectangle moves,
       and it moves more often than you would think: the image's height is
       driven by the copy column beside it, so it changes again when the web
       fonts land and the headline re-wraps. Placing it once on `load` catches
       the image too early and leaves the hotspot at a stale size. */
    if (window.ResizeObserver) {
      // Held in a variable deliberately — an unreferenced ResizeObserver can
      // be garbage-collected, and then it silently stops firing.
      heroRo = new ResizeObserver(placeHeroHotspot);
      heroRo.observe(heroMedia);
    } else {
      window.addEventListener('resize', placeHeroHotspot);
    }
    window.addEventListener('load', placeHeroHotspot);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(placeHeroHotspot);
    }
  }

  /* ──────────────────────────────────────── The 30-app challenge ───
     The data itself lives in store.js. This section only draws it and collects
     edits; it no longer knows or cares whether the bytes end up in Firestore or
     in localStorage, which is what let the same code serve a published site and
     an offline one.

     Who may edit is decided by the store — an account check when Firebase is
     connected, the old flag-and-hash rule when it is not. Either way the page
     only hides controls; the security rules on the server are what actually
     refuse a stranger's write. */

  var TARGET = window.APPS_TARGET || 30;
  var grid   = document.getElementById('grid30');

  var editMode = Store.canEdit;
  var appData  = Store.apps;          // live array, owned by the store

  /* Kept under the old name so every existing call site still reads naturally.
     The store mirrors locally at once and batches the remote write. */
  function writeDraft() { Store.save(); }

  var STATUSES = [
    { id: 'todo',      label: 'Not started' },
    { id: 'started',   label: 'Started' },
    { id: 'published', label: 'Published' }
  ];

  function appAt(n) {
    for (var i = 0; i < appData.length; i++) if (appData[i].n === n) return appData[i];
    return null;
  }

  function ensureApp(n) {
    var a = appAt(n);
    if (!a) {
      a = { n: n, status: 'todo', name: '', desc: '', url: '', shot: '', process: '' };
      appData.push(a);
      appData.sort(function (x, y) { return x.n - y.n; });
    }
    return a;
  }

  function statusOf(app) { return (app && app.status) || 'todo'; }

  /* A dropped image is held two ways: `shot` is the path that ships, and
     `_shotPreview` is a downscaled data URL kept in localStorage so the square
     fills in immediately, before the real file has been saved into the folder.
     Underscored keys are stripped on export — they must never reach apps.js. */
  /* Paths that have already 404'd once. A path points at a file that has not
     been uploaded to the server yet, which is the normal state right after
     dropping an image — so without this, every single redraw asked for the
     missing file again, showed a blank frame, and only then swapped in the
     preview. That blank-then-image step is what flashed on each render. */
  var brokenPaths = {};

  function pick(path, preview) {
    if (path && !brokenPaths[path]) return path;
    return preview || '';
  }
  function markBroken(path) { if (path) brokenPaths[path] = true; }

  /* The synced copy wins over everything. It is the only version that exists
     for a visitor, on a phone, or in any browser that did not upload it — the
     old order tried a hand-uploaded file path first and fell back to a
     localStorage preview, which is why a published app showed a bare green
     square to everyone except the person who added the picture. */
  function shotSrc(app) {
    if (!app) return '';
    return Store.shotFor(app.n, 'shot') || pick(app.shot, app._shotPreview);
  }
  function processSrc(app) {
    if (!app) return '';
    return Store.shotFor(app.n, 'process') || pick(app.process, app._processPreview);
  }

  function slug(s) {
    return String(s).toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'app';
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function suggestedPath(app, kind) {
    return 'images/apps/' + pad2(app.n) + '-' + slug(app.name) +
           (kind === 'process' ? '-process' : '') + '.png';
  }

  var openN = null;
  /* Which card is currently being *edited*, as opposed to merely open. Being
     signed in no longer means every card renders as a form: the polished view
     is what you see until you press the pencil, which is also what a visitor
     would see, so there is no separate preview mode to keep in sync. */
  var editingCard = null;

  /* The grid's column count changes at two breakpoints. Read the real one
     rather than hardcoding it, so the card lands under the right row. */
  function columnCount() {
    var t = window.getComputedStyle(grid).gridTemplateColumns;
    var n = t ? t.split(' ').filter(Boolean).length : 5;
    return n > 0 ? n : 5;
  }

  /* ── The squares ───────────────────────────────────────────────────── */

  function buildSquare(i) {
    var app = appAt(i);
    var st  = statusOf(app);
    var src = shotSrc(app);
    var showShot = st === 'published' && src;

    /* Visitors can only open squares that have something to show; in edit mode
       every square opens, because that is how a status gets set in the first
       place. */
    var openable = editMode || (app && (st !== 'todo' || app.name));

    var li   = document.createElement('li');
    var tile = document.createElement(openable ? 'button' : 'div');
    tile.className = 'sq sq--' + st + (showShot ? ' sq--shot' : '') +
                     (openable ? ' sq--live' : '');

    if (showShot) {
      var img = document.createElement('img');
      img.className = 'sq__shot';
      img.alt = '';
      /* NOT lazy, and `src` is assigned LAST, after the error handler below is
         attached. Setting src first lets a fast 404 fire `error` before anyone
         is listening, which is exactly how a dropped screenshot silently failed
         to appear. Lazy-loading made it worse by deferring the load entirely. */
      /* The saved path is tried first, because it is the full-quality file that
         actually ships. It will 404 right after a drop, though — the image is
         only in localStorage until it is saved into images/apps/ — so fall back
         to the stored preview before giving up on the flat colour. Without this
         step a freshly dropped screenshot never appears on the square. */
      img.addEventListener('error', function onErr() {
        img.removeEventListener('error', onErr);
        markBroken(app.shot);              // do not try this path again
        if (app._shotPreview && img.src !== app._shotPreview) {
          img.src = app._shotPreview;
          img.addEventListener('error', function () {
            img.remove();
            tile.className = 'sq sq--' + st + ' sq--live';
          });
          return;
        }
        img.remove();
        tile.className = 'sq sq--' + st + (openable ? ' sq--live' : '');
      });
      img.src = src;                     // last: the handler above is now live
      tile.appendChild(img);
    }

    var num = document.createElement('span');
    num.className = 'sq__n';
    num.textContent = i;
    tile.appendChild(num);

    var label = 'App ' + i;
    if (app && app.name) label += ': ' + app.name;
    label += ' — ' + (st === 'published' ? 'published' : st === 'started' ? 'started' : 'not started');

    if (openable) {
      tile.type = 'button';
      tile.setAttribute('aria-expanded', openN === i ? 'true' : 'false');
      tile.setAttribute('aria-label', label + '. Open details.');
      (function (n) {
        tile.addEventListener('click', function () { toggleCard(n); });
      })(i);
    } else {
      tile.setAttribute('aria-label', label);
    }

    li.appendChild(tile);
    return li;
  }

  /* ── Image drop zones ──────────────────────────────────────────────── */

  /* Shrink a dropped file to something small enough to keep in localStorage.
     Full-size screenshots would blow the 5MB quota after two or three apps. */
  function downscale(file, maxW, cb) {
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      var scale = Math.min(1, maxW / img.width);
      var c = document.createElement('canvas');
      c.width  = Math.max(1, Math.round(img.width  * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      try { cb(c.toDataURL('image/jpeg', 0.72)); }
      catch (e) { cb(null); }        // tainted canvas, in theory
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    img.src = url;
  }

  function buildDropzone(app, kind, onChange) {
    var isShot = kind === 'shot';
    var wrap = document.createElement('div');
    wrap.className = 'drop' + (isShot ? ' drop--shot' : ' drop--process');

    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.className = 'sr-only';
    input.id = 'file-' + kind + '-' + app.n;

    var preview = document.createElement('img');
    preview.className = 'drop__img';
    preview.alt = '';

    var empty = document.createElement('div');
    empty.className = 'drop__empty';
    empty.innerHTML = '<b>' + (isShot ? 'App screenshot' : 'Behind the scenes') + '</b>' +
      '<span>Drag an image here, or click to choose</span>';

    var caption = document.createElement('p');
    caption.className = 'drop__caption';

    /* Clears both the path and the stored preview. With no image left, a
       published square falls back to its flat status colour, which is the
       behaviour the grid already has for an app that has none yet. */
    var remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'drop__remove';
    remove.textContent = 'Remove image';
    remove.hidden = true;
    remove.addEventListener('click', function (e) {
      e.stopPropagation();                 // the wrapper opens the file picker
      if (!window.confirm('Remove this image?')) return;
      if (isShot) { app.shot = ''; delete app._shotPreview; }
      else        { app.process = ''; delete app._processPreview; }
      Store.clearShot(app.n, kind);     // remove it for everyone, not just here
      var dl = wrap.querySelector('.drop__save');
      if (dl) dl.remove();
      writeDraft();
      paint();
      onChange();
    });

    function paint() {
      var src = isShot ? shotSrc(app) : processSrc(app);
      var stashed = isShot ? app._shotPreview : app._processPreview;
      remove.hidden = !src;

      if (src) {
        /* Handler before src, for the same reason as the squares: a 404 that
           resolves fast would otherwise fire before anything is listening. */
        preview.onerror = function () {
          preview.onerror = null;
          markBroken(isShot ? app.shot : app.process);
          if (stashed && preview.src !== stashed) { preview.src = stashed; return; }
          preview.hidden = true;
          empty.hidden = false;
        };
        preview.src = src;
        preview.hidden = false;
        empty.hidden = true;
      } else {
        preview.hidden = true;
        empty.hidden = false;
      }

      /* The old caption told you which filename to save by hand. Images now go
         to the server themselves, so the only thing worth saying is whether
         this one has actually got there. */
      if (!src) {
        caption.hidden = true;
      } else if (!Store.connected || !Store.canEdit) {
        /* Checked before the stored copy, not after: state.shots is filled in
           locally too, so testing it alone would promise "everyone can see
           this" while the page was offline and nothing had left the browser. */
        caption.textContent = 'Stays in this browser until you sign in.';
        caption.hidden = false;
      } else if (Store.shotFor(app.n, kind)) {
        caption.textContent = Store.saving ? 'Saving…' : 'Saved — visible to everyone.';
        caption.hidden = false;
      } else {
        caption.textContent = 'Saving…';
        caption.hidden = false;
      }
    }

    /* Firebase Storage is not part of this build (Google requires the paid
       Blaze plan for it), so an image is never uploaded anywhere by the site.
       The downscaled preview is local-only — Store never syncs it, on purpose,
       since 30 apps' worth would blow past Firestore's 1MB document limit —
       so it just lets you see what you dropped without waiting. Everyone else
       sees the real image once you've placed the file into web/images/apps/
       on Hostinger, exactly as before Firebase existed. */
    function accept(file) {
      if (!file || !/^image\//.test(file.type)) {
        window.alert('That does not look like an image file.');
        return;
      }

      downscale(file, isShot ? 760 : 560, function (dataUrl) {
        if (!dataUrl) {
          window.alert('That image could not be read. Try a PNG or JPEG.');
          return;
        }
        /* Straight to the server, so it is visible to everyone on every
           device. No file to upload by hand any more, so the path field is
           cleared — leaving a stale one would have the square prefer a file
           that may not exist. */
        if (isShot) { app.shot = ''; app._shotPreview = dataUrl; }
        else        { app.process = ''; app._processPreview = dataUrl; }

        Store.saveShot(app.n, kind, dataUrl);
        writeDraft();
        paint();
        onChange();
      });
    }

    /* Offers the file back under the name the site expects, so saving it into
       web/images/apps/ is a drag rather than a rename. Deliberately a button
       the user presses — nothing downloads on its own. */
    function offerDownload(file, path) {
      var dl = wrap.querySelector('.drop__save');
      if (dl) dl.remove();
      var save = document.createElement('button');
      save.type = 'button';
      save.className = 'drop__save';
      save.textContent = 'Download as ' + path.split('/').pop();
      save.addEventListener('click', function (e) {
        e.stopPropagation();
        var a = document.createElement('a');
        a.href = URL.createObjectURL(file);
        a.download = path.split('/').pop();
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      });
      wrap.appendChild(save);
    }

    wrap.addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) accept(input.files[0]);
    });

    ['dragenter', 'dragover'].forEach(function (ev) {
      wrap.addEventListener(ev, function (e) {
        e.preventDefault(); e.stopPropagation();
        wrap.classList.add('is-over');
      });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      wrap.addEventListener(ev, function (e) {
        e.preventDefault(); e.stopPropagation();
        wrap.classList.remove('is-over');
      });
    });
    wrap.addEventListener('drop', function (e) {
      var dt = e.dataTransfer;
      if (dt && dt.files && dt.files[0]) accept(dt.files[0]);
    });

    wrap.appendChild(preview);
    wrap.appendChild(empty);
    wrap.appendChild(input);
    paint();

    var holder = document.createElement('div');
    holder.className = 'dropwrap' + (isShot ? ' dropwrap--shot' : ' dropwrap--process');
    holder.appendChild(wrap);
    holder.appendChild(remove);
    holder.appendChild(caption);
    return holder;
  }

  /* ── The opened card ───────────────────────────────────────────────── */

  function buildCard(n) {
    var editing = editMode && editingCard === n;
    var app = editMode ? ensureApp(n) : (appAt(n) || { n: n, status: 'todo' });

    var li = document.createElement('li');
    li.className = 'appcard' + (editing ? ' appcard--editing' : '');
    li.setAttribute('tabindex', '-1');
    li.appendChild(editing ? cardEditView(app, n) : cardReadView(app, n));
    return li;
  }

  /* ── The card as everyone sees it ──────────────────────────────────── */

  function cardReadView(app, n) {
    var st = statusOf(app);
    var frag = document.createDocumentFragment();

    /* Images first and full width: the screenshot is the point of the card,
       so it gets the space rather than sharing a row with the text. */
    var media = document.createElement('div');
    media.className = 'appcard__media';
    var shot = shotSrc(app), proc = processSrc(app);

    if (shot) media.appendChild(readImage(shot, app._shotPreview,
      'Screenshot of ' + (app.name || 'app ' + n), 'shot'));
    if (proc) media.appendChild(readImage(proc, app._processPreview,
      'Behind the scenes of ' + (app.name || 'app ' + n), 'process'));
    if (shot || proc) frag.appendChild(media);

    var body = document.createElement('div');
    body.className = 'appcard__body';

    var head = document.createElement('div');
    head.className = 'appcard__head';

    var eyebrow = document.createElement('p');
    eyebrow.className = 'appcard__num';
    eyebrow.textContent = 'App ' + n + ' of ' + TARGET;
    head.appendChild(eyebrow);

    var badge = document.createElement('span');
    badge.className = 'appcard__badge appcard__badge--' + st;
    badge.textContent = st === 'published' ? 'Published'
                      : st === 'started'   ? 'Started' : 'Not started';
    head.appendChild(badge);
    body.appendChild(head);

    var h = document.createElement('h3');
    h.className = 'appcard__name';
    h.textContent = app.name || (st === 'started' ? 'Being built now' : 'Not started yet');
    body.appendChild(h);

    if (app.desc) {
      var d = document.createElement('p');
      d.className = 'appcard__desc';
      d.textContent = app.desc;
      body.appendChild(d);
    }

    if (app.url) {
      var a = document.createElement('a');
      a.className = 'appcard__link';
      a.href = app.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = app.url.replace(/^https?:\/\//, '');
      body.appendChild(a);
    }

    var foot = document.createElement('div');
    foot.className = 'appcard__foot';

    if (app.caseStudy) {
      var cs = document.createElement('button');
      cs.type = 'button';
      cs.className = 'ghostbtn';
      cs.setAttribute('data-goto', 'study');
      cs.textContent = 'Read the case study';
      foot.appendChild(cs);
    }

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'appcard__close';
    close.textContent = 'Close';
    close.addEventListener('click', function () { toggleCard(n); });
    foot.appendChild(close);
    body.appendChild(foot);

    /* The pencil floats over the corner so it never pushes the content around,
       and only exists for the signed-in owner. */
    if (editMode) {
      var pen = document.createElement('button');
      pen.type = 'button';
      pen.className = 'appcard__edit';
      pen.setAttribute('aria-label', 'Edit app ' + n);
      pen.title = 'Edit';
      pen.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
        '<path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 ' +
        '7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
      pen.addEventListener('click', function () {
        editingCard = n;
        renderGrid();
      });
      body.appendChild(pen);
    }

    frag.appendChild(body);
    return frag;
  }

  function readImage(src, fallback, alt, kind) {
    var fig = document.createElement('figure');
    fig.className = 'appshot appshot--' + kind;
    var img = document.createElement('img');
    img.alt = alt;
    /* The saved path is tried first — it is the full-quality file that ships —
       but it 404s until that file has actually been uploaded, which is the
       normal state right after dropping an image. Fall back to the stored
       preview before giving up, or the picture silently disappears from the
       card while still showing on the square. Handler before src, so a fast
       404 cannot fire before anything is listening. */
    img.addEventListener('error', function onErr() {
      img.removeEventListener('error', onErr);
      markBroken(src);                     // do not try this path again
      if (fallback && img.src !== fallback) {
        img.addEventListener('error', function () { fig.remove(); });
        img.src = fallback;
        return;
      }
      fig.remove();
    });
    img.src = src;
    fig.appendChild(img);
    return fig;
  }

  /* ── The card while it is being edited ─────────────────────────────── */

  function cardEditView(app, n) {
    var frag = document.createDocumentFragment();

    var media = document.createElement('div');
    media.className = 'appcard__media';
    media.appendChild(buildDropzone(app, 'shot', function () {
      writeDraft(); renderGrid();
    }));
    media.appendChild(buildDropzone(app, 'process', function () {
      writeDraft(); renderGrid();
    }));
    frag.appendChild(media);

    var body = document.createElement('div');
    body.className = 'appcard__body';

    var eyebrow = document.createElement('p');
    eyebrow.className = 'appcard__num';
    eyebrow.textContent = 'Editing app ' + n + ' of ' + TARGET;
    body.appendChild(eyebrow);

    body.appendChild(fieldLabel('Title', 'app-name-' + n));
    var nameField = document.createElement('input');
    nameField.type = 'text';
    nameField.id = 'app-name-' + n;
    nameField.className = 'appcard__nameinput';
    nameField.value = app.name || '';
    nameField.placeholder = 'Add title here';
    nameField.addEventListener('input', function () { app.name = nameField.value; });
    body.appendChild(nameField);

    body.appendChild(fieldLabel('Description', 'app-desc-' + n));
    var descField = document.createElement('textarea');
    descField.id = 'app-desc-' + n;
    descField.className = 'appcard__descinput';
    descField.rows = 4;
    descField.value = app.desc || '';
    descField.placeholder = 'Add description here';
    descField.addEventListener('input', function () { app.desc = descField.value; });
    body.appendChild(descField);

    body.appendChild(fieldLabel('Link to the published app', 'app-url-' + n));
    var urlField = document.createElement('input');
    urlField.type = 'url';
    urlField.id = 'app-url-' + n;
    urlField.className = 'appcard__urlinput';
    urlField.value = app.url || '';
    urlField.placeholder = 'https://link-to-the-published-app';
    urlField.addEventListener('input', function () { app.url = urlField.value; });
    body.appendChild(urlField);

    body.appendChild(buildStatusPicker(app));

    var foot = document.createElement('div');
    foot.className = 'appcard__foot';

    /* Edits are already written as they are typed — this button is about
       leaving edit mode, so it also flushes rather than only closing. */
    var save = document.createElement('button');
    save.type = 'button';
    save.className = 'appcard__save';
    save.textContent = 'Save';
    save.addEventListener('click', function () {
      editingCard = null;
      if (Store.saveNow) Store.saveNow(); else writeDraft();
      renderGrid();
    });
    foot.appendChild(save);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'appcard__close';
    close.textContent = 'Close';
    close.addEventListener('click', function () {
      editingCard = null;
      writeDraft();
      toggleCard(n);
    });
    foot.appendChild(close);

    body.appendChild(foot);
    frag.appendChild(body);
    return frag;
  }

  /* A real <label>, not just a styled span: it names the field for screen
     readers and makes the whole caption a click target for it. */
  function fieldLabel(text, forId) {
    var l = document.createElement('label');
    l.className = 'editlabel';
    l.setAttribute('for', forId);
    l.textContent = text;
    return l;
  }

  function wrapFramed(img, kind) {
    var w = document.createElement('div');
    w.className = 'appcard__shotwrap' + (kind === 'process' ? ' appcard__shotwrap--process' : '');
    w.appendChild(img);
    return w;
  }

  function emptyFrame(text, kind) {
    var w = document.createElement('div');
    w.className = 'appcard__shotwrap' + (kind === 'process' ? ' appcard__shotwrap--process' : '');
    var e = document.createElement('div');
    e.className = 'appcard__shot appcard__shot--empty';
    e.textContent = text;
    w.appendChild(e);
    return w;
  }

  /* Radios rather than buttons: keyboard support, arrow-key movement between
     options and correct screen-reader semantics all come for free. */
  function buildStatusPicker(app) {
    var set = document.createElement('fieldset');
    set.className = 'statusset';

    var legend = document.createElement('legend');
    legend.className = 'statusset__legend';
    legend.textContent = 'Status';
    set.appendChild(legend);

    var row = document.createElement('div');
    row.className = 'statusset__row';

    STATUSES.forEach(function (s) {
      var lab = document.createElement('label');
      lab.className = 'statusopt statusopt--' + s.id;

      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'status-' + app.n;
      radio.value = s.id;
      radio.className = 'statusopt__input';
      radio.checked = statusOf(app) === s.id;
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        app.status = s.id;
        writeDraft(appData);
        renderGrid();
      });

      var dot = document.createElement('span');
      dot.className = 'statusopt__dot';

      var txt = document.createElement('span');
      txt.className = 'statusopt__txt';
      txt.textContent = s.label;

      lab.appendChild(radio);
      lab.appendChild(dot);
      lab.appendChild(txt);
      row.appendChild(lab);
    });

    set.appendChild(row);
    return set;
  }

  /* ── Render ────────────────────────────────────────────────────────── */

  /* Named renderGrid, NOT render: there is already a render() above that draws
     the case-study screens, and two function declarations in one scope means
     the later one silently wins. Calling this one from goTo() left the story
     frozen on screen 0 with no error anywhere. */
  function renderGrid() {
    /* Every redraw records what it drew, so a store event arriving straight
       afterwards (our own save echoing back) is recognised as a no-op instead
       of causing a second, identical redraw. */
    lastSig = appsSignature();

    /* Keep focus where the user left it — this redraws on every keystroke's
       change event and on every status flip. */
    var active = document.activeElement;
    var restore = null;
    if (active && grid.contains(active)) {
      restore = { cls: active.className, val: active.value,
                  start: active.selectionStart, end: active.selectionEnd };
    }

    grid.innerHTML = '';
    for (var i = 1; i <= TARGET; i++) grid.appendChild(buildSquare(i));

    if (openN !== null) {
      var cols  = columnCount();
      var row   = Math.floor((openN - 1) / cols);
      var after = Math.min((row + 1) * cols, TARGET);
      var card  = buildCard(openN);
      if (after >= grid.children.length) grid.appendChild(card);
      else grid.insertBefore(card, grid.children[after]);
    }

    if (restore) {
      var again = grid.querySelector('.' + restore.cls.split(' ')[0]);
      if (again && again.focus) {
        again.focus();
        if (again.setSelectionRange && restore.start != null) {
          try { again.setSelectionRange(restore.start, restore.end); } catch (e) {}
        }
      }
    }

    var published = 0;
    for (var k = 0; k < appData.length; k++) {
      if (statusOf(appData[k]) === 'published') published++;
    }
    document.getElementById('shippedCount').textContent = published;
    document.getElementById('meterFill').style.transform =
      'scaleX(' + (published / TARGET) + ')';
    document.querySelector('.meter')
      .setAttribute('aria-label', published + ' of ' + TARGET + ' apps published');
  }

  function toggleCard(n) {
    var wasOpen = openN === n;
    openN = wasOpen ? null : n;
    /* Closing a card, or opening a different one, always drops back to the
       read view — otherwise a card reopens mid-edit for no obvious reason. */
    if (editingCard !== null && editingCard !== openN) editingCard = null;
    renderGrid();
    if (!wasOpen) {
      var card = grid.querySelector('.appcard');
      if (card) card.focus();
    } else {
      var sq = grid.children[n - 1] && grid.children[n - 1].firstChild;
      if (sq && sq.focus) sq.focus();
    }
  }

  if (window.ResizeObserver) {
    /* Only a change in COLUMN COUNT needs a re-render — that is the one thing
       that moves the open card to a different row. Re-rendering on any size
       change fed back on itself: the render rebuilt the card, the card's image
       loaded and changed the grid's height, the observer fired again, and the
       card flickered for as long as it took the image sizes to settle.

       Held in a variable: an unreferenced ResizeObserver can be collected. */
    var lastCols = columnCount();
    var gridRo = new ResizeObserver(function () {
      var cols = columnCount();
      if (cols === lastCols) return;
      lastCols = cols;
      if (openN !== null) renderGrid();
    });
    gridRo.observe(grid);
  }

  /* ── Export ────────────────────────────────────────────────────────── */

  function exportApps() {
    var lines = appData.map(function (a) {
      var o = { n: a.n, status: a.status || 'todo', name: a.name || '', desc: a.desc || '',
                url: a.url || '', shot: a.shot || '', process: a.process || '' };
      if (a.caseStudy) o.caseStudy = true;
      return '  ' + JSON.stringify(o) + ',';
    });
    var text = 'window.APPS = [\n' + lines.join('\n') + '\n];';

    var box = document.createElement('textarea');
    box.value = text;
    box.className = 'exportbox';
    document.body.appendChild(box);
    box.focus();
    box.select();

    var done = document.createElement('button');
    done.type = 'button';
    done.className = 'exportbox__done';
    done.textContent = 'Done';
    done.addEventListener('click', function () { box.remove(); done.remove(); });
    document.body.appendChild(done);
  }

  /* ── The edit bar ──────────────────────────────────────────────────── */

  var bar = document.createElement('div');
  bar.className = 'editbar';
  bar.hidden = true;

  var tag = document.createElement('span');
  tag.className = 'editbar__tag';
  bar.appendChild(tag);

  function barButton(label, ghost, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'editbar__btn' + (ghost ? ' editbar__btn--ghost' : '');
    b.textContent = label;
    b.addEventListener('click', fn);
    bar.appendChild(b);
    return b;
  }

  /* A real file on disk. The one backup that survives losing the browser AND
     the Firebase project, so it is the first button rather than the last. */
  barButton('Download backup', false, function () { Store.downloadBackup(); });

  var restoreInput = document.createElement('input');
  restoreInput.type = 'file';
  restoreInput.accept = 'application/json,.json';
  restoreInput.hidden = true;
  restoreInput.addEventListener('change', function () {
    var f = restoreInput.files && restoreInput.files[0];
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var parsed = JSON.parse(r.result);
        var apps = parsed.apps || parsed;
        if (!apps.length) throw new Error('no apps in that file');
        if (!window.confirm('Replace the current tracker with the ' + apps.length +
                            ' squares in this backup?')) return;
        Store.restore(apps);
        renderGrid();
      } catch (e) {
        window.alert('That file could not be read as a backup: ' + e.message);
      }
      restoreInput.value = '';
    };
    r.readAsText(f);
  });
  bar.appendChild(restoreInput);
  barButton('Restore from file', true, function () { restoreInput.click(); });

  /* Undo, one step at a time, from the snapshots kept on every save. */
  barButton('Undo last change', true, function () {
    var hist = Store.history();
    if (hist.length < 2) {
      window.alert('Nothing to undo yet — snapshots start once you make changes.');
      return;
    }
    if (!window.confirm('Go back to how the tracker looked before the last change?')) return;
    Store.restore(hist[1].apps);
    renderGrid();
  });

  /* Kept for the offline case: with no Firebase, apps.js is still the only way
     to publish, so the copy-paste route has to remain available. */
  var expBtn = barButton('Export to apps.js', true, exportApps);

  /* Inside the challenge section, directly after the squares: that ties it to
     the thing it edits and means it disappears with the rest of the home view
     when the case study or About page is open, without needing its own
     visibility rule. */
  grid.parentNode.appendChild(bar);

  /* ── Reacting to the store ─────────────────────────────────────────── */

  var authWrap   = document.getElementById('authWrap');
  var authBtn    = document.getElementById('authBtn');
  var authBtnTxt = document.getElementById('authBtnTxt');
  var authArrow  = document.getElementById('authArrow');
  var authPanel  = document.getElementById('authPanel');
  var authForm   = document.getElementById('authForm');
  var authSignedIn = document.getElementById('authSignedIn');
  var authWho    = document.getElementById('authWho');
  var authOut    = document.getElementById('authOut');
  var authEmail = document.getElementById('authEmail');
  var authPass  = document.getElementById('authPass');
  var authErr   = document.getElementById('authErr');

  /* One place that opens and closes the panel, so the arrow, the aria state and
     the panel can never disagree with each other. Every path below goes through
     it — that is what the first version got wrong: signing out returned early
     and left the form stuck open. */
  function setAuthPanel(open) {
    if (!authPanel) return;
    authPanel.hidden = !open;
    authBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    /* Only send focus into the email field when that is actually what opened;
       when signed in the panel holds a sign-out button instead. */
    if (open) (Store.user ? authOut : authEmail).focus();
  }

  /* The button always just opens and closes the panel. What is *inside* the
     panel changes with sign-in state — the form when signed out, a sign-out
     button when signed in — so the button never has two different jobs and can
     never leave the panel stranded open. */
  if (authBtn) {
    authBtn.addEventListener('click', function () {
      setAuthPanel(authPanel.hidden);
    });
  }

  if (authOut) {
    authOut.addEventListener('click', function () {
      setAuthPanel(false);
      Store.signOut();
    });
  }

  if (authPanel) {
    authForm.addEventListener('submit', function (e) {
      e.preventDefault();
      authErr.hidden = true;
      Store.signIn(authEmail.value.trim(), authPass.value).then(function (result) {
        /* Close only on success. A wrong password has to leave the form open,
           or the error message under it would vanish before it was read. */
        if (result) { setAuthPanel(false); authPass.value = ''; }
      });
    });

    /* Closing on outside-click matches every other small overlay on the site
       (the export box, the About page) rather than trapping focus in a modal
       that has to be explicitly dismissed. */
    document.addEventListener('click', function (e) {
      if (!authPanel.hidden && authWrap && !authWrap.contains(e.target)) {
        setAuthPanel(false);
      }
    });

    /* Escape is the other way out people reach for. */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !authPanel.hidden) {
        setAuthPanel(false);
        authBtn.focus();
      }
    });
  }

  /* Pictures added before images were syncable live in this browser only, as
     `_shotPreview` in localStorage — which is why they showed on the machine
     that added them and nowhere else. The first time the owner signs in with a
     working connection, push any of those to the server so they become visible
     to everyone. Runs once per page load and skips anything already up. */
  var migratedImages = false;

  function migrateLocalImages() {
    if (migratedImages || !Store.connected || !Store.canEdit) return;
    migratedImages = true;

    var pending = [];
    appData.forEach(function (a) {
      if (a._shotPreview && !Store.shotFor(a.n, 'shot')) {
        pending.push({ n: a.n, kind: 'shot', data: a._shotPreview });
      }
      if (a._processPreview && !Store.shotFor(a.n, 'process')) {
        pending.push({ n: a.n, kind: 'process', data: a._processPreview });
      }
    });
    if (!pending.length) return;

    /* One at a time rather than all at once: 30 simultaneous writes is a good
       way to get rate-limited, and there is no hurry. */
    (function next(i) {
      if (i >= pending.length) { renderGrid(); return; }
      var job = pending[i];
      Store.saveShot(job.n, job.kind, job.data).then(function () { next(i + 1); });
    })(0);
  }

  function syncFromStore(s) {
    /* Deliberately after the store reports ready, so shotFor() reflects what is
       actually on the server before deciding what still needs uploading. */
    if (s.ready) migrateLocalImages();
    /* Whether the editor is available can now change while the page is open —
       signing in or out flips it — so the grid has to be redrawn, not just
       shown or hidden. */
    var wasEditing = editMode;
    editMode = s.canEdit;

    if (authWrap) authWrap.hidden = !s.connected;
    /* Only the label changes — writing to the button's textContent would delete
       the arrow element inside it. The arrow stays visible in both states: it
       is the affordance that says this control opens something, and hiding it
       when signed in made the button change shape on sign-in. */
    if (authBtnTxt) authBtnTxt.textContent = s.user ? 'Signed in' : 'Sign in';
    /* Swap the panel's contents to match the state. */
    if (authForm)     authForm.hidden     = !!s.user;
    if (authSignedIn) authSignedIn.hidden = !s.user;
    if (authWho && s.user) authWho.textContent = s.user.email || 'Signed in';

    /* A failed sign-in is shown right where the password was typed, not in
       the edit bar — that bar is about to be hidden anyway, since a failed
       sign-in means canEdit is still false. */
    if (authErr && s.error && /Sign-in failed/.test(s.error)) {
      authErr.textContent = s.error.replace('Sign-in failed: ', '');
      authErr.hidden = false;
    }

    bar.hidden = !s.canEdit;
    /* Shown to the owner again, not hidden once Firestore is live. Export is
       no longer about publishing the grid — the server does that — it is how
       the offline fallback in apps.js gets refreshed. With no way to re-export,
       that fallback silently rots into last month's grid. Still hidden from
       visitors, who have nothing to export.
    */
    expBtn.hidden = !s.canEdit;
    tag.textContent = !s.connected
      ? 'Offline — changes stay in this browser'
      : (s.saving ? 'Saving…' : 'Live — saved for everyone');

    /* A sign-in error already went to the form above; showing it here too
       would also force the edit bar open for a signed-out visitor who just
       mistyped a password, which is not theirs to see. Every other error
       (a save failing, the read subscription dying) is real operator news and
       belongs in the bar. */
    if (s.error && !/Sign-in failed/.test(s.error)) {
      tag.textContent = s.error;
      bar.hidden = false;
    }

    if (wasEditing !== s.canEdit) renderGrid();
  }

  Store.onChange(syncFromStore);
  syncFromStore(Store);

  /* Remote updates replace the shared array, so the squares do need repainting
     — but the store also emits for things that change no data at all: a save
     starting, the same save finishing, Firestore echoing our own write back
     locally and then again from the server. Rebuilding the grid for each of
     those is what made an open card flash repeatedly after every edit.

     So: compare a signature of what is actually drawn, and only redraw when it
     differs. Typing is unaffected either way — the inputs write to the model
     without re-rendering, and this now stays quiet while they do. */
  var lastSig = appsSignature();

  function appsSignature() {
    var parts = [];
    for (var i = 0; i < appData.length; i++) {
      var a = appData[i];
      parts.push([a.n, a.status || '', a.name || '', a.desc || '', a.url || '',
                  a.shot || '', a.process || '',
                  a._shotPreview ? 1 : 0, a._processPreview ? 1 : 0].join(''));
    }
    /* The synced screenshots belong in this signature too. They arrive on
       their OWN Firestore subscription, separate from the tracker document
       and normally a moment later, because the image documents are far
       bigger. Built from appData alone, the signature looked identical when
       that second delivery landed, so the redraw was skipped and the squares
       kept the flat colour they were first drawn with. Visitors saw a stale
       grid until some unrelated event forced a full render — opening a card
       was the usual one, which is exactly the reported "tap one square and
       the rest appear". The owner never saw it, because shotsCacheRead()
       fills the pictures in from localStorage before the very first render. */
    return parts.join('') + '' + shotsSignature();
  }

  /* Length rather than content: comparing thirty data URLs character by
     character on every store event is real work for no gain, and a replaced
     screenshot practically never encodes to exactly the same size. */
  function shotsSignature() {
    var shots = Store.shots || {};
    var parts = [];
    for (var n in shots) {
      if (!shots.hasOwnProperty(n)) continue;
      var s = shots[n] || {};
      parts.push(n + '' + (s.shot || '').length + '' + (s.process || '').length);
    }
    return parts.sort().join('');
  }

  Store.onChange(function () {
    var sig = appsSignature();
    if (sig === lastSig) return;
    lastSig = sig;
    renderGrid();
  });

  renderGrid();

  // Landing page = the portfolio; #challenge opens the 30-app page.
  setView(location.hash === '#challenge' ? 'home' : 'study');
  window.addEventListener('hashchange', function () {
    if (location.hash === '#challenge') setView('home');
    else if (currentView === 'home') setView('study');
  });
})();
