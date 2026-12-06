"use strict";

// Authored text may use x_{label}, x^{power}, Unicode scripts, or the original
// course spellings below. Only the fixed sub/sup elements are emitted as HTML.
const mathText = (() => {
  const notation = [
    "y_{A}", "y_{B}", "v_{A}", "v_{B}", "k_{j}", "k_{eq}", "G_{cl}",
    "ω_{d}", "jω_{d}", "πω_{d}", "ω_{c}", "M_{p}", "t_{p}", "σt_{p}", "t_{s}",
    "q_{inn}", "q_{út}", "Q_{inn}", "Q_{út}", "Δq_{inn}", "ΔQ_{inn}",
    "Rq_{inn}", "RΔq_{inn}", "dq_{út}", "ρgq_{út}H", "q_{i}", "R_{i}", "R_{j}", "R_{f}",
    "T_{ósk}", "T_{mælt}", "h_{∞}", "y_{∞}", "Δy_{∞}", "e_{∞}", "u_{∞}",
    "K_{p}", "K_{d}", "K_{i}", "K_{v}", "T_{i}", "T_{s}", "K_{f}", "K_{τ}",
    "K_{τ}U", "K_{τ}I", "K_{f}ω", "K_{τ}K_{f}", "ω_{hjóls}", "ω_{hreyfils}",
    "M_{álag}", "ΔM_{álag}", "P_{inn}", "P_{út}", "P_{tap}", "P_{max}", "P_{ω}",
    // mA by itself is the SI unit; only these two expressions denote sensor A.
    "m_{B} − m_{A}", "m_{A} + 2m_{B}"
  ];
  const aliases = new Map(notation.map(value => [value.replace(/_\{([^}]+)\}/g, "$1"), value]));
  aliases.set("Kᵧ", "K_{y}"); // ytri stýrir
  // In a delay exponent T multiplies s. T_s elsewhere denotes a sampling period.
  aliases.set("−Ts", "−T·s");
  const escapePattern = key => key.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
  const alternatives = [...aliases.keys()].sort((a, b) => b.length - a.length).map(escapePattern);
  const matches = new RegExp("(?<![\\p{L}\\p{M}])(?:" + alternatives.join("|") + ")(?![\\p{L}\\p{M}])", "gu");

  function mathSource(value) {
    return String(value ?? "")
      .replace(matches, key => aliases.get(key))
      .replace(/[₀-₉₊₋₌₍₎ₐₑₒₓₔₕₖₗₘₙₚₛₜᵢⱼᵣᵤᵥᵦᵧᵨᵩᵪ]+/gu, sub => "_{" + sub.normalize("NFKC") + "}")
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁱⁿᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ]+/gu, sup => "^{" + sup.normalize("NFKC") + "}");
  }

  function readScript(source, start) {
    const marker = source[start];
    if (marker !== "_" && marker !== "^") return null;
    const open = source[start + 1];
    if (open === "{" || open === "(") {
      const close = open === "{" ? "}" : ")";
      let depth = 1;
      for (let i = start + 2; i < source.length; i++) {
        if (source[i] === open) depth++;
        if (source[i] === close && --depth === 0) {
          return {marker, body: source.slice(start + 2, i), end: i + 1};
        }
      }
      return null;
    }
    const tail = source.slice(start + 1);
    const match = marker === "_" ? /^[\p{L}\d∞]+/u.exec(tail) : /^[+−-]?(?:\d+(?:[.,]\d+)?|[\p{L}∞])/u.exec(tail);
    return match && {marker, body: match[0], end: start + 1 + match[0].length};
  }

  function render(source) {
    let html = "", plainStart = 0;
    for (let i = 0; i < source.length; i++) {
      if (source[i] !== "^" && source[i] !== "_") continue;
      const first = readScript(source, i);
      if (!first) continue;
      html += esc(source.slice(plainStart, i));
      const element = script => {
        const tag = script.marker === "^" ? "sup" : "sub";
        return "<" + tag + ">" + render(script.body) + "</" + tag + ">";
      };
      const second = readScript(source, first.end);
      if (second && second.marker !== first.marker) {
        html += '<span class="math-scripts">' + element(first) + element(second) + "</span>";
        plainStart = second.end;
      } else {
        html += element(first);
        plainStart = first.end;
      }
      i = plainStart - 1;
    }
    return html + esc(source.slice(plainStart));
  }

  return value => render(mathSource(value));
})();
