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
  function gol(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function amesteca(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function metri(m) { return m.toLocaleString("ro-RO") + " m"; }
  function zi(ts) { var d = new Date(ts - ZI_INCEPE_LA * 3600 * 1000); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  // ---------- rânduri ----------
  function citeste() { try { return JSON.parse(localStorage.getItem(CHEIE)) || []; } catch (e) { return []; } }
  function scrie(r) { var t = citeste().concat(r); localStorage.setItem(CHEIE, JSON.stringify(t)); sincronizeaza(); }

  // ---------- codul copilului și salvarea pe server ----------
  // Linkul copilului are ?cod=XXXXXX. Codul se ține în telefon, iar adresa se curăță.
  // Rândurile din telefon și de pe server se unesc; nimic nu se șterge.
  (function () {
    var m = location.search.match(/[?&]cod=([A-Za-z0-9]{6})/);
    if (m) {
      localStorage.setItem("bm-cod", m[1].toUpperCase());
      history.replaceState(null, "", location.pathname);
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
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (srv) {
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
    var stele = 0; for (var k in cele) stele += cele[k];
    // puncte: stelele cele mai bune x 10, +50 pe probă, +5 pe zi cu lecție
    var zile = {}; rez.forEach(function (r) { zile[zi(r.d)] = true; });
    var puncte = 0; for (var t in cele) puncte += cele[t] * 10 + (t.indexOf("proba-") === 0 ? 50 : 0);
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
      for (var i = 0; i < LECTII_PE_ZONA; i++) {
        var l = lectii[i];
        lista.push(l ? { tip: "lectie", zona: z, lec: l, id: l.id, i: i } : { tip: "curand", zona: z, id: z.id + "-c" + i, i: i });
      }
      lista.push({ tip: "proba", zona: z, id: "proba-" + z.id, i: LECTII_PE_ZONA, gata: !!c && lectii.length >= LECTII_PE_ZONA });
    });
    return lista;
  }
  function urmatoarea(lista, cele) {
    for (var i = 0; i < lista.length; i++) {
      var o = lista[i];
      if (o.tip === "curand") return null;
      if (o.tip === "proba" && !o.gata) return null;
      if (!cele[o.id]) return o;
    }
    return null;
  }

  // ---------- ecrane ----------
  var ecran = document.getElementById("ecran"), tab = sessionStorage.getItem("bm-tab") || "drum";
  document.querySelectorAll("#menu button").forEach(function (b) {
    b.addEventListener("click", function () { tab = b.dataset.tab; sessionStorage.setItem("bm-tab", tab); arata(); });
  });
  function arata() {
    document.querySelectorAll("#menu button").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === tab); });
    gol(ecran); ecran.scrollTop = 0;
    if (tab === "catalog") catalog(); else if (tab === "eu") eu(); else drum();
  }

  var XS = [0.42, 0.66, 0.46, 0.7, 0.5, 0.36, 0.62, 0.44, 0.68, 0.48, 0.55];
  function drum() {
    var s = stare(), lista = opriri(), azi = urmatoarea(lista, s.cele), latime = ecran.clientWidth || 360;
    var zonaAzi = azi ? azi.zona : ZONE[0];
    ecran.appendChild(h("div", { class: "sus" },
      h("span", { class: "pill", text: (azi ? zonaAzi.nume : "Drumul") }),
      h("span", { class: "pill", text: "⭐ " + s.stele + "   👣 " + zileLaRand(s.zile) })));
    var d = h("div", { class: "drum" }), tinta = null;
    ZONE.forEach(function (z, zi_) {
      var inaltime = CAP + (LECTII_PE_ZONA + 1) * PAS + 30;
      var fundal = DES.zone[z.id] ? "linear-gradient(" + z.sus + " 0," + z.sus + "00 9%," + z.jos + "00 88%," + z.jos + " 100%),linear-gradient(rgba(0,18,40,.22),rgba(0,18,40,.22)),url(desene/" + DES.zone[z.id] + ") center/cover," : "";
      var b = h("div", { class: "banda", style: "height:" + inaltime + "px;background:" + fundal + "linear-gradient(" + z.sus + "," + z.jos + ")" });
      var rigla = h("div", { class: "rigla" });
      if (z.de !== null) {
        rigla.appendChild(h("span", { style: "top:58px", text: metri(z.de) }));
        rigla.appendChild(h("span", { style: "top:" + (inaltime - 24) + "px", text: metri(z.pana) }));
      } else rigla.appendChild(h("span", { style: "top:58px", text: "↑" }));
      b.appendChild(rigla);
      b.appendChild(h("div", { class: "cap" }, "Caietul " + (zi_ + 1) + " · " + z.nume,
        h("small", { text: z.de !== null ? "de la " + metri(z.de) + " la " + metri(z.pana) : "oamenii și oceanul" })));
      if (zi_ >= 2 && zi_ <= 4) for (var g = 0; g < 7; g++) b.appendChild(h("div", { class: "lumina", style: "top:" + (CAP + Math.random() * (inaltime - CAP)) + "px;left:" + (60 + Math.random() * (latime - 80)) + "px" }));
      lista.filter(function (o) { return o.zona === z; }).forEach(function (o) {
        var top = CAP + o.i * PAS, left = Math.round(XS[o.i] * latime);
        var facut = s.cele[o.id], eAzi = azi && azi.id === o.id;
        var deschis = facut || eAzi;
        var cls = "st" + (o.tip === "proba" ? " proba" : "") + (facut ? " facut" : eAzi ? " azi" : " lacat");
        var des = o.lec && DES.lectii[o.id];
        var semn = o.tip === "proba" ? h("span", { class: "em", text: deschis ? "🏅" : "🔒" })
          : des ? [poza(des), deschis ? null : h("span", { class: "semn", text: "?" })]
          : h("span", { class: "em", text: deschis ? (o.lec && o.lec.emoji || "🐟") : "?" });
        cls += des ? " cupoza" : "";
        var btn = h("button", { class: cls, style: "top:" + top + "px;left:" + left + "px;" + (deschis && !des ? "background:" + z.stea : ""), "aria-label": o.tip === "proba" ? "Proba caietului" : (o.lec ? o.lec.titlu : "Lecție în curând") }, semn,
          facut ? h("span", { class: "stele", text: "⭐".repeat(facut) }) : null);
        if (deschis) btn.addEventListener("click", function () { porneste(o); });
        b.appendChild(btn);
        if (!azi && o.tip === "curand" && tinta === null) {
          tinta = top + zi_ * inaltime;
          b.appendChild(h("div", { class: "balon", style: "top:" + (top - 4) + "px;left:" + (left > latime / 2 ? Math.max(8, left - 240) : Math.min(latime - 196, left + 58)) + "px" },
            "Ai terminat tot ce e gata. Caietul " + (zi_ + 1) + " vine în curând."));
        }
        if (eAzi) {
          tinta = top + zi_ * inaltime;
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
      var sus = CAP + LECTII_PE_ZONA * PAS;
      ultima.appendChild(h("div", { class: "balon", style: "top:" + (sus - 10) + "px;left:" + Math.max(8, Math.round(XS[LECTII_PE_ZONA] * latime) - 240) + "px" },
        "Ai terminat toată coborârea, de la suprafață până în groapă și înapoi.",
        h("button", { text: "🎓 Diploma ta", onclick: diploma })));
      tinta = sus + (ZONE.length - 1) * (CAP + (LECTII_PE_ZONA + 1) * PAS + 30);
    }
    if (tinta !== null) setTimeout(function () { ecran.scrollTop = Math.max(0, tinta - 200); }, 30);
  }

  function toateFoto() {
    var f = [];
    (window.CAIETE || []).forEach(function (c) { c.lectii.forEach(function (l) { (l.foto || []).forEach(function (p) { f.push({ p: p, lec: l }); }); }); });
    return f;
  }
  function catalog() {
    var s = stare(), f = toateFoto(), gasite = f.filter(function (x) { return s.cele[x.lec.id]; });
    var p = h("div", { class: "pagina" }, h("h1", { text: "Catalogul meu" }),
      h("div", { class: "sub", text: gasite.length + " animale fotografiate din " + f.length }),
      h("div", { class: "cat-bara" }, h("i", { style: "width:" + Math.round(100 * gasite.length / Math.max(1, f.length)) + "%" })));
    var g = h("div", { class: "grila" });
    f.forEach(function (x) {
      var des = DES.animale[x.p.nume], r = (x.p.nume.length % 5 - 2) * 0.6;
      var chip = des ? poza(des, "chip") : h("span", { class: "chip em", text: x.p.emoji });
      if (s.cele[x.lec.id]) g.appendChild(h("button", { class: "fisa", style: "transform:rotate(" + r + "deg)", onclick: function () { fisa(x.p); } }, chip,
        h("b", { text: x.p.nume }), h("small", { text: "📷 " + metri(x.p.adancime) })));
      else g.appendChild(h("div", { class: "fisa lipsa", style: "transform:rotate(" + r + "deg)" }, chip, h("span", { class: "semn", text: "?" }),
        h("b", { text: "???" }), h("small", { text: x.lec.id.charAt(1) ? ZONE[+x.lec.id.charAt(1) - 1].nume : "" })));
    });
    if (!f.length) p.appendChild(h("div", { class: "sub", text: "Primele fotografii le faci în lecțiile cu animale." }));
    p.appendChild(g); ecran.appendChild(p);
  }
  function fisa(p) {
    var d = h("div", { class: "dialog", onclick: function (e) { if (e.target === d) d.remove(); } },
      h("div", { class: "cutie" },
        DES.animale[p.nume] ? poza(DES.animale[p.nume], "fisa-mare") : h("div", { style: "font-size:64px;text-align:center", text: p.emoji }),
        h("h3", { text: p.nume }), h("p", { text: "Fotografiat la " + metri(p.adancime) + ". " + p.fapt }),
        h("button", { class: "mare", text: "Închide", onclick: function () { d.remove(); } })));
    document.body.appendChild(d);
  }
  function eu() {
    var s = stare(), lista = opriri(), lectii = lista.filter(function (o) { return o.tip === "lectie" && s.cele[o.id]; });
    var adanc = 0; lectii.forEach(function (o) { if (o.lec.adancime > adanc) adanc = o.lec.adancime; });
    var pasi = h("div", { class: "pasi" });
    var numeZile = ["D", "L", "Ma", "Mi", "J", "V", "S"];
    for (var i = 6; i >= 0; i--) {
      var t = Date.now() - i * 86400000, are = s.zile[zi(t)];
      pasi.appendChild(h("div", { class: are ? "" : "gol" }, h("b", { text: "👣" }), numeZile[new Date(t - ZI_INCEPE_LA * 3600000).getDay()]));
    }
    ecran.appendChild(h("div", { class: "pagina" }, h("h1", { text: "Jurnalul meu de scufundare" }),
      h("div", { class: "sub", text: "Cel mai adânc ai ajuns la " + metri(adanc) + "." }),
      h("div", { class: "cifre" },
        h("div", { class: "cifra" }, h("b", { text: "⭐ " + s.stele }), h("span", { text: "stele" })),
        h("div", { class: "cifra" }, h("b", { text: String(s.puncte) }), h("span", { text: "puncte" })),
        h("div", { class: "cifra" }, h("b", { text: String(zileLaRand(s.zile)) }), h("span", { text: "zile la rând" })),
        h("div", { class: "cifra" }, h("b", { text: String(lectii.length) }), h("span", { text: "lecții terminate" }))),
      h("div", { class: "sub", text: "Ultimele 7 zile" }), pasi,
      (function () {
        var filme = ZONE.filter(function (z) { return s.cele["proba-" + z.id] && filmCuriozitati(z); });
        if (!filme.length) return null;
        return h("div", null, h("div", { class: "sub", style: "margin-top:18px", text: "Filmele mele bonus" }),
          filme.map(function (z) { return h("button", { class: "mare gri", style: "margin-bottom:8px", text: "🎬 Curiozități din " + z.nume, onclick: function () { arataFilm(filmCuriozitati(z), "Curiozități din " + z.nume); } }); }));
      })(),
      s.cele["proba-z6"] ? h("button", { class: "mare", style: "margin-top:18px", text: "🎓 Diploma mea", onclick: diploma }) : null));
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
  function filmulet(src, eticheta) {
    return h("div", { class: "video" }, h("video", { src: src, controls: "", playsinline: "", preload: "metadata", poster: src.replace(/\.mp4$/, ".jpg") }),
      eticheta ? h("div", { class: "video-et", text: "▶ " + eticheta }) : null);
  }
  function filmCuriozitati(z) { return (window.VIDEO || {})["cur-" + z.id] || null; }
  function arataFilm(src, titlu) {
    var d = h("div", { class: "dialog dip-fundal", onclick: function (e) { if (e.target === d) d.remove(); } },
      h("div", { class: "dip" }, h("div", { class: "dip-unelte" }, h("h3", { style: "margin-bottom:8px", text: titlu }), filmulet(src),
        h("button", { class: "mare gri", text: "Închide", onclick: function () { d.remove(); } }))));
    document.body.appendChild(d);
  }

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
      if (o.lec.incearca) pasi.push({ tip: "incearca" });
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
          zona.appendChild(h("div", { class: "raspuns", text: (bun ? "Ai ghicit. " : "Nu chiar. ") + c.explic }));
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
        L.i === L.pasi.findIndex(function (x) { return x.tip === "bucata"; }) ? (videoLectie(L.o.lec) ? filmulet(videoLectie(L.o.lec), "Filmul lecției")
          : (DES.mari || {})[L.o.id] ? poza(DES.mari[L.o.id], "tablou") : null) : null,
        desen(bb.vizual), h("div", { class: "text", text: bb.text })],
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
          if (bun) { mesaj.appendChild(h("div", { class: "raspuns", text: "Bravo, ai ținut minte." })); setTimeout(function () { if (L) { L.i++; pas(); } }, 1300); }
          else {
            mesaj.appendChild(h("div", { class: "raspuns", text: "Îți amintești acum? „" + b.dovada + "”" }));
            pic2.appendChild(h("button", { class: "mare", text: "Mai departe", onclick: function () { L.i++; pas(); } }));
          }
          return;
        }
        if (bun) {
          mesaj.appendChild(h("div", { class: "raspuns", text: "Corect." }));
          setTimeout(function () { if (L) { L.i++; pas(); } }, 1300);
        } else {
          if (p.tip !== "repeta") { L.greseli++; if (!p.proba) L.pasi.push({ tip: "repeta", b: b }); }
          if (p.proba) L.greseliProba = (L.greseliProba || 0) + 1;
          mesaj.appendChild(h("div", { class: "raspuns", text: p.tip === "bucata" ? "Răspunsul bun e cel verde. În text scria: „" + b.dovada + "”. Te mai întreb o dată la sfârșit." : "Răspunsul bun e cel verde." }));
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
      setTimeout(function () { if (L) { L.i++; pas(); } }, 1400);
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
            b.disabled = true; b.classList.add("pus");
            if (k && j.tip === "lant") rand.appendChild(h("div", { class: "d-sag", text: "➜" }));
            rand.appendChild(h("div", { class: "j-pus" }, h("b", { text: e.emoji || "" }), h("span", { text: (j.tip === "ordine" ? (k + 1) + ". " : "") + e.nume })));
            k++;
            if (k === bune.length) { mesaj.appendChild(h("div", { class: "raspuns", text: j.bravo || "Gata, ai pus totul în ordine." })); gata(); }
          } else {
            gresitAici = true; b.classList.add("gresit");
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
            if (ci === e.cutie) { b.classList.add("bun"); n++; setTimeout(urmatorul, 700); }
            else {
              gresitAici = true; b.classList.add("gresit"); cutii.children[e.cutie].classList.add("bun");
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

  function foto() {
    var f = L.o.lec.foto || [];
    if (!f.length || L.fotoArata) return final();
    L.fotoArata = true;
    cadru([h("div", { class: "eticheta", text: "Fotografie nouă în catalog" }),
      f.map(function (p) {
        return h("div", { class: "foto" + (DES.animale[p.nume] ? " cupoza" : "") }, DES.animale[p.nume] ? poza(DES.animale[p.nume], "em-poza") : h("div", { class: "em", text: p.emoji }),
          h("div", null, h("b", { text: p.nume }), h("small", { text: "📷 " + metri(p.adancime) }), h("p", { text: p.fapt })));
      })], h("button", { class: "mare", text: "Mai departe", onclick: final }));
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
      if (fc) lec.querySelector(".lpic").appendChild(h("button", { class: "mare gri", style: "margin-top:10px", text: "🎬 Film bonus: curiozități din " + zonaP.nume, onclick: function () { inchide(); arataFilm(fc, "Curiozități din " + zonaP.nume); } }));
      if (ultima) lec.querySelector(".lpic").appendChild(h("button", { class: "mare gri", style: "margin-top:10px", text: "Vezi diploma", onclick: function () { inchide(); diploma(); } }));
    } else {
      cadru([h("div", { class: "final" }, h("div", { style: "font-size:60px", text: "🤿" }),
        h("h2", { text: bune + " din 10" }), h("p", { text: "Ca să treci, îți trebuie 8. Mai citește lecțiile caietului și încearcă din nou." }))],
        h("button", { class: "mare", text: "Înapoi pe drum", onclick: inchide }));
    }
  }
  // ---------- diploma ----------
  // apare după proba ultimului caiet; numele îl scrie ea și rămâne doar în telefon (nu pleacă pe server)
  function diploma() {
    var s = stare(), f = toateFoto().filter(function (x) { return s.cele[x.lec.id]; }).length;
    var nume = localStorage.getItem("bm-nume") || "";
    var camp = h("input", { class: "dip-camp", placeholder: "Scrie-ți numele", value: nume });
    var numeAfis = h("div", { class: "dip-nume", text: nume || "..." });
    camp.addEventListener("input", function () { localStorage.setItem("bm-nume", camp.value.trim()); numeAfis.textContent = camp.value.trim() || "..."; });
    var d = h("div", { class: "dialog dip-fundal", onclick: function (e) { if (e.target === d) d.remove(); } },
      h("div", { class: "dip" },
        h("div", { class: "dip-foaie" },
          h("div", { class: "dip-sus", text: "🌊 🐙 🐋 🦑 🐠" }),
          h("div", { class: "dip-titlu", text: "Diplomă de exploratoare a oceanului" }),
          h("div", { class: "dip-mic", text: "pentru" }), numeAfis,
          h("p", { text: "care a coborât de la suprafață până în cea mai adâncă groapă a oceanului, la aproape 11.000 de metri, și s-a întors la suprafață." }),
          h("div", { class: "dip-cifre" },
            h("div", null, h("b", { text: "⭐ " + s.stele }), "stele"),
            h("div", null, h("b", { text: "📷 " + f }), "animale în catalog"),
            h("div", null, h("b", { text: "🏅 6" }), "caiete")),
          h("div", { class: "dip-data", text: new Date().toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" }) })),
        h("div", { class: "dip-unelte" }, camp,
          h("button", { class: "mare", text: "Tipărește", onclick: function () { window.print(); } }),
          h("button", { class: "mare gri", style: "margin-top:8px", text: "Închide", onclick: function () { d.remove(); } }))));
    document.body.appendChild(d);
  }

  function ecranFinal(s, rand1, rand2) {
    var st = h("div", { class: "stelemari" });
    for (var i = 0; i < 3; i++) st.appendChild(h("span", { class: i < s ? "" : "stinsa", style: "animation-delay:" + (0.25 + i * 0.3) + "s", text: "⭐" }));
    cadru([h("div", { class: "final" }, hublou(L.o, "hmare"), h("h2", { text: "Bravo!" }), st, h("p", { text: rand1 }), h("p", { style: "opacity:.85", text: rand2 }))],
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
  arata();
  sincronizeaza();
})();
