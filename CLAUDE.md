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
- `portfolio.css` — the landing page (Dec 2026 minimal version, MM's
  "portfolio1" reference): centred pill nav, plain underlined tabs, covers
  with one big picture, decision slides. Otso colours (paper #F7F1E7, green
  #2F5E43, sage #D7E2CC, Inter). Scoped to `.pf-*` / `body[data-view="study"]`
  / `.about, .work` (variables only), so the challenge page is untouched.
- `app.js` — views (`setView`, fires `pf:view`), About, Other projects,
  mobile menu, challenge grid, sign-in (Firebase via store.js).
- `portfolio.js` — tabs (sticky, thin progress line), ↓ on every slide and
  ← → keys, "Case study N →" at the end of a study, proximity scroll snap
  (big screens with a mouse), lightbox (`img[data-zoom]` + `data-gallery`),
  current nav pill, EN/FI switch.
- `theme.js` + the moon button `#pfTheme` — dark mode (Otso's colours): class
  `html.pf-dark`, set before first paint from localStorage `pfDark`. Dark
  values are the `html.pf-dark` block at the end of portfolio.css (variables +
  green buttons kept deep green #40805B). Hidden on the challenge page.
- Sign in (`#authWrap`) is the last item in `.pf-tools` (far right) on wide
  screens; at ≤ 1020px (menu button shows from there — the bar can't fit
  the nav + 3 buttons below that) portfolio.js `placeSignIn` moves it to the
  end of the menu.
- Hero post-it `.pf-ai-note` ("These days I prototype mostly with AI" /
  "Otso 2.0 was made this way", MM's words, 11 Dec 2026): anchored to the top
  of the photo, lifted so it only touches the top of the head — never the face.
- `i18n.js` — Finnish: a dictionary English text → Finnish, applied to text
  nodes and alt/aria-label/title. Text not in the list stays English. Add a
  row there for every new visible text. Choice saved in localStorage `pfLang`.

## Case studies (Dec 2026: fewer slides, headings carry the message)
- A study = `<article class="pf-cs" data-study=…>` of `.pf-slide`s; the first
  is the cover (`.pf-cover`: tag, title, one line, picture). Each other slide:
  `.pf-step` pill, an `h3.pf-h` = `.pf-h__why` (the research, grey) + the
  decision (black), then `.pf-ba` before → after pictures. Every slide ends
  with `.pf-down` (↓) or, on the last one, `.pf-next` ("Case study N →").
- Otso = cover + MM's 5 decisions (her wording, 1 Dec 2026): 4 users → one-tap
  feelings + 4-word why; 3 users → after-session questions removed; Google
  verification + standing out → rebrand to Otso; "the more polished, the more
  functional" → polished design; paying user → Create a course sooner.
- Otso screenshots (`images/otso/`) are REAL: v2 from the web app
  (intentional-youtube-source `store/render-flow.mjs` at 2×), v1 from
  `Extension-Package2` (the June 2026 v1.0.0 package), early designs from
  `design-reference/`, cover = `store/hero-wide.png` (cropped).
- **Honesty rules (MM's playbook):** only claims she has made or that are
  documented; translations keep every number exactly.
- Case study 2 shows the results deck (MM's decision, 1 Dec 2026), without
  the organisation's name and without the raw-data slide (link to the sheet).
  Slides: `images/omnia/slides/fi|en/01–12.webp` = Google Slides "Nuorten
  minitutkimus – tulokset" + its copy "Youth mini-study – results (EN)" in
  MM's Drive (pages 2–12 + 14). Slide 2 (the paper questionnaire) is Finnish
  in both; the English ideas slide (12) was rebuilt as HTML because the
  original is a picture. Re-export both decks if MM edits them.
