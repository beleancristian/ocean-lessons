// Parcurge tot drumul pe un telefon simulat (375x812): toate lecțiile gata, jocurile, încercările, probele.
// Rulare: pornește un server în folderul proiectului (python -m http.server 8796 --bind 127.0.0.1), apoi
//   node _teste/parcurs_browser.js [port]
// Scrie _teste/capturi/*.png (câte una pentru fiecare fel de ecran, pe caiet) și _teste/capturi/raport.json.
const path = require("path"), fs = require("fs");
const { chromium } = require(path.join(process.env.APPDATA, "npm", "node_modules", "playwright"));
const PORT = process.argv[2] || "8796";
// „scurt”: doar prima lecție din fiecare zonă și cele 6 probe (restul lecțiilor sunt trecute ca făcute), pentru schimbări de aspect.
// Fără „scurt”: tot drumul, pentru schimbări la lecții. În ambele, pagina merge cu ?rapid=1 (fără pauzele puse pentru copil).
const SCURT = process.argv.includes("scurt");
const OUT = path.join(__dirname, "capturi");

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
  const erori = [];
  page.on("pageerror", e => erori.push("pageerror: " + e.message));
  page.on("console", m => { if (m.type() === "error") erori.push("console: " + m.text()); });
  let n = 0;
  await page.exposeFunction("poza", async nume => { n++; await page.screenshot({ path: path.join(OUT, String(n).padStart(3, "0") + "-" + nume + ".png") }); });
  await page.goto(`http://127.0.0.1:${PORT}/?rapid=1`);
  await page.evaluate(scurt => {
    localStorage.clear(); sessionStorage.clear();
    if (scurt) localStorage.setItem("bm-rez-v1", JSON.stringify([].concat.apply([], window.CAIETE.map(c => c.lectii.slice(1).map(l => ({ t: l.id, s: 3, d: Date.now() }))))));
  }, SCURT);
  await page.reload();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, "000-drum-start.png") });

  const raport = await page.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, Math.max(10, ms * 0.1)));
    const out = [], vazut = {};
    const bun = new Map(), jocuri = {};
    window.CAIETE.forEach(c => c.lectii.forEach(l => {
      bun.set(l.ceCrezi.q, l.ceCrezi.opts[l.ceCrezi.ans]);
      l.bucati.forEach(b => bun.set(b.q, b.opts[b.ans]));
      if (l.joc) (jocuri[l.joc.cerinta] = jocuri[l.joc.cerinta] || []).push(l.joc);
    }));
    const btn = t => [...document.querySelectorAll("#lec button")].find(b => b.textContent === t);
    const odata = async (cheie, nume) => { if (!vazut[cheie]) { vazut[cheie] = 1; await window.poza(nume); } };
    for (let k = 0; k < 140; k++) {
      document.querySelector('[data-tab=drum]').click(); await wait(150);
      const balon = document.querySelector(".balon");
      const start = balon && balon.querySelector("button");
      if (!start || /toată coborârea/.test(balon.textContent)) { out.push({ stop: balon ? balon.textContent : "fara balon" }); break; }
      const titlu = balon.firstChild.textContent;
      const zona = (document.querySelector(".sus .pill") || {}).textContent || "";
      start.click(); await wait(120);
      // oprirea de film: se deschide pe tot ecranul; o închidem și mergem mai departe
      if (/^Film/.test(titlu)) {
        const x = document.querySelector(".film-tot .film-x");
        if (!x) { out.push({ eroare: "filmul nu s-a deschis", lectie: titlu }); break; }
        await odata("film", "film"); x.click(); await wait(150);
        out.push({ film: titlu }); continue;
      }
      let pasi = 0, gres = 0;
      for (let g = 0; g < 120; g++) {
        pasi++;
        if (btn("Înapoi pe drum")) {
          const fin = (document.querySelector(".final p") || {}).textContent || document.querySelector(".final h2")?.textContent;
          await odata("final-" + zona, "final-" + zona.replace(/\s/g, "_"));
          out.push({ lectie: titlu, zona, rezultat: fin, pasi });
          btn("Înapoi pe drum").click(); await wait(200); break;
        }
        const d = document.querySelector(".desen");
        if (d) { const tip = [...d.children].map(x => x.className).join("+"); await odata("desen-" + tip, "desen-" + tip.replace(/[^a-z+-]/gi, "")); }
        if (btn("Am citit, întreabă-mă")) { btn("Am citit, întreabă-mă").click(); await wait(60); continue; }
        if (btn("Am încercat")) { await odata("incearca-" + zona, "incearca-" + zona.replace(/\s/g, "_")); btn("Am încercat").click(); await wait(60); continue; }
        const eticheta = (document.querySelector(".eticheta") || {}).textContent || "";
        if (document.querySelector(".j-el:not(.pus)")) {
          const nume = [...document.querySelectorAll(".j-el span")].map(x => x.textContent);
          const J = (jocuri[document.querySelector(".lcorp h2").textContent] || []).find(j => j.elemente.length === nume.length && j.elemente.every(e => nume.includes(e.nume)));
          if (!J) { out.push({ eroare: "joc necunoscut", lectie: titlu }); break; }
          await odata("joc-" + J.tip, "joc-" + J.tip);
          for (const e of J.elemente) { [...document.querySelectorAll(".j-el")].find(b => b.querySelector("span").textContent === e.nume).click(); await wait(30); }
          await wait(1600); continue;
        }
        if (document.querySelector(".j-cutie:not(:disabled)")) {
          const nume0 = document.querySelector(".j-carte span").textContent;
          const J = (jocuri[document.querySelector(".lcorp h2").textContent] || []).find(j => j.elemente.some(e => e.nume === nume0));
          if (!J) { out.push({ eroare: "joc necunoscut", lectie: titlu }); break; }
          await odata("joc-sortare", "joc-sortare");
          const nume = document.querySelector(".j-carte span").textContent;
          const e = J.elemente.find(x => x.nume === nume);
          if (!e) { out.push({ eroare: "element de joc necunoscut: " + nume }); break; }
          document.querySelectorAll(".j-cutie")[e.cutie].click(); await wait(800);
          if (!document.querySelector(".j-carte")) await wait(1600);
          continue;
        }
        if (document.querySelector(".opt:not(:disabled)")) {
          if (eticheta === "Îți amintești?") await odata("recap", "recap");
          const q = document.querySelector(".intreb").textContent;
          const t = bun.get(q);
          const o = [...document.querySelectorAll(".opt")].find(x => x.textContent === t);
          if (!o) { out.push({ eroare: "nu găsesc răspunsul la: " + q, lectie: titlu }); gres++; document.querySelector(".opt").click(); }
          else o.click();
          await wait(1450); continue;
        }
        if (document.querySelector(".aparat:not(:disabled)")) { await odata("vizor", "vizor"); for (const a of document.querySelectorAll(".aparat:not(:disabled)")) a.click(); await wait(400); continue; }
        if (btn("Mai departe")) { if (document.querySelector(".foto")) await odata("foto", "foto"); btn("Mai departe").click(); await wait(80); continue; }
        await wait(300);
      }
    }
    const rez = JSON.parse(localStorage.getItem("bm-rez-v1") || "[]");
    return { pasi: out, randuri: rez.length, lectii: rez.filter(r => !r.t.startsWith("r-") && !r.t.startsWith("i-") && !r.t.startsWith("proba") && !r.t.startsWith("f-")).length, filme: rez.filter(r => r.t.startsWith("f-")).length, probe: rez.filter(r => r.t.startsWith("proba")).length };
  });
  // capturi de la final: drumul, catalogul, eu
  for (const tab of ["drum", "catalog", "eu"]) {
    await page.click(`[data-tab=${tab}]`); await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, "900-" + tab + ".png") });
  }
  raport.erori = erori;
  fs.writeFileSync(path.join(OUT, "raport.json"), JSON.stringify(raport, null, 1));
  console.log(JSON.stringify({ lectii: raport.lectii, filme: raport.filme, probe: raport.probe, randuri: raport.randuri, erori: erori.length, probleme: raport.pasi.filter(p => p.eroare).length, ultimul: raport.pasi[raport.pasi.length - 1] }));
  await browser.close();
})();
