"use strict";

const main = document.querySelector("#main");
const dialog = document.querySelector("#dialog");
const sets = window.markadsprof || [];
const setsById = new Map(sets.map(set => [set.id, set]));
const questions = new Map();
for (const set of sets) {
  for (const q of set.questions) questions.set(q.id, { ...q, set });
}
// Tímapróf 9 endurtekur tíu viðfangsefni lokaprófsins 2025 í sömu röð.
// Tengingin heldur tveimur útfærslum sömu fyrirmyndar aðskildum í slembilotu.
const recentFinalChoices = setsById.get("h25")?.questions.filter(q => q.type === "mcq") || [];
const repeatedInClass = new Map((setsById.get("krossaprof-2026-9")?.questions || [])
  .map((q, i) => [q.id, recentFinalChoices[i]?.family]));
function drawKey(q) {
  return repeatedInClass.get(q.id) || q.family || q.prompt;
}

const categories = { archive: "Eldri lokapróf", book: "Spurningar bókarhöfunda", course: "Æfingapróf úr námsefninu", current: "Tímapróf 2026" };
const chapterGroups = [[1, 2, 3, 6, 7, 10, 12, 19], [8, 11, 13, 17, 21], [5, 14, 15, 16, 18], [4, 9, 20]];
const readingLevels = ["Mjög vel", "Vel", "Lauslega", "Sleppa"];
const priorityTopics = [
  [1, "Grunnhugtök markaðsfræði", "Greindu þarfir, óskir og eftirspurn. Útskýrðu hvaða virði fyrirtæki skapar fyrir tiltekinn viðskiptavin."],
  [2, "Markaðsáætlanir", "Tengdu innri og ytri greiningu við markmið, aðgerðir og mælikvarða."],
  [3, "Kauphegðun neytenda", "Rektu kaupákvörðun frá því þörf vaknar og sýndu hvernig menning, viðmiðunarhópar eða persónulegar aðstæður hafa áhrif."],
  [6, "Markaðshlutun og val markhóps", "Skiptu markaði eftir ólíkum þörfum og rökstyddu hvaða hópi fyrirtækið á að þjóna."],
  [7, "Virðistilboð og staðfærsla", "Berðu tilboðið saman við raunhæfan valkost. Hvað þarf að vera sambærilegt og hvað á að aðgreina vöruna?"],
  [10, "Vörumerki", "Útskýrðu hvernig vitund, hugrenningatengsl og reynsla viðskiptavina byggja upp vörumerkjavirði."],
  [12, "Markaðssamskipti", "Veldu markhóp, markmið, skilaboð og miðil. Gerðu greinarmun á dekkun, tíðni og árangri."],
  [19, "Tryggð viðskiptavina", "Tengdu ánægju, endurkaup og meðmæli. Greindu á hvaða stigi tryggðartrektarinnar viðskiptavinir hverfa frá."]
];
const storagePrefix = "is.markadsfraedi.2026.v1.";
const memory = new Map();
const localPapers = new Map();
const escapeMap = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
let category = "archive";
let active = null;
let storageOK = true;

function esc(value) { return String(value ?? "").replace(/[&<>"']/g, char => escapeMap[char]); }
function countWords(value) { return value.trim() ? value.trim().split(/\s+/u).length : 0; }
function answered(q, value) { return q.type === "mcq" ? Number.isInteger(value) : Boolean(value?.trim()); }
function wordLabel(n, one, many) { return n % 10 === 1 && n % 100 !== 11 ? one : many; }
function counts(list) {
  const groups = new Set(list.map(q=>q.choiceGroup).filter(Boolean));
  const mc = list.filter(q => q.type === "mcq").length;
  const written = list.filter(q => q.type === "written" && !q.choiceGroup).length + groups.size;
  return [mc && `${mc} ${wordLabel(mc, "krossaspurning", "krossaspurningar")}`, written && `${written} ${wordLabel(written, "ritspurning", "ritspurningar")}`].filter(Boolean).join(" · ");
}
function save() {
  if (!active) return;
  active.updated = Date.now();
  memory.set(active.id, active);
  try { localStorage.setItem(storagePrefix + active.id, JSON.stringify(active)); }
  catch { storageOK = false; document.querySelector("#storage-warning").hidden = false; }
}
// Hver lota fær sinn lykil svo að ný æfing yfirskrifi ekki fyrri svör.
function readSessions() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(storagePrefix)) continue;
      try {
        const s = JSON.parse(localStorage.getItem(key));
        if (s?.ids?.length && s.ids.every(id => questions.has(id)) && s.answers && s.flags && s.checked && s.ratings) {
          if ((memory.get(s.id)?.updated || 0) <= s.updated) memory.set(s.id, s);
        }
      } catch { /* Ólæsileg færsla hindrar ekki að aðrar lotur opnist. */ }
    }
  } catch { storageOK = false; document.querySelector("#storage-warning").hidden = false; }
}

// Vægi eru skilgreind fyrir hvern heimildaflokk í heild svo fjöldi gamalla skráa ráði ekki úrtakinu.
function poolGroup(q) {
  if (q.set.category === "current") return ["haust26", 5];
  if (q.set.category === "book" || q.set.category === "course") return ["bok", 3];
  const year = q.set.year;
  if (year >= 2023) return ["prof" + year, { 2025: 4, 2024: 3, 2023: 2 }[year] || 2];
  return year >= 2017 ? ["2017-2019", 1.5] : ["eldri", .6];
}
function chapterFor(q) {
  const ref = String(q.sourceRef || "");
  return Number(q.chapter) || Number(ref.match(/kafl[iía]\s+(\d+)/iu)?.[1]) || Number(ref.match(/(\d+)\.\s*kafl[iía]/iu)?.[1]) || 0;
}
function emphasis(q) {
  const ch = chapterFor(q);
  if (q.eligible2026 === false || chapterGroups[3].includes(ch)) return 0;
  const base = chapterGroups[0].includes(ch) ? 3 : chapterGroups[1].includes(ch) ? 1.7 : chapterGroups[2].includes(ch) ? .75 : 1;
  // Áherslan á STP og samhæfð samskipti sést í prófum með staðfestri umsjón Þórhalls.
  return base * (/\bSTP\b|hlutun|staðfærsl|miðuð markaðsfærsl|samhæfð.*samskipt/iu.test(q.topic) ? 1.2 : 1);
}
function drawQuestions(count, onlyImportant = false, singleChapter = 0) {
  const groups = new Map();
  for (const q of questions.values()) {
    const importance = emphasis(q);
    const chapter = chapterFor(q);
    if (singleChapter && singleChapter !== chapter) continue;
    const tier = chapterGroups.findIndex(chapters => chapters.includes(chapter));
    if (q.type !== "mcq" || !importance || tier < 0 || (onlyImportant && tier !== 0)) continue;
    const [key, weight] = poolGroup(q);
    if (!groups.has(key)) groups.set(key, { weight, total: 0, items: [] });
    const group = groups.get(key);
    group.total += importance;
    group.items.push({ q, importance, tier });
  }
  // Vegin slembiröðun án endurtekninga. Lægsta gildi fær fyrsta sætið.
  const choices = [];
  for (const group of groups.values()) {
    for (const { q, importance, tier } of group.items) {
      const weight = group.weight * importance / group.total;
      choices.push({ q, tier, rank: -Math.log(1 - Math.random()) / weight });
    }
  }
  choices.sort((a, b) => a.rank - b.rank);
  const used = new Set();
  const chapterCounts = new Map();
  const ids = [];
  function take(tier, amount) {
    for (let n = 0; n < amount; n++) {
      let selected = null;
      let fewest = Infinity;
      for (const entry of choices) {
        if ((tier !== null && entry.tier !== tier) || used.has(drawKey(entry.q))) continue;
        const chapterCount = chapterCounts.get(chapterFor(entry.q)) || 0;
        if (chapterCount < fewest) {
          selected = entry.q;
          fewest = chapterCount;
          if (fewest === 0) break;
        }
      }
      if (!selected) return;
      used.add(drawKey(selected));
      chapterCounts.set(chapterFor(selected), fewest + 1);
      ids.push(selected.id);
    }
  }
  // Hlutföllin eru æfingaskipting vefsins. Kennarinn gefur lestrarflokka en engar prósentur.
  if (onlyImportant) take(0, count);
  else {
    const important = Math.round(count * .6);
    const regular = Math.round(count * .3);
    take(0, important);
    take(1, regular);
    take(2, count - important - regular);
    take(null, count - ids.length);
  }
  return shuffle(ids);
}
function shuffle(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function start(ids, title, mode, studyPath) {
  if (!ids.length) return;
  const id = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  active = { id, ids, title, mode, index: 0, done: false, answers: {}, flags: {}, checked: {}, ratings: {}, orders: {} };
  if (studyPath) active.studyPath = studyPath;
  // Röð valkosta helst sú sama við endurhleðslu. Innbyrðis tilvísanir halda upprunaröð.
  for (const qid of ids) {
    const q = questions.get(qid);
    if (q.type !== "mcq") continue;
    const order = q.options.map((_, i) => i);
    const ordered = q.options.some(o => /ofangreind|hér að ofan|liðir [a-e]|bæði [a-e] og [a-e]/iu.test(o));
    active.orders[qid] = mode === "draw" && !ordered ? shuffle(order) : order;
  }
  save();
  location.hash = "lota/" + id + "/1";
}
function sessionLink(s) {
  return s.done ? "#nidurstada/" + s.id : "#lota/" + s.id + "/" + (s.index + 1);
}
function jump(i) { location.hash = "lota/" + active.id + "/" + (i + 1); }
function setRow(set) {
  const meta = set.questions.length ? counts(set.questions) : set.description;
  return `<a class="set-row" href="#prof/${esc(set.id)}"><div><h3>${esc(set.title)}</h3><p>${esc(meta)}</p></div><span class="open-label">${set.questions.length ? "Velja próf" : "Skoða"}</span></a>`;
}
function library() {
  const list = sets.filter(s => s.category === category);
  const playable = list.filter(s => s.questions.length);
  const others = list.filter(s => !s.questions.length);
  const fold = category === "archive" ? playable.filter(s => s.year < 2023) : [];
  const first = playable.filter(s => !fold.includes(s));
  return `<div class="set-list">${first.map(setRow).join("")}</div>
    ${fold.length ? `<details class="archive"><summary>Fleiri eldri próf (${fold.length})</summary><div class="set-list">${fold.map(setRow).join("")}</div></details>` : ""}
    ${others.length ? `<details class="archive"><summary>Aðrar prófskrár (${others.length})</summary><div class="set-list">${others.map(setRow).join("")}</div></details>` : ""}`;
}
function home() {
  const sessions = [...memory.values()].sort((a, b) => b.updated - a.updated);
  const all = [...questions.values()];
  const poolSize = new Set(all.filter(q => q.type === "mcq" && emphasis(q)).map(drawKey)).size;
  const sizes = [...new Set([10, 20, 40].map(n => Math.min(n, poolSize)))].filter(Boolean);
  const countMC = new Set(all.filter(q => q.type === "mcq").map(q => q.prompt)).size;
  const countWritten = new Set(all.filter(q => q.type === "written").map(q => q.prompt)).size;
  function resume(s) {
    const amount = s.ids.filter(id => answered(questions.get(id), s.answers[id])).length;
    return `<div class="resume"><div><strong>${esc(s.title)}</strong><p class="small">${s.done ? "Lokið" : "Í vinnslu"} · ${amount} af ${s.ids.length} svörum · ${esc(new Date(s.updated).toLocaleDateString("is-IS"))}</p></div><a class="secondary" href="${sessionLink(s)}">${s.done ? "Skoða niðurstöður" : "Halda áfram"}</a></div>`;
  }
  return `<section class="hero"><div><p class="kicker">VIÐ101G · Haust 2026</p><h1>Inngangur að<br>markaðsfræði</h1><p class="intro">Taktu eldra lokapróf, æfðu svör við tilvikum úr bókinni eða rifjaðu upp hugtök með krossaspurningum.</p>
    <div class="stats"><span><strong>${countMC}</strong> ${wordLabel(countMC,"krossaspurning","krossaspurningar")}</span><span><strong>${countWritten}</strong> ${wordLabel(countWritten,"ritspurning","ritspurningar")}</span></div>
    <div class="focus-note"><strong>Mikilvægustu kaflarnir</strong><p>1, 2, 3, 6, 7, 10, 12 og 19</p><a href="#prof/mikilvaegir-kaflar">Taka æfingapróf úr öllum átta köflunum</a></div></div>
    <form id="draw" class="draw"><h2>Slembival krossaspurninga</h2><p>Æfðu eina spurningu í einu og fáðu skýringu á svarinu. Nýrri próf vega þyngra innan hvers lestrarflokks.</p>
    <label class="scope-label" for="scope">Lestraráhersla</label><select id="scope" name="scope"><option value="mixed">Allir prófkaflar · 60% úr mikilvægustu köflunum</option><option value="top">Aðeins átta mikilvægustu kaflarnir</option></select>
    <fieldset><legend>Fjöldi spurninga</legend><div class="sizes">${sizes.map((n,i)=>`<label><input type="radio" name="size" value="${n}" ${i===0?"checked":""}><span>${n}</span></label>`).join("")}</div></fieldset>
    <button class="primary" ${sizes.length?"":"disabled"}>Hefja slembiæfingu</button></form></section>
    ${sessions.length ? `<section aria-label="Vistaðar æfingar">${resume(sessions[0])}${sessions.length>1?`<details class="archive"><summary>Fyrri æfingar (${sessions.length-1})</summary>${sessions.slice(1).map(resume).join("")}</details>`:""}</section>` : ""}
    <section><div class="library-head"><h2>Prófaval</h2><div class="tabs" role="group" aria-label="Tegund prófa">${Object.entries(categories).map(([id,label])=>`<button data-category="${id}" aria-pressed="${id===category}">${label}</button>`).join("")}</div></div><div id="library">${library()}</div></section>`;
}
function back(session) {
  if (session?.studyPath && /^#efnisyfirlit\/\d+(?:\/\d+)?$/.test(session.studyPath)) {
    return `<a class="back" href="${esc(session.studyPath)}">Aftur í námsefnið</a>`;
  }
  return '<a class="back" href="#yfirlit">Aftur í prófaval</a>';
}
function sources() {
  return `${back()}<div class="heading"><p class="kicker">VIÐ101G · Haust 2026</p><h1>Áherslur og heimildir</h1></div><div class="reading">
    <section class="panel"><h2>Hvað á að lesa?</h2><p>Í prófglærum Þórhalls Arnar Guðlaugssonar fyrir 8. desember 2026 skiptast kaflar 17. útgáfu <i>Marketing Management</i> eftir lestraráherslu.</p>
    <ul><li><strong>Mjög vel</strong> · Kaflar 1, 2, 3, 6, 7, 10, 12 og 19. Allt efni kaflanna getur komið til prófs.</li><li><strong>Vel</strong> · Kaflar 8, 11, 13, 17 og 21. Miðað er við fyrirlestra og umræður.</li><li><strong>Lauslega</strong> · Kaflar 5, 14, 15, 16 og 18. Glærurnar ráða áherslunni.</li><li><strong>Sleppa</strong> · Kaflar 4, 9 og 20. Spurningar úr þessum köflum geta komið fyrir þegar þú velur eldra próf.</li></ul>
    <p class="small">Heimildir · Kennsluáætlun VIÐ101G haust 2026 og „Áherslur fyrir próf“, glæra merkt 6.</p></section>
    <section class="panel"><h2>Rifjaðu upp mikilvægustu kaflana</h2><div class="chapter-list">${priorityTopics.map(([chapter,title,goal])=>`<article><h3>${chapter}. kafli · ${esc(title)}</h3><p>${esc(goal)}</p><button class="secondary" data-chapter="${chapter}">Æfa kafla ${chapter}</button></article>`).join("")}</div></section>
    <section class="panel"><h2>Hvernig virkar slembivalið?</h2><p>Í blandaðri tíu spurninga lotu koma sex spurningar úr „mjög vel“, þrjár úr „vel“ og ein úr „lauslega“. Sama hlutfall gildir í lengri lotum. Þetta er æfingaskipting vefsins. Prófglærur kennarans gefa lestrarflokka án prósentuvægis.</p>
    <p>Þegar þú velur aðeins mikilvægustu kaflana færðu spurningar úr öllum átta í hverri lotu. Innan lestrarflokkanna er dreift á milli kafla og nýrri próf fá meira vægi. Kaflar 4, 9 og 20 eru undanskildir í slembivali.</p>
    <p>Þórhallur sér um próf samkvæmt kennsluáætlun 2026. Á forsíðum nokkurra eldri prófa, m.a. 2017–2019, er hann skráður umsjónarkennari. Markaðshlutun og staðfærsla koma fyrir á þessum prófum og samhæfð markaðssamskipti koma fyrir 2017 og 2018. Þessi viðfangsefni fá því lítið viðbótarvægi í slembivali.</p>
    <p>Í tímaprófi 9 haustið 2026 koma viðfangsefni allra tíu krossaspurninganna úr lokaprófinu 2025 fyrir í sömu röð. Slembivalið dregur aðeins eina útgáfu af hverri slíkri spurningu. Í lokaprófunum 2024 og 2025 sjást líka sömu ritgerðarefni um miðaða markaðsfærslu og vörumerki annars vegar og um tryggð hins vegar. Þau próf eru óundirrituð. Nákvæm samsetning lokaprófsins 2026 liggur ekki fyrir.</p>
    <p class="small"><a href="https://ugla.hi.is/kennsluskra/index.php?chapter=namskeid&amp;id=04420620246&amp;kennsluar=2024&amp;tab=nam">Kennsluskrá HÍ 2024</a> · <a href="https://ugla.hi.is/kennsluskra/index.php?chapter=namskeid&amp;id=04420620266&amp;tab=nam">Kennsluskrá HÍ 2026</a></p></section>
    <section class="panel"><h2>Hvaðan koma spurningarnar?</h2><p>Eldri lokapróf og tímapróf eru færð í æfingaform á íslensku. Við hverja spurningu kemur fram hvaða próf eða bókarkafli liggur að baki. Undir „Spurningar bókarhöfunda“ finnurðu íslenskar æfingar byggðar á umræðuspurningum úr Marketing Spotlight í 17. útgáfu bókarinnar. Undir „Æfingapróf úr námsefninu“ finnurðu nýjar spurningar úr kenndum köflum.</p>
    <p>Við yfirferð sérðu hvort rétt svar sé staðfest í heimild eða rökstutt æfingasvar. Þú metur eigin ritun með hjálp matsatriða. Svörin þín vistast í vafranum á þessu tæki.</p></section></div>`;
}
function pdfName(set) {
  const file = set.file || set.filename || set.source;
  return typeof file === "string" ? file.match(/[^/\\·]*\.pdf/iu)?.[0].trim() : "";
}
function detail(set) {
  const groups = new Map();
  for (const q of set.questions) {
    if (!q.choiceGroup) continue;
    if (!groups.has(q.choiceGroup)) groups.set(q.choiceGroup, []);
    groups.get(q.choiceGroup).push(q);
  }
  const options = [...groups.entries()].map(([key, qs])=>`<fieldset class="start"><legend><strong>Veldu eina ritspurningu</strong></legend>${qs.map((q,i)=>`<label class="essay-choice"><input type="radio" name="${esc(key)}" value="${esc(q.id)}" ${i===0?"checked":""}> ${esc(q.prompt)}</label>`).join("")}</fieldset>`).join("");
  const src = pdfName(set);
  const url = localPapers.get(src?.toLowerCase());
  return `${back()}<div class="heading"><p class="kicker">${esc(categories[set.category])}</p><h1>${esc(set.title)}</h1></div><div class="reading"><section class="panel"><h2>Um æfinguna</h2><p>${esc(set.description)}</p><p class="small">${esc(set.source)}</p>${set.basis==="publisher" && set.sourceUrl?.startsWith("https://www.pearson.com/")?`<p class="small"><a href="${esc(set.sourceUrl)}">Kennslubókin hjá Pearson</a></p>`:""}${set.teacherEvidence?`<p class="small">${esc(set.teacherEvidence)}</p>`:""}
    ${set.questions.length?`<p><strong>${esc(counts(set.questions))}</strong></p><form id="fixed" data-set="${esc(set.id)}">${options}<button class="primary start">Hefja próf</button></form>`:""}</section>
    ${src && set.category==="archive"?`<section class="panel"><h2>Frumrit prófsins</h2><p>Veldu <strong>${esc(src)}</strong> úr möppunni þinni til að lesa frumritið í vafranum.</p><input class="start" type="file" id="paper" accept="application/pdf,.pdf" aria-label="Velja frumrit prófsins"><p id="paper-status" role="status">${url?`<a href="${esc(url)}" target="_blank" rel="noopener">Opna frumrit í nýjum flipa</a>`:""}</p></section>`:""}</div>`;
}

function attribution(q) {
  const key = q.type === "written" ? "Æfingaviðmið fyrir sjálfsmat" :
    q.answerStatus === "official" ? "Rétt svar staðfest í heimild" : "Rökstutt æfingasvar";
  return `<p class="small">${esc(q.sourceRef || q.set.source)} · ${key}</p>${studyGuide.readingLink(q)}`;
}
function readingTag(q) {
  const chapter = chapterFor(q);
  const tier = chapterGroups.findIndex(group => group.includes(chapter));
  return tier >= 0 ? `<span class="small">Kafli ${chapter} · ${readingLevels[tier]}</span>` : "";
}
function assess(q, s) {
  if (!answered(q, s.answers[q.id])) return "Ósvarað";
  if (q.type === "mcq") return s.answers[q.id] === q.answer ? "Rétt" : "Rangt";
  return ["Þarf að rifja upp", "Næ að hluta", "Næ vel"][s.ratings[q.id]] || "Bíður sjálfsmats";
}
function navPanel(s, index) {
  const amount = s.ids.filter(id=>answered(questions.get(id), s.answers[id])).length;
  return `<aside class="panel qnav" aria-label="Spurningayfirlit"><div class="row-head"><h2>Spurningayfirlit</h2><span class="small" id="nav-total">${amount}/${s.ids.length}</span></div>
    <progress class="progress" value="${amount}" max="${s.ids.length}" aria-label="Svöruðum spurningum lokið"></progress><div class="grid">${s.ids.map((id,i)=>{
      const hasAnswer = answered(questions.get(id), s.answers[id]);
      const flag = s.flags[id];
      return `<button data-jump="${i}" class="${hasAnswer?"answered":""} ${flag?"marked":""}" ${i===index?'aria-current="step"':""} aria-label="Spurning ${i+1}, ${hasAnswer?"svarað":"ósvarað"}${flag?", merkt":""}">${i+1}</button>`;
    }).join("")}</div>${s.done?`<a class="secondary" href="#nidurstada/${esc(s.id)}">Niðurstöður</a>`:'<button class="secondary" data-action="finish">Skila æfingu</button>'}</aside>`;
}
function pageControls(s, index) {
  const last = index === s.ids.length - 1;
  return `<div class="page-controls"><button class="secondary" data-jump="${index-1}" ${index===0?"disabled":""}>Fyrri spurning</button>
    ${last?(s.done?`<a class="primary" href="#nidurstada/${s.id}">Niðurstöður</a>`:'<button class="primary" data-action="finish">Skila æfingu</button>'):`<button class="primary" data-jump="${index+1}">Næsta spurning</button>`}</div>`;
}
function choice(q, s, index) {
  const revealed = s.done || s.checked[q.id];
  const selected = s.answers[q.id];
  const correct = selected === q.answer;
  const order = s.orders?.[q.id] || q.options.map((_,i)=>i);
  return `<article class="panel"><div class="qtop"><div class="qtags"><span class="tag">Spurning ${index+1}</span>${readingTag(q)}</div>
    ${s.done?"":`<button class="flag-button" data-action="flag" aria-pressed="${Boolean(s.flags[q.id])}">${s.flags[q.id]?"★ Merkt":"☆ Merkja"}</button>`}</div>
    <h2 class="stem" id="stem">${esc(q.prompt)}</h2><fieldset class="answer-set" aria-describedby="stem"><legend>Veldu eitt rétt svar.</legend>${order.map((optionIndex,pos)=>{
      const checked = optionIndex===selected;
      const state = revealed && optionIndex===q.answer ? "correct" : revealed && checked ? "incorrect" : "";
      return `<label class="option ${state}"><input name="answer" type="radio" value="${optionIndex}" ${checked?"checked":""} ${revealed?"disabled":""}><span class="letter" aria-hidden="true">${String.fromCharCode(65+pos)}</span><span>${esc(q.options[optionIndex])}</span>${state?`<b>${state==="correct"?"Rétt svar":"Þitt svar"}</b>`:""}</label>`;
    }).join("")}</fieldset>${!revealed && s.mode==="draw"?`<div class="actions"><button class="primary" data-action="check" ${selected===undefined?"disabled":""}>Athuga svar</button></div>`:""}
    ${revealed?`<section class="feedback ${correct?"":"wrong"}" aria-live="polite"><h3>${correct?"Rétt hjá þér":selected===undefined?"Spurningunni var ekki svarað":"Skoðum svarið"}</h3><p>${esc(q.explanation)}</p>${attribution(q)}</section>`:""}
    ${pageControls(s,index)}</article>`;
}
function wordCountLabel(q, answer) {
  const words = countWords(answer);
  return q.maxWords ? `${words} af ${q.maxWords} orðum${words>q.maxWords?" · yfir orðamörkum":""}` : `${words} orð`;
}
function written(q, s, index) {
  const answer = s.answers[q.id] || "";
  const options = ["Þarf að rifja upp", "Næ að hluta", "Næ vel"];
  return `<article class="panel written"><div class="qtags"><span class="tag">${index+1} af ${s.ids.length}</span><span class="tag gold">${q.choiceGroup?"Valin ritgerð":"Ritspurning"}</span>${readingTag(q)}</div>
    <h2 class="stem">${esc(q.prompt)}</h2>
    ${s.done?`<h3>Svarið þitt</h3><pre>${esc(answer||"Ósvarað")}</pre>
      <div class="feedback"><h3>Matsatriði</h3><ul>${(q.rubric||[]).map(item=>`<li>${esc(item)}</li>`).join("")}</ul>${q.explanation?`<p>${esc(q.explanation)}</p>`:""}${attribution(q)}</div>
      ${answer.trim()?`<div class="start"><label for="rating"><strong>Sjálfsmat þitt</strong></label><select id="rating"><option value="">Veldu mat</option>${options.map((label,i)=>`<option value="${i}" ${s.ratings[q.id]===i?"selected":""}>${label}</option>`).join("")}</select><button class="secondary" data-action="copy">Afrita svar og matsatriði</button><p class="small" id="copy-status" role="status"></p></div>`:""}`:
      `<label class="answer-label" for="essay">Svarið þitt</label><textarea id="essay" lang="is" spellcheck="true" placeholder="Skrifaðu svarið þitt hér …">${esc(answer)}</textarea><div class="metrics"><span id="word-count">${wordCountLabel(q,answer)}</span><span>${storageOK?"Vistast í þessum vafra":"Geymist í þessum flipa"}</span></div><label class="flag"><input type="checkbox" id="flag-written" ${s.flags[q.id]?"checked":""}> Merkja til yfirferðar</label>`}
    ${pageControls(s,index)}</article>`;
}
function exercise(s, index) {
  const q = questions.get(s.ids[index]);
  return `${back(s)}<div class="heading"><p class="kicker">${s.done?"Yfirferð":s.mode==="draw"?"Slembiæfing":"Próf í vinnslu"}</p><h1>${esc(s.title)}</h1></div>
    <div class="workspace">${q.type==="mcq"?choice(q,s,index):written(q,s,index)}${navPanel(s,index)}</div>`;
}
function result(s) {
  const list = s.ids.map(id => questions.get(id));
  const mc = list.filter(q=>q.type==="mcq");
  const texts = list.filter(q=>q.type==="written");
  const correct = mc.filter(q=>q.answer===s.answers[q.id]).length;
  const pending = texts.filter(q=>answered(q,s.answers[q.id]) && !Number.isInteger(s.ratings[q.id])).length;
  return `${back(s)}<div class="heading"><p class="kicker">Niðurstöður</p><h1>${esc(s.title)}</h1></div><section class="panel reading"><h2>Yfirlit yfir svör</h2>
    ${mc.length?`<p><strong>${correct} af ${mc.length}</strong> krossaspurningum rétt (${Math.round(correct/mc.length*100)}%).</p>`:""}
    ${texts.length?`<p>${texts.filter(q=>answered(q,s.answers[q.id])).length} af ${texts.length} ritspurningum svarað. ${pending?`${pending} ${wordLabel(pending,"svar bíður","svör bíða")} sjálfsmats.`:""}</p>`:""}
    <ul class="result-list">${list.map((q,i)=>`<li><a href="#lota/${s.id}/${i+1}"><span>${i+1}. ${esc(q.topic || (q.type==="mcq"?"Krossaspurning":"Ritspurning"))}</span><strong>${assess(q,s)}</strong></a></li>`).join("")}</ul></section>`;
}

// Slóðin geymir lotu og spurninganúmer svo afturhnappur vafrans og bein slóð virki.
function render(focus = false) {
  const [page, id, number] = location.hash.slice(1).split("/");
  let view;
  if (page === "aherslur") view = sources();
  else if (page === "efnisyfirlit") view = studyGuide.page(id, number);
  else if (page === "prof" && setsById.has(id)) {
    const set = setsById.get(id);
    category = set.category;
    view = detail(set);
  } else if ((page === "lota" || page === "nidurstada") && memory.has(id)) {
    active = memory.get(id);
    if (page === "nidurstada" && active.done) view = result(active);
    else {
      const index = Math.min(active.ids.length-1, Math.max(0, (parseInt(number,10)||1)-1));
      if (index !== active.index) { active.index = index; save(); }
      view = exercise(active, index);
    }
  } else {
    readSessions();
    view = home();
  }
  main.innerHTML = view;
  document.querySelectorAll(".site-head nav a").forEach(a=>{
    if (a.hash === "#" + (page || "yfirlit")) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  if (focus) { main.focus({ preventScroll:true }); window.scrollTo(0,0); }
  if (page === "efnisyfirlit" && number) studyGuide.revealTerm(number);
}
function refreshNav() {
  const panel = main.querySelector(".qnav");
  if (panel) panel.outerHTML = navPanel(active, active.index);
}
function currentQuestion() { return questions.get(active.ids[active.index]); }
function finishDialog() {
  const remaining = active.ids.filter(id=>!answered(questions.get(id), active.answers[id])).length;
  document.querySelector("#dialog-text").textContent = remaining ? `${remaining} af ${active.ids.length} spurningum ósvarað. Eftir skil geturðu skoðað svör og matsatriði.` : "Eftir skil geturðu skoðað svörin þín og matsatriði.";
  dialog.showModal();
}
async function copyAnswer() {
  const q = currentQuestion();
  const content = [q.prompt, "Svarið mitt", active.answers[q.id], "Matsatriði", ...(q.rubric||[])].join("\n\n");
  const status = document.querySelector("#copy-status");
  try { await navigator.clipboard.writeText(content); status.textContent = "Svar og matsatriði afrituð."; }
  catch {
    status.innerHTML = '<label for="manual-copy">Veldu textann og afritaðu hann.</label><textarea id="manual-copy" readonly></textarea>';
    const text = status.querySelector("textarea"); text.value = content; text.select();
  }
}
document.addEventListener("submit", event => {
  if (!["fixed","draw"].includes(event.target.id)) return;
  event.preventDefault();
  const fields = new FormData(event.target);
  if (event.target.id === "draw") {
    const onlyImportant = fields.get("scope") === "top";
    const ids = drawQuestions(Number(fields.get("size")), onlyImportant);
    start(ids, `${onlyImportant?"Mikilvægustu kaflarnir":"Slembiæfing"} · ${ids.length} spurningar`, "draw");
  } else {
    const set = setsById.get(event.target.dataset.set);
    const ids = set.questions.filter(q=>!q.choiceGroup || fields.get(q.choiceGroup)===q.id).map(q=>q.id);
    start(ids, set.title, "fixed");
  }
});
document.addEventListener("click", event => {
  if (event.target.closest(".skip")) { event.preventDefault(); main.focus(); return; }
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  if (button.hasAttribute("data-study-question")) {
    const q = questions.get(button.dataset.studyQuestion);
    if (q) start([q.id], q.topic, "draw", button.dataset.studyReturn);
    return;
  }
  if (button.dataset.chapter) {
    const chapter = Number(button.dataset.chapter);
    const ids = drawQuestions(10, true, chapter);
    start(ids, `Kafli ${chapter} · ${priorityTopics.find(item=>item[0]===chapter)[1]}`, "draw");
    return;
  }
  if (button.dataset.category) {
    category = button.dataset.category;
    main.querySelectorAll("[data-category]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    main.querySelector("#library").innerHTML = library();
    return;
  }
  if (!active) return;
  if (button.dataset.jump !== undefined) { jump(Number(button.dataset.jump)); return; }
  const q = currentQuestion();
  switch (button.dataset.action) {
    case "flag":
      active.flags[q.id] = !active.flags[q.id]; save(); render(); main.querySelector('[data-action="flag"]')?.focus(); break;
    case "check":
      if (!answered(q,active.answers[q.id])) return;
      active.checked[q.id] = true; save(); render(); main.querySelector(".feedback")?.scrollIntoView({ block:"nearest" }); break;
    case "finish": finishDialog(); break;
    case "cancel": dialog.close(); break;
    case "confirm":
      dialog.close(); active.done = true; save(); location.hash = "nidurstada/" + active.id; break;
    case "copy": copyAnswer(); break;
  }
});
document.addEventListener("change", event => {
  const field = event.target;
  if (field.id === "paper") {
    const file = field.files[0];
    if (!file) return;
    const set = setsById.get(location.hash.split("/")[1]);
    const key = pdfName(set)?.toLowerCase();
    const status = document.querySelector("#paper-status");
    if (file.name.toLowerCase() !== key) { status.textContent = "Skráarheitið samsvarar ekki frumriti þessa prófs."; return; }
    if (localPapers.has(key)) URL.revokeObjectURL(localPapers.get(key));
    localPapers.set(key, URL.createObjectURL(file));
    render();
    main.querySelector("#paper-status a")?.focus();
    return;
  }
  if (!active) return;
  const q = currentQuestion();
  if (field.name === "answer" && !active.done && !active.checked[q.id]) {
    active.answers[q.id] = Number(field.value); save(); refreshNav();
    const check = main.querySelector('[data-action="check"]'); if (check) check.disabled = false;
  } else if (field.id === "flag-written") {
    active.flags[q.id] = field.checked; save(); refreshNav();
  } else if (field.id === "rating") {
    if (field.value === "") delete active.ratings[q.id];
    else active.ratings[q.id] = Number(field.value);
    save();
  }
});
document.addEventListener("input", event => {
  if (event.target.id !== "essay" || !active || active.done) return;
  const q = currentQuestion();
  const text = event.target.value;
  const wasAnswered = answered(q,active.answers[q.id]);
  active.answers[q.id] = text;
  save();
  main.querySelector("#word-count").textContent = wordCountLabel(q,text);
  if (wasAnswered !== answered(q,text)) refreshNav();
});
window.addEventListener("hashchange", () => render(true));
readSessions();
render();
