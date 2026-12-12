"use strict";

// Kaflar og námsefni deila efnisskiptingu og verkefnum með prófunum.
function createReader() {
  const lesson = new Map(chapters.map(c => [c.id, c]));
  const where = new Map(chapters.flatMap(c => c.ids.map(id => [id, c])));
  const topic = new Map(topics.map(t => [t.id, t]));
  const progress = new Set();
  let last = "", technical = false, filter = "", query = "";
  const storageKey = prefix + "lestur";
  try {
    const state = JSON.parse(localStorage.getItem(storageKey));
    if (lesson.has(state?.last)) last = state.last;
    if (Array.isArray(state?.read)) state.read.filter(id => lesson.has(id)).forEach(id => progress.add(id));
    technical = state?.technical === true;
  } catch { get("warning").hidden = false; }
  function remember() {
    try { localStorage.setItem(storageKey, JSON.stringify({last, technical, read:[...progress]})); }
    catch { get("warning").hidden = false; }
  }

  const escape = str => str.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const normalize = str => str.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"")
    .replaceAll("ð","d").replaceAll("þ","th").replaceAll("æ","ae");
  function source(code) {
    if (readingSources[code]) return readingSources[code];
    const [law, article] = code.split(":");
    const no = Number(law.slice(4)) + "/" + law.slice(0,4);
    return {name: article ? `${article}. gr. laga nr. ${no}` : `${readingLaws[law]} nr. ${no}`,
      url:`https://www.althingi.is/lagas/nuna/${law}.html` + (article ? "#G" + article : ""), group:"Löggjöf"};
  }
  const sources = new Map(chapters.map(c => {
    const refs = c.ids.map(id => byId.get(id)).filter(q => q.url.startsWith("https://www.althingi.is/"))
      .map(q => ({group:"Löggjöf", name:q.source, url:q.url})).concat(c.refs.map(source));
    return [c.id, [...new Map(refs.map(r => [r.url,r])).values()]];
  }));
  const searchText = new Map(chapters.map(c => [c.id, normalize([c.title, c.focus, c.simple, c.formal, c.example,
    c.ask, c.answer, c.areas, c.quote?.[1], topic.get(c.g).title, ...sources.get(c.id).map(r=>r.name + " " + (readingLaws[r.url.match(/(\d{7})\.html/)?.[1]] || "")),
    ...c.ids.map(id=>byId.get(id).title)].join(" "))]));
  const chapterLink = (c, text) => `<a href="#lesefni/${c.id}">${text}</a>`;
  const marked = id => progress.has(id) ? "✓ Lesið" : "Merkja sem lesið";
  const info = n => n === 1 ? "1 spurning" : n + " spurningar";
  const count = () => `Lesnir kaflar · ${progress.size} af ${chapters.length}`;
  const pageLink = (p, name) => link(syllabus + "#page=" + p, name + " · bls. " + p);
  function matches() {
    const words = normalize(query.trim()).split(/\s+/);
    return chapters.filter(c => (!filter || filter === c.g || filter === String(topic.get(c.g).part))
      && words.every(w => searchText.get(c.id).includes(w)));
  }
  function lists(found) {
    if (!found.length) return `<p class="guide">Enginn kafli fannst. Prófaðu styttra leitarorð eða hreinsaðu síuna.</p>`;
    return topics.map(t => {
      const group = found.filter(c => c.g === t.id);
      if (!group.length) return "";
      const [section,page] = readingSections[t.id];
      return `<section class="shelf part${t.part}">
        <div class="shelfhead"><div><p class="over">${parts[t.part]} · ${section}</p><h2>${t.title}</h2></div>
        ${pageLink(page, "Leslisti prófnefndar")}</div>
        <ul class="booklist">${group.map(c => `<li><a href="#lesefni/${c.id}">
          <span class="serial">${String(chapters.indexOf(c)+1).padStart(2,"0")}</span>
          <span>${c.title}<small>${progress.has(c.id) ? "✓ Lesið · " : ""}${info(c.ids.length)}</small></span><span aria-hidden="true">→</span>
        </a></li>`).join("")}</ul></section>`;
    }).join("");
  }
  function collection(found) {
    const unique = new Map();
    for (const c of found) {
      for (const item of sources.get(c.id)) {
        const law = item.url.match(/althingi\.is\/lagas\/nuna\/(\d+)\.html/);
        const ref = law ? source(law[1]) : item;
        unique.set(ref.url, ref);
      }
    }
    if (!unique.size) return "<p>Engar heimildir fundust fyrir leitina.</p>";
    const rows = [...unique.values()].sort((a,b)=>a.name.localeCompare(b.name,"is"));
    return ["Af leslista","Löggjöf","Ítarefni"].map(group=>{
      const items = rows.filter(r=>r.group===group);
      return items.length ? `<details class="refset"><summary>${group} (${items.length})</summary>
        <ul>${items.map(r=>`<li>${link(escape(r.url),escape(r.name))}</li>`).join("")}</ul></details>` : "";
    }).join("");
  }
  function catalog() {
    const found = matches();
    return `<section class="library">
      <div class="intro"><div><p class="over">Verðbréfaréttindi · Báðir prófhlutar</p>
        <h1>Lesefni</h1><p class="lead">${chapters.length} kaflar með frumheimildum, dæmum og æfingum.</p></div>
        <div class="bookmark"><label for="read-count">${count()}</label><progress id="read-count" max="${chapters.length}" value="${progress.size}"></progress>
        ${last ? chapterLink(lesson.get(last), "Halda áfram að lesa · " + lesson.get(last).title + " →") : ""}</div>
      </div>
      <div class="findbook">
        <label>Leita í lesefni<input id="book-search" type="search" placeholder="T.d. hæfi, flöggun eða WACC" value="${escape(query)}"></label>
        <label>Prófhluti eða efnisflokkur<select id="book-filter">
        ${[["","Allt lesefni"], ...[1,2].flatMap(p=>[[String(p),parts[p]], ...groups(p).map(t=>[t.id,"· " + t.title])])]
          .map(([id,name])=>`<option value="${id}"${id===filter ? " selected" : ""}>${name}</option>`).join("")}
        </select></label>
        ${button("resetbooks", "Hreinsa")}</div>
      <p class="catalog-count" aria-live="polite" id="book-count">Sýni ${found.length} af ${chapters.length} köflum</p>
      <details class="source-index"><summary>Heimildir fyrir valda kafla</summary><div id="source-list">${collection(found)}</div></details>
      <div id="book-list">${lists(found)}</div>
      <p class="note">Kaflarnir eru frumsamið námsefni fyrir æfingarnar. Leslistar í 29. útgáfu prófsefnislýsingar sýna allt tilgreint prófefni. ${link(syllabus,"Opna prófsefnislýsingu")}</p>
    </section>`;
  }
  function updateList() {
    const found = matches();
    get("book-count").textContent = `Sýni ${found.length} af ${chapters.length} köflum`;
    get("book-list").innerHTML = lists(found);
    get("source-list").innerHTML = collection(found);
  }
  main.addEventListener("input", e => {
    if (e.target.id !== "book-search") return;
    query = e.target.value;
    updateList();
  });
  main.addEventListener("change", e => {
    if (e.target.id !== "book-filter") return;
    filter = e.target.value;
    updateList();
  });
  function bibliography(c) {
    const [section,page] = readingSections[c.g];
    const refs = sources.get(c.id);
    return `<aside class="bookrefs" aria-label="Heimildir kaflans">
      <h2>Frumheimildir og leslisti</h2>
      ${c.notice ? `<p class="correction">${c.notice}</p>` : ""}
      <h3>Prófsefnislýsing · 29. útgáfa</h3>
      <ul><li>${pageLink(c.page, section+" · "+c.areas)}${(c.more || []).map(p=>` · ${link(syllabus + "#page=" + p, "bls. "+p)}`).join("")}</li>
      <li>${pageLink(page, "Leslisti prófnefndar")}</li></ul>
      ${["Löggjöf","Af leslista","Ítarefni"].map(g=>{
        const rows=refs.filter(r=>r.group===g);
        return !rows.length ? "" : `<h3>${g}</h3><ul>${rows.map(r=>`<li>${link(escape(r.url),escape(r.name))}</li>`).join("")}</ul>`;
      }).join("")}
      <p class="note">Skýringar og dæmi eru samin fyrir vefinn. Tenglar opna frumtexta eða frekara lesefni í nýjum flipa.</p>
    </aside>`;
  }
  function lessonPage(c, from) {
    last = c.id;
    remember();
    const t = topic.get(c.g);
    const index = chapters.indexOf(c);
    const session = slots.includes(from) && sessions[from];
    const back = session && c.ids.includes(session.items[session.pos].id) && (session.done || !session.part)
      ? `<a href="#${session.key}${session.done ? "/svar" : ""}">← ${session.done ? "Til baka í yfirferð" : "Til baka í æfingu"}</a>` : "";
    const [intro,...steps] = c.example.split(" • ");
    const quote = c.quote && source(c.quote[0]);
    const original = sources.get(c.id).find(r=>r.group === "Af leslista") || sources.get(c.id)[0];
    const open = sessions.lotan;
    const resume = open && !open.done && open.chapter === c.id;
    return `<div class="bookbar"><a href="#lesefni">← Allt lesefni</a>${back}</div>
      <div class="chapter"><article class="lesson">
        <p class="over">${parts[t.part]} · Kafli ${index+1} af ${chapters.length}</p>
        <h1>${c.title}</h1>
        <p class="lead">${c.focus}</p>
        <div class="switch" role="group" aria-label="Veldu framsetningu">
          <button data-action="text:simple" aria-controls="simple" aria-pressed="${!technical}">Á einföldu máli</button>
          <button data-action="text:formal" aria-controls="formal" aria-pressed="${technical}">Frumefni og fagmál</button>
        </div>
        <div class="passage" id="simple" ${technical ? "hidden" : ""}><p>${escape(c.simple)}</p></div>
        <div class="passage" id="formal" ${technical ? "" : "hidden"}>
          ${quote ? `<blockquote>„${escape(c.quote[1])}“<cite>Heimild · ${link(quote.url,quote.name)}</cite></blockquote>` : `<p class="quicksource"><b>${original.group}</b> · ${link(escape(original.url),escape(original.name))}</p>`}
          <p class="over">Fagleg skýring</p><p>${escape(c.formal)}</p>
          <a class="refjump" href="#kaflaheimildir" data-refs>Sjá allar heimildir kaflans</a>
        </div>
        <section class="example"><h2>${steps.length ? "Reiknað í skrefum" : "Dæmi"}</h2>
          <p>${escape(intro)}</p>${steps.length ? `<ol>${steps.map(s=>`<li>${escape(s)}</li>`).join("")}</ol>` : ""}</section>
        <section class="selftest"><h2>Prófaðu þig</h2><p>${escape(c.ask)}</p>
          <details><summary><span>Sjá svar</span><span>Fela svar</span></summary><p>${escape(c.answer)}</p></details>
        </section>
        <div class="lessonfoot">
          <p>${info(c.ids.length)} · Án tímamarka · Skýring eftir „Athuga svar“</p>
          <div class="actions">${button("study:"+c.id, resume ? "Halda áfram að æfa" : "Æfa kaflann","primary")}
            <button data-action="read:${c.id}" aria-pressed="${progress.has(c.id)}">${marked(c.id)}</button>
          </div>
        </div>
      </article>
      <div id="kaflaheimildir" tabindex="-1">${bibliography(c)}</div></div>
      <div class="nextbook">${index ? chapterLink(chapters[index-1],"← Fyrri kafli") : '<a href="#lesefni">Allt lesefni</a>'}
        <span id="book-progress" aria-live="polite">${count()}</span>
        ${index+1<chapters.length ? chapterLink(chapters[index+1],"Næsti kafli →") : '<a href="#lesefni">Allt lesefni →</a>'}</div>`;
  }
  main.addEventListener("click", e => {
    if (e.target.closest("[data-refs]")) {
      e.preventDefault();
      get("kaflaheimildir").focus();
      get("kaflaheimildir").scrollIntoView({block:"start"});
      return;
    }
    const el = e.target.closest("button[data-action]");
    if (!el) return;
    const [action, id] = el.dataset.action.split(":");
    if (action === "resetbooks") {
      query = filter = get("book-search").value = get("book-filter").value = "";
      updateList();
      get("book-search").focus();
    }
    if (action === "text") {
      technical = id === "formal";
      get("formal").hidden = !technical;
      get("simple").hidden = technical;
      main.querySelectorAll(".switch button").forEach(btn=>btn.setAttribute("aria-pressed",String(btn===el)));
      remember();
    }
    if (action === "read") {
      if (progress.has(id)) progress.delete(id);
      else progress.add(id);
      remember();
      el.textContent = marked(id);
      el.setAttribute("aria-pressed",String(progress.has(id)));
      get("book-progress").textContent = count();
    }
    if (action === "study") {
      const c = lesson.get(id);
      const open = sessions.lotan;
      if (open && !open.done && open.chapter === id) go("lotan");
      else start(0,c.ids,c.title,id);
    }
  });
  return {
    view: (id,from) => lesson.has(id) ? lessonPage(lesson.get(id),from) : catalog(),
    title: id => lesson.get(id)?.title || "Lesefni",
    review: (s,q) => {
      const c = where.get(q.id);
      return c ? `<a class="readmore" href="#lesefni/${c.id}/${s.key}">Lesa um efnið · ${c.title} →</a>` : "";
    },
    returnLink: s => lesson.has(s.chapter) ? chapterLink(lesson.get(s.chapter),"Aftur í leskafla") : ""
  };
}
