# mariannemiettinen.com — portfolio

## Owner
MM — UX designer, non-coder. She reviews visual output; Claude writes the code.
Keep it plain HTML + CSS + JS (no build step, no npm), well commented.

## Publishing
Push to `main` on GitHub → MM clicks **Redeploy** in Hostinger (hPanel, Git).
Nothing goes live until she does. Bump the `?v=` number on a file's line in
`index.html` whenever that file changes (cache-buster).
Challenge screenshots (`images/apps/…`) live only on Hostinger, not in git —
the 404s for them locally are expected.

## Two views on one page (`index.html`)
- **Landing page** = `<main id="stage">`, view `"study"` (default address).
  Hero ("Hi, I'm Marianne Miettinen" + drawn arrow to the photo, from MM's
  hand-drawn design) → 3 case-study tabs → the chosen case study as "slides"
  → "Case Study N →" → contact footer.
- **30AppsBySep30 Challenge** = `<main id="home">`, view `"home"`, address
  `#challenge`. Keeps its ORIGINAL dark design (styles.css) on purpose.
- About Me (`#about`) and Other projects (`#work`) are full-page layers over
  either view. **Don't reuse the ids `work`, `about`, `home`, `stage`.**

## Files
- `styles.css` — original design (challenge page, About / Other projects layout).
- `portfolio.css` — the landing page, Otso colours (paper #F7F1E7, green
  #2F5E43, sage #D7E2CC, Inter). Scoped to `.pf-*` / `body[data-view="study"]`
  / `.about, .work` (variables only), so the challenge page is untouched.
- `app.js` — views (`setView`, fires a `pf:view` event), About, Other
  projects, mobile menu, challenge grid, sign-in (Firebase via store.js).
- `portfolio.js` — tabs, slide numbering + chapter lists, the fixed study bar
  (which study / chapter / progress, prev-next), ← → keys, proximity scroll
  snap (big screens with a mouse only), compare sliders, v1→v2 explorer,
  lightbox (`data-zoom`, `data-zoom-src`, `data-gallery`), check-in game.

## Case studies
- A study = `<article class="pf-cs" data-study=…>`; each `<section
  class="pf-slide" data-title=…>` is one chapter (the first is the cover).
  Numbers, chapter chips and the study bar are built from these by JS — add
  or remove a slide and everything follows. Links: `#otso`,
  `#youth-research`, `#castifai`.
- Otso screenshots (`images/otso/`) are REAL: v2 from the web app
  (intentional-youtube-source `store/render-flow.mjs` at 2×), v1 from
  `Extension-Package2` (the June 2026 v1.0.0 package) run locally, early
  designs from `design-reference/`. Same story in both: piano lessons, 30 min.
- **Honesty rules (from MM's playbook):** only claims she has made or that
  are documented (Otso CHANGELOG). Case study 2 does NOT name the
  organisation or show findings until it approves; the results image is
  blurred on purpose. Don't claim outcomes that weren't measured.
