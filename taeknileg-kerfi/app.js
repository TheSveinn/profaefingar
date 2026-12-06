"use strict";

const main = document.getElementById("main");
const submitDialog = document.getElementById("submit-dialog");
const byId = new Map([...exercises, ...paperQuestions].map(q => [q.id, q]));
const paperById = new Map(papers.map(p => [p.id, p]));
const paperOrder = ["2025", "likan", "honnun", "hermiprof", "2024", "2020"];
const tableImages = {a:"tafla-a.png", b:"tafla-b.png"};
const topicById = new Map(topics.map(t => [t.id, t]));
const prefix = "is.idn303g.lota.v1.";
const sessions = new Map();
const keyMap = {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"};
let current = null;
let position = 0;

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => keyMap[c]);
}

function exerciseText(value) {
  return typeof mathText === "function" ? mathText(value) : esc(value);
}

function loadSessions() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      try {
        const s = JSON.parse(localStorage.getItem(key));
        if (s && key === prefix + s.id && Array.isArray(s.ids) && s.ids.length &&
            s.ids.every(id => byId.has(id)) && s.answers && s.updated) sessions.set(s.id, s);
      } catch { /* Ein skemmd færsla hindrar ekki aðrar lotur. */ }
    }
  } catch { document.getElementById("storage-warning").hidden = false; }
}
function save() {
  current.updated = Date.now();
  sessions.set(current.id, current);
  try { localStorage.setItem(prefix + current.id, JSON.stringify(current)); }
  catch { document.getElementById("storage-warning").hidden = false; }
}
function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function draw(size) {
  const core = idsForPaper(paperById.get("2025"));
  const blocks = [core.slice(0, 4), core.slice(4), idsForPaper(paperById.get("likan")),
    idsForPaper(paperById.get("honnun")), exercises.map(q => q.id)];
  return shuffle(blocks.flatMap(block => shuffle(block).slice(0, size / blocks.length)));
}
function start(title, ids, exam = false) {
  current = {id: crypto.randomUUID(), title, ids, exam, answers: {}, done: false, position: 0};
  save();
  location.hash = questionHash(current, 0);
}
function questionHash(s, i) { return "#lota/" + s.id + "/" + (i + 1); }
function resultHash(s) { return "#uppgjor/" + s.id; }
function answer(s, q) { return s.answers[q.id] || {}; }
function attempted(a) { return Boolean(a.value?.trim()); }
function numberValue(value) {
  const cleaned = String(value ?? "").trim().replace(/−/g, "-").replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(cleaned)) return NaN;
  return Number(cleaned);
}
function outcome(q, a) {
  if (!attempted(a)) return "blank";
  if (q.unit) return Math.abs(numberValue(a.value) - q.value) <= q.tolerance + 1e-12 ? "right" : "review";
  return a.rating || "unrated";
}
const outcomes = {blank:"Ósvarað", right:"Rétt tölusvar", review:"Æfa aftur", understood:"Náði aðferðinni", unrated:"Ómetið skriflegt svar"};
function pageHeading(kicker, title, description = "") {
  return '<div class="heading"><p class="kicker">' + esc(kicker) + '</p><h1>' + esc(title) + '</h1>' +
    (description ? '<p class="sub">' + esc(description) + '</p>' : '') + '</div>';
}
function overview() {
  const history = [...sessions.values()].sort((a, b) => b.updated - a.updated);
  const rows = topics.map(t => `<a class="set-row" href="#efni/${t.id}"><div><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p></div><span class="open-label">${exercises.filter(q => q.topic === t.id).length} dæmi ›</span></a>`).join("");
  main.innerHTML = `<section class="hero"><div><p class="kicker">IÐN303G · Haust 2026</p><h1>Tæknileg kerfi</h1><p class="intro">Reiknaðu á blaði, skráðu svarið og berðu aðferðina saman við lausnina skref fyrir skref.</p>
    <div class="stats"><span><strong>3</strong> eldri lokapróf</span><span><strong>2</strong> haustkannanir</span><span><strong>${exercises.length}</strong> stakar æfingar</span></div>
    <div class="focus-note"><strong>Lokapróf 9. desember · 13:30–16:30</strong><p>Fjórar spurningar gilda 15% hver og tvær gilda 20% hvor.</p><a href="#gogn">Leiðbeiningar og próftöflur ›</a></div></div>
    <form class="draw" id="draw"><h2>Æfðu þig</h2><label class="scope-label" for="mode">Veldu lotu</label><select id="mode" name="mode">
    <option value="exam">Æfingapróf fyrir 2026 · 6 spurningar</option><option value="5">Áherslulota · 5 dæmi</option><option value="10">Áherslulota · 10 dæmi</option></select>
    <p id="mode-info" aria-live="polite">Ný dæmi í sniði lokaprófsins. Þú færð lausnir og getur metið stigin þín eftir skil.</p><button class="primary">Hefja lotu</button></form></section>
    <section class="review-invitation"><div><h2>Upprifjun fyrir kannanirnar</h2><p>Æfðu þig með krossaspurningum í líkanagerð eða hönnun. Erfiðleikastigið breytist eftir svörunum þínum.</p></div><a class="primary" href="#upprifjun">Velja spurningabanka</a></section>
    <section><div class="library-head"><h2>Próf og kannanir</h2></div><div class="set-list">${paperOrder.map(id => paperById.get(id)).map(p => `<a class="set-row" href="#prof/${p.id}"><div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></div><span class="open-label">Opna ›</span></a>`).join("")}</div></section>
    <section><div class="library-head"><h2>Æfa eftir efni</h2></div><div class="set-list">${rows}</div></section>
    ${history.length ? `<section class="session-history"><h2 class="section-heading">Mínar lotur</h2><div class="set-list">${history.map(s => {
      const count = s.ids.filter(id => attempted(answer(s, byId.get(id)))).length;
      return `<a class="set-row" href="${s.done ? resultHash(s) : questionHash(s, s.position || 0)}"><div><h3>${esc(s.title)}</h3><p>${new Date(s.updated).toLocaleString("is-IS", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"})} · Svarað ${count} af ${s.ids.length}</p></div><span class="open-label">${s.done ? "Skoða uppgjör" : "Halda áfram"} ›</span></a>`;
    }).join("")}</div></section>` : ""}`;
}
function resources() {
  main.innerHTML = pageHeading("IÐN303G", "Prófgögn og áherslur") + `<div class="reading">
    <section class="panel"><h2>Fyrsta síða lokaprófsins 2026</h2><p>Prófið er 9. desember kl. 13:30–16:30. Spurningar 1–4 gilda 15% hver og spurningar 5–6 gilda 20% hvor.</p><p>Þú mátt hafa vasareikni og handskrifað formúlublað. Blaðið má handskrifa á pappír eða spjaldtölvu og prenta út. Spjaldtölvan sjálf er óheimil í prófinu. Merktu formúlublaðið með nafni og skilaðu því.</p><p>Byrjaðu hverja spurningu á nýju svarblaði. Merktu hvert blað með nafni og spurningarnúmeri og auðkenndu undirliði. Sýndu helstu útreikninga, einingar og túlkun. Rökstuðningur og aðferð telja við yfirferðina.</p></section>
    <section class="panel"><h2>Töflurnar á prófinu</h2>${referenceTables()}</section>
    <section class="panel"><h2>Hvað kemur fyrir aftur?</h2><p>Áherslulota með fimm dæmum dregur tvö úr 2025, eitt úr hvorri haustkönnun og eina staka æfingu. Annað dæmið úr 2025 kemur úr spurningum 1–4 og hitt úr 5–6. Tíu dæma lotan tvöfaldar þessar tölur. Þetta er val fyrir upprifjun.</p>
    <div class="data-wrap"><table class="data-table reading-table"><caption>Samanburður prófgagna og kennslukvers, útgáfu 1.0.6</caption><thead><tr><th>Æfðu</th><th>Próf og kannanir</th><th>Kaflar</th></tr></thead><tbody>
    <tr><td>Líkan og þrepsvörun</td><td>2025 nr. 1–2. Könnun í líkanagerð nr. 1–3. Sama annars stigs fall er í 2024 nr. 1 og könnun nr. 2.</td><td>5–7, 10–12</td></tr>
    <tr><td>Val á nema og hreyfli</td><td>2025 nr. 3 og 2024 nr. 3. Hönnunarkönnun nr. 1–2 bætir við næmni, afli og nýtni.</td><td>15–16</td></tr>
    <tr><td>Afturvirkni, truflanir og P/PI</td><td>2025 nr. 4 og 6. Líkanagerð nr. 4 og hönnun nr. 3–4.</td><td>11–13, 17–18</td></tr>
    <tr><td>Eigin hönnun og sannprófun</td><td>2025 og 2024 nr. 5–6. Árið 2020 var líka spurt hvernig líkön nýttust við hönnun.</td><td>4, 14, 17–18</td></tr>
    </tbody></table></div><p>Á Canvas eru frumskjöl kannananna og lausnir kennara undir <strong>Námsefni → Lokapróf og kannanir</strong>. Hér eru spurningarnar endursagðar. Lausnir við eldri prófum eru sjálfstæðar lausnartillögur.</p>
    <p class="source-note"><a href="https://ugla.hi.is/kennsluskra/index.php?chapter=namskeid&amp;id=70998920266&amp;tab=nam">Kennsluskrá HÍ 2026–2027</a> · <a href="https://ugla.hi.is/kennsluskra/index.php?chapter=namskeid&amp;id=70998920256&amp;tab=nam">Kennsluskrá HÍ 2025–2026</a></p></section></div>`;
}
function referenceTables() {
  return [["a","Andhverf Laplace-vörpun","Vörpun milli F(s) og f(t), meðal annars fyrir þrep, veldisföll og sveiflur."],["b","Umbreyting blokkrita","Reglur um raðtengingu, hliðtengingu, afturvirkni og færslu hnúta."]].map(([key,title,alt]) => `<details class="work reference"><summary>Tafla ${key.toUpperCase()} · ${title}</summary><img src="${tableImages[key]}" alt="${alt}"></details>`).join("");
}
function paperPage(p) {
  main.innerHTML = '<a class="back" href="#yfirlit">‹ Yfirlit</a>' + pageHeading(p.source, p.title, p.description) +
    `<section class="panel reading"><h2>Spurningar og vægi</h2><ol>${p.items.map((q,i) => `<li>${exerciseText(q.title)} · ${p.weights[i]}%</li>`).join("")}</ol><p>Í prófham birtast lausnir eftir skil. Í æfingaham geturðu borið hvert svar saman við lausnina áður en þú heldur áfram.</p>
    <div class="actions"><button class="primary" data-action="paper-exam" data-id="${p.id}">Taka í prófham</button><button class="secondary" data-action="paper-study" data-id="${p.id}">Æfa með lausnum</button></div></section>`;
}
function topicPage(t) {
  const items = exercises.filter(q => q.topic === t.id);
  main.innerHTML = '<a class="back" href="#yfirlit">‹ Yfirlit</a>' + pageHeading("Efnislota", t.title, t.description) +
    `<section class="panel reading"><h2>Dæmi í lotunni</h2><ol>${items.map(q => `<li>${exerciseText(q.title)}</li>`).join("")}</ol>
    <button class="primary" data-action="topic" data-id="${t.id}">Hefja efnislotu</button></section>`;
}
function dataTable(q) {
  if (!q.table) return "";
  const [head, ...rows] = q.table;
  return `<div class="data-wrap"><table class="data-table"><caption>Gögn dæmisins</caption><thead><tr>${head.map(h => `<th scope="col">${exerciseText(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${exerciseText(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function solution(q, a) {
  const status = outcome(q, a);
  return `<section class="feedback ${status === "review" ? "wrong" : ""}" id="solution" tabindex="-1"><h3>${q.unit ? outcomes[status] + " · " : ""}Lausn</h3>
    <ol>${q.steps.map(step => `<li>${exerciseText(step)}</li>`).join("")}</ol>
    ${typeof courseMaterial === "undefined" ? "" : courseMaterial.panel(q.id)}
    ${!q.unit && attempted(a) ? `<p><strong>Sjálfsmat</strong></p><div class="actions"><button class="secondary" data-action="rate" data-id="understood" aria-pressed="${a.rating === "understood"}">Náði aðferðinni</button><button class="secondary" data-action="rate" data-id="review" aria-pressed="${a.rating === "review"}">Æfa aftur</button></div>` : ""}</section>`;
}
function showQuestion() {
  const s = current, q = byId.get(s.ids[position]), a = answer(s, q);
  const locked = s.done || a.revealed;
  const readonly = locked ? "readonly" : "";
  const count = s.ids.filter(id => attempted(answer(s, byId.get(id)))).length;
  const numberInput = `<label class="answer-label" for="value">Tölusvar</label><div class="number-line"><input type="text" inputmode="decimal" id="value" aria-describedby="unit answer-error" value="${esc(a.value)}" ${readonly}><span id="unit">${exerciseText(q.unit)}</span></div>
    <details class="work" ${a.notes ? "open" : ""}><summary>Útreikningur á bak við svarið</summary><label class="skip" for="notes">Útreikningur</label><textarea aria-label="Útreikningur" id="notes" ${readonly}>${esc(a.notes)}</textarea></details>`;
  main.innerHTML = `<a class="back" href="${s.done ? resultHash(s) : "#yfirlit"}">‹ ${s.done ? "Uppgjör" : "Yfirlit"}</a>` + pageHeading(s.exam ? "Æfingapróf" : "Æfingalota", s.title) +
    `<div class="workspace"><article class="panel qpanel"><div class="qtop"><span class="tag">${esc(topicById.get(q.topic).title)}</span><span class="small">Dæmi ${position + 1} af ${s.ids.length}</span></div>
    <h2 class="question-title">${exerciseText(q.title)}</h2>${q.source ? `<p class="small">${esc(q.source)} · ${q.points} stig í þessu prófi</p>` : ""}<p class="stem">${exerciseText(q.prompt)}</p>${dataTable(q)}
    ${q.unit ? numberInput : `<label class="answer-label" for="value">Þín lausn</label><textarea id="value" ${readonly}>${esc(a.value)}</textarea>`}
    <p id="answer-error" class="small" role="alert"></p>
    ${locked ? solution(q, a) : !s.exam ? '<div class="actions"><button class="primary" data-action="reveal">Bera saman við lausn</button></div>' : ""}
    <div class="page-controls">${position > 0 ? `<a class="secondary" href="${questionHash(s, position - 1)}">‹ Fyrra dæmi</a>` : ""}
    ${position + 1 < s.ids.length ? `<a class="secondary" href="${questionHash(s, position + 1)}">Næsta dæmi ›</a>` : s.done ? `<a class="primary" href="${resultHash(s)}">Sjá uppgjör</a>` : '<button class="primary" data-action="finish">Skila lotu</button>'}</div></article>
    <aside class="panel qnav"><h2>Dæmin í lotunni</h2><p class="small" id="answered">Svarað ${count} af ${s.ids.length}</p><progress class="progress" value="${count}" max="${s.ids.length}" aria-label="Svöruð dæmi"></progress>
    <div class="grid">${s.ids.map((id, i) => `<button data-action="goto" data-id="${i}" class="${attempted(answer(s, byId.get(id))) ? "answered" : ""}" ${i === position ? 'aria-current="step"' : ""} aria-label="Dæmi ${i + 1}">${i + 1}</button>`).join("")}</div>
    ${s.done ? `<a class="secondary" href="${resultHash(s)}">Sjá uppgjör</a>` : '<button class="secondary" data-action="finish">Skila lotu</button>'}</aside></div>
    <section class="panel aids"><h2>Hjálpargögn prófsins</h2>${referenceTables()}</section>`;
}
function results(s) {
  const states = s.ids.map(id => outcome(byId.get(id), answer(s, byId.get(id))));
  const numeric = s.ids.filter(id => byId.get(id).unit).length;
  const repeat = states.filter(state => state === "blank" || state === "review").length;
  const fullPaper = papers.some(p => p.items.length === s.ids.length && idsForPaper(p).every((id,i) => s.ids[i] === id));
  main.innerHTML = '<a class="back" href="#yfirlit">‹ Yfirlit</a>' + pageHeading("Uppgjör", s.title) +
    `<section class="panel reading"><h2>Niðurstöður</h2><p class="summary">${numeric ? `Rétt tölusvör: <strong>${states.filter(state => state === "right").length} af ${numeric}</strong>. ` : ""}Skrifleg svör metur þú með hliðsjón af lausn hvers dæmis.</p><ul class="result-list">
    ${s.ids.map((id, i) => `<li><a href="${questionHash(s, i)}"><span>${i + 1}. ${exerciseText(byId.get(id).title)}</span><small>${outcomes[states[i]]} ›</small></a></li>`).join("")}</ul>
    ${repeat ? `<button class="primary" data-action="repeat">Endurtaka ósvarað og óleyst (${repeat})</button>` : ""}</section>
    ${fullPaper ? `<section class="panel reading"><h2>Mitt stigamat</h2><p>Opnaðu lausn hvers dæmis áður en þú metur aðferð, útreikning og rökstuðning. Gefðu þér stig eftir vægi spurningarinnar.</p><div class="score-list">${s.ids.map((id,i) => {
      const q = byId.get(id);
      return `<label>Dæmi ${i+1} <input type="number" min="0" max="${q.points}" step="0.5" data-score="${id}" value="${esc(s.scores?.[id])}" aria-label="Stig fyrir dæmi ${i+1}"> af ${q.points}</label>`;
    }).join("")}</div><p id="score-total" aria-live="polite">${scoreSummary(s)}</p></section>` : ""}`;
}
function scoreSummary(s) {
  const values = Object.values(s.scores || {});
  const sum = values.reduce((total, v) => total + v, 0).toLocaleString("is-IS");
  return values.length === s.ids.length ? `Sjálfsmat: ${sum} af 100 stigum.` : `Metnar spurningar: ${values.length} af ${s.ids.length}. Stig komin: ${sum}.`;
}
function route() {
  const [view, id, step] = location.hash.slice(1).split("/");
  const s = sessions.get(id);
  current = null;
  if (view === "gogn") resources();
  else if (view === "upprifjun") upprifjun.show(id);
  else if (view === "efni" && topicById.has(id)) topicPage(topicById.get(id));
  else if (view === "prof" && paperById.has(id)) paperPage(paperById.get(id));
  else if (view === "lota" && s) {
    current = s;
    position = Math.max(0, Math.min(s.ids.length - 1, (parseInt(step, 10) || 1) - 1));
    s.position = position;
    save();
    showQuestion();
  } else if (view === "uppgjor" && s?.done) { current = s; results(s); }
  else overview();
  document.title = main.querySelector("h1").textContent + " · Prófæfingar";
  for (const link of document.querySelectorAll(".site-head nav a")) {
    if (link.hash && (link.hash === location.hash || (view === "upprifjun" && link.hash === "#upprifjun") || (!view && link.hash === "#yfirlit"))) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  main.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
main.addEventListener("submit", event => {
  if (event.target.id !== "draw") return;
  event.preventDefault();
  const mode = event.target.elements.mode.value;
  if (mode === "exam") {
    const p = paperById.get("hermiprof");
    start(p.title, idsForPaper(p), true);
  } else start("Áherslulota · " + mode + " dæmi", draw(Number(mode)));
});
main.addEventListener("change", event => {
  if (event.target.dataset.materialDoc && typeof courseMaterial !== "undefined") {
    courseMaterial.attach(event.target);
    return;
  }
  if (event.target.id === "mode") {
    document.getElementById("mode-info").textContent = {
      "5":"Tvö dæmi úr 2025, eitt úr hvorri haustkönnun og ein stök æfing. Lausn opnast eftir hvert svar.",
      "10":"Fjögur dæmi úr 2025, tvö úr hvorri haustkönnun og tvær stakar æfingar. Lausn opnast eftir hvert svar.",
      exam:"Ný dæmi í sniði lokaprófsins. Þú færð lausnir og getur metið stigin þín eftir skil."
    }[event.target.value];
  }
});
main.addEventListener("input", event => {
  if (current?.done && event.target.matches("input[data-score]")) {
    const input = event.target;
    current.scores ||= {};
    if (input.value && input.validity.valid) current.scores[input.dataset.score] = input.valueAsNumber;
    else delete current.scores[input.dataset.score];
    const msg = input.validity.valid ? scoreSummary(current) : `Veldu stig frá 0 til ${input.max} í hálfum eða heilum stigum.`;
    document.getElementById("score-total").textContent = msg;
    save(); return;
  }
  if (!current || !["value", "notes"].includes(event.target.id)) return;
  const id = current.ids[position], a = current.answers[id] ||= {};
  if (current.done || a.revealed) return;
  a[event.target.id] = event.target.value;
  save();
  const count = current.ids.filter(id => attempted(current.answers[id] || {})).length;
  document.getElementById("answered").textContent = `Svarað ${count} af ${current.ids.length}`;
  main.querySelector("progress").value = count;
  main.querySelector('[aria-current="step"]').classList.toggle("answered", attempted(a));
  document.getElementById("answer-error").textContent = "";
});
main.addEventListener("click", event => {
  const reviewButton = event.target.closest("button[data-review]");
  if (reviewButton) {
    upprifjun.act(reviewButton);
    return;
  }
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const {action, id} = button.dataset;
  if (action === "paper-exam" || action === "paper-study") {
    const p = paperById.get(id);
    start(p.title, idsForPaper(p), action === "paper-exam");
    return;
  }
  if (action === "topic") {
    start(topicById.get(id).title, exercises.filter(q => q.topic === id).map(q => q.id));
    return;
  }
  if (!current) return;
  const q = byId.get(current.ids[position]);
  if (action === "goto") { location.hash = questionHash(current, Number(id)); }
  if (action === "reveal" && !current.done && !current.exam) {
    const a = current.answers[q.id] ||= {};
    if (!attempted(a) || (q.unit && !Number.isFinite(numberValue(a.value)))) {
      document.getElementById("answer-error").textContent = q.unit ? "Skráðu tölu í einingunni við reitinn. Þú mátt nota punkt eða kommu." : "Skráðu fyrst hvernig þú myndir leysa dæmið.";
      document.getElementById("value").focus();
      return;
    }
    a.revealed = true;
    save(); showQuestion(); document.getElementById("solution").focus();
  }
  if (action === "rate") {
    current.answers[q.id].rating = id;
    save(); showQuestion();
    main.querySelector('[data-action="rate"][aria-pressed="true"]').focus();
  }
  if (action === "repeat") {
    const ids = current.ids.filter(id => ["blank", "review"].includes(outcome(byId.get(id), answer(current, byId.get(id)))));
    if (ids.length) start("Endurtekning", ids);
  }
  if (action === "finish" && !current.done) {
    const blanks = current.ids.filter(id => !attempted(current.answers[id] || {})).length;
    document.getElementById("dialog-info").textContent = `Ósvöruð dæmi: ${blanks}. Við skil læsast svörin og þú getur skoðað allar lausnir.`;
    submitDialog.returnValue = "cancel";
    submitDialog.showModal();
  }
});
submitDialog.addEventListener("close", () => {
  if (submitDialog.returnValue !== "submit" || !current || current.done) return;
  current.done = true;
  save();
  location.hash = resultHash(current);
});
window.addEventListener("hashchange", route);
loadSessions();
route();
