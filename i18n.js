/* ═══════════════════════════════════════════════════════════════════════
   Finnish for the portfolio (EN / FI switch in the top bar, Dec 2026)

   How it works (same idea as Otso): every visible text and the alt /
   aria-label / title texts are looked up in FI below by their English
   wording. Switching to Finnish swaps them; switching back restores the
   original English. Text that isn't in the list simply stays in English
   (e.g. the app names in the 30-app grid, which come from the database).

   To change a translation: edit the Finnish on the right. To add one: copy
   the English exactly as it shows on the page (spaces don't matter).
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var FI = {
    // ── top bar ──
    'Case studies': 'Tapaustutkimukset',
    '30AppsBySep30 Challenge': '30AppsBySep30-haaste',
    'Other projects': 'Muut projektit',
    'About Me': 'Minusta',
    'Sign in': 'Kirjaudu',
    'Email': 'Sähköposti',
    'Password': 'Salasana',
    'Sign out': 'Kirjaudu ulos',
    'Open menu': 'Avaa valikko',
    'Close menu': 'Sulje valikko',

    // ── hero ──
    "Hi, I'm": 'Hei, olen',
    'UX / Product Designer · Espoo, Finland': 'UX- ja tuotesuunnittelija · Espoo',
    'These days I prototype mostly with AI': 'Nykyään teen prototyypit enimmäkseen tekoälyllä',
    'Otso 2.0 was made this way': 'Otso 2.0 tehtiin näin',
    'I design research-informed products that help people spend their time with intention.':
      'Suunnittelen tutkimukseen perustuvia palveluita, jotka auttavat käyttämään aikaa tarkoituksellisesti.',
    'See my case studies': 'Katso tapaustutkimukset',
    'LinkedIn (opens in a new tab)': 'LinkedIn (avautuu uuteen välilehteen)',
    'Marianne Miettinen, smiling, in a red patterned top.': 'Marianne Miettinen hymyilee punaisessa kuviollisessa paidassa.',

    // ── tabs ──
    'Case study 1': 'Tapaustutkimus 1',
    'Case study 2': 'Tapaustutkimus 2',
    'Case study 3': 'Tapaustutkimus 3',
    'Next slide': 'Seuraava dia',

    // ── case study 1: Otso ──
    'Helping people watch videos with intention, not distraction.': 'Auttaa katsomaan videoita tarkoituksella, ei huomaamatta.',
    'otso.website (opens in a new tab)': 'otso.website (avautuu uuteen välilehteen)',
    'Chrome Web Store (opens in a new tab)': 'Chrome Web Store (avautuu uuteen välilehteen)',
    'Otso promo: Stop losing hours to YouTube. Check in with how you feel, then choose what to watch — and for how long. www.otso.website':
      'Otson mainoskuva: Stop losing hours to YouTube. Tunnista ensin tunteesi, valitse sitten mitä katsot — ja kuinka kauan. www.otso.website',
    'Decision 1 / 5': 'Päätös 1 / 5',
    'Decision 2 / 5': 'Päätös 2 / 5',
    'Decision 3 / 5': 'Päätös 3 / 5',
    'Decision 4 / 5': 'Päätös 4 / 5',
    'Decision 5 / 5': 'Päätös 5 / 5',
    'Before': 'Ennen',
    'User needed to write 4–6 rows of text before proceeding': 'Käyttäjän piti kirjoittaa 4–6 riviä tekstiä ennen kuin pääsi eteenpäin',
    "Before: a low-fidelity wireframe, 'Your intention for this session', with several rows of text to write before Continue.":
      'Ennen: rautalankamalli ”Your intention for this session”, jossa piti kirjoittaa useita rivejä tekstiä ennen Jatka-painiketta.',
    'After': 'Jälkeen',
    '4 users said writing 6 rows of text was annoying.': '4 käyttäjää sanoi, että kuuden tekstirivin kirjoittaminen ärsytti.',
    'So feelings became one tap, and the explanation 4 words.': 'Siksi tunne valitaan nyt yhdellä napautuksella, ja selitykseen riittää 4 sanaa.',
    '3 users said the questions after a session were annoying.': '3 käyttäjää sanoi, että session jälkeiset kysymykset ärsyttivät.',
    'So I removed them.': 'Siksi poistin ne.',
    "Google's security verification requires a brand of its own, and I wanted to stand out.":
      'Googlen tietoturvatarkistus vaatii oman brändin, ja halusin erottua.',
    'So Intentional YouTube became Otso.': 'Siksi Intentional YouTubesta tuli Otso.',
    'Design principle: the more polished something looks, the better it seems to work.':
      'Suunnitteluperiaate: mitä viimeistellymmältä jokin näyttää, sitä paremmin se tuntuu toimivan.',
    'So I polished the whole design.': 'Siksi viimeistelin koko ilmeen.',
    'A user who was willing to pay wanted to create courses.': 'Maksuhalukas käyttäjä halusi luoda kursseja.',
    'So I built "Create a course" sooner than planned.': 'Siksi rakensin Luo kurssi -toiminnon suunniteltua aiemmin.',
    'Create a course': 'Luo kurssi',
    'My Courses': 'Omat kurssit',
    'Before: an early design asking the user to write why they feel sad, in a large text box.':
      'Ennen: varhainen versio, jossa käyttäjä kirjoitti isoon tekstikenttään, miksi hän on surullinen.',
    'After: feelings as one-tap choices, grouped as pleasant, unpleasant and unclear.':
      'Jälkeen: tunteet yhden napautuksen valintoina, ryhmiteltynä mukaviin, epämukaviin ja epäselviin.',
    'Before: after the videos, a question about your intention for the next hour, needing at least 4 different words.':
      'Ennen: videoiden jälkeen kysymys seuraavan tunnin aikeista, vastaukseen vähintään 4 eri sanaa.',
    "After: the session ends straight on 'Session complete!' with the next activity shown large.":
      'Jälkeen: sessio päättyy suoraan Session complete! -näkymään, jossa seuraava tekeminen näkyy isona.',
    'Before: the time step with a bright pie chart and a coloured timeline.':
      'Ennen: ajan valinta kirkkaan piirakkakaavion ja värikkään aikajanan kanssa.',
    'After: the same step as one calm card with a now-to-finish line.':
      'Jälkeen: sama vaihe yhtenä rauhallisena korttina, jossa näkyy alku- ja loppuaika.',
    'Create a course: picking videos for a course called Piano for beginners.':
      'Luo kurssi: videoiden valinta Piano for beginners -kurssille.',
    'My Courses: the season deadline, progress and the courses.': 'Omat kurssit: kauden määräaika, edistyminen ja kurssit.',

    // ── case study 2 ──
    'Research': 'Tutkimus',
    'Research on unemployed youth': 'Tutkimus työttömistä nuorista',
    'An independent needs study with 49 young people.': 'Omasta aloitteestani tekemä tutkimus ongelmien kartoittamiseksi. Kiersin kyselemässä 49 nuorelta.',
    'Method': 'Menetelmä',
    'Results': 'Tulokset',
    "Here's what they told me.": 'Tässä, mitä he kertoivat.',
    'I asked 49 young people 5 questions and counted every answer from the raw data.':
      'Kysyin 49 nuorelta 5 kysymystä ja laskin jokaisen vastauksen suoraan aineistosta.',
    'The results stay private until the workshop approves.': 'Tulokset pysyvät yksityisinä, kunnes työpaja hyväksyy niiden julkaisun.',
    'Confidential until approved': 'Luottamuksellinen, kunnes hyväksytty',
    "Title slide of the results deck, in Finnish: 'What challenges do workshop participants have in finding work and in their wellbeing?' — 49 respondents, 5 questions.":
      'Tulosesityksen kansidia: ”Mitä haasteita pajalaisilla on työllistymisessä ja hyvinvoinnissa?” — 49 vastaajaa, 5 kysymystä.',
    'A results slide with a ranked bar chart, blurred on purpose so nothing can be read.':
      'Tulosdia, jossa on pylväskaavio. Sumennettu tarkoituksella, jotta mitään ei voi lukea.',

    // ── case study 3 ──
    'Usability testing for an early-stage startup.': 'Käytettävyystestausta alkuvaiheen startupille.',
    'What I did': 'Mitä tein',
    'I used the product like a new customer would.': 'Käytin tuotetta niin kuin uusi asiakas käyttäisi.',
    'And reported every place where it lost me.': 'Ja raportoin jokaisen kohdan, jossa putosin kärryiltä.',
    'Screen recordings': 'Näyttötallenteet',
    'Bugs & payment tests': 'Bugit ja maksutestit',
    'Most valuable features': 'Arvokkaimmat ominaisuudet',
    'Step-by-step reports': 'Vaihe vaiheelta -raportit',
    'Design suggestions': 'Suunnitteluehdotukset',
    "Castifai's landing page before and after my feedback. Before: 'Turn what you watch into what you're known for'. After: 'Turn any video into LinkedIn content in 30 seconds'.":
      'Castifain etusivu ennen palautettani ja sen jälkeen. Ennen: ”Turn what you watch into what you’re known for”. Jälkeen: ”Turn any video into LinkedIn content in 30 seconds”.',

    // ── contact ──
    "Let's talk.": 'Jutellaan.',
    'Open to UX / product design internships and junior roles.': 'Etsin UX- ja tuotesuunnittelun harjoittelu- tai junioritehtäviä.',
    'Based in': 'Sijainti',
    'Espoo, Finland': 'Espoo',

    // ── lightbox ──
    'Enlarged screenshot': 'Suurennettu kuvakaappaus',
    'Close': 'Sulje',
    'Previous picture': 'Edellinen kuva',
    'Next picture': 'Seuraava kuva',

    // ── Other projects ──
    '← Back': '← Takaisin',
    'Research, testing and teaching': 'Tutkimusta, testausta ja opettamista',
    'Three roles alongside the products I build — user research in the public sector, scientific research, and usability testing for a client.':
      'Kolme roolia rakentamieni tuotteiden rinnalla: käyttäjätutkimusta julkisella sektorilla, tieteellistä tutkimusta ja käytettävyystestausta asiakkaalle.',
    'Scientific Researcher': 'Tutkija',
    'Apprenticeship': 'Oppisopimus',
    '2025 · Scientific research · Apprenticeship': '2025 · Tieteellinen tutkimus · Oppisopimus',
    "My supervisors asked me to turn my master's thesis into a real research article.":
      'Ohjaajani pyysivät minua muokkaamaan graduni oikeaksi tieteelliseksi artikkeliksi.',
    'Approach': 'Lähestymistapa',
    "We used the same data from the MathMot international initiative that I had worked on as a research assistant, along with the findings from my master's thesis. I made the data visualisations myself by filtering the dataset in different ways, and discovered new insights through the visualisations.":
      'Käytimme samaa kansainvälisen MathMot-hankkeen aineistoa, jonka parissa olin työskennellyt tutkimusavustajana, sekä graduni tuloksia. Tein datavisualisoinnit itse suodattamalla aineistoa eri tavoin, ja visualisointien avulla löysin uusia havaintoja.',
    'The paper is currently in peer review, as of 2026.': 'Artikkeli on vertaisarvioitavana (2026).',
    'The visualisations': 'Visualisoinnit',
    '1 — clustering the dataset, shown here at iteration 17.': '1 — aineiston klusterointi, tässä iteraatiolla 17.',
    '2 — the three achievement-emotion profiles the clusters revealed.': '2 — klustereista löytyneet kolme suoritustunneprofiilia.',
    '3 — every student in the dataset, grouped by profile and shaded by emotion intensity.':
      '3 — jokainen aineiston oppilas profiileittain, sävytettynä tunteiden voimakkuuden mukaan.',
    'UX Tester': 'UX-testaaja',
    'Castifai — a freelancing client': 'Castifai — freelance-asiakas',
    '2026 · Usability testing · Freelance': '2026 · Käytettävyystestaus · Freelance',
    "I did UX testing during the startup's early phase.": 'Tein UX-testausta startupin alkuvaiheessa.',
    'Recordings of where I, as a user, got stuck.': 'Tallenteita kohdista, joissa jäin käyttäjänä jumiin.',
    'Bug reporting and payment testing': 'Bugiraportointi ja maksujen testaus',
    'Identifying the most valuable features': 'Arvokkaimpien ominaisuuksien tunnistaminen',
    'With screenshots of the problems in user onboarding and conversion.': 'Kuvakaappausten kanssa käyttöönoton ja konversion ongelmista.',
    'Designs, as a bonus for my client': 'Suunnitelmia asiakkaalle bonuksena',
    "Castifai's landing page before my feedback in February 2026, and again in April. Castifai may have updated their design further since my consultation.":
      'Castifain etusivu ennen palautettani helmikuussa 2026 ja uudelleen huhtikuussa. Castifai on voinut muuttaa ulkoasuaan konsultaationi jälkeen.',
    'User Researcher': 'Käyttäjätutkija',
    'Special Needs in my City': 'Erityistarpeet kaupungissani',
    '2025 · User research · Public sector': '2025 · Käyttäjätutkimus · Julkinen sektori',
    'Six steps, from raw Facebook posts to a UX design suggestion.': 'Kuusi vaihetta Facebook-julkaisuista UX-suunnitteluehdotukseen.',
    'Qualitative Facebook analysis': 'Laadullinen Facebook-analyysi',
    'I collected 108 posts from a Facebook group and identified user pain points and themes.':
      'Keräsin 108 julkaisua Facebook-ryhmästä ja tunnistin käyttäjien kipupisteet ja teemat.',
    'Quantitative Facebook analysis': 'Määrällinen Facebook-analyysi',
    "Using Facebook's built-in tools, I identified the posts with most engagement, and the group's trends.":
      'Facebookin omilla työkaluilla tunnistin eniten sitouttaneet julkaisut ja ryhmän trendit.',
    'Creating avatars': 'Avatarien luominen',
    'Based on the Facebook data, I created three avatars describing the parents of special needs children.':
      'Facebook-aineiston pohjalta loin kolme avataria, jotka kuvaavat erityislasten vanhempia.',
    'Creating user journey maps': 'Asiakaspolkujen luominen',
    'Based on the Facebook data, I created a user journey map for each of the three avatars.':
      'Facebook-aineiston pohjalta loin asiakaspolun jokaiselle kolmesta avatarista.',
    'Competitor audit': 'Kilpailija-analyysi',
    'UX design suggestion': 'UX-suunnitteluehdotus',
    'Step 1 — each post coded for its pain point and any tools or solutions mentioned.':
      'Vaihe 1 — jokainen julkaisu koodattu kipupisteen ja mainittujen työkalujen tai ratkaisujen mukaan.',
    'A k-means clustering scatter plot at iteration 17, with the data separated into three coloured clusters, shown beside the Python code that generated it.':
      'K-means-klusteroinnin hajontakuvio iteraatiolla 17: aineisto jakautuu kolmeen värilliseen klusteriin. Vieressä kuvion tuottanut Python-koodi.',
    'Bar chart titled Achievement Emotion Profiles, comparing enjoyment, anxiety and boredom across three profiles: moderate, positive and negative.':
      'Pylväskaavio Achievement Emotion Profiles: innostus, ahdistus ja tylsistyminen kolmessa profiilissa (kohtalainen, myönteinen ja kielteinen).',
    'Three heatmaps side by side, one per profile, each showing every student as a row shaded by the intensity of their enjoyment, anxiety and boredom.':
      'Kolme lämpökarttaa rinnakkain, yksi profiilia kohden: jokainen oppilas on rivi, joka on sävytetty innostuksen, ahdistuksen ja tylsistymisen voimakkuuden mukaan.',
    "Castifai's landing page shown before and after. The before version reads 'Turn what you watch into what you're known for'; the after version reads 'Turn any video into LinkedIn content in 30 seconds'.":
      'Castifain etusivu ennen ja jälkeen. Ennen: ”Turn what you watch into what you’re known for”; jälkeen: ”Turn any video into LinkedIn content in 30 seconds”.',
    'A spreadsheet of coded Facebook posts. Each row holds a quoted post alongside two analysis columns: the pain point it expresses, and any tools or solutions the writer mentions.':
      'Taulukko koodatuista Facebook-julkaisuista. Jokaisella rivillä on lainattu julkaisu ja kaksi analyysisaraketta: sen ilmaisema kipupiste sekä kirjoittajan mainitsemat työkalut tai ratkaisut.',

    // ── About Me ──
    'About Marianne Miettinen': 'Tietoa Marianne Miettisestä',
    'About me': 'Minusta',
    'UX designer–researcher and Claude Code builder. I build tools that help people spend time intentionally and regulate anxiety.':
      'UX-suunnittelija ja -tutkija sekä Claude Code -rakentaja. Teen työkaluja, jotka auttavat käyttämään aikaa tarkoituksellisesti ja säätelemään ahdistusta.',
    'Background': 'Tausta',
    "I'm a UX designer–researcher based in Finland.": 'Olen suomalainen UX-suunnittelija ja -tutkija.',
    "My master's thesis became a scientific article, now in peer review — written with two supervisors, it's a cluster analysis of elementary school students' emotions in mathematics.":
      'Gradustani tuli tieteellinen artikkeli, joka on nyt vertaisarvioitavana. Kahden ohjaajan kanssa kirjoitettu artikkeli on klusterianalyysi alakoululaisten matematiikkaan liittyvistä tunteista.',
    "Since then I've moved toward building products of my own, carrying the same interest in emotion and learning from research into something people can actually use.":
      'Sen jälkeen olen siirtynyt rakentamaan omia tuotteita: vien saman kiinnostuksen tunteisiin ja oppimiseen tutkimuksesta johonkin, mitä ihmiset voivat oikeasti käyttää.',
    "My background is unusually mixed — teaching, user research, private tutoring, research assistance, user testing for startups — which means I learn fast and I'm comfortable not being the expert in the room.":
      'Taustani on poikkeuksellisen monipuolinen: opettamista, käyttäjätutkimusta, yksityisopetusta, tutkimusavustajan työtä ja käyttäjätestausta startupeille. Siksi opin nopeasti, enkä pelkää olla huoneen vähiten kokenut.',
    "I'm looking for a creative role at a small or growing company.": 'Etsin luovaa roolia pienestä tai kasvavasta yrityksestä.',
    'Outside work: piano improvisation, drawing, posting on YouTube, and reading.':
      'Vapaa-ajalla: pianoimprovisaatiota, piirtämistä, YouTube-videoita ja lukemista.',
    'Formerly Intentional YouTube · Chrome extension + web app · research → design → shipped product · solo':
      'Aiemmin Intentional YouTube · Chrome-laajennus + verkkosovellus · tutkimus → suunnittelu → julkaistu tuote · yksin',
    "Built for people who don't want to waste time on YouTube but can't completely get rid of it either. Set an intention, check in with how you're feeling, set a timer.":
      'Tehty ihmisille, jotka eivät halua tuhlata aikaa YouTubeen mutta eivät voi luopua siitä kokonaan. Aseta aikomus, tunnista tunteesi ja aseta ajastin.',
    'The numbers': 'Luvut',
    'market research interviews': 'markkinatutkimushaastattelua',
    'polls, 50+ responses': 'kyselyä, yli 50 vastausta',
    'user tests with 4 people': 'käyttäjätestiä 4 henkilön kanssa',
    'published in July': 'julkaistu heinäkuussa',
    'Get in touch': 'Ota yhteyttä',
    'Try Otso →': 'Kokeile Otsoa →',
    'Chrome Web Store (v1)': 'Chrome Web Store (v1)',

    // ── 30-app challenge page (its fixed texts) ──
    "Hello, I'm Marianne.": 'Hei, olen Marianne.',
    "I'm a UX Designer Trainee, and I build apps. This portfolio shows my traineeship projects — and a new crazy challenge 👀":
      'Olen UX-suunnittelijaharjoittelija ja rakennan sovelluksia. Tämä portfolio esittelee harjoitteluni projektit — ja uuden hullun haasteen 👀',
    'See the case study →': 'Katso tapaustutkimus →',
    'Challenge': 'Haaste',
    '30 apps by Sep 30': '30 sovellusta 30.9. mennessä',
    'shipped': 'julkaistu',
    'of 30': '/ 30',
    "Brush lettering reading '30 apps by Sep 30' over a burst of colour, with Marianne smiling beside it and ink sketches of people working at laptops.":
      'Siveltimellä kirjoitettu teksti ”30 apps by Sep 30” värikkäällä taustalla, vieressä hymyilevä Marianne ja tussipiirroksia ihmisistä läppärien ääressä.',
    'Go to challenge — jump to the 30 squares': 'Haasteeseen — siirry 30 ruutuun'
  };

  // "13 of 30 apps published" and the like: numbers vary, so patterns.
  var PATTERNS = [
    [/^(\d+) of 30 apps published$/, '$1 / 30 sovellusta julkaistu']
  ];

  var ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
  var origText = new WeakMap();   // text node → its English
  var origAttr = new WeakMap();   // element → { attr: English }
  var lang = 'en';

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function toFinnish(en) {
    var key = norm(en);
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(FI, key)) return FI[key];
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(key)) return key.replace(PATTERNS[i][0], PATTERNS[i][1]);
    }
    return null;
  }

  function doText(node) {
    var parent = node.parentNode;
    if (!parent || /^(SCRIPT|STYLE)$/.test(parent.nodeName)) return;
    if (lang === 'fi') {
      var en = origText.has(node) ? origText.get(node) : node.nodeValue;
      var fi = toFinnish(en);
      if (fi === null) return;
      if (!origText.has(node)) origText.set(node, node.nodeValue);
      var lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0];
      if (node.nodeValue !== lead + fi + trail) node.nodeValue = lead + fi + trail;
    } else if (origText.has(node)) {
      node.nodeValue = origText.get(node);
      origText.delete(node);
    }
  }

  function doAttrs(el) {
    var saved = origAttr.get(el);
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      if (lang === 'fi') {
        var en = saved && saved[a] !== undefined ? saved[a] : el.getAttribute(a);
        var fi = toFinnish(en);
        if (fi === null) return;
        if (!saved) { saved = {}; origAttr.set(el, saved); }
        if (saved[a] === undefined) saved[a] = en;
        el.setAttribute(a, fi);
      } else if (saved && saved[a] !== undefined) {
        el.setAttribute(a, saved[a]);
        delete saved[a];
      }
    });
  }

  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    doAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = tw.nextNode())) doText(n);
    [].forEach.call(root.querySelectorAll('*'), doAttrs);
  }

  // Things drawn later (the challenge grid, sign-in messages) follow along.
  if (window.MutationObserver) {
    new MutationObserver(function (list) {
      if (lang !== 'fi') return;
      list.forEach(function (m) { [].forEach.call(m.addedNodes, walk); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  window.PfI18n = {
    apply: function (l) {
      lang = l === 'fi' ? 'fi' : 'en';
      document.documentElement.lang = lang;
      walk(document.body);
    },
    toFinnish: toFinnish
  };
})();
