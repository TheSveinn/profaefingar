"use strict";

const courseMaterial = (() => {
  const entries = Object.assign(Object.create(null), namsefniLikan, namsefniLikanVidbot,
    namsefniHonnun, namsefniHonnunVidbot, namsefniGrunnur);
  const titles = {
    book: "Tæknileg kerfi, útgáfa 1.0.6",
    likan: "Könnun 1 – Líkanagerð og svörun kerfa, lausnir",
    honnun: "Könnun 2 – Hönnun, lausnir"
  };
  const files = new Map();
  const pending = new Map();

  function references(entry) {
    return entry.refs.map(([doc, pdfPage, section]) => {
      const page = doc === "book" ? `bls. ${pdfPage - 8} (PDF-síða ${pdfPage})` : `bls. ${pdfPage}`;
      const label = `<strong>${esc(titles[doc])}</strong> · ${esc(section)} · ${page}`;
      const url = files.get(doc);
      return url ? `<li><a href="${esc(url)}#page=${pdfPage}" target="_blank" rel="noopener noreferrer">${label}</a></li>` : `<li>${label}</li>`;
    }).join("");
  }

  function panel(id) {
    const entry = entries[id];
    if (!entry) return "";
    const docs = [...new Set(entry.refs.map(([doc]) => doc))];
    return `<section class="material-note" id="review-material" data-material-question="${esc(id)}" aria-labelledby="material-title">
      <h4 id="material-title">Tenging við námsefnið</h4><p>${typeof mathText === "function" ? mathText(entry.note) : esc(entry.note)}</p>
      <ul class="material-refs" data-material-refs>${references(entry)}</ul>
      <details class="material-files"><summary>Opna tilvísanir í PDF</summary>
        <p>Veldu þitt eintak af skjalinu til að opna tilvísanir á réttri síðu. Skráin helst í vafranum og tengingin gildir þar til þú endurhleður síðuna.</p>
        ${docs.map(doc => `<label>${esc(titles[doc])}<input type="file" accept=".pdf,application/pdf" data-material-doc="${doc}"></label>`).join("")}
        <p role="status" data-material-status></p>
      </details></section>`;
  }

  async function attach(input) {
    const doc = input.dataset.materialDoc;
    const file = input.files[0];
    if (!file || !Object.hasOwn(titles, doc)) return;
    const token = Symbol();
    pending.set(doc, token);
    const status = input.closest("details").querySelector("[data-material-status]");
    try {
      const header = await file.slice(0, 1024).text();
      if (pending.get(doc) !== token) return;
      if (!header.includes("%PDF-")) {
        input.value = "";
        status.textContent = "Skráin virðist ekki vera PDF-skjal. Veldu PDF-eintak af námsefninu.";
        return;
      }
      const url = URL.createObjectURL(file.type === "application/pdf" ? file : new Blob([file], {type: "application/pdf"}));
      const old = files.get(doc);
      files.set(doc, url);
      if (old) URL.revokeObjectURL(old);
      const active = document.getElementById("review-material");
      if (active) active.querySelector("[data-material-refs]").innerHTML = references(entries[active.dataset.materialQuestion]);
      status.textContent = "PDF-skjalið er tengt. Veldu tilvísun til að opna blaðsíðuna.";
    } catch {
      if (pending.get(doc) === token) status.textContent = "Ekki tókst að lesa skrána. Veldu PDF-skjalið aftur.";
    } finally {
      if (pending.get(doc) === token) pending.delete(doc);
    }
  }

  return {panel, attach};
})();
