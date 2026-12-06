"use strict";

const studyGuide = (() => {
  const base = "#efnisyfirlit";
  const levels = ["Mjög vel", "Vel", "Lauslega", "Sleppa fyrir lokaprófið"];
  let search = "";
  let selectedLevel = "all";
  let bankIndex;

  function route(chapter, termIndex) {
    return base + "/" + chapter + (termIndex == null ? "" : "/" + (termIndex + 1));
  }
  function normalize(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replaceAll("ð","d").replaceAll("þ","th").replaceAll("æ","ae");
  }
  function level(chapter) {
    return chapterGroups.findIndex(group => group.includes(chapter));
  }
  function includesWords(text, words) {
    const value = normalize(text);
    return words.every(word => value.includes(word));
  }
  function orderQuestions(a, b) {
    const actual = q => ["archive","current"].includes(q.set.category);
    return Number(actual(b)) - Number(actual(a)) || (b.set.year || 0) - (a.set.year || 0);
  }
  // Tengja bæði út frá kaflamerkingu í spurningabankanum og efnislegum tengingum í hugtakaskránni.
  function index() {
    if (bankIndex) return bankIndex;
    const entries = new Map();
    for (const c of window.namsefni.chapters) {
      const matched = new Set(c.terms.flatMap(term => term.questionIds));
      const qs = [...questions.values()].filter(q =>
        matched.has(q.id) || q.chapters?.includes(c.chapter) || chapterFor(q) === c.chapter
      ).sort(orderQuestions);
      entries.set(c.chapter, { ...c, qs, figures: window.namsefni.figures.filter(f => f.chapter === c.chapter) });
    }
    bankIndex = entries;
    return entries;
  }
  function readingLink(q) {
    const chapters = [...index().values()];
    // Bein tenging við viðkomandi hugtak er nákvæmari en tenging við heilan kafla.
    const primary = index().get(chapterFor(q));
    const hasTerm = c => c?.terms.some(t => t.questionIds.includes(q.id));
    const c = hasTerm(primary) ? primary : chapters.find(hasTerm) || primary;
    if (!c) return "";
    const i = c.terms.findIndex(t => t.questionIds.includes(q.id));
    return `<p class="small">Í efnisyfirlitinu · <a href="${route(c.chapter, i < 0 ? null : i)}">${esc(i < 0 ? c.title : c.terms[i].term)}</a></p>`;
  }
  function picture(f, teaser = false) {
    return `<figure class="study-picture ${teaser ? "teaser" : ""}">
      <a href="${teaser ? route(f.chapter) + "/mynd" : esc(f.file)}" ${teaser ? "" : 'target="_blank" rel="noopener"'} aria-label="${esc(teaser ? "Skoða glærumynd í kafla " + f.chapter : "Opna stærri mynd · " + f.title)}">
        <img src="${esc(f.file)}" width="${f.width}" height="${f.height}" alt="${esc(f.alt)}" ${teaser ? "" : 'loading="lazy"'}></a>
      <figcaption><strong>${esc(f.title)}</strong><p>${esc(f.caption)}</p>
      <small>${f.chapter}. kafli · glæra ${f.slide} í skránni${f.printedSlide && f.slide !== f.printedSlide ? " (merkt " + f.printedSlide + ")" : ""}. ${esc(f.credit)}</small></figcaption></figure>`;
  }
  function searchMatches(c, words) {
    if (!words.length) return { terms: [], questions: [], matches: true };
    const terms = c.terms.map((t,i) => ({ t, i })).filter(({t}) =>
      includesWords([t.term, t.definition, t.example, ...(t.aliases || [])].join(" "), words));
    const qs = c.qs.filter(q => includesWords([q.topic, q.prompt, q.set.title].join(" "), words));
    return { terms, questions: qs, matches: terms.length || qs.length || includesWords(c.chapter + ". kafli " + c.title, words) };
  }
  function chapterCard(c, hit, searching) {
    const matches = searching && hit.terms.length ? hit.terms : c.terms.map((t,i) => ({t,i})).slice(0,3);
    const names = matches.slice(0,4).map(({t,i}) => `<a href="${route(c.chapter,i)}">${esc(t.term)}</a>`).join(" · ");
    return `<article class="study-card"><p class="kicker">${c.chapter}. kafli</p><h3><a href="${route(c.chapter)}">${esc(c.title)}</a></h3>
      <p class="term-links">${names}</p>
      ${searching && hit.questions.length ? `<details class="study-related"><summary>Spurningar sem fundust (${hit.questions.length})</summary><ul>${hit.questions.map(q => questionItem(q,route(c.chapter))).join("")}</ul></details>` : ""}
      <p class="small">${c.terms.length} hugtök · ${c.qs.length} ${wordLabel(c.qs.length,"æfingaspurning","æfingaspurningar")}${c.figures.length ? " · Glærumynd" : ""}</p></article>`;
  }
  function results() {
    const words = normalize(search.trim()).split(/\s+/).filter(Boolean);
    const sections = [];
    let total = 0;
    levels.forEach((label, tier) => {
      if (selectedLevel !== "all" && Number(selectedLevel) !== tier) return;
      const cards = [];
      for (const c of index().values()) {
        if (level(c.chapter) !== tier) continue;
        const hit = searchMatches(c, words);
        if (hit.matches) cards.push(chapterCard(c, hit, words.length > 0));
      }
      total += cards.length;
      if (cards.length) sections.push(`<section class="study-group"><h2>${label}</h2><div class="study-cards">${cards.join("")}</div></section>`);
    });
    return { total, html: sections.join("") || '<p class="study-empty">Engir kaflar fundust. Prófaðu annað leitarorð eða breyttu lestraráherslunni.</p>' };
  }
  function overview() {
    const found = results();
    const f = window.namsefni.figures.find(f => f.chapter === 10) || window.namsefni.figures[0];
    return `<div class="study-intro"><div><p class="kicker">VIÐ101G · Námsefni</p><h1>Efnisyfirlit</h1>
      <p class="intro">Flettu upp hugtaki, skoðaðu glærumyndir og æfðu þig á tengdum prófspurningum. Kaflarnir raðast eftir lestraráherslum fyrir lokaprófið.</p></div>
      ${f ? picture(f, true) : ""}</div>
      <div class="study-tools"><label>Leita í hugtökum og spurningum<input type="search" id="study-search" value="${esc(search)}" placeholder="Til dæmis staðfærsla eða STP"></label>
      <label>Lestraráhersla<select id="study-filter"><option value="all">Allar áherslur</option>${levels.map((label,i) => `<option value="${i}" ${selectedLevel === String(i) ? "selected" : ""}>${label}</option>`).join("")}</select></label></div>
      <p id="study-count" class="small" role="status">${found.total} ${wordLabel(found.total,"kafli","kaflar")}</p><div id="study-results">${found.html}</div>`;
  }
  function sourceLabel(q) {
    return q.set.category === "archive" ? "Lokapróf" : q.set.category === "current" ? "Tímapróf" :
      q.set.category === "book" ? "Bókaræfing" : "Námsefnisæfing";
  }
  function questionItem(q, path) {
    return `<li class="study-question"><div><small>${esc(sourceLabel(q))} · ${esc(q.set.title)} · ${q.type === "mcq" ? "Krossaspurning" : "Ritspurning"}</small>
      <p>${esc(q.prompt)}</p></div><button class="secondary" data-study-question="${esc(q.id)}" data-study-return="${path}">Æfa spurningu</button></li>`;
  }
  function termEntry(c, t, i, selected) {
    const qs = [...new Set(t.questionIds)].map(id => questions.get(id)).filter(Boolean).sort(orderQuestions);
    return `<article class="term-entry" id="study-term-${i+1}" tabindex="-1">${t.examSource ? '<p class="kicker">Úr eldri prófum</p>' : ""}<h3>${esc(t.term)}</h3><p>${esc(t.definition)}</p>
      <p class="term-example"><strong>Dæmi</strong> · ${esc(t.example)}</p>
      <p class="small">${t.examSource ? esc(t.examSource) : c.chapter + ". kafli · glæra " + t.slide + " í skránni"}${t.aliases?.length ? " · " + esc(t.aliases.join(" / ")) : ""}</p>
      ${qs.length ? `<details class="study-related" ${selected ? "open" : ""}><summary>Tengdar spurningar (${qs.length})</summary>
      <ul>${qs.map(q => questionItem(q,route(c.chapter,i))).join("")}</ul></details>` : ""}</article>`;
  }
  function chapterPage(c, selected) {
    const tier = level(c.chapter);
    const part = priorityTopics.find(t => t[0] === c.chapter);
    const gallery = c.figures.length ? `<section tabindex="-1" id="study-images" class="panel study-figures"><h2>Myndir úr glærum</h2>${c.figures.map(f => picture(f)).join("")}</section>` : "";
    const examQs = c.qs.filter(q => q.set.category === "archive" || q.set.category === "current");
    const otherQs = c.qs.filter(q => q.set.category !== "archive" && q.set.category !== "current");
    function bankGroup(title, list) {
      return list.length ? `<details class="study-related"><summary>${title} (${list.length})</summary><ul>${list.map(q => questionItem(q,route(c.chapter))).join("")}</ul></details>` : "";
    }
    return `<a class="back" href="${base}">Aftur í efnisyfirlit</a><div class="heading"><p class="kicker">${c.chapter}. kafli · ${esc(levels[tier])}</p>
      <h1>${esc(c.title)}</h1>${part ? `<p class="sub">${esc(part[2])}</p>` : ""}${tier === 3 ? '<p class="sub">Efnið kemur fyrir í eldri prófum og tímaprófum. Samkvæmt prófglærum 2026 má sleppa þessum kafla við undirbúning fyrir lokaprófið.</p>' : ""}</div>
      <div class="study-layout"><div><section class="panel terms"><h2>Helstu hugtök</h2>
      ${c.terms.map((t,i) => termEntry(c,t,i,Number(selected) === i+1)).join("")}</section>
      <section class="panel"><h2>Spurningar úr kaflanum</h2>${bankGroup("Úr lokaprófum og tímaprófum",examQs)}${bankGroup("Úr bók og æfingaprófum",otherQs)}</section></div>
      <aside><section class="panel toc"><h2>Í þessum kafla</h2><nav aria-label="Hugtök kaflans">${c.terms.map((t,i)=>`<a href="${route(c.chapter,i)}">${esc(t.term)}</a>`).join("")}${c.figures.length ? `<a href="${route(c.chapter)}/mynd">Myndir úr glærum</a>` : ""}</nav>
      <p class="small"><strong>Glæruskrá</strong><br>${esc(c.deck)}</p><p class="small">Glærutölur miðast við röð í skránni.</p></section>${gallery}</aside></div>`;
  }
  function updateSearch() {
    const found = results();
    document.querySelector("#study-count").textContent = found.total + " " + wordLabel(found.total,"kafli","kaflar");
    document.querySelector("#study-results").innerHTML = found.html;
  }
  document.addEventListener("input", event => {
    if (event.target.id === "study-search") { search = event.target.value; updateSearch(); }
  });
  document.addEventListener("change", event => {
    if (event.target.id === "study-filter") { selectedLevel = event.target.value; updateSearch(); }
  });
  return {
    page(number, term) {
      const c = index().get(Number(number));
      return c ? chapterPage(c,term) : overview();
    },
    revealTerm(number) {
      const term = document.getElementById(number === "mynd" ? "study-images" : "study-term-" + Number(number));
      if (term) { term.focus({preventScroll:true}); term.scrollIntoView({block:"start"}); }
    },
    readingLink
  };
})();
