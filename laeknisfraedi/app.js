"use strict";

const $ = selector => document.querySelector(selector);
const main = $("#main");
const dialog = $("#dialog");
const key = "profaefingar.laeknisfraedi.v1";
const ids = Object.keys(questions);
const topics = Object.keys(subjects);
const school = topics.filter(t => !exam.sections.slice(1).some(s => s.id === t));
const pool = topic => ids.filter(id => questions[id].subject === topic);
const fmt = n => n.toFixed(1).replace(".",",");
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const external = (url,label) => `<a target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`;
const btn = (text,action,cls="",extra="") => `<button class="${cls}" data-act="${action}" ${extra}>${text}</button>`;
const paths = {
  arrow:"M4 12h16m-6-6 6 6-6 6", back:"M20 12H4m6-6-6 6 6 6", check:"m4 12 5 5L20 6",
  calendar:"M4 5h16v16H4zM8 3v4m8-4v4M4 10h16", bolt:"M14 2 4 14h7l-1 8 10-13h-7z",
  layers:"m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  test:"M8 5H5v16h14V5h-3M9 3h6v4H9zM8 12h8m-8 4h5",
  book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  leaf:"M20 3C19 6 4 2 4 14a7 7 0 0 0 7 6c11 0 10-13 9-17ZM3 22l12-12",
  flask:"M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10",
  math:"M4 12h6l3 8 4-16h5M3 5h7M6.5 2v6", wave:"M2 12h4l4-9 4 18 4-9h4",
  chat:"M3 3h18v14H9l-6 5zM7 8h10M7 12h6",
  users:"M2 20v-2a6 5 0 0 1 12 0v2M8 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7M16 4a3.5 3.5 0 0 1 0 7m1 3q5 0 5 6",
  landmark:"M2 8l10-6 10 6zM5 11v6m7-6v6m7-6v6M2 21h20",
  brain:"M12 5C10 1 5 3 6 7c-5 1-5 8-1 9-1 5 5 7 7 3 2 4 8 2 7-3 4-1 4-8-1-9 1-4-4-6-6-2v14M5 16q3 0 3-3m11 3q-3 0-3-3M6 7q0 2 2 2m10-2q0 2-2 2",
  globe:"M2 12h20M12 2a10 10 0 1 0 .01 0M12 2q-8 10 0 20 8-10 0-20",
  logic:"M3 17h5v5H3zM16 17h5v5h-5zM9 2h6v5H9zM12 7v5m-7 5v-5h14v5",
  scale:"M12 3v18M5 21h14M3 6h18M6 6l-4 9q4 4 8 0L6 6Zm12 0-4 9q4 4 8 0l-4-9ZM2 15h8m4 0h8",
  time:"M12 2a10 10 0 1 0 .01 0M12 6v6l4 2", close:"M6 6l12 12M6 18 18 6",
  search:"M10 3a7 7 0 1 0 .01 0M15 15l6 6"
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
const arrow = icon("arrow");
const badge = name => `<span class="badge ${name}">${icon(name)}</span>`;

// Teiknum tvo vafninga og látum þá skiptast á að liggja fremst.
function helix() {
  let lines="", strands="";
  const y = (x,k=1) => 105 + k * 51 * Math.sin((x-49)*Math.PI/136);
  for(let i=-3;i<35;i++){
    let x=7+i*12, a=y(x), b=y(x,-1);
    const bar=(from,to,color)=>`<path d="M${x} ${from}V${to}" stroke="${color}" stroke-width="5.2" stroke-linecap="round"/>`;
    if(Math.abs(a-b)>18) lines+=bar(a,105+Math.sign(a-b)*4,i%3===0?"#e5a65e":"#7ec6b7")+bar(b,105-Math.sign(a-b)*4,i%3===2?"#e7ac67":"#499e9b");
  }
  for(let i=-1;i<3;i++) for(const k of [-1,1]){
    const front=k*(i%2?-1:1)===1;
    const points=Array.from({length:69},(_,n)=>{const x=i*136-19+n*2;return x+","+y(x,k)}).join(" ");
    strands+=`<polyline points="${points}" fill="none" stroke="${front?"url(#front)":"url(#rear)"}" stroke-width="13" stroke-linecap="round"/>`;
  }
  return `<svg class="helix" aria-hidden="true" viewBox="0 0 420 225">
    <defs>
      <linearGradient id="front" x1="0" x2="0.3" y1="0" y2="1"><stop stop-color="#14887f"/><stop offset="1" stop-color="#104e55"/></linearGradient>
      <linearGradient id="rear" x1="0" x2=".3" y1="0" y2="1"><stop stop-color="#8bd3ba"/><stop offset="1" stop-color="#36a99f"/></linearGradient>
      <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#08786c" opacity=".2"/></pattern>
      <linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".2" stop-color="white"/><stop offset=".83" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
      <mask id="ends"><rect width="420" height="225" fill="url(#fade)"/></mask>
    </defs>
    <g mask="url(#ends)"><rect width="420" height="225" fill="url(#dots)"/>
      <g transform="translate(0 6) rotate(-13 200 105)">${lines}${strands}</g></g>
    <path d="M76 46h16m-8-8v16m235 114h18m-9-9v18m-159 11h10m-5-5v10" fill="none" stroke="#339a92" stroke-width="3" stroke-linecap="round"/>
    <circle cx="260" cy="27" r="5" fill="#e3a35c"/><circle cx="374" cy="120" r="4" fill="#55ac9c"/>
  </svg>`;
}

let state = {read:[], active:null, last:null};
function warn(){ $("#warning").hidden=false; }
function save(){
  try { localStorage.setItem(key,JSON.stringify(state)); } catch { warn(); }
}
try {
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && Array.isArray(saved.read)) state=saved;
  save();
} catch { warn(); }

function shuffle(array){
  const a=[...array];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function draw(topic,n){
  // Dreifum afbrigðum sama verkefnis á ólíkar umferðir.
  const groups=new Map();
  for(const id of shuffle(pool(topic))){
    const tag=questions[id].family||id;
    if(!groups.has(tag))groups.set(tag,[]);
    groups.get(tag).push(id);
  }
  const list=[];
  while(list.length<n && groups.size){
    for(const tag of shuffle([...groups.keys()])){
      const group=groups.get(tag);
      list.push(group.pop());
      if(!group.length)groups.delete(tag);
      if(list.length===n)break;
    }
  }
  return list;
}
function choose(mode,size=10) {
  if(mode==="prof"){
    // Nálgun á dreifingu skólafaga 2026 í 21 spurningu.
    const smaller = shuffle(["fel","sal","sag"]).slice(0,2);
    const counts = {nat:6,efn:4,sta:3,edl:2,isl:2,ens:2,[smaller[0]]:1,[smaller[1]]:1};
    return [...shuffle(Object.entries(counts).flatMap(([t,n])=>draw(t,n))),
      ...exam.sections.slice(1).flatMap(s=>draw(s.id,s.size))];
  }
  if(mode==="hratt") return shuffle([...shuffle(school).slice(0,8),"alm","rok"].map(t=>draw(t,1)[0]));
  if(mode==="aftur") return shuffle(missed(state.last));
  return draw(mode,size);
}
const titleOf = mode => ({hratt:"Hraðæfing",prof:"Stytt æfingapróf",aftur:"Endurtekning"})[mode] || subjects[mode].name;
const answered = (s,id) => questions[id].options ? s.answers[id] != null : !!s.answers[id]?.trim();
const totalDone = s => s.ids.filter(id=>answered(s,id)).length;
const missed = s => s.ids.filter(id=>questions[id].options && s.answers[id]!==questions[id].correct);
const sectionOf = q => school.includes(q.subject)?"school":q.subject;
const essays = s => s.ids.filter(id=>questions[id].criteria);
const pending = s => essays(s).filter(id=>answered(s,id) && !s.marks[id]);
const essayScore = (s,id) => (s.marks[id]||[]).length*2;
function status(s,id,review=false) {
  const q=questions[id];
  if(!answered(s,id))return ["blank","Ósvarað"];
  if(review && q.criteria) return s.marks[id]?["marked",`Sjálfsmat ${essayScore(s,id)}/10`]:["pending","Bíður sjálfsmats"];
  if(review || s.checked[id])return s.answers[id]===q.correct?["good","Rétt"]:["bad","Rangt"];
  return ["done","Svarað"];
}
function score(s) {
  const mc = s.ids.filter(id=>questions[id].options);
  const correct = mc.length-missed(s).length;
  const written=essays(s);
  const remaining=pending(s).length;
  const ethics=written.length && !remaining?written.reduce((x,id)=>x+essayScore(s,id),0)/written.length:null;
  const sections=exam.sections.map(section=>{
    const list=s.ids.filter(id=>sectionOf(questions[id])===section.id);
    const right=list.filter(id=>questions[id].options && s.answers[id]===questions[id].correct).length;
    const points=section.id==="sid"?ethics:right/Math.max(1,list.length)*10;
    return {...section,points,right,count:list.length};
  });
  const grade=s.mode==="prof"&&!remaining?sections.reduce((n,c)=>n+c.points*c.weight/100,0):null;
  return {count:mc.length,correct,remaining,ethics,grade,sections};
}

function overview(){
  const s=state.active, last=state.last;
  const card=(name,label,title,details,action)=>`<article class="paper mode">
    <div class="between">${badge(name)}<span class="meta">${label}</span></div>
    <h2>${title}</h2><p>${details}</p>${action}</article>`;
  return `<section class="hero"><div>
    <p class="over">${icon("calendar")} ${exam.date} &nbsp;·&nbsp; HÍ</p>
    <h1>Inntökupróf í læknisfræði</h1>
    <p class="lead">${ids.length.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}&nbsp;verkefni í ${topics.length}&nbsp;efnisflokkum<br>${ids.length-pool("sid").length}&nbsp;krossaspurningar og ${pool("sid").length}&nbsp;siðfræðitilvik.</p>
    </div>${helix()}</section>
    ${s?`<section class="resume between"><div><strong>${titleOf(s.mode)}</strong>
      <p>${totalDone(s)} af ${s.ids.length} svarað ${clock(s)}</p></div><a class="primary button" href="#lota">Halda áfram ${arrow}</a></section>`:""}
    <section class="grid" aria-label="Veldu æfingu">
      ${card("bolt","10 spurningar","Hraðæfing","Blandaðir krossar án tímamarka. Fáðu skýringu eftir hvert svar.",btn("Hefja hraðæfingu "+arrow,"start:hratt",s?"":"primary"))}
      ${card("layers","12 efnisflokkar","Æfing eftir efni","Veldu eina grein til að æfa eða skrifaðu stutt svör við siðfræðitilvikum.",`<a class="button" href="#efni">Velja efni ${arrow}</a>`)}
      ${card("test","30 verkefni","Æfingapróf","29 krossar og eitt siðfræðitilvik. Veldu hvort þú vilt tímamörk. Yfirferð eftir skil.",`<a class="button" href="#proflota">Skoða æfingapróf ${arrow}</a>`)}
    </section>
    <p class="note">Nýjar æfingar · Eitt stig fyrir réttan kross, enginn frádráttur. Sjálfsmat í siðfræði.</p>
    ${last?`<section class="resume between"><div><strong>Síðasta lota · ${titleOf(last.mode)}</strong><p>${summary(last)}</p></div><a class="button" href="#nidurstodur">Sjá niðurstöður ${arrow}</a></section>`:""}
    <div class="between sectionHead"><h2>Lesefni</h2><a class="inline" href="#lesefni">Allir kaflar ${arrow}</a></div>
    <div class="grid">${topics.slice(0,3).map(t=>tile(t)).join("")}</div>`;
}
function summary(s){
  const k=score(s);
  return [k.count?`${k.correct} af ${k.count} rétt`:"",k.remaining?`Bíður sjálfsmats (${k.remaining})`:"",
    k.ethics!==null?`Siðfræði ${fmt(k.ethics)}/10`:"", k.grade!==null?`Einkunn ${fmt(k.grade)}/10`:""].filter(Boolean).join(" · ");
}
function tile(t,practice=false){
  const a=subjects[t], n=pool(t).length;
  return `<a class="paper tile" href="#${practice?"velja":"lesa"}/${t}" data-topic="${t}">
    ${badge(a.icon)}<span><strong>${a.name}</strong><small>${practice?(t==="sid"?`${n} ritspurningar`:`${n} krossar`):a.intro}</small>
    ${!practice && state.read.includes(t)?`<span class="read">${icon("check")} Lesið</span>`:""}</span>${arrow}</a>`;
}
function library(practice){
  return `<p class="over">${practice?"Æfing eftir efni":"Upprifjun"}</p>
    <h1 class="page">${practice?"Veldu efni":"Lesefni"}</h1>
    ${practice?"":`<a class="button" href="#itarefni">${icon("book")} Ítarefni á íslensku ${arrow}</a>`}
    <div class="between sectionHead">
    <p>${practice?"Veldu eina grein og æfðu þig án tímamarka.":`${state.read.length} af ${topics.length} köflum lesnir`}</p>
    ${practice?"":`<label class="search">${icon("search")}<input type="search" id="search" aria-label="Leita í lesefni" placeholder="Leita í lesefni"></label>`}
    </div><div class="grid">${topics.map(t=>tile(t,practice)).join("")}</div>
    <p class="note" role="status" id="matches"></p>`;
}
function sources(t,part){
  const links=icelandic[t].filter(([n])=>!part||part===n);
  if(!links.length)return "";
  return `<ul class="resources">${links.map(([,title,author,url])=>`<li>${external(url,title)}<small>${author}</small></li>`).join("")}</ul>`;
}
function catalogue(){
  const n=Object.values(icelandic).flat().length;
  return `<a class="inline" href="#lesefni">${icon("back")} Allir leskaflar</a>
    <h1 class="page">Ítarefni á íslensku</h1>
    <p class="muted">${n} tenglar í kennslubækur, greinar og uppflettirit. Efnið opnast í nýjum flipa.</p>
    <div class="between sectionHead">
      <label class="search">${icon("search")}<input id="find-source" type="search" aria-label="Leita eftir efni eða heimild" placeholder="Leita að efni eða heimild"></label>
      <span id="source-count" role="status" class="meta"></span>
    </div>
    <div class="catalogue">${topics.map(t=>`<section class="paper" data-group="${t}">
      <h2>${badge(subjects[t].icon)}${subjects[t].name}</h2>${sources(t)}
      <a class="inline" href="#lesa/${t}">Lesa kaflann hér ${arrow}</a>
    </section>`).join("")}</div>`;
}
const normalize=text=>text.toLocaleLowerCase("is").normalize("NFD").replace(/\p{M}/gu,"");
function filterSources(input){
  const query=normalize(input.trim());
  let count=0;
  document.querySelectorAll("[data-group]").forEach(group=>{
    const t=group.dataset.group;
    let found=false;
    group.querySelectorAll("li").forEach((li,i)=>{
      const [n,title,author]=icelandic[t][i];
      const a=subjects[t];
      li.hidden=!normalize([a.name,title,author,a.parts[n-1][0]].join(" ")).includes(query);
      if(!li.hidden){found=true;count++;}
    });
    group.hidden=!found;
  });
  $("#source-count").textContent=!query?"":count?`Fjöldi tengla · ${count}`:"Ekkert fannst. Prófaðu styttra orð.";
}
function lesson(t,part=0) {
  const a=subjects[t];
  return `<article class="paper reading">
    <a href="#lesefni" class="inline">${icon("back")} Allir kaflar</a>
    <h1 class="page">${a.name}</h1><div class="actions">
    <a class="button primary" href="#velja/${t}">Æfa efnið ${arrow}</a>
    ${btn(state.read.includes(t)?icon("check")+" Lesið":"Merkja sem lesið","read:"+t,"",`aria-pressed="${state.read.includes(t)}"`)}
    ${state.active?'<a href="#lota">Halda áfram í lotu</a>':""}</div>
    ${a.parts.map(([heading,...body],i)=>`<section ${part===i+1?'id="relevant"':""}><h2>${heading}</h2>${body.map(p=>`<p>${p}</p>`).join("")}</section>`).join("")}
    <div class="example"><p class="over">Dæmi</p><h3>${a.example[0]}</h3><p>${a.example[1]}</p></div>
    <h2>Ítarefni á íslensku</h2>
    ${sources(t)}
    <a class="inline" href="#itarefni">Ítarefni í öllum greinum ${arrow}</a>
    ${t==="sag"?"":`<p class="extra">${a.source[1].startsWith(books)||t==="ens"?"Viðbót á ensku":"Sjá einnig"} · ${external(a.source[1],a.source[0])}</p>`}
    <div class="actions"><a class="button" href="#velja/${t}">Æfa efnið ${arrow}</a>
    <a class="inline" href="#lesefni">Allir kaflar</a></div></article>`;
}
function about(){
  return `<article class="paper reading">
    <p class="over">Háskóli Íslands · ${exam.date}</p><h1 class="page">Um inntökuprófið</h1>
    <p>Prófið fer fram í sex tveggja klukkustunda lotum á tveimur dögum. Próftakar velja einn svarlið í hverjum krossi og missa engin stig fyrir röng svör. HÍ leggur til reiknivél og formúlublöð þar sem við á. Aðeins má nota þau hjálpargögn sem skólinn útvegar.</p>
    <h2>Skipting árið ${exam.referenceYear}</h2>
    <p>Fjöldi spurninga getur breyst milli ára. Krossar úr framhaldsskólaefni giltu saman 70% og höfðu jafnt vægi. Önnur verkefni skiptust í þrjá jafn stóra hluta að vægi. HÍ gerir kröfu um að meðaltal í siðfræði sé að minnsta kosti 5,0.</p>
    <div class="scroll"><table><thead><tr><th>Prófefni</th><th>Fjöldi hjá HÍ</th><th>Hér á vefnum</th></tr></thead><tbody>
    ${topics.map(t=>`<tr><th scope="row"><a href="#lesa/${t}">${subjects[t].name}</a></th><td>${subjects[t].count}</td><td>${pool(t).length}</td></tr>`).join("")}
    </tbody></table></div>
    <h2>Heimildir og sýnishorn frá HÍ</h2>
    <ul>${[[hi,"Dagsetningar og skráning"],[info,"Prófgerð, vægi og hjálpargögn"],[faq,"Undirbúningur og algengar spurningar"],[samples+"synishorn_a_2020.pdf","Sýnishorn A · Framhaldsskólaefni (PDF)"],[samples+"synishorn_b_2024.pdf","Sýnishorn B · Almenn þekking, rökfærsla og siðfræði (PDF)"]].map(([url,label])=>`<li>${external(url,label)}</li>`).join("")}</ul>
    <p class="extra"><a href="#itarefni">Ítarefni á íslensku í öllum greinum</a></p>
    <h2>Um æfingarnar</h2>
    <p>Þessi sjálfstæði vefur er óháður HÍ. Kaflarnir eru stutt upprifjun á völdum atriðum. HÍ gefur ekki út fastan bókalista. Hér eru frumsamin verkefni og eigið sjálfsmat, auk tengla í útgefin sýnishorn og ítarefni. Æfingaeinkunn spáir ekki fyrir um inngöngu.</p>
    <p>Við hvert svar í yfirferð eru tenglar í leskafla eða heimildir um efnið. Í lesskilningi byggist lausnin á texta dæmisins. Sum verkefni reyna á sömu aðferð með öðrum tölum eða á sama hugtak í ólíku samhengi. Í hverri grein dregur vefurinn fyrst eitt úr hverjum slíkum hópi áður en önnur afbrigði koma til greina.</p>
    <p>Vafrinn geymir lestrarstöðu, opna lotu og síðustu niðurstöður á þessu tæki. Skrifaðu aðeins um tilbúin tilvik og slepptu persónuupplýsingum.</p>
    </article>`;
}

function setup(mode){
  const mock=mode==="prof", essay=mode==="sid";
  const count=mock?exam.sections.reduce((n,v)=>n+v.size,0):Math.min(essay?4:10,pool(mode).length);
  return `<article class="paper reading">
    <a href="#${mock?"yfirlit":"efni"}" class="inline">${icon("back")} Til baka</a>
    <h1 class="page">${titleOf(mode)}</h1>
    <p>${mock?`Þú færð ${count-1} krossaspurningar og eitt stutt siðfræðitilvik. Lausnir og sjálfsmat birtast eftir skil. Þetta er stytt æfing með vægi úr prófi HÍ ${exam.referenceYear}.`:
      essay?`Skrifaðu stutt svar við hverju tilviki. Engin tímamörk eru í lotunni. Eftir skil sérðu sýnisvör og metur hvert svar eftir fimm atriðum.`:
      `Veldu einn valkost í hverri spurningu og ýttu á „Athuga svar“ til að fá skýringu. Þá læsist svarið. Engin tímamörk eru í þessari lotu.`}</p>
    ${mock?"":`<label class="size">${essay?"Fjöldi tilvika":"Fjöldi krossaspurninga"} <select id="size">${[...new Set([...(essay?[1,4]:[5,10,20,40,80]),pool(mode).length])].filter(n=>n<=pool(mode).length).map(n=>`<option value="${n}" ${n===count?"selected":""}>${n===pool(mode).length?(essay?"Öll":"Allar")+" ("+n+")":n}</option>`).join("")}</select></label>`}
    ${mock?`<div class="scroll"><table><thead><tr><th>Prófhluti</th><th>Verkefni</th><th>Vægi</th></tr></thead>
      <tbody>${exam.sections.map(s=>`<tr><th scope="row">${s.title}</th><td>${s.size}</td><td>${s.weight}%</td></tr>`).join("")}</tbody></table></div>
      <p>Dreginn er 21 kross úr sjóði níu námsgreina með svipaðri dreifingu og í prófinu ${exam.referenceYear}. Hver kross innan sama hluta vegur jafnt. Sjálfsmat í siðfræði gildir 10% og viðmið HÍ er 5,0 að meðaltali.</p>`:""}
    ${essay?"":"<p>Eitt stig fæst fyrir réttan kross. Rangt eða autt svar gefur núll stig og enginn frádráttur er fyrir röng svör.</p>"}
    ${mock?`<div class="example"><label class="tick"><input type="checkbox" id="timed"> Nota ${exam.minutes} mínútna tímamörk</label>
      <p class="meta">Tíminn er valfrjáls í þessari æfingu. Klukkan heldur áfram þótt þú lokir síðunni. Lotunni er skilað sjálfkrafa þegar tíminn rennur út.</p></div>
      <p>Æfðu við prófaðstæður með reiknivél og viðeigandi formúlublöðum. ${external(info,"Hjálpargögn HÍ")}</p>`:""}
    <div class="actions">${btn((mock?"Hefja æfingapróf":"Hefja æfingu")+" "+arrow,"start:"+mode,"primary")}
    ${mock?'<a href="#profid">Um prófið</a>':`<a href="#lesa/${mode}">Lesa kaflann</a>`}</div>
    <p class="note">Ný verkefni samin fyrir æfingavefinn.</p></article>`;
}
function modal(html,action){
  dialog.innerHTML=html;
  dialog.querySelector("[data-confirm]")?.addEventListener("click",()=>{
    dialog.close();
    action();
  },{once:true});
  dialog.showModal();
}
function confirmBox(heading,message,cancel,accept,action){
  modal(`<h2 id="dialog-title">${heading}</h2><p>${message}</p><div class="actions">
    ${btn(cancel,"close","","autofocus")}<button class="primary" data-confirm>${accept}</button></div>`,action);
}
function begin(mode){
  const timed=mode==="prof" && $("#timed").checked;
  const size=Number($("#size")?.value)||10;
  const start=()=>{
    const list=choose(mode,size);
    state.active={mode,ids:list,index:0,answers:{},checked:{},marks:{},
      order:Object.fromEntries(list.map(id=>[id,shuffle((questions[id].options||[]).map((_,i)=>i))])),
      end:timed?Date.now()+exam.minutes*60000:null};
    save();
    go("lota");
  };
  if(state.active) confirmBox("Hefja nýja lotu?","Þú ert með opna lotu. Ef þú byrjar að nýju tapast svörin í opnu lotunni.","Til baka","Hefja nýja lotu",start);
  else start();
}
function finish(expired=false){
  if(!state.active)return;
  dialog.close();
  state.last={...state.active,expired};
  state.active=null;
  save();
  go("nidurstodur");
}
function submit(){
  const s=state.active;
  const n=s.ids.length-totalDone(s);
  const msg=`Ósvaraðar spurningar · ${n} af ${s.ids.length}. Auð svör fá núll stig.`+(pending(state.last||{ids:[]}).length?" Niðurstöður fyrri lotu með ókláruðu sjálfsmati víkja fyrir þessari.":"");
  confirmBox("Skila lotu?",msg,"Halda áfram að svara","Skila og sjá niðurstöður",()=>finish());
}
function clock(s){
  return s.end?`<span class="clock">${icon("time")} <span id="time" role="timer" aria-label="Tími eftir"></span></span>`:"";
}
function tick(){
  if(!state.active?.end)return false;
  const sec=Math.ceil((state.active.end-Date.now())/1000);
  if(sec<=0){ finish(true); return true; }
  if($("#time")) $("#time").textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
  return false;
}
function map(s,review){
  return `<div class="between"><h2 id="map-title" tabindex="-1">Spurningayfirlit</h2><span>${totalDone(s)}/${s.ids.length}</span></div>
    <progress value="${totalDone(s)}" max="${s.ids.length}" aria-label="Svarað"></progress>
    ${review?'<a class="button" href="#nidurstodur">Sjá niðurstöður</a>':btn("Skila lotu","submit")}
    <div class="numbers">${s.ids.map((id,i)=>{
      const [code,label]=status(s,id,review);
      return btn(i+1,"jump:"+i,code,`aria-label="Spurning ${i+1}, ${label}" title="${label}" ${i===s.index?'aria-current="step"':""}`);
    }).join("")}</div>
    <p class="meta">${s.ids.length-totalDone(s)} ósvarað · ${totalDone(s)} svarað</p>`;
}
function centerNumber(){
  const grid=$("#map .numbers");
  const here=grid?.querySelector("[aria-current]");
  if(!here || grid.scrollHeight<=grid.clientHeight)return;
  grid.scrollTop=here.offsetTop-(grid.clientHeight-here.offsetHeight)/2;
}
function referenceLinks(q){
  const links=(q.references||[]).map(([name,url])=>{
    if(url)return external(esc(url),esc(name));
    const label=subjects[q.subject].parts[q.part-1][0];
    return `<a href="#lesa/${q.subject}/${q.part}">${esc(label)} · leskafli</a>`;
  });
  if(!links.length)return "";
  return `<div class="sources-used"><strong>${links.length>1?"Heimildir":"Heimild"}</strong>
    <ul>${links.map(l=>`<li>${l}</li>`).join("")}</ul></div>`;
}
function updateMap(s){
  $("#map").innerHTML=map(s,false);
  centerNumber();
  $("#status").textContent=status(s,s.ids[s.index])[1];
}
function answerBox(s,q,review){
  const id=q.id, locked=review||s.checked[id], selection=s.answers[id];
  if(q.criteria){
    if(!review)return `<label class="writing" for="essay">Þitt svar</label><textarea id="essay" aria-describedby="prompt" rows="10" placeholder="Skrifaðu stutt, rökstutt svar …">${esc(selection||"")}</textarea>
      <p class="meta">Skrifaðu frá sjónarhóli heilbrigðisstarfsmanns. Matsatriði birtast eftir skil. Slepptu persónuupplýsingum.</p>`;
    const seen=s.marks[id], draft=s.drafts?.[id];
    return `<h3>Þitt svar</h3><p class="own">${answered(s,id)?esc(selection):"Ósvarað · 0 stig"}</p>
      <div class="example"><h3>Dæmi um svar</h3><p>${q.model}</p>${referenceLinks(q)}</div>
      <fieldset class="criteria"><legend>Sjálfsmat · 2 stig fyrir hvert atriði</legend>
      ${q.criteria.map((c,i)=>`<label class="tick"><input type="checkbox" value="${i}" ${(draft||seen)?.includes(i)?"checked":""} ${answered(s,id)?"":"disabled"}>${c}</label>`).join("")}</fieldset>
      ${answered(s,id)?`<div class="actions">${btn("Vista sjálfsmat","mark","primary")}<span id="markStatus" role="status">${draft?"Óstaðfest mat":seen?`Skráð · ${essayScore(s,id)}/10`:"Bíður sjálfsmats"}</span></div>`:""}`;
  }
  const groupLang=q.subject==="ens"?' lang="en"':"";
  return `<fieldset class="answers" aria-describedby="prompt"><legend>Veldu eitt svar</legend>
    ${s.order[id].map((index,i)=>{
      const picked=selection===index, correct=index===q.correct;
      const label=locked?(correct?(picked?"Þitt svar · Rétt":"Rétt svar"):picked?"Þitt svar · Rangt":""):"";
      return `<label class="option ${locked&&correct?"good":locked&&picked?"bad":""}">
      <input type="radio" name="answer" value="${index}" ${picked?"checked":""} ${locked?"disabled":""}>
      <span class="letter" aria-hidden="true">${"ABCD"[i]}</span>
      <span><span${groupLang}>${q.options[index]}</span>${label?`<strong class="answerTag">${label}</strong>`:""}</span></label>`;
    }).join("")}</fieldset>
    ${locked?`<section class="example" id="feedback" tabindex="-1"><h3>${status(s,id,review)[1]} · ${selection===q.correct?1:0}/1</h3><p>${q.explanation}</p>${referenceLinks(q)}</section>`:
    s.mode!=="prof"?btn("Athuga svar","check","primary",selection==null?"disabled":""):
    `<p class="meta">Yfirferð hefst eftir skil. Eitt stig fyrir rétt svar, enginn frádráttur.</p>`}`;
}
function work(s,review){
  const i=s.index, id=s.ids[i], q=questions[id], last=i===s.ids.length-1;
  const locked=review||s.checked[id];
  const canCheck=!locked && q.options && s.mode!=="prof";
  return `<div class="between heading"><p class="over">${review?"Yfirferð · ":""}${titleOf(s.mode)} · Ný æfing</p>${review?"":clock(s)}</div>
    <div class="workspace"><article class="paper question">
    <div class="between"><h1 tabindex="-1" id="focus">Spurning ${i+1} af ${s.ids.length}</h1>
    <span id="status" role="status">${status(s,id,review)[1]}</span></div>
    <p class="meta">${subjects[q.subject].name} · ${q.options?"Krossaspurning":"Ritspurning"}</p>
    <h2 id="prompt" ${q.subject==="ens"?'lang="en"':""}>${q.prompt}</h2>
    ${answerBox(s,q,review)}
    ${review||s.mode!=="prof"?btn(icon("book")+" Tengdur leskafli","reference","plain"):""}
    <div class="between navrow">
      ${btn(icon("back")+" Fyrri","jump:"+(i-1),"",i===0?"disabled":"")}
      ${last ? review?'<a class="button primary" href="#nidurstodur">Sjá niðurstöður</a>':btn("Skila lotu","submit",canCheck?"":"primary")
      :btn("Næsta "+arrow,"jump:"+(i+1),canCheck?"":"primary")}
    </div>
    <button class="plain mobile" data-act="map">Spurningayfirlit</button>
    </article><aside class="paper" id="map" aria-labelledby="map-title">${map(s,review)}</aside></div>`;
}
function reference(s){
  const q=questions[s.ids[s.index]], t=subjects[q.subject];
  const [title,...text]=t.parts[q.part-1];
  modal(`<div class="between"><p class="over">${t.name}</p>${btn(icon("close"),"close","","aria-label='Loka' autofocus")}</div>
    <h2 id="dialog-title">${title}</h2>${text.map(p=>`<p>${p}</p>`).join("")}
    ${sources(q.subject,q.part)}
    <div class="actions">${btn("Til baka í spurningu","close","primary")}<a href="#lesa/${q.subject}/${q.part}">Lesa allan kaflann</a></div>`);
}
function results(s){
  const k=score(s);
  const next=s.ids.indexOf(pending(s)[0]);
  return `<p class="over">${titleOf(s.mode)}</p><h1 class="page">Niðurstöður</h1>
    ${s.expired?'<p role="status">Tíminn rann út. Lotunni var skilað sjálfkrafa.</p>':""}
    <section class="paper results">
      <div class="stats">
        ${k.count?`<div><small>Sjálfvirk stig · Krossar</small><strong>${k.correct} af ${k.count} rétt</strong></div>`:""}
        ${essays(s).length?`<div><small>Sjálfsmat · Siðfræði</small><strong>${k.remaining?`Bíður sjálfsmats (${k.remaining})`:fmt(k.ethics)+" / 10"}</strong></div>`:""}
        ${k.grade!==null?`<div><small>Vegin æfingaeinkunn</small><strong>${fmt(k.grade)} / 10</strong></div>`:""}
      </div>
      <p>${s.ids.length-totalDone(s)} ósvarað${k.remaining && s.mode==="prof"?" · Heildareinkunn birtist eftir sjálfsmat.":""}</p>
      ${k.ethics!==null?`<p>Siðfræði · ${k.ethics>=exam.minimumEthics?"Þú nærð":"Þú nærð ekki"} viðmiðinu 5,0 í þessari æfingu.</p>`:""}
      ${s.mode==="prof"?`<div class="scroll"><table><thead><tr><th>Hluti</th><th>Vægi</th><th>Útkoma</th></tr></thead>
        <tbody>${k.sections.map(c=>`<tr><th scope="row">${c.title}</th><td>${c.weight}%</td><td>${c.id==="sid"?c.points===null?"Bíður sjálfsmats":fmt(c.points)+"/10":`${c.right}/${c.count}`}</td></tr>`).join("")}</tbody></table></div>`:""}
      <div class="actions">${btn(next<0?"Fara í yfirferð":"Meta ritspurningu","review:"+Math.max(0,next),"primary")}
      ${missed(s).length?btn(`Æfa ranga og auða krossa (${missed(s).length})`,"start:aftur"):""}
      <a href="#yfirlit">Yfirlit</a></div>
    </section>
    <h2 class="sectionHead">Svörin þín</h2>
    <section class="paper list">${s.ids.map((id,i)=>{
      const q=questions[id], [code,label]=status(s,id,true);
      return btn(`<span>${i+1}. ${subjects[q.subject].name}<small>${q.prompt}</small></span><span class="${code} tag">${label}</span>${arrow}`,"review:"+i,"result");
    }).join("")}</section>`;
}

function route(){ return location.hash.slice(1).split("/"); }
function go(hash){
  if(location.hash==="#"+hash) render();
  else location.hash=hash;
}
function render(focus){
  if(tick())return;
  dialog.close();
  const [page,t,part]=route();
  let html,nav="yfirlit";
  if(page==="lesefni"||(page==="lesa" && topics.includes(t))){
    html=page==="lesa"?lesson(t,+part):library(false);
    nav="lesefni";
  } else if(page==="itarefni"){html=catalogue();nav="lesefni";}
  else if(page==="profid"){html=about(); nav="profid";}
  else if(page==="efni")html=library(true);
  else if(page==="velja" && topics.includes(t))html=setup(t);
  else if(page==="proflota")html=setup("prof");
  else if(page==="lota" && state.active)html=work(state.active,false);
  else if(page==="yfirferd" && state.last)html=work(state.last,true);
  else if((page==="nidurstodur"||page==="lota") && state.last)html=results(state.last);
  else html=overview();
  main.innerHTML=html;
  centerNumber();
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.hash==="#"+nav)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  document.title=($("h1")?.textContent||"Læknisfræði")+" · Prófæfingar";
  tick();
  const dest=focus && $(focus) || $("#focus") || main;
  dest.focus({preventScroll:true});
  if($("#relevant")) { $("#relevant").tabIndex=-1; $("#relevant").focus({preventScroll:true}); $("#relevant").scrollIntoView(); }
  else if(focus && dest!==main)dest.scrollIntoView({block:"nearest"});
  else window.scrollTo(0,0);
}
document.addEventListener("click",event=>{
  if(event.target.closest(".skip")){event.preventDefault();main.focus();return;}
  const button=event.target.closest("[data-act]");
  if(!button || tick())return;
  const [act,param]=button.dataset.act.split(":");
  const review=route()[0]==="yfirferd";
  const s=review?state.last:state.active;
  const id=s?.ids[s.index];
  if(act==="close") dialog.close();
  if(act==="start")begin(param);
  if(act==="read"){
    if(state.read.includes(param))state.read=state.read.filter(x=>x!==param);
    else state.read.push(param);
    save();
    const done=state.read.includes(param);
    button.innerHTML=done?icon("check")+" Lesið":"Merkja sem lesið";
    button.setAttribute("aria-pressed",String(done));
  }
  if(act==="jump" && s.ids[+param]){s.index=+param;save();render();}
  if(act==="check" && answered(s,id)){s.checked[id]=true;save();render("#feedback");}
  if(act==="submit")submit();
  if(act==="map")$("#map-title").focus();
  if(act==="review"){state.last.index=+param;save();go("yfirferd");}
  if(act==="reference")reference(s);
  if(act==="mark"){
    if(s.drafts)delete s.drafts[id];
    s.marks[id]=Array.from(document.querySelectorAll(".criteria input:checked"),e=>+e.value);
    save();
    $("#markStatus").textContent=`Sjálfsmat skráð · ${essayScore(s,id)}/10`;
    $("#status").textContent=status(s,id,true)[1];
    $("#map").innerHTML=map(s,true);
    centerNumber();
  }
});
main.addEventListener("input",event=>{
  const el=event.target;
  if(el.id==="find-source")return filterSources(el.value);
  if(el.id==="search"){
    const query=normalize(el.value.trim());
    let count=0;
    document.querySelectorAll("[data-topic]").forEach(tile=>{
      const a=subjects[tile.dataset.topic];
      tile.hidden=!normalize([a.name,a.intro,...a.parts.flat(),...a.example,...icelandic[tile.dataset.topic].map(([,title,author])=>title+" "+author)].join(" ")).includes(query);
      if(!tile.hidden)count++;
    });
    $("#matches").textContent=!query?"":count?`Kaflar sem fundust · ${count}`:"Enginn kafli fannst. Prófaðu styttra leitarorð.";
  }
  if(el.closest(".criteria")){
    const last=state.last;
    last.drafts??={};
    last.drafts[last.ids[last.index]]=Array.from(document.querySelectorAll(".criteria input:checked"),e=>+e.value);
    $("#markStatus").textContent="Óstaðfest mat · Veldu „Vista sjálfsmat“";
    save();
  }
  if(el.name!=="answer" && el.id!=="essay")return;
  const s=state.active;
  if(!s||tick())return;
  const id=s.ids[s.index];
  if(s.checked[id])return;
  s.answers[id]=el.name==="answer"?+el.value:el.value;
  save();
  updateMap(s);
  const check=$('[data-act="check"]');
  if(check)check.disabled=false;
});
window.addEventListener("hashchange",()=>render());
window.addEventListener("pageshow",event=>{
  if(event.persisted){
    try {
      const fresh=JSON.parse(localStorage.getItem(key));
      if(fresh && $("#warning").hidden)state=fresh;
    } catch { warn(); }
    render();
  }
});
window.addEventListener("visibilitychange",tick);
setInterval(tick,1000);
render();
