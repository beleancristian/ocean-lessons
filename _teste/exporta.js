// Exportă textul unui caiet pentru corector și revizie: node _teste/exporta.js 5 > _corector/caiet-5.txt
global.window = {};
const n = process.argv[2];
require("../continut/caiet-" + n + ".js");
const c = window.CAIETE[0]; const o = [];
for (const l of c.lectii) {
  o.push("## " + l.id + " " + l.titlu);
  o.push("Ce crezi: " + l.ceCrezi.q + " (" + l.ceCrezi.opts.join(" / ") + ") -> " + l.ceCrezi.explic);
  l.bucati.forEach(b => { o.push(b.text); o.push(b.q + " (" + b.opts.map((x, k) => k === b.ans ? "*" + x : x).join(" / ") + ")"); });
  if (l.joc) o.push("[Joc " + l.joc.tip + "] " + l.joc.cerinta + " " + l.joc.elemente.map(e => e.nume + (e.cutie != null ? " [" + l.joc.cutii[e.cutie] + "]" : "")).join(" / "));
  o.push("[Încearcă] " + l.incearca.titlu + ": " + l.incearca.pasi.join(" ") + " => " + l.incearca.ceObservi);
  l.foto.forEach(f => o.push("[Foto] " + f.nume + " (" + f.adancime + " m): " + f.fapt));
  o.push("");
}
process.stdout.write(o.join("\n"));
