// Coborârea în ocean - motorul paginii.
// Progresul e o listă de rânduri {t, s, d}: t = id lecție sau "proba-<zona>", s = stele (1-3), d = momentul.
// Tot restul (stele, puncte, zile la rând, catalog, unde ești pe drum) se calculează din rânduri.
(function () {
  "use strict";

  var ZONE = [
    { id: "z1", nume: "Zona luminată", de: 0, pana: 200, sus: "#3fd0d4", jos: "#1690ba", stea: "#ff6a4d" },
    { id: "z2", nume: "Zona amurgului", de: 200, pana: 1000, sus: "#1690ba", jos: "#0b4f86", stea: "#c2573f" },
    { id: "z3", nume: "Zona întunecată", de: 1000, pana: 4000, sus: "#0b4f86", jos: "#06265a", stea: "#5b4c8a" },
    { id: "z4", nume: "Câmpia adâncă", de: 4000, pana: 6000, sus: "#06265a", jos: "#020f2e", stea: "#3c4f7a" },
    { id: "z5", nume: "Gropile oceanului", de: 6000, pana: 10994, sus: "#020f2e", jos: "#000308", stea: "#2c3a55" },
    { id: "z6", nume: "Înapoi la suprafață", de: null, pana: null, sus: "#000308", jos: "#3fd0d4", stea: "#2a9d8f" }
  ];
  var LECTII_PE_ZONA = 10, PAS = 104, CAP = 130;
  var CHEIE = "bm-rez-v1";
  var ZI_INCEPE_LA = 4; // ora 04:00

  // ---------- ajutoare ----------
  function h(tag, atr) {
    var e = document.createElement(tag);
    if (atr) for (var k in atr) {
      if (k === "class") e.className = atr[k];
      else if (k === "text") e.textContent = atr[k];
      else if (k === "style") e.style.cssText = atr[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), atr[k]);
      else e.setAttribute(k, atr[k]);
    }
    (function pune(lista) {
      lista.forEach(function (c) {
        if (c == null || c === false) return;
        if (Array.isArray(c)) pune(c);
        else e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    })([].slice.call(arguments, 2));
    return e;
  }
  // desenele din video-uri (desene/lista.js); fără desen rămâne emoji-ul din caiet
  var DES = window.DESENE || { zone: {}, lectii: {}, animale: {} };
  function poza(f, cls) { return f ? h("img", { src: "desene/" + f, alt: "", loading: "lazy", class: cls || "" }) : null; }
  // ?rapid=1: doar pentru testul automat - pauzele puse pentru copil (1,3 s după răspuns) devin scurte
  var RAPID = /[?&]rapid=1/.test(location.search);
  function pauza(ms) { return RAPID ? 40 : ms; }
  // sunetele: făcute în browser (Web Audio), fără fișiere. Se opresc din pagina „Eu” (bm-sunet = "nu").
  var AC = null;
  function sunet(tip) {
    if (localStorage.getItem("bm-sunet") === "nu") return;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    if (AC.state === "suspended") AC.resume();
    var nota = function (f, start, dur, forma, vol) {
      var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + start;
      o.type = forma || "sine"; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + 0.05);
    };
    if (tip === "bun") { nota(660, 0, 0.18, "triangle"); nota(990, 0.11, 0.3, "triangle"); }
    else if (tip === "gresit") { nota(220, 0, 0.22, "sine", 0.16); nota(185, 0.12, 0.3, "sine", 0.14); }
    else if (tip === "pop") nota(880 + Math.random() * 200, 0, 0.09, "sine", 0.12);
    else if (tip === "stea") { nota(1046, 0, 0.25, "triangle", 0.14); nota(1568, 0.06, 0.35, "sine", 0.08); }
    else if (tip === "gata") { [523, 659, 784, 1046].forEach(function (f, i) { nota(f, i * 0.1, 0.35, "triangle", 0.13); }); }
    else if (tip === "foto") { nota(2400, 0, 0.04, "square", 0.05); nota(1200, 0.05, 0.06, "square", 0.04); }
  }
  function gol(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function amesteca(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // prenumele copilului vine de pe server, lângă cod (api.php); nu stă în cod și nici pe GitHub
  function prenume() { return localStorage.getItem("bm-prenume") || ""; }
  function cuNume(cu, fara) { return prenume() ? cu.replace("{N}", prenume()) : fara; }
  // salutul de pe drum: după zi, perioada din zi și ce a făcut azi
  function salut(s) {
    var N = prenume(), d = new Date(), o = d.getHours(), z = d.getDate(), l = d.getMonth() + 1, zs = d.getDay();
    var r1, tarziu = o >= 21 || o < 5;
    if (l === 12 && z >= 24 && z <= 26) r1 = "Crăciun fericit, {N}!";
    else if (l === 1 && z <= 2) r1 = "La mulți ani, {N}!";
    else if (o >= 5 && o < 12) r1 = "Bună dimineața, {N}!";
    else if (o >= 12 && o < 18) r1 = "Bună ziua, {N}!";
    else r1 = "Bună seara, {N}!";
    var azi = Object.keys(s.zile).indexOf(zi(Date.now())) >= 0, serie = zileLaRand(s.zile), r2;
    if (!s.rez.length) r2 = "Începe cu prima lecție.";
    else if (azi && serie >= 2) r2 = "Azi ai făcut deja o lecție. Ai lucrat " + serie + " zile la rând.";
    else if (azi) r2 = "Azi ai făcut deja o lecție. Bravo!";
    else if (tarziu) r2 = "E târziu. Lecția te așteaptă și mâine.";
    else if (serie >= 1) r2 = "Dacă faci o lecție azi, ai " + (serie + 1) + " zile la rând.";
    else r2 = "Te așteaptă lecția următoare.";
    return [N ? r1.replace("{N}", N) : r1.replace(", {N}", "").replace(" {N}", ""), r2];
  }
  function arataSalut(s) {
    if (sessionStorage.getItem("bm-salut")) return;
    sessionStorage.setItem("bm-salut", "1");
    var t = salut(s), d = h("div", { class: "salut" }, h("b", { text: t[0] }), h("span", { text: t[1] }));
    d.addEventListener("click", function () { d.remove(); });
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add("pleaca"); setTimeout(function () { d.remove(); }, 600); }, 5000);
  }
  // „1 film”, „5 filme”, „23 de filme”
  function cate(n, unu, multe) { return n === 1 ? "1 " + unu : n + (n % 100 >= 20 || (n > 0 && n % 100 === 0) ? " de " : " ") + multe; }
  function metri(m) { return m.toLocaleString("ro-RO") + " m"; }
  function zi(ts) { var d = new Date(ts - ZI_INCEPE_LA * 3600 * 1000); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  // ---------- rânduri ----------
  function citeste() { try { return JSON.parse(localStorage.getItem(CHEIE)) || []; } catch (e) { return []; } }
  function scrie(r) { var t = citeste().concat(r); localStorage.setItem(CHEIE, JSON.stringify(t)); sincronizeaza(); }

  var RAPID_LINK = /[?&]rapid=1/.test(location.search);
  // ---------- codul copilului și salvarea pe server ----------
  // Linkul copilului are ?cod=XXXXXX. Codul se ține în telefon, iar adresa se curăță.
  // Rândurile din telefon și de pe server se unesc; nimic nu se șterge.
  (function () {
    var m = location.search.match(/[?&]cod=([A-Za-z0-9]{6})/);
    if (m) {
      if (localStorage.getItem("bm-cod") !== m[1].toUpperCase()) localStorage.removeItem("bm-cod-ok");
      localStorage.setItem("bm-cod", m[1].toUpperCase());
      // codul rămâne în adresă: dacă mama pune pagina ca iconiță pe telefon, iconița intră direct cu codul
      history.replaceState(null, "", location.pathname + "?cod=" + m[1].toUpperCase() + (RAPID_LINK ? "&rapid=1" : ""));
    }
  })();
  function uneste(a, b) {
    var vazut = {}, tot = [];
    a.concat(b).forEach(function (r) { var k = r.t + "|" + r.d; if (!vazut[k]) { vazut[k] = 1; tot.push(r); } });
    return tot.sort(function (x, y) { return x.d - y.d; });
  }
  var sincronizez = false;
  function sincronizeaza() {
    var cod = localStorage.getItem("bm-cod");
    if (!cod || sincronizez || location.protocol === "file:") return;
    sincronizez = true;
    fetch("api.php", { headers: { "X-Cod": cod }, cache: "no-store" })
      .then(function (r) { if (r.status === 403) { localStorage.removeItem("bm-cod-ok"); poarta("Codul acesta nu mai merge. Cere unul nou de la profesoara ta."); throw r.status; } if (!r.ok) throw r.status; return r.json(); })
      .then(function (srv) {
        if (srv.intrebari) { var vechiQ = localStorage.getItem("bm-intrebari"), nouQ = JSON.stringify(srv.intrebari); localStorage.setItem("bm-intrebari", nouQ); if (vechiQ !== nouQ && !L) arata(); }
        if (srv.nume) { var nou = srv.nume !== prenume(); localStorage.setItem("bm-prenume", srv.nume); if (!localStorage.getItem("bm-nume")) localStorage.setItem("bm-nume", srv.nume); if (nou && !L) arata(); }
        var local = citeste(), server = srv.rez || [], tot = uneste(server, local);
        var schimbat = tot.length !== local.length;
        localStorage.setItem(CHEIE, JSON.stringify(tot));
        if (schimbat && !L) arata();
        if (tot.length > server.length) {
          return fetch("api.php", { method: "POST", headers: { "X-Cod": cod, "Content-Type": "application/json" }, body: JSON.stringify({ rez: tot }) });
        }
      })
      .catch(function () { /* fără internet: rămâne în telefon și se trimite data viitoare */ })
      .then(function () { sincronizez = false; });
  }
  window.addEventListener("online", sincronizeaza);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) sincronizeaza(); });

  function stare() {
    var rez = citeste(), cele = {};
    rez.forEach(function (r) { if (r.t.indexOf("r-") === 0 || r.t.indexOf("i-") === 0) return; if (!cele[r.t] || r.s > cele[r.t]) cele[r.t] = r.s; });
    // filmele văzute (f-...) deschid drumul, dar nu dau stele, puncte sau zile
    var stele = 0; for (var k in cele) if (k.indexOf("f-") !== 0) stele += cele[k];
    // puncte: stelele cele mai bune x 10, +50 pe probă, +5 pe zi cu lecție
    var zile = {}; rez.forEach(function (r) { if (r.t.indexOf("f-") !== 0) zile[zi(r.d)] = true; });
    var puncte = 0; for (var t in cele) if (t.indexOf("f-") !== 0) puncte += cele[t] * 10 + (t.indexOf("proba-") === 0 ? 50 : 0);
    puncte += Object.keys(zile).length * 5;
    return { cele: cele, stele: stele, puncte: puncte, zile: zile, rez: rez };
  }

  // zile la rând: o zi lipsă e iertată dacă în ultimele 7 nu a mai lipsit alta
  function zileLaRand(zile) {
    var acum = Date.now(), serie = 0, lipsuri = [];
    var start = zile[zi(acum)] ? 0 : 1;
    for (var i = start; i < 1000; i++) {
      var k = zi(acum - i * 86400000);
      if (zile[k]) { serie++; continue; }
      if (lipsuri.every(function (x) { return i - x >= 7; }) && serie > 0) { lipsuri.push(i); continue; }
      break;
    }
    return serie;
  }

  // ---------- drumul: lista opririlor, în ordine ----------
  function caiet(id) { return (window.CAIETE || []).filter(function (c) { return c.id === id; })[0]; }
  function opriri() {
    var lista = [];
    ZONE.forEach(function (z) {
      var c = caiet(z.id), lectii = c ? c.lectii : [];
      // filmele (Cristian, 19 dec 2026): opriri pe drum, nu în lecție; filmul unei lecții stă înaintea ei, cel cu curiozități după probă
      var V = window.VIDEO || {}, i = 0;
      for (var n = 0; n < LECTII_PE_ZONA; n++) {
        var l = lectii[n];
        if (l && V[l.id]) lista.push({ tip: "film", zona: z, id: "f-" + l.id, src: V[l.id], titlu: l.titlu, lec: l, i: i++ });
        lista.push(l ? { tip: "lectie", zona: z, lec: l, id: l.id, i: i++ } : { tip: "curand", zona: z, id: z.id + "-c" + n, i: i++ });
      }
      lista.push({ tip: "proba", zona: z, id: "proba-" + z.id, i: i++, gata: !!c && lectii.length >= LECTII_PE_ZONA });
      if (V["cur-" + z.id]) lista.push({ tip: "film", cur: true, zona: z, id: "f-cur-" + z.id, src: V["cur-" + z.id], titlu: "Curiozități din " + z.nume, i: i++ });
      z.opriri = i;
    });
    return lista;
  }
  // un film e „trecut” dacă l-a deschis sau dacă a făcut deja ceva de după el (progres vechi, de dinainte de filmele pe drum)
  function trecute(lista, cele) {
    var ultim = -1; lista.forEach(function (o, k) { if (o.tip !== "film" && cele[o.id]) ultim = k; });
    var t = {}; lista.forEach(function (o, k) { if (cele[o.id] || (o.tip === "film" && k < ultim)) t[o.id] = true; });
    return t;
  }
  function urmatoarea(lista, cele) {
    var t = trecute(lista, cele);
    for (var i = 0; i < lista.length; i++) {
      var o = lista[i];
      if (o.tip === "curand") return null;
      if (o.tip === "proba" && !o.gata) return null;
      if (!t[o.id]) return o;
    }
    return null;
  }

  // ---------- ecrane ----------
  // la fiecare încărcare pagina pornește de la „Acasă” (Cristian, 19 dec 2026)
  var ecran = document.getElementById("ecran"), tab = "acasa";
  document.querySelectorAll("#menu button").forEach(function (b) {
    b.addEventListener("click", function () { tab = b.dataset.tab; sessionStorage.setItem("bm-tab", tab); arata(); });
  });
  function arata() {
    document.querySelectorAll("#menu button").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === tab); b.classList.toggle("semn-nou", b.dataset.tab === "eu" && raspunsuriNoi().length > 0); });
    gol(ecran); ecran.scrollTop = 0;
    if (tab === "catalog") catalog(); else if (tab === "eu") eu(); else if (tab === "acasa") acasa(); else drum();
    // semnul de răspuns nou dispare după ce l-a văzut în „Eu”
    document.querySelectorAll("#menu button").forEach(function (b) { b.classList.toggle("semn-nou", b.dataset.tab === "eu" && raspunsuriNoi().length > 0); });
  }

  var XS = [0.42, 0.66, 0.46, 0.7, 0.5, 0.36, 0.62, 0.44, 0.68, 0.48, 0.55];
  function drum() {
    var s = stare(), lista = opriri(), azi = urmatoarea(lista, s.cele), latime = ecran.clientWidth || 360;

    var zonaAzi = azi ? azi.zona : ZONE[0];
    ecran.appendChild(h("div", { class: "sus" },
      h("span", { class: "pill", text: (azi ? zonaAzi.nume : "Drumul") }),
      h("span", { class: "pill", text: "⭐ " + s.stele + "   👣 " + zileLaRand(s.zile) })));
    var d = h("div", { class: "drum" }), tinta = null, trec = trecute(lista, s.cele), sus0 = 0;
    ZONE.forEach(function (z, zi_) {
      var inaltime = CAP + z.opriri * PAS + 30, offset = sus0; sus0 += inaltime;
      var fundal = DES.zone[z.id] ? "linear-gradient(" + z.sus + " 0," + z.sus + "00 9%," + z.jos + "00 88%," + z.jos + " 100%),linear-gradient(rgba(0,18,40,.22),rgba(0,18,40,.22)),url(desene/" + DES.zone[z.id] + ") center/cover," : "";
      var b = h("div", { class: "banda", style: "height:" + inaltime + "px;background:" + fundal + "linear-gradient(" + z.sus + "," + z.jos + ")" });
      var rigla = h("div", { class: "rigla" });
      if (z.de !== null) {
        rigla.appendChild(h("span", { style: "top:58px", text: metri(z.de) }));
        // adâncimea de jos o scrie zona următoare, sus; doar ultima zonă de coborâre își scrie și capătul
        if (z.id === "z5") rigla.appendChild(h("span", { style: "top:" + (inaltime - 24) + "px", text: metri(z.pana) }));
      } else rigla.appendChild(h("span", { style: "top:58px", text: "↑" }));
      b.appendChild(rigla);
      b.appendChild(h("div", { class: "cap" }, "Caietul " + (zi_ + 1) + " · " + z.nume,
        h("small", { text: z.de !== null ? "de la " + metri(z.de) + " la " + metri(z.pana) : "oamenii și oceanul" })));
      if (zi_ >= 2 && zi_ <= 4) for (var g = 0; g < 7; g++) b.appendChild(h("div", { class: "lumina", style: "top:" + (CAP + Math.random() * (inaltime - CAP)) + "px;left:" + (60 + Math.random() * (latime - 80)) + "px" }));
      lista.filter(function (o) { return o.zona === z; }).forEach(function (o) {
        var top = CAP + o.i * PAS, left = Math.round(XS[o.i % XS.length] * latime);
        var facut = o.tip === "film" ? trec[o.id] : s.cele[o.id], eAzi = azi && azi.id === o.id;
        if (o.tip === "film") {
          // oprirea de film: un ecran cu imaginea filmului și butonul de pornire
          var bf = h("button", { class: "st film" + (facut ? " facut" : eAzi ? " azi" : " lacat") + (o.cur ? " cur" : ""), style: "top:" + top + "px;left:" + left + "px", "aria-label": "Film: " + o.titlu },
            h("img", { src: o.src.replace(/\.mp4$/, ".jpg"), alt: "", loading: "lazy" }), h("span", { class: "play", text: facut || eAzi ? "▶" : "?" }),
            o.cur ? h("span", { class: "eticheta-film", text: "BONUS" }) : null);
          if (facut || eAzi) bf.addEventListener("click", function () { porneste(o); });
          b.appendChild(bf);
          if (eAzi) {
            tinta = top + offset;
            var st2 = Math.min(Math.max(8, left - 105), latime - 218);
            b.appendChild(h("div", { class: "balon jos", style: "top:" + (top + 86) + "px;left:" + st2 + "px;--sag:" + (left - st2 - 9) + "px" },
              (o.cur ? "Film bonus: " : "Film: ") + o.titlu, h("button", { text: "▶ Pornește filmul", onclick: function () { porneste(o); } })));
          }
          return;
        }
        var deschis = facut || eAzi;
        var cls = "st" + (o.tip === "proba" ? " proba" : "") + (facut ? " facut" : eAzi ? " azi" : " lacat");
        var des = o.lec && DES.lectii[o.id];
        var semn = o.tip === "proba" ? h("span", { class: "em", text: deschis ? "🏅" : "🔒" })
          : des ? [poza(des), deschis ? null : h("span", { class: "semn", text: "?" })]
          : h("span", { class: "em", text: deschis ? (o.lec && o.lec.emoji || "🐟") : "?" });
        cls += des ? " cupoza" : "";
        var btn = h("button", { class: cls, style: "top:" + top + "px;left:" + left + "px;" + (deschis && !des ? "background:" + z.stea : ""), "aria-label": o.tip === "proba" ? "Proba caietului" : (o.lec ? o.lec.titlu : "Lecția apare în curând") }, semn,
          facut ? h("span", { class: "stele", text: "⭐".repeat(facut) }) : null);
        if (deschis) btn.addEventListener("click", function () { porneste(o); });
        b.appendChild(btn);
        if (!azi && o.tip === "curand" && tinta === null) {
          tinta = top + offset;
          b.appendChild(h("div", { class: "balon", style: "top:" + (top - 4) + "px;left:" + (left > latime / 2 ? Math.max(8, left - 240) : Math.min(latime - 196, left + 58)) + "px" },
            "Ai terminat toate lecțiile de până acum. Caietul " + (zi_ + 1) + " apare în curând."));
        }
        if (eAzi) {
          tinta = top + offset;
          // balonul stă sub hublou, ca să nu-l acopere
          var stanga = Math.min(Math.max(8, left - 105), latime - 218);
          b.appendChild(h("div", { class: "balon jos", style: "top:" + (top + 86) + "px;left:" + stanga + "px;--sag:" + (left - stanga - 9) + "px" },
            o.tip === "proba" ? "Proba caietului: 10 întrebări." : "Azi: " + o.lec.titlu,
            h("button", { text: "Începe", onclick: function () { porneste(o); } })));
        }
      });
      d.appendChild(b);
    });
    ecran.appendChild(d);
    // tot drumul terminat: balon la ultima oprire, cu drumul spre diplomă
    if (tinta === null && s.cele["proba-z6"]) {
      var benzi = d.querySelectorAll(".banda"), ultima = benzi[benzi.length - 1];
      var z6 = ZONE[ZONE.length - 1], sus = CAP + (z6.opriri - 1) * PAS;
      // balonul stă lângă ultima oprire, în partea liberă, și e scurt, ca să nu acopere ecranul
      var xs = Math.round(XS[(z6.opriri - 1) % XS.length] * latime), stB = Math.min(Math.max(8, xs - 100), latime - 208);
      ultima.style.height = (ultima.offsetHeight + 110) + "px";
      ultima.appendChild(h("div", { class: "balon balon-final jos", style: "top:" + (sus + 90) + "px;left:" + stB + "px;--sag:" + (xs - stB - 9) + "px" },
        "Ai terminat toată coborârea!",
        h("button", { text: "🎓 Diploma ta", onclick: diploma })));
      tinta = sus + sus0 - (CAP + z6.opriri * PAS + 30);
    }
    if (tinta !== null) setTimeout(function () { ecran.scrollTop = Math.max(0, tinta - 200); }, 30);
  }

  function toateFoto() {
    var f = [];
    (window.CAIETE || []).forEach(function (c) { c.lectii.forEach(function (l) { (l.foto || []).forEach(function (p) { f.push({ p: p, lec: l }); }); }); });
    return f;
  }
  // catalogul are două părți: animalele fotografiate și filmele la care a ajuns pe drum (le poate revedea oricând)
  var catParte = sessionStorage.getItem("bm-cat") || "animale";
  function catalog() {
    var s = stare(), f = toateFoto(), gasite = f.filter(function (x) { return s.cele[x.lec.id]; });
    var lista = opriri(), trec = trecute(lista, s.cele), filme = lista.filter(function (o) { return o.tip === "film"; });
    var vazute = filme.filter(function (o) { return trec[o.id]; });
    var p = h("div", { class: "pagina", style: fundal() }, h("h1", { text: "Catalogul meu" }),
      h("div", { class: "cat-parti" }, [["animale", "📷 Animalele mele"], ["filme", "🎬 Filmele mele"]].map(function (x) {
        return h("button", { class: catParte === x[0] ? "on" : "", text: x[1], onclick: function () { catParte = x[0]; sessionStorage.setItem("bm-cat", catParte); arata(); } });
      })));
    var g = h("div", { class: "grila" });
    if (catParte === "filme") {
      p.appendChild(h("div", { class: "sub", text: cate(vazute.length, "film descoperit", "filme descoperite") + " din " + filme.length }));
      p.appendChild(h("div", { class: "cat-bara" }, h("i", { style: "width:" + Math.round(100 * vazute.length / Math.max(1, filme.length)) + "%" })));
      filme.forEach(function (o, k) {
        var r = ((o.titlu.length + k) % 5 - 2) * 0.6, are = trec[o.id];
        var img = h("img", { class: "chip", src: o.src.replace(/\.mp4$/, ".jpg"), alt: "", loading: "lazy" });
        if (are) g.appendChild(h("button", { class: "fisa film-fisa", style: "transform:rotate(" + r + "deg)", onclick: function () { ecranFilm(o.src); } }, img, h("span", { class: "play", text: "▶" }),
          h("b", { text: o.titlu }), h("small", { text: (o.cur ? "🎁 bonus · " : "🎬 ") + o.zona.nume })));
        else g.appendChild(h("div", { class: "fisa lipsa film-fisa", style: "transform:rotate(" + r + "deg)" }, img, h("span", { class: "semn", text: "?" }), h("b", { text: "???" }), h("small", { text: o.zona.nume })));
      });
      p.appendChild(g); ecran.appendChild(p); return;
    }
    p.appendChild(h("div", { class: "sub", text: cate(gasite.length, "animal fotografiat", "animale fotografiate") + " din " + f.length }));
    p.appendChild(h("div", { class: "cat-bara" }, h("i", { style: "width:" + Math.round(100 * gasite.length / Math.max(1, f.length)) + "%" })));

    f.forEach(function (x) {
      var des = DES.animale[x.p.nume], r = (x.p.nume.length % 5 - 2) * 0.6;
      var chip = des ? poza(des, "chip") : h("span", { class: "chip em", text: x.p.emoji });
      if (s.cele[x.lec.id]) g.appendChild(h("button", { class: "fisa", style: "transform:rotate(" + r + "deg)", onclick: function () { fisa(x.p, x.lec); } }, chip,
        h("b", { text: x.p.nume }), h("small", { text: "📷 " + metri(x.p.adancime) })));
      else g.appendChild(h("div", { class: "fisa lipsa", style: "transform:rotate(" + r + "deg)" }, chip, h("span", { class: "semn", text: "?" }),
        h("b", { text: "???" }), h("small", { text: x.lec.id.charAt(1) ? ZONE[+x.lec.id.charAt(1) - 1].nume : "" })));
    });
    if (!f.length) p.appendChild(h("div", { class: "sub", text: "Primele fotografii le faci în lecțiile cu animale." }));
    p.appendChild(g); ecran.appendChild(p);
  }
  // ---------- întrebările ei („Întreabă ceva despre ocean”) ----------
  function intrebarile() { try { return JSON.parse(localStorage.getItem("bm-intrebari")) || []; } catch (e) { return []; } }
  function raspunsuriNoi() { var v = JSON.parse(localStorage.getItem("bm-vazute") || "[]"); return intrebarile().filter(function (q) { return q.raspuns && v.indexOf(q.id) < 0; }); }
  function sectiuneIntrebari() {
    var cod = localStorage.getItem("bm-cod"), lista = intrebarile();
    var camp = h("textarea", { class: "q-camp", maxlength: "300", rows: "3", placeholder: "De exemplu: De ce e apa mării sărată?" });
    var msg = h("p", { class: "q-msg" }), btn = h("button", { class: "mare", text: "Trimite întrebarea" });
    btn.addEventListener("click", function () {
      var t = camp.value.trim();
      if (t.length < 3) { msg.textContent = "Scrie întâi întrebarea."; return; }
      if (!cod || LOCAL) { msg.textContent = "Întrebările se trimit doar de pe pagina cu codul tău."; return; }
      btn.disabled = true; msg.textContent = "Trimit...";
      fetch("api.php", { method: "POST", headers: { "X-Cod": cod, "Content-Type": "application/json" }, body: JSON.stringify({ intrebare: t }) })
        .then(function (r) { if (r.status === 429) throw "zi"; if (!r.ok) throw r.status; return r.json(); })
        .then(function (j) { var l = intrebarile(); l.push(j.intrebare); localStorage.setItem("bm-intrebari", JSON.stringify(l)); arata(); })
        .catch(function (e) { btn.disabled = false; msg.textContent = e === "zi" ? "Azi ai trimis deja trei întrebări. Mai poți trimite mâine." : "Nu s-a trimis. Încearcă din nou puțin mai târziu."; });
    });
    var v = JSON.parse(localStorage.getItem("bm-vazute") || "[]"), noi = [];
    var carduri = lista.slice().reverse().map(function (q) {
      if (q.raspuns && v.indexOf(q.id) < 0) noi.push(q.id);
      return h("div", { class: "q-card" + (q.raspuns ? " are" : "") }, h("p", { class: "q-text", text: "„" + q.text + "”" }),
        q.raspuns ? h("div", { class: "q-rasp" }, h("small", { text: "Răspunsul de la SmartyKids" }), h("p", { text: q.raspuns })) : h("small", { class: "q-asteapta", text: "Puțină răbdare! Răspunsul vine în câteva zile." }));
    });
    if (noi.length) localStorage.setItem("bm-vazute", JSON.stringify(v.concat(noi)));
    return h("div", { id: "intrebari" }, h("h2", { class: "eu-t", text: "Întrebările mele" }),
      h("p", { class: "q-sub", text: cuNume("{N}, ai o întrebare despre ocean la care nu ai găsit răspuns în lecții? Scrie-ne și îți răspundem aici.", "Ai o întrebare despre ocean la care nu ai găsit răspuns în lecții? Scrie-ne și îți răspundem aici.") }),
      camp, msg, btn, carduri);
  }

  // fundalul tuturor paginilor: oceanul pictat al zonei în care e acum, întunecat (aceeași regulă ca în lecții)
  function zonaAcum() {
    var s = stare(), lista = opriri(), azi = urmatoarea(lista, s.cele);
    if (azi) return azi.zona;
    var f = lista.filter(function (o) { return o.tip !== "film" && s.cele[o.id]; });
    return f.length ? f[f.length - 1].zona : ZONE[0];
  }
  function fundal(z, cat) {
    z = z || zonaAcum(); cat = cat == null ? .82 : cat;
    return "background:linear-gradient(rgba(3,22,42," + cat + "),rgba(2,11,34," + Math.min(.97, cat + .1) + "))," + (DES.zone[z.id] ? "url(desene/" + DES.zone[z.id] + ") center top/100% auto no-repeat," : "") + "linear-gradient(" + z.sus + "," + z.jos + ")";
  }
  // ---------- Acasă: fereastra submarinului (Cristian, 19 dec 2026) ----------
  // Hubloul arată zona în care a ajuns; prin geam trece umbra animalului din lecția următoare (sau un puls de sonar).
  // „Coboară” duce direct la oprirea de azi. Dedesubt: ultima fotografie, ultimul film, seria, „Știai că?”.
  function acasa() {
    var s = stare(), lista = opriri(), azi = urmatoarea(lista, s.cele), trec = trecute(lista, s.cele);
    var facute = lista.filter(function (o) { return o.tip === "lectie" && s.cele[o.id]; });
    var z = azi ? azi.zona : (facute.length ? facute[facute.length - 1].zona : ZONE[0]);
    var adanc = azi && azi.lec ? azi.lec.adancime : azi && azi.tip === "proba" ? z.pana : facute.length ? facute[facute.length - 1].lec.adancime : 0;
    if (adanc == null) adanc = 0;
    var t = salut(s), N = prenume();
    // hubloul
    var sil = azi && azi.tip === "lectie" && (DES.siluete || {})[azi.id];
    var geam = h("div", { class: "a-geam" }, sil ? h("img", { class: "a-umbra", src: "desene/" + DES.siluete[azi.id], alt: "" }) : h("div", { class: "a-sonar" }));
    var hub = h("div", { class: "a-hub", style: DES.zone[z.id] ? "background-image:url(desene/" + DES.zone[z.id] + ")" : "" }, geam, h("div", { class: "a-luciu" }));
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; var cx = Math.cos(a).toFixed(3), cy = Math.sin(a).toFixed(3); hub.appendChild(h("i", { class: "a-nit", style: "left:calc(50% + " + cx + " * (50% + 7px) - 4.5px);top:calc(50% + " + cy + " * (50% + 7px) - 4.5px)" })); }
    var max = 10994, poz = Math.min(100, Math.max(2, Math.sqrt(adanc / max) * 100));
    var rigla = h("div", { class: "a-rigla" }, h("span", { class: "a-r0", text: "0 m" }), h("div", { class: "a-ax" }), h("div", { class: "a-tu", style: "top:" + poz + "%", text: "🤿" }), h("span", { class: "a-r1", text: "11 km" }));
    // ce scrie pe butonul mare
    var sub = !azi ? "Ai ajuns la capătul drumului. Uită-te din nou la filmele din catalog." : azi.tip === "film" ? (azi.cur ? "Film bonus: " : "Film: ") + azi.titlu
      : azi.tip === "proba" ? "Proba zonei: 10 întrebări" : "Lecția de azi: " + (azi.lec.titlu.indexOf(", ") > 0 ? azi.lec.titlu.split(", ").slice(1).join(", ") : azi.lec.titlu);
    var cob = h("button", { class: "a-coboara", onclick: function () { if (azi) porneste(azi); else { tab = "drum"; sessionStorage.setItem("bm-tab", tab); arata(); } } },
      azi && azi.tip === "film" ? "▶ Pornește filmul" : "Coboară", h("small", { text: sub }));
    // cele trei cartonașe
    var foto = null; facute.forEach(function (o) { (o.lec.foto || []).forEach(function (p) { foto = { p: p, lec: o.lec }; }); });
    var film = null; lista.forEach(function (o) { if (o.tip === "film" && trec[o.id]) film = o; });
    var serie = zileLaRand(s.zile);
    var mic = function (img, titlu, sub, click) { return h(click ? "button" : "div", { class: "a-mic", onclick: click || null }, img, h("b", { text: titlu }), h("small", { text: sub })); };
    var trei = h("div", { class: "a-trei" },
      foto ? mic(DES.animale[foto.p.nume] ? poza(DES.animale[foto.p.nume]) : h("div", { class: "a-em", text: foto.p.emoji }), foto.p.nume, "ultima fotografie", function () { fisa(foto.p, foto.lec); })
        : mic(h("div", { class: "a-em", text: "📷" }), "Catalogul", "e încă gol", null),
      film ? mic(h("img", { src: film.src.replace(/\.mp4$/, ".jpg"), alt: "" }), film.cur ? "Film bonus" : "Ultimul film", "revezi-l", function () { ecranFilm(film.src); })
        : mic(h("div", { class: "a-em", text: "🎬" }), "Filme", "pe drum", null),
      mic(h("div", { class: "a-em foc", text: serie ? "🔥" : "🌱" }), serie ? cate(serie, "zi la rând", "zile la rând") : "Prima zi", serie ? "vino și mâine" : "începe azi", null));
    // „Știai că?”: un fapt pe zi, din animalele găsite (sau din cele ale zonei, la început)
    var C = window.CATALOG || [], gasite = toateFoto().filter(function (x) { return s.cele[x.lec.id]; }).map(function (x) { return x.p.nume; });
    var din = C.filter(function (c) { return gasite.indexOf(c.nume) >= 0; });
    if (din.length < 3) din = C.slice(0, 8);
    var d0 = new Date(), k = Math.floor((d0 - new Date(d0.getFullYear(), 0, 0)) / 864e5);
    // animalele găsite în ultimele 3 zile au întâietate: întâi faptul despre ce a descoperit de curând
    var cand = {}; s.rez.forEach(function (r) { if (!cand[r.t] || r.d < cand[r.t]) cand[r.t] = r.d; });
    var noi = toateFoto().filter(function (x) { return cand[x.lec.id] && Date.now() - cand[x.lec.id] < 3 * 864e5; })
      .map(function (x) { return x.p.nume; });
    var proaspete = C.filter(function (c) { return noi.indexOf(c.nume) >= 0; });
    if (proaspete.length) din = proaspete;
    var f = din.length ? din[k % din.length] : null;
    ecran.appendChild(h("div", { class: "acasa", style: fundal(z, .55) },
      h("div", { class: "a-sus" }, h("h1", null, t[0], h("small", { text: azi ? (sil ? "Ce animal e afară? Afli în lecția de azi." : t[1]) : t[1] })),
        h("span", { class: "pill", text: "⭐ " + s.stele + " · 🔥 " + serie })),
      h("div", { class: "a-hub-zona" }, hub, rigla),
      h("div", { class: "a-unde" }, h("b", { text: adanc ? "Ești la " + metri(adanc).replace(" m", "") + (adanc >= 20 ? " de metri" : " metri") : "Ești la suprafață" }), h("span", { text: "în " + z.nume.toLowerCase() })),
      cob, trei,
      (function () {
        var nr = raspunsuriNoi().length;
        return h("button", { class: "a-intreaba" + (nr ? " nou" : ""), onclick: function () { tab = "eu"; arata(); setTimeout(function () { var x = document.getElementById("intrebari"); if (x) x.scrollIntoView({ behavior: "smooth" }); }, 60); } },
          nr ? (nr === 1 ? "💬 Ai primit un răspuns la întrebarea ta!" : "💬 Ai primit " + nr + " răspunsuri la întrebările tale!") : "❓ Întreabă-ne ceva despre ocean");
      })(),
      f ? h("div", { class: "a-stiai" }, DES.animale[f.nume] ? poza(DES.animale[f.nume]) : h("span", { class: "a-em", text: "🐠" }),
        h("p", null, h("b", { text: "Știai că? " }), h("small", { text: f.nume }), h("br"), f.ciudat)) : null));
  }

  // fișa mare a unui animal: desenul, cât de mare e lângă ea, unde trăiește, ce mănâncă, cine îl vânează, ceva ciudat (continut/catalog.js)
  function fisa(p, lec) {
    var c = (window.CATALOG || []).filter(function (x) { return x.nume === p.nume; })[0];
    var rand = function (em, titlu, text) { return text ? h("div", { class: "fm-rand" }, h("b", { text: em }), h("div", null, h("small", { text: titlu }), h("p", { text: text }))) : null; };
    var o = lec && opriri().filter(function (x) { return x.id === lec.id; })[0];
    var d = h("div", { class: "fisa-tot" },
      h("button", { class: "film-x", "aria-label": "Închide", text: "✕", onclick: function () { d.remove(); } }),
      h("div", { class: "fm-foaie" },
        DES.animale[p.nume] ? poza(DES.animale[p.nume], "fisa-mare") : h("div", { class: "fm-em", text: p.emoji }),
        h("h3", { text: p.nume }),
        h("div", { class: "fm-adanc", text: "📷 fotografiat la " + metri(p.adancime) }),
        h("p", { class: "fm-fapt", text: p.fapt }),
        c ? marimeCuTine(c, p) : null,
        c ? [rand("🌊", "Unde trăiește", c.unde), rand("🍽️", "Ce mănâncă", c.mananca), rand("👀", "Cine îl vânează", c.vanatori), rand("🤯", "Ciudat, dar adevărat", c.ciudat)] : null,
        o ? h("button", { class: "mare", style: "margin-top:16px", text: "📖 Recitește lecția", onclick: function () { d.remove(); porneste(o); } }) : null,
        h("button", { class: "mare gri", style: "margin-top:10px", text: "Închide", onclick: function () { d.remove(); } })));
    document.body.appendChild(d);
  }
  // cât de mare e animalul lângă ea (1,30 m); cel mai mare dintre cei doi are 150 px
  function marimeCuTine(c, p) {
    var TU = 130, max = Math.max(TU, c.cm), px = function (cm) { return Math.max(3, Math.round(150 * cm / max)); };
    var cm = function (x) { return x >= 100 ? (x / 100).toLocaleString("ro-RO", { maximumFractionDigits: 1 }) + " m" : x >= 1 ? Math.round(x) + " cm" : "mai mic de 1 mm"; };
    return h("div", { class: "fm-marime" },
      h("div", { class: "fm-bare" },
        h("div", { class: "d-col" }, h("div", { class: "d-em", text: "🧒" }), h("div", { class: "d-bara", style: "height:" + px(TU) + "px;background:#7fd3ff" }), h("b", { text: "tu" }), h("span", { text: "1,30 m" })),
        h("div", { class: "d-col" }, h("div", { class: "d-em", text: p.emoji }), h("div", { class: "d-bara", style: "height:" + px(c.cm) + "px" }), h("b", { text: p.nume }), h("span", { text: cm(c.cm) }))),
      c.marime ? h("p", { class: "fm-cat", text: c.marime }) : null);
  }
  // jurnalul: cât de adânc a ajuns (pe oceanul pictat), cifrele ei, zilele, medaliile zonelor, filmele bonus
  function eu() {
    var s = stare(), lista = opriri(), lectii = lista.filter(function (o) { return o.tip === "lectie" && s.cele[o.id]; });
    var adanc = 0, cel = null; lectii.forEach(function (o) { if (o.lec.adancime >= adanc) { adanc = o.lec.adancime; cel = o; } });
    // indicatorul: 5 zone de jos în jos, fiecare cu desenul ei; poziția în zonă e proporțională cu adâncimea
    var Z5 = ZONE.slice(0, 5), H = 300, hz = H / 5, y = 0;
    Z5.forEach(function (z, k) { if (adanc >= z.de) y = k * hz + hz * Math.min(1, (adanc - z.de) / (z.pana - z.de)); });
    var coloana = h("div", { class: "eu-col", style: "height:" + H + "px" },
      Z5.map(function (z) {
        return h("div", { class: "eu-strat", style: "height:" + hz + "px;background:" + (DES.zone[z.id] ? "linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.15)),url(desene/" + DES.zone[z.id] + ") center/cover" : z.sus) },
          h("span", { text: z.nume }));
      }),
      h("div", { class: "eu-semn", style: "top:" + Math.round(y) + "px" }, cel ? hublou(cel, "hmic") : h("div", { class: "hub hmic" }, h("span", { text: "🤿" })),
        h("b", { text: metri(adanc) })));
    var zileR = h("div", { class: "eu-zile" }), numeZile = ["D", "L", "Ma", "Mi", "J", "V", "S"];
    for (var i = 6; i >= 0; i--) {
      var t = Date.now() - i * 86400000, are = s.zile[zi(t)];
      zileR.appendChild(h("div", { class: "eu-zi" + (are ? " da" : "") }, h("div", { class: "hub" }, h("span", { text: are ? "👣" : "" })), numeZile[new Date(t - ZI_INCEPE_LA * 3600000).getDay()]));
    }
    var cifra = function (em, val, nume) { return h("div", { class: "eu-cifra" }, h("i", { text: em }), h("b", { text: String(val) }), h("span", { text: nume })); };
    ecran.appendChild(h("div", { class: "pagina eu", style: fundal() },
      h("h1", { text: "Jurnalul meu de scufundare" }),
      h("div", { class: "sub", text: adanc ? cuNume("{N}, cel mai adânc ai ajuns la ", "Cel mai adânc ai ajuns la ") + metri(adanc) + "." : cuNume("{N}, încă n-ai coborât. ", "Încă n-ai coborât. ") + "Prima lecție te așteaptă la începutul drumului." }),
      coloana,
      h("div", { class: "eu-cifre" }, cifra("⭐", s.stele, "stele"), cifra("🪙", s.puncte, "puncte"), cifra("🔥", zileLaRand(s.zile), "zile la rând"), cifra("📖", lectii.length, "lecții terminate")),
      h("h2", { class: "eu-t", text: "Ultimele 7 zile" }), zileR,
      h("h2", { class: "eu-t", text: "Medaliile mele" }),
      h("div", { class: "eu-medalii" }, ZONE.map(function (z) {
        var are = s.cele["proba-" + z.id];
        return h("div", { class: "eu-medalie" + (are ? " da" : "") },
          h("div", { class: "hub", style: DES.zone[z.id] ? "background:url(desene/" + DES.zone[z.id] + ") center/cover" : "" }, h("span", { text: are ? "🏅" : "?" })),
          h("small", { text: z.nume }));
      })),
      s.cele["proba-z6"] ? h("button", { class: "mare", style: "margin-top:18px", text: "🎓 Diploma mea", onclick: diploma }) : null,
      sectiuneIntrebari(),
      h("button", { class: "mare gri", style: "margin-top:22px", text: localStorage.getItem("bm-sunet") === "nu" ? "🔇 Sunet oprit" : "🔊 Sunet pornit",
        onclick: function (e) { var nu = localStorage.getItem("bm-sunet") !== "nu"; localStorage.setItem("bm-sunet", nu ? "nu" : "da");
          e.target.textContent = nu ? "🔇 Sunet oprit" : "🔊 Sunet pornit"; if (!nu) sunet("bun"); } }),
      localStorage.getItem("bm-cod") ? h("p", { class: "eu-cod", text: "Codul tău: " + localStorage.getItem("bm-cod") }) : null));
  }

  // ---------- recapitularea ----------
  // Întrebările din lecțiile făcute revin după 1, 3, 7, 16, 35 de zile, fără text pe ecran.
  // Un răspuns bun duce întrebarea la pasul următor; unul greșit o aduce înapoi mâine.
  var PAUZE = [1, 3, 7, 16, 35];
  function deRepetat(exceptLectia) {
    var rez = citeste(), prima = {}, istoric = {}, acum = Date.now(), lista = [];
    rez.forEach(function (r) {
      if (r.t.indexOf("r-") === 0) (istoric[r.t.slice(2)] = istoric[r.t.slice(2)] || []).push(r);
      else if (!prima[r.t] || r.d < prima[r.t]) prima[r.t] = r.d;
    });
    (window.CAIETE || []).forEach(function (c) {
      c.lectii.forEach(function (l) {
        if (!prima[l.id] || l.id === exceptLectia) return;
        l.bucati.forEach(function (b, i) {
          var id = l.id + "-" + (i + 1), h_ = (istoric[id] || []).sort(function (a, b2) { return a.d - b2.d; });
          var nivel = 0, ultima = prima[l.id];
          h_.forEach(function (r) { nivel = r.s >= 3 ? nivel + 1 : 0; ultima = r.d; });
          var scadenta = ultima + PAUZE[Math.min(nivel, PAUZE.length - 1)] * 86400000 - 6 * 3600000;
          if (acum >= scadenta) lista.push({ id: id, b: b, intarziere: acum - scadenta });
        });
      });
    });
    return lista.sort(function (a, b) { return b.intarziere - a.intarziere; }).slice(0, 3);
  }

  // ---------- filmulețele ----------
  function videoLectie(l) { return l.video || (window.VIDEO || {})[l.id] || null; }
  // filmul stă în pagină ca o copertă cu buton mare; la atingere se deschide pe tot ecranul (Cristian, 19 dec: „margini mari, nu se vede bine”)
  function filmulet(src, eticheta) {
    return h("button", { class: "video-coperta", "aria-label": "Pornește filmul", onclick: function () { ecranFilm(src); } },
      h("img", { src: src.replace(/\.mp4$/, ".jpg"), alt: "" }), h("span", { class: "play", text: "▶" }),
      h("span", { class: "video-et", text: eticheta || "Filmul" }));
  }
  function ecranFilm(src, laInchidere) {
    var v = h("video", { src: src, controls: "", playsinline: "", autoplay: "", poster: src.replace(/\.mp4$/, ".jpg") });
    var d = h("div", { class: "film-tot" }, v,
      h("button", { class: "film-x", "aria-label": "Închide filmul", text: "✕", onclick: function () { v.pause(); inchideF(); } }));
    var inchideF = function () { if (!d.parentNode) return; d.remove(); if (laInchidere) laInchidere(); };
    v.addEventListener("ended", inchideF);
    document.body.appendChild(d);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function filmCuriozitati(z) { return (window.VIDEO || {})["cur-" + z.id] || null; }
  function arataFilm(src) { ecranFilm(src); }

  // ---------- desenele care explică ----------
  function desen(v) {
    if (!v) return null;
    var d = h("div", { class: "desen" });
    if (v.tip === "imagine") {
      d.appendChild(h("div", { class: "d-mare", text: v.emoji }));
      d.appendChild(h("div", { class: "d-et", text: v.text }));
    } else if (v.tip === "numar") {
      var g = h("div", { class: "d-numar" });
      for (var i = 0; i < v.n; i++) g.appendChild(h("span", { text: v.emoji }));
      d.appendChild(g);
      d.appendChild(h("div", { class: "d-et", text: String(v.n) }));
    } else if (v.tip === "lant") {
      var r = h("div", { class: "d-lant" });
      v.pasi.forEach(function (p, i) {
        if (i) r.appendChild(h("div", { class: "d-sag", text: "➜" }));
        r.appendChild(h("div", { class: "d-pas" }, h("b", { text: p.emoji }), h("span", { text: p.nume })));
      });
      d.appendChild(r);
      d.appendChild(h("div", { class: "d-et", text: "Săgeata arată: e mâncat de" }));
    } else if (v.tip === "cantar") {
      // două cantități una lângă alta, la aceeași scară (ex. oxigen în aer și în apă)
      var mx = Math.max(v.stanga.cat, v.dreapta.cat);
      [v.stanga, v.dreapta].forEach(function (x) {
        d.appendChild(h("div", { class: "d-cant" }, h("b", { text: x.emoji }),
          h("div", { class: "d-cbar" }, h("i", { style: "width:" + Math.max(2, Math.round(100 * x.cat / mx)) + "%" })),
          h("span", { text: x.nume })));
      });
      if (v.text) d.appendChild(h("div", { class: "d-et", text: v.text }));
    } else if (v.tip === "marime") {
      // bare de înălțime: tu (1,30 m) lângă animal, la aceeași scară
      var max = Math.max(1.3, v.metri), px = 140;
      function bara(em, m, nume, cuSub) {
        var inalt = Math.max(4, Math.round(px * m / max));
        return h("div", { class: "d-col" }, h("div", { class: "d-em", text: em }),
          h("div", { class: "d-bara", style: "height:" + inalt + "px" }),
          h("b", { text: nume }), h("span", { text: (cuSub ? "sub " : "") + String(m).replace(".", ",") + " m" }));
      }
      d.appendChild(h("div", { class: "d-marime" }, bara("🧒", 1.3, "tu", false), bara(v.emoji, v.metri, v.nume, v.sub)));
    } else if (v.tip === "adancime") {
      var repere = [{ m: 30, t: "un bloc cu 10 etaje", e: "🏢" }, { m: 330, t: "Turnul Eiffel", e: "🗼" }, { m: 8849, t: "muntele Everest", e: "🏔️" }];
      var sus = repere.filter(function (x) { return x.m >= v.metri; })[0], top = sus ? sus.m : v.metri;
      var col = h("div", { class: "d-ad" }, h("div", { class: "d-apa" }));
      // etichetele prea apropiate se încalecă: rămâne cea mai importantă (adâncimea animalului, apoi suprafața)
      var semne = [{ m: v.metri, t: "🐟 aici: " + v.metri.toLocaleString("ro-RO") + " m", c: "aici" }, { m: 0, t: "suprafața apei" }];
      repere.forEach(function (x) { if (x.m <= top) semne.push({ m: x.m, t: x.e + " cât " + x.t + ": " + x.m.toLocaleString("ro-RO") + " m" }); });
      var puse = [];
      semne.forEach(function (x) {
        var y = 8 + 172 * x.m / top;
        if (puse.some(function (p) { return Math.abs(p - y) < 18; })) return;
        puse.push(y);
        col.appendChild(h("div", { class: "d-sem " + (x.c || ""), style: "top:" + y + "px" }, h("i"), h("span", { text: x.t })));
      });
      d.appendChild(col);
    }
    return d;
  }

  // ---------- lecția ----------
  var lec = document.getElementById("lec"), L = null;

  function porneste(o) {
    if (o.tip === "film") {
      // filmul se bifează când îl deschide, nu blochează drumul dacă nu-l vede până la capăt
      scrie({ t: o.id, s: 3, d: Date.now() });
      ecranFilm(o.src, function () { arata(); });
      return;
    }
    var pasi = [];
    if (o.tip === "proba") {
      var toate = [];
      caiet(o.zona.id).lectii.forEach(function (l) { l.bucati.forEach(function (b) { toate.push(b); }); });
      amesteca(toate).slice(0, 10).forEach(function (b) { pasi.push({ tip: "intrebare", b: b, proba: true }); });
    } else {
      deRepetat(o.lec.id).forEach(function (x) { pasi.push({ tip: "recap", b: x.b, qid: x.id }); });
      if (o.lec.ceCrezi) pasi.push({ tip: "ceCrezi" });
      o.lec.bucati.forEach(function (b) { pasi.push({ tip: "bucata", b: b }); });
      if (o.lec.joc) pasi.push({ tip: "joc" });
    }
    L = { o: o, pasi: pasi, i: 0, greseli: 0, inceput: Date.now(), fotoArata: false, recap: [] };
    // lecția se petrece în zona ei: fundalul e oceanul pictat al zonei, întunecat ca textul să se citească
    var fz = DES.zone[o.zona.id];
    lec.style.background = (fz ? "linear-gradient(rgba(3,22,42,.74),rgba(3,22,42,.9)),url(desene/" + fz + ") center/cover," : "") + "linear-gradient(" + o.zona.sus + "," + o.zona.jos + ")";
    lec.classList.add("deschis");
    pas();
  }

  function iesi() {
    var d = h("div", { class: "dialog" }, h("div", { class: "cutie" },
      h("h3", { text: "Ieși din lecție?" }),
      h("p", { text: "Dacă ieși acum, lecția nu se salvează și o iei de la început data viitoare." }),
      h("button", { class: "mare", text: "Rămân", onclick: function () { d.remove(); } }),
      h("button", { class: "mare gri", text: "Ies", onclick: function () { d.remove(); inchide(); } })));
    document.body.appendChild(d);
  }
  function inchide() { L = null; lec.classList.remove("deschis"); gol(lec); arata(); }

  // hubloul unei opriri: desenul lecției, sau emoji-ul ei, sau medalia la probă
  function hublou(o, cls) {
    var des = o.lec && DES.lectii[o.id];
    return h("div", { class: "hub " + cls }, des ? poza(des) : h("span", { text: o.tip === "proba" ? "🏅" : (o.lec && o.lec.emoji || "🐟") }));
  }
  function cadru(continut, jos) {
    gol(lec);
    var total = L.pasi.length + 1;
    lec.appendChild(h("div", { class: "lsus" },
      h("button", { class: "x", "aria-label": "Ieși", text: "✕", onclick: iesi }),
      h("div", { class: "bara" }, h("i", { style: "width:" + Math.round(100 * L.i / total) + "%" })),
      hublou(L.o, "hmic")));
    var corp = h("div", { class: "lcorp" }, continut);
    lec.appendChild(corp);
    var pic = h("div", { class: "lpic" }, jos || null);
    lec.appendChild(pic);
    return pic;
  }

  function variante(q, opts, ans, laRaspuns) {
    var ordine = amesteca(opts.map(function (_, i) { return i; })), butoane = [];
    var cutie = h("div", null);
    ordine.forEach(function (k) {
      var b = h("button", { class: "opt", text: opts[k] });
      b.addEventListener("click", function () {
        butoane.forEach(function (x) { x.b.disabled = true; if (x.k === ans) x.b.classList.add("bun"); });
        if (k !== ans) b.classList.add("gresit");
        sunet(k === ans ? "bun" : "gresit");
        laRaspuns(k === ans);
      });
      butoane.push({ b: b, k: k });
      cutie.appendChild(b);
    });
    return cutie;
  }

  function pas() {
    if (L.i >= L.pasi.length) return L.o.tip === "proba" ? finalProba() : foto();
    var p = L.pasi[L.i];
    if (p.tip === "ceCrezi") {
      var c = L.o.lec.ceCrezi, zona = h("div", null);
      var pic = cadru([hublou(L.o, "hmare"), h("div", { class: "eticheta centru", text: "Ce crezi?" }), h("h2", { class: "centru", text: L.o.lec.titlu }),
        h("div", { class: "intreb", text: c.q }),
        variante(c.q, c.opts, c.ans, function (bun) {
          zona.appendChild(h("div", { class: "raspuns", text: (bun ? cuNume("Ai ghicit, {N}! ", "Ai ghicit. ") : cuNume("Nu chiar, {N}. ", "Nu chiar. ")) + c.explic }));
          pic.appendChild(h("button", { class: "mare", text: "Mai departe", onclick: function () { L.i++; pas(); } }));
        }), zona]);
      return;
    }
    if (p.tip === "joc") return joc(L.o.lec.joc);
    if (p.tip === "incearca") return incearca(L.o.lec.incearca);
    if (p.tip === "bucata" && !p.citit) {
      // întâi citește (cu desenul), apoi întrebarea vine fără text: își amintește, nu caută în text
      var bb = p.b;
      cadru([h("div", { class: "eticheta", text: L.o.lec.titlu }),
        // filmul stă pe drum, înaintea lecției; aici rămâne desenul mare al lecției
        L.i === L.pasi.findIndex(function (x) { return x.tip === "bucata"; }) && (DES.mari || {})[L.o.id] ? poza(DES.mari[L.o.id], "tablou") : null,
        // căsuța doar cu emoji nu mai apare la lecțiile care au desen pictat; desenele care compară rămân
        bb.vizual && bb.vizual.tip === "imagine" && DES.lectii[L.o.id] ? null : desen(bb.vizual), h("div", { class: "text", text: bb.text })],
        h("button", { class: "mare", text: "Am citit, întreabă-mă", onclick: function () { p.citit = true; pas(); } }));
      return;
    }
    var b = p.b, cuText = false, mesaj = h("div", null);
    var titlu = p.tip === "recap" ? "Îți amintești?" : p.tip === "repeta" ? "Încă o dată" : p.proba ? "Proba · " + L.o.zona.nume : (L.o.lec.titlu);
    var pic2 = cadru([h("div", { class: "eticheta", text: titlu }),
      cuText && L.i === (L.o.lec.ceCrezi ? 1 : 0) && L.o.lec.video ? h("div", { class: "video" }, h("video", { src: L.o.lec.video, controls: "", playsinline: "" })) : null,
      cuText ? desen(b.vizual) : null,
      cuText ? h("div", { class: "text", text: b.text }) : null,
      h("div", { class: "intreb", text: b.q }),
      p.tip === "bucata" ? (function () {
        var t = h("div", { class: "text mic", style: "display:none", text: b.text });
        return h("div", null, h("button", { class: "recitire", text: "Mai citește o dată", onclick: function (e) {
          var ascuns = t.style.display === "none"; t.style.display = ascuns ? "block" : "none"; e.target.textContent = ascuns ? "Ascunde textul" : "Mai citește o dată";
        } }), t);
      })() : null,
      variante(b.q, b.opts, b.ans, function (bun) {
        if (p.tip === "recap") {
          L.recap.push({ t: "r-" + p.qid, s: bun ? 3 : 1, d: Date.now() });
          if (bun) { mesaj.appendChild(h("div", { class: "raspuns", text: cuNume("Bravo, {N}, ai ținut minte!", "Bravo, ai ținut minte.") })); setTimeout(function () { if (L) { L.i++; pas(); } }, pauza(1300)); }
          else {
            mesaj.appendChild(h("div", { class: "raspuns", text: "Îți amintești acum? „" + b.dovada + "”" }));
            pic2.appendChild(h("button", { class: "mare", text: "Mai departe", onclick: function () { L.i++; pas(); } }));
          }
          return;
        }
        if (bun) {
          L.bune = (L.bune || 0) + 1;
          mesaj.appendChild(h("div", { class: "raspuns", text: L.bune % 3 === 1 ? cuNume("Corect, {N}!", "Corect.") : ["Corect.", "Exact.", "Așa e."][L.bune % 3] }));
          setTimeout(function () { if (L) { L.i++; pas(); } }, pauza(1300));
        } else {
          if (p.tip !== "repeta") { L.greseli++; if (!p.proba) L.pasi.push({ tip: "repeta", b: b }); }
          if (p.proba) L.greseliProba = (L.greseliProba || 0) + 1;
          mesaj.appendChild(h("div", { class: "raspuns", text: (p.tip === "bucata" ? cuNume("Nu-i nimic, {N}. ", "") : "") + (p.tip === "bucata" ? "Răspunsul bun e cel verde. În text scria: „" + b.dovada + "”. Te mai întreb o dată la sfârșit." : "Răspunsul bun e cel verde.") }));
          pic2.appendChild(h("button", { class: "mare", text: "Mai departe", onclick: function () { L.i++; pas(); } }));
        }
      }), mesaj]);
  }

  // ---------- jocurile ----------
  // ordine / lant: atinge pe rând, în ordinea bună. sortare: fiecare lucru în cutia lui.
  // O greșeală în joc contează o singură dată la stele, oricâte atingeri greșite ar fi.
  function joc(j) {
    var gresitAici = false, gata = function () {
      if (gresitAici) L.greseli++;
      setTimeout(function () { if (L) { L.i++; pas(); } }, pauza(1400));
    };
    var cap = [h("div", { class: "eticheta", text: "Joc" }), h("h2", { text: j.cerinta })];
    if (j.tip === "ordine" || j.tip === "lant") {
      var bune = j.elemente, k = 0, rand = h("div", { class: "j-rand" + (j.tip === "lant" ? " lant" : "") }), mesaj = h("div", null);
      var butoane = h("div", { class: "j-optiuni" });
      amesteca(bune.map(function (_, i) { return i; })).forEach(function (i) {
        var e = bune[i], b = h("button", { class: "j-el" }, h("b", { text: e.emoji || "" }), h("span", { text: e.nume }));
        b.addEventListener("click", function () {
          if (b.disabled) return;
          if (i === k) {
            b.disabled = true; b.classList.add("pus"); sunet("pop");
            if (k && j.tip === "lant") rand.appendChild(h("div", { class: "d-sag", text: "➜" }));
            rand.appendChild(h("div", { class: "j-pus" }, h("b", { text: e.emoji || "" }), h("span", { text: (j.tip === "ordine" ? (k + 1) + ". " : "") + e.nume })));
            k++;
            if (k === bune.length) { sunet("bun"); mesaj.appendChild(h("div", { class: "raspuns", text: j.bravo || "Gata, ai pus totul în ordine." })); gata(); }
          } else {
            gresitAici = true; b.classList.add("gresit"); sunet("gresit");
            setTimeout(function () { b.classList.remove("gresit"); }, 600);
          }
        });
        butoane.appendChild(b);
      });
      cadru(cap.concat([rand, butoane, mesaj]));
      return;
    }
    if (j.tip === "sortare") {
      var lista = amesteca(j.elemente), n = 0, zona = h("div", { class: "j-sortare" }), stare_ = h("div", { class: "j-cate" });
      function urmatorul() {
        gol(zona);
        if (n >= lista.length) { zona.appendChild(h("div", { class: "raspuns", text: j.bravo || "Gata, totul e la locul lui." })); gata(); return; }
        var e = lista[n];
        stare_.textContent = (n + 1) + " din " + lista.length;
        zona.appendChild(h("div", { class: "j-carte" }, h("b", { text: e.emoji || "" }), h("span", { text: e.nume })));
        var cutii = h("div", { class: "j-cutii" });
        j.cutii.forEach(function (c, ci) {
          var b = h("button", { class: "j-cutie", text: c });
          b.addEventListener("click", function () {
            [].forEach.call(cutii.children, function (x) { x.disabled = true; });
            if (ci === e.cutie) { b.classList.add("bun"); sunet("bun"); n++; setTimeout(urmatorul, pauza(700)); }
            else {
              gresitAici = true; b.classList.add("gresit"); sunet("gresit"); cutii.children[e.cutie].classList.add("bun");
              zona.appendChild(h("button", { class: "mare", style: "margin-top:12px", text: "Mai departe", onclick: function () { n++; urmatorul(); } }));
            }
          });
          cutii.appendChild(b);
        });
        zona.appendChild(cutii);
      }
      cadru(cap.concat([stare_, zona]));
      urmatorul();
    }
  }

  // ---------- Încearcă și tu ----------
  // un lucru mic de făcut acasă, cu ce are la îndemână; nu se notează, doar se ține minte că l-a făcut
  function incearca(x) {
    var jos = h("div", null), rez = h("div", null);
    var pasiL = h("ol", { class: "inc-pasi" }); x.pasi.forEach(function (t) { pasiL.appendChild(h("li", { text: t })); });
    var pic = cadru([h("div", { class: "eticheta", text: "Încearcă și tu" }), h("h2", { text: (x.emoji ? x.emoji + " " : "") + x.titlu }),
      x.aiNevoie && x.aiNevoie.length ? h("div", { class: "inc-nevoie", text: "Ai nevoie de: " + x.aiNevoie.join(", ") + "." }) : null,
      x.cuAdult ? h("div", { class: "inc-adult", text: "Fă asta cu un adult lângă tine." }) : null,
      pasiL, rez], jos);
    jos.appendChild(h("button", { class: "mare", text: "Am încercat", onclick: function () {
      L.recap.push({ t: "i-" + L.o.lec.id, s: 3, d: Date.now() });
      gol(jos); rez.appendChild(h("div", { class: "raspuns", text: x.ceObservi }));
      jos.appendChild(h("button", { class: "mare", text: "Mai departe", onclick: function () { L.i++; pas(); } }));
    } }));
    jos.appendChild(h("button", { class: "mare gri", style: "margin-top:10px", text: "Altă dată", onclick: function () { L.i++; pas(); } }));
  }

  // fotografia o face Ana: vede animalul prin vizor, apasă pe aparat, blitz și declanșator, apoi fișa intră în catalog
  function foto() {
    var f = L.o.lec.foto || [];
    if (!f.length || L.fotoArata) return final();
    L.fotoArata = true;
    var facute = 0, jos = h("div", null);
    var gata = h("button", { class: "mare", text: "Mai departe", onclick: final, style: "display:none" });
    var carduri = f.map(function (p) {
      var des = DES.animale[p.nume];
      var vizor = h("div", { class: "vizor" }, des ? poza(des) : h("div", { class: "em", text: p.emoji }), h("i", { class: "colt c1" }), h("i", { class: "colt c2" }), h("i", { class: "colt c3" }), h("i", { class: "colt c4" }));
      var loc = h("div", { class: "foto-loc" }, vizor);
      var btn = h("button", { class: "aparat", "aria-label": "Fotografiază", onclick: function () {
        btn.disabled = true; sunet("foto");
        var bl = h("div", { class: "blitz" }); document.body.appendChild(bl); setTimeout(function () { bl.remove(); }, 450);
        setTimeout(function () {
          gol(loc);
          loc.appendChild(h("div", { class: "foto" + (des ? " cupoza" : "") }, des ? poza(des, "em-poza") : h("div", { class: "em", text: p.emoji }),
            h("div", null, h("b", { text: p.nume }), h("small", { text: "📷 " + metri(p.adancime) }), h("p", { text: p.fapt }))));
          if (++facute === f.length) { gata.style.display = ""; sunet("bun"); }
        }, 260);
      } }, "📷");
      loc.appendChild(btn);
      return loc;
    });
    cadru([h("div", { class: "eticheta", text: cuNume("{N}, ai găsit " + (f.length > 1 ? "animale noi" : "un animal nou") + ". Fotografiază-" + (f.length > 1 ? "le" : "l") + "!", "Ai găsit " + (f.length > 1 ? "animale noi" : "un animal nou") + ". Fotografiază-" + (f.length > 1 ? "le" : "l") + "!") }), carduri], h("div", null, gata));
  }

  function stelePentru(greseli) { return greseli === 0 ? 3 : greseli === 1 ? 2 : 1; }

  function final() {
    var s = stelePentru(L.greseli), inainte = stare().cele[L.o.id] || 0;
    scrie(L.recap.concat([{ t: L.o.id, s: s, d: Date.now() }]));
    var castig = Math.max(0, s - inainte) * 10;
    ecranFinal(s, s === 3 ? "Fără nicio greșeală." : s === 2 ? "O singură greșeală." : "Lecție terminată.",
      castig ? "+" + castig + " puncte" : "Ai refăcut lecția.");
  }
  function finalProba() {
    var gres = L.greseliProba || 0, bune = 10 - gres;
    if (bune >= 8) {
      var s = bune === 10 ? 3 : bune === 9 ? 2 : 1;
      scrie({ t: L.o.id, s: s, d: Date.now() });
      var ultima = L.o.zona.id === "z6", fc = filmCuriozitati(L.o.zona), zonaP = L.o.zona;
      ecranFinal(s, bune + " din 10. Ai trecut proba caietului.", ultima ? "Ai terminat toată coborârea. Te așteaptă diploma." : "Medalie pentru " + L.o.zona.nume);
      if (ultima) lec.querySelector(".lpic").appendChild(h("button", { class: "mare gri", style: "margin-top:10px", text: "Vezi diploma", onclick: function () { inchide(); diploma(); } }));
    } else {
      cadru([h("div", { class: "final" }, h("div", { style: "font-size:60px", text: "🤿" }),
        h("h2", { text: bune + " din 10" }), h("p", { text: cuNume("{N}, ca să treci, îți trebuie 8.", "Ca să treci, îți trebuie 8.") + " Mai citește lecțiile din caiet și încearcă din nou." }))],
        h("button", { class: "mare", text: "Înapoi pe drum", onclick: inchide }));
    }
  }
  // ---------- diploma ----------
  // apare după proba ultimului caiet; numele îl scrie ea și rămâne doar în telefon (nu pleacă pe server)
  // diploma: o pagină A4 pe orizontală, aceeași pe ecran și la tipar (Cristian, 20 dec 2026: „arată foarte urât pe A4”)
  // în stânga, oceanul cu cele cinci etaje din prima lecție și drumul ei cu medaliile zonelor; în dreapta, foaia diplomei
  function diploma() {
    var s = stare(), lista = opriri();
    var f = toateFoto().filter(function (x) { return s.cele[x.lec.id]; }).length;
    var lectii = lista.filter(function (o) { return o.tip === "lectie" && s.cele[o.id]; }).length;
    var filme = lista.filter(function (o) { return o.tip === "film"; }).filter(function (o) { return trecute(lista, s.cele)[o.id]; }).length;
    var nume = localStorage.getItem("bm-nume") || prenume() || "";
    var numeAfis = h("div", { class: "a4-nume", text: nume || " " });
    var camp = h("input", { class: "dip-camp", placeholder: "Scrie-ți numele", value: nume });
    camp.addEventListener("input", function () { localStorage.setItem("bm-nume", camp.value.trim()); numeAfis.textContent = camp.value.trim() || " "; });
    var medalii = ZONE.map(function (z, k) {
      var are = s.cele["proba-" + z.id];
      return h("div", { class: "a4-med" + (are ? "" : " gol") + (k === 5 ? " sus" : ""), style: k < 5 ? "top:" + [24, 41, 58, 73, 86][k] + "%" : "" },
        h("i", { style: DES.zone[z.id] ? "background-image:url(desene/" + DES.zone[z.id] + ")" : "" }), h("span", { text: z.nume }));
    });
    var cifra = function (n, t) { return h("div", null, h("b", { text: String(n) }), h("span", { text: t })); };
    var pagina = h("div", { class: "a4" },
      h("div", { class: "a4-ocean" }, h("img", { src: "diploma/coloana.jpg", alt: "" }), h("div", { class: "a4-drum" }), medalii),
      h("div", { class: "a4-foaie" },
        h("div", { class: "a4-sus", text: "SmartyKids · Coborârea în ocean" }),
        h("div", { class: "a4-titlu" }, "Diplomă de", h("br"), "exploratoare a oceanului"),
        h("div", { class: "a4-mic", text: "pentru" }), numeAfis,
        h("p", { class: "a4-text", text: "pentru că a coborât de la suprafață până în cea mai adâncă groapă a oceanului, la aproape 11.000 de metri, și s-a întors la suprafață." }),
        h("div", { class: "a4-cifre" }, cifra(lectii, "lecții"), cifra(f, "animale în catalog"), cifra(filme, "filme"), cifra(s.stele, "stele")),
        // câteva dintre animalele găsite de ea, în hublouri mici
        h("div", { class: "a4-animale" }, (function () {
          // întâi animalele cu desene luminoase (se văd bine tipărite), apoi celelalte găsite
          var prefer = ["Afalin", "Căluț de mare", "Caracatiță", "Meduza-cască", "Polip de coral", "Calmarul colosal", "Caracatița Dumbo", "Castravete-porc", "Broasca țestoasă verde", "Pisica de mare"];
          var g = toateFoto().filter(function (x) { return s.cele[x.lec.id] && DES.animale[x.p.nume]; });
          return g.slice().sort(function (a, b) { var i = prefer.indexOf(a.p.nume), j = prefer.indexOf(b.p.nume); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }).slice(0, 8);
        })().map(function (x) { return h("div", null, h("i", { style: "background-image:url(desene/" + DES.animale[x.p.nume] + ")" }), h("span", { text: x.p.nume })); })),
        h("div", { class: "a4-jos" },
          h("div", null, h("b", { text: new Date().toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" }) }), h("span", { text: "data" })),
          h("div", null, h("b", { text: " " }), h("span", { text: "semnătura" })))));
    var scala = h("div", { class: "a4-scala" }, pagina);
    var d = h("div", { class: "dialog dip-fundal", onclick: function (e) { if (e.target === d) d.remove(); } },
      h("div", { class: "dip" }, scala,
        h("div", { class: "dip-unelte" }, camp,
          h("button", { class: "mare", text: "🖨️ Tipărește", onclick: function () { document.body.classList.add("tiparesc"); window.print(); setTimeout(function () { document.body.classList.remove("tiparesc"); }, 500); } }),
          h("button", { class: "mare gri", style: "margin-top:8px", text: "Închide", onclick: function () { d.remove(); } }))));
    document.body.appendChild(d);
    // pagina A4 se micșorează ca să încapă pe ecran (297 mm ≈ 1123 px)
    var potriveste = function () { var w = scala.clientWidth; pagina.style.transform = "scale(" + (w / 1123) + ")"; scala.style.height = (794 * w / 1123) + "px"; };
    potriveste(); window.addEventListener("resize", potriveste);
  }

  function ecranFinal(s, rand1, rand2) {
    var st = h("div", { class: "stelemari" });
    for (var i = 0; i < 3; i++) st.appendChild(h("span", { class: i < s ? "" : "stinsa", style: "animation-delay:" + (0.25 + i * 0.3) + "s", text: "⭐" }));
    sunet("gata"); for (var k = 0; k < s; k++) setTimeout(function () { sunet("stea"); }, 450 + k * 300);
    cadru([h("div", { class: "final" }, hublou(L.o, "hmare"), h("h2", { text: cuNume("Bravo, {N}!", "Bravo!") }), st, h("p", { text: rand1 }), h("p", { style: "opacity:.85", text: rand2 }))],
      h("button", { class: "mare", text: "Înapoi pe drum", onclick: inchide }));
    confetti();
  }
  function confetti() {
    var c = ["#ffd24a", "#ff6a4d", "#3fd0d4", "#7dffb7", "#fff"];
    for (var i = 0; i < 60; i++) {
      var e = h("div", { class: "confetti", style: "left:" + Math.random() * 100 + "vw;background:" + c[i % c.length] + ";animation-delay:" + Math.random() * 0.6 + "s;animation-duration:" + (1.8 + Math.random() * 1.4) + "s" });
      document.body.appendChild(e);
      setTimeout(function (x) { return function () { x.remove(); }; }(e), 3600);
    }
  }

  window.addEventListener("resize", function () { if (tab === "drum" && !L) arata(); });

  // ---------- poarta: pagina merge doar cu un cod dat de noi (Cristian, 19 dec 2026) ----------
  // Codul se verifică o dată pe server (api.php); apoi rămâne în telefon și merge și fără internet.
  // Pe calculatorul de lucru (localhost) poarta nu apare, ca testele să meargă fără server.
  function poarta(mesaj) {
    var vechi = document.getElementById("poarta"); if (vechi) vechi.remove();
    var camp = h("input", { class: "poarta-cod", maxlength: "6", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", placeholder: "••••••", value: localStorage.getItem("bm-cod") || "" });
    var msg = h("p", { class: "poarta-msg", text: mesaj || "" });
    var btn = h("button", { class: "mare", text: "Intră" });
    var d = h("div", { id: "poarta", style: DES.zone.z1 ? "background-image:linear-gradient(rgba(3,22,42,.35),rgba(3,22,42,.85)),url(desene/" + DES.zone.z1 + ")" : "" },
      h("div", { class: "poarta-foaie" },
        h("h1", { text: "Coborârea în ocean" }),
        h("p", { text: "Scrie codul tău de 6 litere și cifre. L-ai primit de la SmartyKids." }),
        camp, msg, btn));
    var incearca = function () {
      var cod = camp.value.trim().toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(cod)) { msg.textContent = "Codul are 6 litere și cifre."; return; }
      btn.disabled = true; msg.textContent = "Verific...";
      fetch("api.php", { headers: { "X-Cod": cod }, cache: "no-store" }).then(function (r) {
        btn.disabled = false;
        if (r.ok) {
          r.json().then(function (j) { if (j.nume) { localStorage.setItem("bm-prenume", j.nume); if (!localStorage.getItem("bm-nume")) localStorage.setItem("bm-nume", j.nume); } })
            .catch(function () {}).then(function () { localStorage.setItem("bm-cod", cod); localStorage.setItem("bm-cod-ok", "1"); d.remove(); arata(); sincronizeaza(); introducere(); });
          return;
        }
        msg.textContent = r.status === 429 ? "Prea multe încercări. Mai încearcă peste 15 minute." : "Codul nu e bun. Mai uită-te o dată la el sau cere-l de la profesoara ta.";
      }).catch(function () { btn.disabled = false; msg.textContent = "Nu e internet acum. Mai încearcă puțin mai târziu."; });
    };
    btn.addEventListener("click", incearca);
    camp.addEventListener("keydown", function (e) { if (e.key === "Enter") incearca(); });
    document.body.appendChild(d);
    if (localStorage.getItem("bm-cod") && !mesaj) incearca();
  }
  // introducerea: trei ecrane, doar la prima intrare pe acest telefon (bm-intro)
  function introducere() {
    if (localStorage.getItem("bm-intro") || RAPID) return;
    var pasi = [
      { img: DES.zone.z1, t: cuNume("Bun venit în submarin, {N}!", "Bun venit în submarin!"), p: "Coborâm împreună prin ocean, de la suprafață până la aproape 11.000 de metri. Pe drum sunt cinci zone, fiecare mai întunecată decât cea de dinainte." },
      { img: DES.lectii["z1-05"] ? "l-z1-05.webp" : DES.zone.z2, t: "Fiecare lecție te duce mai adânc", p: "Citești puțin, răspunzi la întrebări și te joci. Pentru fiecare lecție fără greșeală primești trei stele. Pe parcurs ai și filmulețe." },
      { img: DES.animale["Afalin"] || DES.zone.z3, t: "Animalele ajung în catalog", p: "Fotografiezi animalele pe care le găsești, iar ele ajung în catalogul tău. Acolo poți revedea și filmulețele." }
    ], k = 0;
    var img = h("div", { class: "intro-img" }), tit = h("h2"), txt = h("p"), puncte = h("div", { class: "intro-puncte" });
    var btn = h("button", { class: "mare" });
    var d = h("div", { id: "intro" }, h("div", { class: "intro-foaie" }, img, puncte, tit, txt, btn));
    var arataPas = function () {
      var x = pasi[k]; img.style.backgroundImage = x.img ? "url(desene/" + x.img + ")" : ""; tit.textContent = x.t; txt.textContent = x.p;
      gol(puncte); pasi.forEach(function (_, i) { puncte.appendChild(h("i", { class: i === k ? "on" : "" })); });
      btn.textContent = k < pasi.length - 1 ? "Mai departe" : "Să coborâm!";
    };
    btn.addEventListener("click", function () { if (k < pasi.length - 1) { k++; arataPas(); } else { localStorage.setItem("bm-intro", "1"); d.remove(); } });
    arataPas(); document.body.appendChild(d);
  }
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === "file:";
  if (LOCAL || localStorage.getItem("bm-cod-ok") === "1") { arata(); sincronizeaza(); introducere(); }
  else poarta();
})();
