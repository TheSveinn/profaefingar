"use strict";

const main = document.getElementById("main");
const confirmBox = document.getElementById("confirm");
const parts = {1: "Lögfræði", 2: "Viðskiptafræði"};
const groups = part => topics.filter(t => t.part === part);
const byId = new Map(topics.flatMap(t => t.questions.map(q => [q.id, {...q, group: t.id}])));
const prefix = "is.verdbrefarettindi.v1.";
const duration = course.minutes * 60000;
const slots = ["prof1", "prof2", "lotan"];
const sessions = {};
const get = id => document.getElementById(id);
const num = (n, digits = 1) => n.toFixed(digits).replace(".", ",");
const link = (url, name) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`;
const shuffled = list => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; --i) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
function button(action, label, style = "", disabled = false) {
  return `<button type="button" data-action="${action}" class="${style}" ${disabled ? "disabled" : ""}>${label}</button>`;
}
function clock(s) {
  const t = Math.max(0, Math.ceil((s.deadline - Date.now()) / 1000));
  return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map(n => String(n).padStart(2, "0")).join(":");
}
function timer(s) {
  return `<span class="clock" data-slot="${s.key}">${clock(s)}</span>`;
}
function save(s) {
  sessions[s.key] = s;
  try { localStorage.setItem(prefix + s.key, JSON.stringify(s)); }
  catch { get("warning").hidden = false; }
}
function valid(s, key) {
  return s && s.key === key && s.answers && s.locked && s.flags &&
    Array.isArray(s.items) && s.items.length && Number.isInteger(s.pos) && s.items[s.pos] &&
    s.items.every(item => byId.has(item.id) && Array.isArray(item.order) && [...item.order].sort().join() === "0,1,2,3") &&
    (key === "lotan" ? !s.part : key === "prof" + s.part && Number.isFinite(s.deadline));
}
for (const key of slots) {
  try {
    const s = JSON.parse(localStorage.getItem(prefix + key));
    if (valid(s, key)) sessions[key] = s;
  } catch { get("warning").hidden = false; }
}
const answered = s => s.items.filter(i => Number.isInteger(s.answers[i.id])).length;
const correct = (s, id) => s.answers[id] === byId.get(id).solution;
const missed = s => s.items.filter(i => !correct(s, i.id)).map(i => i.id);
const flagged = s => s.items.filter(i => s.flags[i.id]).length;
const timeUp = s => s.part && !s.done && s.deadline <= Date.now();
function finish(s, auto = false) {
  s.done = true;
  s.auto = auto;
  s.pos = 0;
  save(s);
}
function breakdown(s) {
  return topics.map(t => {
    const items = s.items.filter(i => byId.get(i.id).group === t.id);
    const count = items.length;
    const hits = items.filter(i => correct(s, i.id)).length;
    return {...t, count, hits, ratio: count ? hits / count : 0};
  }).filter(t => t.count);
}
function grade(s) {
  const value = breakdown(s).reduce((sum, t) => sum + t.weight * t.ratio, 0) / 10;
  return Math.round(value * 2 + 1e-9) / 2;
}
function ask(title, message, label, run, cancelLabel = "Til baka") {
  get("cancel").textContent = cancelLabel;
  get("heading").textContent = title;
  get("message").textContent = message;
  get("accept").textContent = label;
  confirmBox.returnValue = "cancel";
  confirmBox.onclose = () => {
    if (confirmBox.returnValue === "accept") run();
  };
  confirmBox.showModal();
}
function go(page) {
  if (location.hash === "#" + page) render();
  else location.hash = page;
}
function start(part, ids, title, chapter = null) {
  const key = part ? "prof" + part : "lotan";
  const old = sessions[key];
  const launch = () => {
    const items = shuffled(ids).map(id => ({id, order: shuffled([0, 1, 2, 3])}));
    save({key, part, title, chapter, items, answers: {}, flags: {}, locked: {}, pos: 0,
      deadline: part ? Date.now() + duration : null, done: false, auto: false});
    go(key);
  };
  if (part) {
    const warn = old ? "\n\nNý tilraun kemur í stað fyrri úrlausnar í þessum hluta." : "";
    const instructions = [
      `${ids.length} spurningar · ${course.minutes} mínútur. Tíminn líður áfram þótt þú farir af síðunni.`,
      "Veldu eitt svar við hverri spurningu. Þú færð skýringar eftir skil. Svör vega jafnt innan hvers efnisflokks. Enginn frádráttur er fyrir röng svör.",
      "Leyfileg hjálpargögn\n" + course.aids[part]
    ];
    ask("Hefja próf í " + (part === 1 ? "lögfræði" : "viðskiptafræði") + "?",
      instructions.join("\n\n") + warn, "Hefja próf", launch);
  } else if (old && !old.done) {
    ask("Byrja nýja æfingu?", "Svörin í óloknu æfingalotunni glatast. Prófhlutarnir haldast óbreyttir.", "Byrja nýja lotu", launch);
  } else launch();
}

function combined() {
  const a = sessions.prof1, b = sessions.prof2;
  if (!(a?.done && b?.done)) return `<div class="guide"><b>5,0</b> í hvorum hluta að lágmarki <span>·</span> <b>7,0</b> í meðaleinkunn</div>`;
  const x = grade(a), y = grade(b), mean = (x + y) / 2;
  const ok = x >= 5 && y >= 5 && mean >= 7;
  return `<div class="guide ${ok ? "good" : "alert"}"><b>Meðaleinkunn ${num(mean, 2)}</b> · ${ok ? "Bæði lágmörk náð" : "Lágmörkum ekki náð"} · Lögfræði ${num(x)} og viðskiptafræði ${num(y)}</div>`;
}
function card(part) {
  const pool = groups(part);
  const count = pool.reduce((n, t) => n + t.questions.length, 0);
  const key = "prof" + part;
  const s = sessions[key];
  const active = s && !s.done;
  return `<article class="paper part${part}">
    <div class="cap"><span class="roman">${part === 1 ? "I" : "II"}</span><span>50% af lokaeinkunn</span></div>
    <h2>${parts[part]}</h2>
    <p class="muted">${count} spurningar · ${course.minutes} mínútur</p>
    <div class="spectrum" aria-hidden="true">${pool.map(t => `<i style="flex:${t.weight}"></i>`).join("")}</div>
    <ul class="weights">${pool.map(t => `<li><i></i><span>${t.title}</span><b>${t.weight}%</b></li>`).join("")}</ul>
    <div class="cardbase">
      ${active ? `<p>Svarað ${answered(s)} af ${count} · ${timer(s)} eftir</p>` : ""}
      ${s?.done ? `<p><b>Síðasta einkunn ${num(grade(s))}</b> · ${count - missed(s).length} rétt af ${count}</p>` : ""}
      <div class="actions">${s ? button("open:" + key, active ? "Halda áfram" : "Skoða niðurstöður", "primary") : ""}
      ${!active ? button("exam:" + part, s ? "Taka aftur" : "Hefja próf", s ? "" : "primary") : ""}
      ${button("quick:" + part, `Æfa ${course.practiceSize} spurningar`, "plain")}</div>
    </div>
  </article>`;
}
function home() {
  const s = sessions.lotan;
  return `<div class="intro"><div><p class="over">Prófæfingar · 2026–2027</p><h1>Verðbréfaréttindi</h1>
    <p class="lead">${course.origin} · Eitt rétt svar við hverri spurningu.</p></div>
    <div class="home-links"><a class="book-cta" href="#lesefni"><b>Lesefni · ${chapters.length} kaflar →</b><small>Frumheimildir og skýringar á einföldu máli</small></a>
    <a class="meta" href="#krofur">Prófsefnislýsing · 29. útgáfa →</a></div></div>
    ${combined()}
    <p class="format"><b>Próf</b> með yfirferð eftir skil · <b>Æfing</b> án tímamarka með skýringu þegar þú velur „Athuga svar“.</p>
    <div class="grid">${card(1)}${card(2)}</div>
    <section class="practice"><div><p class="over">Án tímamarka</p><h2>Æfing eftir efni</h2>
    <p>Öll svör vega jafnt í æfingum. Enginn frádráttur er fyrir röng svör. Æfingar hafa engin áhrif á prófeinkunnir.</p></div>
    <div><label for="area">Efnisflokkur</label>
      <select id="area">${[1,2].map(p=>`<optgroup label="${parts[p]}">${groups(p).map(t=>`<option value="${t.id}">${t.title} (${t.questions.length})</option>`).join("")}</optgroup>`).join("")}</select>
      ${s && !s.done ? `<p class="resume">Opin lota · ${s.title}</p>` : ""}
      <div class="actions">${button("practice", "Æfa flokk", s && !s.done ? "inverse" : "gold")}${s ? button("open:lotan", s.done ? "Síðasta yfirferð" : "Halda áfram · " + answered(s) + "/" + s.items.length, s.done ? "inverse" : "gold") : ""}</div>
    </div></section>
    <p class="note">Svör vistast í þessum vafra ef vistun er virk. Spurningafjöldinn er valinn fyrir æfingarnar og vægi er sýnt innan hvors hluta.</p>`;
}
function rules() {
  return `<section class="reading"><p class="over">Verðbréfaréttindi · 2026–2027</p><h1>Prófkröfur</h1>
    <p class="lead">Tvö þriggja klukkustunda próf vega jafnt. Opinberu prófin eru að öllu eða mestu leyti krossapróf. Skrifleg svör mega vega allt að 20% í hvorum hluta.</p>
    <h2>Hvernig reiknast einkunnin?</h2>
    <p>Í hvoru æfingaprófi eru 60 frumsamdar krossaspurningar með einum réttum valkosti. Rétt svör innan efnisflokks vega jafnt. Engin stig fást fyrir röng svör eða ósvaraðar spurningar. Ekkert dregst frá fyrir rangt svar.</p>
    <p>Hlutfall réttra svara í hverjum flokki er margfaldað með vægi flokksins innan prófhlutans. Til dæmis gefa 30 rétt af 42 í lögum og reglum 30/42 × 7 = 5 stig af 10 áður en hinir flokkarnir bætast við.</p>
    <p>Vefurinn námundar æfingaeinkunn hvors hluta að næsta hálfa stigi og sýnir meðaltal síðustu tveggja fullgerðu prófhlutanna. Þú þarft minnst 5,0 í hvoru prófi og 7,0 að meðaltali. Niðurstöður hér eru aðeins til viðmiðunar.</p>
    <h2>Lögfræði</h2><p>Æfðu uppflettingar í lögum og beittu ákvæðum á dæmi. Í prófi má hafa prentuð lög, reglugerðir, reglur Seðlabankans og Kauphallar Íslands og leiðbeinandi tilmæli. Aðeins er heimilt að undirstrika eða nota einfaldar yfirstrikanir með áherslupenna.</p>
    <h2>Viðskiptafræði</h2><p>Til æfingar geturðu notað pappírsgögn, vasareikni og nýtt autt Excel-skjal. Í prófi má nota innbyggð föll í nýju skjali en ekki fyrirfram vistuð gögn, sniðmát, fjölva eða viðbætur. Önnur snjalltæki og gervigreind eru óheimil. Sjá öll skilyrði í prófsefnislýsingu.</p>
    <h2>Heimildir</h2><ul><li>${link(syllabus,"Prófsefnislýsing prófnefndar, 29. útgáfa, nóvember 2026")}</li>
    <li>${link(notice,"Auglýsing prófnefndar fyrir veturinn 2026–2027")}</li>
    <li>${link("https://www.althingi.is/lagas/nuna/2021115.html","Lög um markaði fyrir fjármálagerninga nr. 115/2021")}</li>
    <li>${link("https://files.reglugerd.is/pdf/1125-2021/current","Reglugerð nr. 1125/2021 um verðbréfaréttindi")}</li></ul>
    <p>Lagatenglar í lausnum vísa í lagasafn Alþingis, meðal annars ákvæðin sem lögfesta viðeigandi EES-reglugerðir. Í viðskiptafræði vísar hver lausn á efnislið í prófsefnislýsingunni.</p>
    <div class="actions"><a href="#lesefni">Lesefni og frumheimildir</a><a href="#yfirlit">Til baka í prófayfirlit</a></div></section>`;
}

function reviewText(s, q) {
  const right = correct(s, q.id);
  return `<div class="explain ${right ? "good" : "alert"}" tabindex="-1" role="status"><strong>${right ? "Rétt svar" : s.answers[q.id] == null ? "Ósvarað" : "Rangt svar"} · ${q.title}</strong>
    ${right ? "" : `<p>Rétt svar er <b>${q.options[q.solution]}</b></p>`}
    <p>${q.why}</p>${link(q.url, q.source)}${reader.review(s,q)}</div>`;
}
function questionMap(s, fromReport = false) {
  const numbers = s.items.map(({id}, i) => {
    const done = s.answers[id] != null;
    const seen = s.done || s.locked[id];
    const state = seen && done ? (correct(s, id) ? "right" : "wrong") : done ? "selected" : "";
    const label = {right:"rétt", wrong:"rangt", selected:"svarað", "":"ósvarað"}[state];
    const status = {right:"✓", wrong:"×", selected:"•", "":""}[state];
    const desc = `Spurning ${i+1}, ${label}${s.flags[id] ? ", merkt" : ""}`;
    const current = !fromReport && s.pos === i ? 'aria-current="step"' : "";
    return `<button type="button" class="${state}" data-action="${fromReport ? "review" : "jump"}:${i}"
      aria-label="${desc}" title="${desc}" ${current}>${i+1}<small aria-hidden="true">${status}</small>${s.flags[id] ? '<span aria-hidden="true">★</span>' : ""}</button>`;
  });
  return `<div class="numbers">${numbers.join("")}</div>
    <div class="key"><span><i></i>Ósvarað</span>
      ${!s.done ? '<span><i class="selected">•</i>Svarað</span>' : ""}
      ${s.done || !s.part ? '<span><i class="right">✓</i>Rétt</span><span><i class="wrong">×</i>Rangt</span>' : ""}
      <span>★ Merkt (${flagged(s)})</span></div>`;
}
function sessionView(s) {
  const item = s.items[s.pos];
  const q = byId.get(item.id);
  const readOnly = s.done || !!s.locked[q.id];
  const last = s.pos === s.items.length - 1;
  const chosen = s.answers[q.id];
  const count = answered(s);
  const size = s.items.length;
  const showCheck = !s.part && !readOnly;
  const submitLabel = s.part ? "Skila prófi" : "Skila lotu";
  const title = s.done ? "Yfirferð" : s.part ? "Próf" : "Æfing";
  return `<div class="head"><div><p class="over">${title} · ${s.title}</p>
    <h1 id="question-title" tabindex="-1">Spurning ${s.pos+1} af ${size}</h1></div>
    ${s.done ? button("open:" + s.key,"Niðurstöður") : s.part ? `<div class="remaining">Tími eftir ${timer(s)}</div>` : `<span class="meta">Án tímamarka</span>`}</div>
    <div class="workspace">
      <section class="work">
        <div class="actionline"><span>Svarað ${count} af ${size}</span>
          ${s.done ? "" : `<button type="button" class="flag plain" aria-pressed="${!!s.flags[q.id]}" data-action="flag">${s.flags[q.id] ? "★ Afmerkja" : "☆ Merkja til skoðunar"}</button>`}</div>
        <progress max="${size}" value="${count}" aria-label="Fjöldi svara"></progress>
        <fieldset><legend>${q.prompt}</legend>
          ${item.order.map((v, index) => {
            const selected = v === chosen;
            const correctOption = readOnly && v === q.solution;
            return `<label class="answer ${correctOption ? "right" : readOnly && selected ? "wrong" : ""}">
              <input type="radio" name="answer" value="${v}" ${selected ? "checked" : ""} ${readOnly ? "disabled" : ""}>
              <span><b>${"ABCD"[index]}.</b> ${q.options[v]}${correctOption ? (selected ? " <strong>✓ Þitt svar er rétt</strong>" : " <strong>✓ Rétt svar</strong>") : readOnly && selected ? " <strong>✕ Þitt svar</strong>" : ""}</span>
            </label>`;
          }).join("")}
        </fieldset>
        ${readOnly ? reviewText(s, q) : ""}
        <div class="navrow">${button("back", "Fyrri", "", s.pos === 0)}
          ${!readOnly ? button("clear","Hreinsa svar","plain",chosen == null) : ""}
          ${showCheck ? button("check","Athuga svar","primary",chosen == null) : ""}
          ${!last ? button("next",showCheck ? "Næsta" : "Næsta →", showCheck ? "" : "primary") : s.done ? button("open:" + s.key, "Niðurstöður","primary") : button("submit", submitLabel, showCheck ? "" : "primary")}
        </div>
      </section>
      <aside class="map"><h2>Spurningayfirlit</h2>
        ${questionMap(s)}
        <div class="actions">${s.done ? button("mistake","Næsta villa","", !missed(s).length) : button("empty","Næsta ósvaraða","",count===size)}
        ${flagged(s) ? button("marked","Næsta merkta") : ""}
        ${s.done || last ? "" : button("submit", submitLabel)}</div>
      </aside>
    </div>
    <p class="note">${s.done ? "Veldu númer til að lesa lausn og sjá heimild." : s.part ? "Tíminn heldur áfram þótt þú farir af síðunni. Lausnir birtast eftir skil." : "Þegar þú velur „Athuga svar“ læsist svarið og skýring birtist. Þú getur sleppt spurningu og komið aftur að henni."}</p>`;
}
function report(s) {
  const wrong = missed(s);
  const total = s.items.length;
  const score = total - wrong.length;
  const number = s.part ? num(grade(s)) : num(100 * score / total,0) + "%";
  return `<p class="over">${s.part ? "Æfingapróf" : "Æfing"} · ${s.title}</p><h1>Niðurstöður</h1>
    ${s.auto ? `<p class="guide">Tíminn rann út. Vefurinn skilaði skráðum svörum sjálfkrafa.</p>` : ""}
    <section class="score"><b>${number}</b><div><h2>${score} rétt af ${total}</h2>
      <p>${answered(s) - score} röng · ${total - answered(s)} ósvarað</p>
      ${s.part ? `<p>${grade(s) >= 5 ? "Lágmarki prófhlutans náð" : "Undir lágmarkinu 5,0"} · Vegin æfingaeinkunn</p>` : ""}</div>
    </section>
    ${s.part ? combined() : ""}
    <section class="details"><h2>Árangur eftir efnisflokkum</h2>
      ${breakdown(s).map(t => `<div class="result"><div><b>${t.title}</b>${s.part ? `<small>Vægi ${t.weight}%</small>` : ""}</div>
        <progress aria-label="${t.title}" value="${t.hits}" max="${t.count}"></progress>
        <span>${t.hits} af ${t.count} · ${num(100*t.ratio,0)}%</span></div>`).join("")}
      <div class="actions">${button("review:all","Yfirfara öll svör","primary")}
        ${wrong.length ? button("review:errors","Skoða villur") + button("retry","Æfa aftur (" + wrong.length + ")") : ""}
        ${flagged(s) ? button("review:flags","Skoða merktar") : ""}
        ${reader.returnLink(s)}<a href="#yfirlit">Til baka í yfirlit</a></div>
      <h2 class="review-heading">Veldu spurningu til að sjá lausn</h2>
      ${questionMap(s, true)}
      <p class="note">${s.part ? "Ósvaraðar spurningar gefa engin stig. Enduræfing á villum breytir ekki prófeinkunn." : "Þessi lota hefur engin áhrif á prófeinkunnir."}</p>
    </section>`;
}

const reader = createReader();
let active = null;
function render(restoreFocus = true) {
  for (const s of Object.values(sessions)) if (timeUp(s)) finish(s, true);
  const [page, mode, from] = location.hash.slice(1).split("/");
  active = slots.includes(page) ? sessions[page] : null;
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === "#" + (page || "yfirlit")) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  }
  main.innerHTML = active ? active.done && mode !== "svar" ? report(active) : sessionView(active)
    : page === "lesefni" ? reader.view(mode, from) : page === "krofur" ? rules() : home();
  document.title = (active?.title || (page === "lesefni" ? reader.title(mode) : page === "krofur" ? "Prófkröfur" : "Verðbréfaréttindi")) + " · Prófæfingar";
  if (restoreFocus) {
    (get("question-title") || main).focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
function tick() {
  let refresh = false;
  for (const s of Object.values(sessions)) {
    if (timeUp(s)) {
      if (s === active && confirmBox.open) confirmBox.close("cancel");
      finish(s,true);
      if (s === active || !active) refresh = true;
    }
  }
  if (refresh) render();
  document.querySelectorAll("[data-slot]").forEach(el => {
    const s = sessions[el.dataset.slot];
    el.textContent = clock(s);
    el.classList.toggle("urgent", s.deadline - Date.now() <= 600000);
  });
}
function move(s, pos) {
  if (pos >= 0 && pos < s.items.length) {
    s.pos = pos;
    save(s);
    render();
  }
}
function seek(s, predicate) {
  for (let i = 1; i <= s.items.length; ++i) {
    const j = (s.pos + i) % s.items.length;
    if (predicate(s.items[j].id)) return move(s, j);
  }
}
main.addEventListener("change", event => {
  const el = event.target;
  const s = active;
  if (!s || el.name !== "answer" || s.done) return;
  if (timeUp(s)) return tick();
  const id = s.items[s.pos].id;
  if (s.locked[id]) return;
  s.answers[id] = Number(el.value);
  save(s);
  render(false);
  main.querySelector("input:checked").focus({preventScroll:true});
});
main.addEventListener("click", event => {
  const target = event.target.closest("button[data-action]");
  if (!target) return;
  const [cmd, arg] = target.dataset.action.split(":");
  if (cmd === "open") return go(arg);
  if (cmd === "exam" || cmd === "quick") {
    const p = Number(arg);
    const ids = groups(p).flatMap(t => t.questions.map(q => q.id));
    if (cmd === "exam") return start(p, ids, parts[p]);
    return start(0, shuffled(ids).slice(0, course.practiceSize), parts[p]);
  }
  if (cmd === "practice") {
    const group = topics.find(t => t.id === get("area").value);
    return start(0, group.questions.map(q => q.id), group.title);
  }
  const s = active;
  if (!s) return;
  if (timeUp(s)) return tick();
  const id = s.items[s.pos].id;
  if (cmd === "review" && s.done) {
    if (/^\d+$/.test(arg) && s.items[Number(arg)]) s.pos = Number(arg);
    else s.pos = Math.max(0, s.items.findIndex(i => arg === "all" || (arg === "errors" ? !correct(s, i.id) : s.flags[i.id])));
    save(s);
    return go(s.key + "/svar");
  }
  if (cmd === "retry" && s.done) return start(0, missed(s), "Villur og ósvaraðar spurningar");
  if (cmd === "jump") return move(s, Number(arg));
  if (cmd === "next") return move(s, s.pos + 1);
  if (cmd === "back") return move(s, s.pos - 1);
  if (cmd === "empty") return seek(s, k => s.answers[k] == null);
  if (cmd === "marked") return seek(s, k => s.flags[k]);
  if (cmd === "mistake") return seek(s, k => !correct(s,k));
  if (s.done) return;
  if (cmd === "submit") {
    const submit = () => {
      if (!s.done) finish(s, timeUp(s));
      go(s.key);
    };
    const remaining = s.items.length - answered(s);
    return ask(s.part ? "Skila prófi?" : "Skila lotu?",
      `Svarað ${answered(s)} af ${s.items.length} · Ósvarað ${remaining} · Merkt ${flagged(s)}\n\n` +
      (remaining ? "Ósvaraðar spurningar gefa engin stig. " : "") +
      "Þegar þú skilar læsast svörin og lausnirnar birtast.",
      "Skila og sjá niðurstöður", submit, "Halda áfram að svara");
  }
  if (cmd === "flag") s.flags[id] = !s.flags[id];
  if (cmd === "clear" && !s.locked[id]) delete s.answers[id];
  if (cmd === "check" && !s.part && s.answers[id] != null) s.locked[id] = true;
  save(s);
  render(false);
  if (cmd === "check") {
    const result = main.querySelector(".explain");
    result?.focus({preventScroll:true});
    result?.scrollIntoView({block:"nearest"});
  } else main.querySelector(cmd === "flag" ? ".flag" : "input")?.focus({preventScroll:true});
});
window.addEventListener("hashchange", () => render());
window.addEventListener("pageshow", tick);
window.addEventListener("storage", event => {
  if (!event.key?.startsWith(prefix)) return;
  const key = event.key.slice(prefix.length);
  if (!slots.includes(key)) return;
  try {
    const s = JSON.parse(localStorage.getItem(event.key));
    if (!valid(s, key)) return;
    sessions[key] = s;
    if (active?.key === key && confirmBox.open) confirmBox.close("cancel");
    if ((!active && !location.hash.startsWith("#lesefni")) || active?.key === key) render(false);
  } catch { get("warning").hidden = false; }
});
document.addEventListener("visibilitychange", tick);
setInterval(tick, 1000);
render();
