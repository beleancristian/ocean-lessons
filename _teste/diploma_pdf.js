// Face PDF-ul diplomei ca la tipar (A4 orizontal) și o captură a lui: node _teste/diploma_pdf.js [port]
const { chromium } = require("playwright"); const path = require("path");
(async () => {
  const PORT = process.argv[2] || "8766";
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  await p.goto(`http://127.0.0.1:${PORT}/?rapid=1`);
  await p.evaluate(() => { const n = Date.now(), r = []; window.CAIETE.forEach(c => { c.lectii.forEach(l => r.push({ t: l.id, s: 3, d: n })); r.push({ t: "proba-" + c.id, s: 3, d: n }); });
    localStorage.setItem("bm-rez-v1", JSON.stringify(r)); localStorage.setItem("bm-intro", "1"); localStorage.setItem("bm-nume", "Ana"); });
  await p.reload(); await p.waitForTimeout(600);
  await p.evaluate(() => { document.querySelector("[data-tab=eu]").click(); [...document.querySelectorAll("button")].find(x => x.textContent.includes("Diploma mea")).click(); document.body.classList.add("tiparesc"); });
  await p.waitForTimeout(800);
  await p.pdf({ path: path.join(__dirname, "video-foi", "diploma.pdf"), format: "A4", landscape: true, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await p.emulateMedia({ media: "print" }); await p.setViewportSize({ width: 1123, height: 794 });
  await p.screenshot({ path: path.join(__dirname, "video-foi", "diploma-tipar.png") });
  console.log("pagini:", (await p.pdf({ format: "A4", landscape: true, printBackground: true })).toString("latin1").match(/\/Type\s*\/Page[^s]/g).length);
  await b.close();
})();
