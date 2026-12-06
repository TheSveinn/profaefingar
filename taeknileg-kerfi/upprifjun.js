"use strict";

const upprifjun = (() => {
  function bank(id, quiz, title, description, questions) {
    return {id, quiz, title, description, questions, byId: new Map(questions.map(q => [q.id, q]))};
  }

  // Eldra afrit af index.html hleður aðeins upprunalegu spurningabankana.
  const expanded = typeof upprifjunLikanVidbot !== "undefined" && typeof upprifjunHonnunVidbot !== "undefined";
  const banks = [
    bank("likan", "Könnun 1", "Líkanagerð og svörun kerfa",
      "Kraftajafnvægi, þrepsvörun, vatnstankar og yfirfærsluföll í lokaðri lykkju.", expanded ? upprifjunLikan.concat(upprifjunLikanVidbot) : upprifjunLikan),
    bank("honnun", "Könnun 2", "Hönnun kerfa",
      "Nemar, jafnstraumshreyflar, truflanir í afturvirkri stýringu og val á P- eða PI-stýri.", expanded ? upprifjunHonnun.concat(upprifjunHonnunVidbot) : upprifjunHonnun)
  ];
  // Eldri opnir flipar þekkja aðeins 125 dæmi og eiga að skrifa í sína eigin færslu.
  const oldStoragePrefix = "is.idn303g.upprifjun.v1.";
  const storagePrefix = expanded ? "is.idn303g.upprifjun.v2." : oldStoragePrefix;
  const memory = new Map();

  function read(b) {
    if (memory.has(b.id)) return memory.get(b.id);
    let saved;
    let imported = false;
    try {
      let data = localStorage.getItem(storagePrefix + b.id);
      if (expanded && data === null) {
        data = localStorage.getItem(oldStoragePrefix + b.id);
        imported = data !== null;
      }
      saved = JSON.parse(data);
    } catch (error) {
      if (!(error instanceof SyntaxError)) document.getElementById("storage-warning").hidden = false;
    }
    const answers = {};
    for (const [id, choice] of Object.entries(saved?.answers || {})) {
      if (b.byId.has(id) && Number.isInteger(choice) && choice >= 0 && choice < 4) answers[id] = choice;
    }
    const currentId = b.byId.has(saved?.currentId) ? saved.currentId : null;
    const order = saved?.order;
    const validOrder = Array.isArray(order) && order.length === 4 &&
      [0, 1, 2, 3].every(index => order.includes(index));
    const picked = Number.isInteger(saved?.picked) && saved.picked >= 0 && saved.picked < 4 ? saved.picked : null;
    const reviewIds = Array.isArray(saved?.reviewIds) ? saved.reviewIds.filter(id => b.byId.has(id)) : [];
    const state = {answers, currentId, picked, reviewIds, repeated: saved?.repeated === true,
      order: validOrder ? order : shuffle([0, 1, 2, 3])};
    if (imported && saved) save(b, state);
    else memory.set(b.id, state);
    return state;
  }

  function save(b, state) {
    memory.set(b.id, state);
    try { localStorage.setItem(storagePrefix + b.id, JSON.stringify(state)); }
    catch { document.getElementById("storage-warning").hidden = false; }
  }

  function nextItems(b, state, preferUnseen = false) {
    const previous = b.byId.get(state.currentId);
    const direction = previous && state.picked !== previous.correct ? -1 : 1;
    const level = previous ? Math.max(1, Math.min(5, previous.level + direction)) : 1;
    if (Object.keys(state.answers).length === b.questions.length) return {items: []};
    const atLevel = b.questions.filter(q => q.level === level);
    const unseen = atLevel.filter(q => !Object.hasOwn(state.answers, q.id));
    if (unseen.length) return {level, items: unseen};
    const remaining = b.questions.filter(q => !Object.hasOwn(state.answers, q.id));
    const otherLevels = [...new Set(remaining.map(q => q.level))];
    otherLevels.sort((a, c) => Math.abs(a - level) - Math.abs(c - level) || direction * (c - a));
    const alternative = otherLevels[0];
    if (preferUnseen) return {level: alternative, items: remaining.filter(q => q.level === alternative)};
    let candidates = atLevel.filter(q => !state.reviewIds.includes(q.id));
    const restartCycle = candidates.length === 0;
    if (restartCycle) candidates = atLevel;
    if (candidates.length > 1) candidates = candidates.filter(q => q.id !== state.currentId);
    const mistakes = candidates.filter(q => state.answers[q.id] !== q.correct);
    return {level, items: mistakes.length ? mistakes : candidates, repeated: true, restartCycle, alternative};
  }

  function advance(b, state, preferUnseen = false) {
    const {items, level, repeated, restartCycle} = nextItems(b, state, preferUnseen);
    state.currentId = items.length ? items[Math.floor(Math.random() * items.length)].id : null;
    if (restartCycle) state.reviewIds = state.reviewIds.filter(id => b.byId.get(id).level !== level);
    if (repeated) state.reviewIds.push(state.currentId);
    state.repeated = Boolean(repeated);
    state.picked = null;
    state.order = shuffle([0, 1, 2, 3]);
    save(b, state);
  }

  function progress(b, state) {
    const answers = Object.entries(state.answers);
    return {
      count: answers.length,
      correct: answers.filter(([id, choice]) => b.byId.get(id).correct === choice).length
    };
  }

  function menu() {
    main.innerHTML = '<a class="back" href="#yfirlit">‹ Yfirlit</a>' +
      pageHeading("IÐN303G", "Upprifjun", "Veldu könnun. Þú byrjar á stigi 1. Rétt svar hækkar þig um eitt stig, upp í 5. Rangt svar lækkar þig um eitt stig, niður í 1. Framvindan vistast fyrir hvora könnun.") +
      '<div class="review-banks">' + banks.map(b => {
        const state = read(b);
        const {count} = progress(b, state);
        const finished = !state.currentId && count === b.questions.length;
        const label = finished ? "Skoða niðurstöðu" : (state.currentId || count > 0) ? "Halda áfram" : "Hefja upprifjun";
        return `<section class="panel review-bank"><p class="kicker">${b.quiz}</p><h2>${esc(b.title)}</h2>
          <p>${esc(b.description)}</p><div class="review-bank-progress"><p class="small">${count ? `Svarað ${count} af ${b.questions.length} dæmum` : `${b.questions.length} krossaspurningar · 5 erfiðleikastig`}</p>
          <progress class="progress" aria-label="Svöruð dæmi í ${b.quiz.toLowerCase()}" value="${count}" max="${b.questions.length}"></progress></div>
          <a class="primary" href="#upprifjun/${b.id}" aria-label="${label} – ${b.quiz}">${label}</a></section>`;
      }).join("") + "</div>";
  }

  function resetControl(b) {
    return `<details class="review-reset"><summary>Byrja aftur</summary><p>Þetta hreinsar fyrri svör þín í þessum banka.</p>
      <button type="button" class="secondary" data-review="reset" data-bank="${b.id}">Hreinsa svör og byrja aftur</button></details>`;
  }

  function levelSummary(b, state) {
    const {count, correct} = progress(b, state);
    const levels = [1, 2, 3, 4, 5].map(level => {
      const items = b.questions.filter(q => q.level === level);
      const answered = items.filter(q => Object.hasOwn(state.answers, q.id)).length;
      return `<li><span>Stig ${level}</span><span>${answered} af ${items.length}</span></li>`;
    }).join("");
    return `<aside class="panel review-stats"><h2>Staðan þín</h2><p><strong>${count} af ${b.questions.length}</strong> spurningum svarað</p>
      <progress class="progress" value="${count}" max="${b.questions.length}" aria-label="Svöruð dæmi"></progress>
      ${count ? `<p><strong>${correct} af ${count}</strong> dæmum rétt í síðustu tilraun.</p>` : ""}<ul aria-label="Svöruð dæmi eftir erfiðleikastigi">${levels}</ul>${resetControl(b)}</aside>`;
  }

  function feedback(b, state, q) {
    const right = state.picked === q.correct;
    const {level, repeated, alternative} = nextItems(b, state);
    let next;
    if (level === undefined) next = "Þú hefur svarað öllum spurningunum í þessum banka.";
    else if (repeated) next = `Næsta dæmi er á stigi ${level} af 5. Þú hefur svarað öllum dæmum á því stigi og færð eitt þeirra aftur.`;
    else next = `Næsta dæmi er á stigi ${level} af 5.`;
    return `<section class="feedback${right ? "" : " wrong"}" id="review-feedback" tabindex="-1" aria-labelledby="review-verdict" aria-describedby="review-explanation review-next-level">
      <h3 id="review-verdict">${right ? "Rétt svar" : "Rangt svar"}</h3>
      <p id="review-explanation">${right ? "" : `<strong>Rétt svar er ${exerciseText(q.options[q.correct])}.</strong> `}${exerciseText(q.explanation)}</p>
      ${typeof courseMaterial === "undefined" ? "" : courseMaterial.panel(q.id)}
      <p class="small" id="review-next-level">${next}</p></section>
      <div class="actions"><button type="button" class="primary" data-review="next" data-bank="${b.id}" data-question="${esc(q.id)}">${level === undefined ? "Sjá niðurstöðu" : "Næsta dæmi"}</button>
      ${alternative ? `<button type="button" class="secondary" data-review="unseen" data-bank="${b.id}" data-question="${esc(q.id)}">Velja óleyst dæmi á stigi ${alternative}</button>` : ""}</div>`;
  }

  function render(b, state) {
    const q = b.byId.get(state.currentId);
    const {count, correct} = progress(b, state);
    const header = '<a class="back" href="#upprifjun">‹ Spurningabankar</a>' + pageHeading(b.quiz, b.title);
    if (!q) {
      main.innerHTML = header + `<section class="panel reading"><h2 id="review-complete" tabindex="-1">Upprifjun lokið</h2>
        <p>Þú svaraðir öllum ${count} spurningunum. Síðasta svar þitt var rétt í ${correct} af ${count} dæmum (${Math.round(100 * correct / count)}%).</p>
        <div class="actions"><a class="primary" href="#upprifjun">Velja spurningabanka</a></div>${resetControl(b)}</section>`;
      return;
    }
    const answered = state.picked !== null;
    const choices = state.order.map((option, position) => {
      const picked = answered && option === state.picked;
      const key = answered && option === q.correct;
      const mark = key ? (picked ? "Þitt svar · rétt" : "Rétt svar") : picked ? "Þitt svar · rangt" : "";
      return `<button type="button" class="review-option${key ? " right-choice" : picked ? " wrong-choice" : ""}" data-review="answer" data-bank="${b.id}" data-question="${esc(q.id)}" data-option="${option}" ${answered ? "disabled" : ""}>
        <span class="letter" aria-hidden="true">${"ABCD"[position]}</span><span>${exerciseText(q.options[option])}${mark ? `<small>${mark}</small>` : ""}</span></button>`;
    }).join("");
    main.innerHTML = header + `<div class="workspace"><article class="panel qpanel" id="review-question" data-question-id="${esc(q.id)}" data-level="${q.level}">
      <div class="qtop"><span class="tag">Erfiðleikastig ${q.level} af 5</span><span class="small">${state.repeated ? "Endurtekning" : `Dæmi ${answered ? count : count + 1} af ${b.questions.length}`}</span></div>
      <h2 class="stem review-prompt" id="review-prompt" tabindex="-1">${exerciseText(q.prompt)}</h2>
      <div class="review-options" role="group" aria-labelledby="review-prompt">${choices}</div>
      ${answered ? feedback(b, state, q) : ""}</article>${levelSummary(b, state)}</div>`;
  }

  function show(id) {
    const b = banks.find(item => item.id === id);
    if (!b) { menu(); return; }
    const state = read(b);
    if (!state.currentId && Object.keys(state.answers).length < b.questions.length) advance(b, state);
    render(b, state);
  }

  function act(button) {
    const {review, bank: id, question, option} = button.dataset;
    const b = banks.find(item => item.id === id);
    if (!b || location.hash !== "#upprifjun/" + b.id) return;
    const state = read(b);
    if (review === "reset") {
      const fresh = {currentId: null, picked: null, order: [], answers: {}, reviewIds: []};
      advance(b, fresh);
      render(b, fresh);
      document.getElementById("review-prompt").focus();
      return;
    }
    const q = b.byId.get(state.currentId);
    if (!q || q.id !== question) return;
    const answered = state.picked !== null;
    if (review === "answer" && !answered && state.order.includes(Number(option))) {
      state.answers[q.id] = Number(option);
      state.picked = Number(option);
      save(b, state);
      render(b, state);
      document.getElementById("review-feedback").focus();
    } else if ((review === "next" || review === "unseen") && answered) {
      advance(b, state, review === "unseen");
      render(b, state);
      document.getElementById(state.currentId ? "review-prompt" : "review-complete").focus();
    }
  }

  window.addEventListener("storage", event => {
    if (event.key !== null && !event.key.startsWith(storagePrefix)) return;
    if (event.key === null) memory.clear();
    else memory.delete(event.key.slice(storagePrefix.length));
    const [view, id] = location.hash.slice(1).split("/");
    if (view === "upprifjun" && (!id || event.key === null || event.key === storagePrefix + id)) show(id);
  });
  return {show, act};
})();
