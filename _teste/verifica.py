"""Verifică conținutul caietelor. Rulare: python -X utf8 _teste/verifica.py
Citește continut/caiet-*.js prin node și aplică regulile din BRIEF-AJUTOR.md. Iese cu 1 dacă găsește greșeli."""
import json, re, subprocess, sys, glob, os

RAD = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZONE = {"z1": (0, 200), "z2": (200, 1000), "z3": (1000, 4000), "z4": (4000, 6000), "z5": (6000, 11000), "z6": (0, 11000)}
erori, avert = [], []
# Cuvinte de carte pe care o fetiță de 8 ani nu le folosește. Se spune lucrul pe înțelesul ei (BRIEF-AJUTOR.md, „Limba”).
GRELE = ["fecund", "hemocianin", "cromatofor", "dioxid", "fotosintez", "dizolvat", "ramificat", "opercul", "organe", "organul", "organele",
         "microscopic", "trofic", "prădător", "viețuitoare", "specie", "specii", "se hrănește", "se hrănesc", "reptil", "fitoplancton",
         "zooplancton", "proteină", "pigment", "colonie", "calcar", "orificiu", "respirator", "matur", "mamifer"]
VIZUALE = {"cantar": ("stanga", "dreapta"), "marime": ("emoji", "metri", "nume"), "adancime": ("metri",), "numar": ("n", "emoji"), "lant": ("pasi",), "imagine": ("emoji", "text")}

def incarca():
    fisiere = sorted(glob.glob(os.path.join(RAD, "continut", "caiet-*.js")))
    cod = "global.window={};" + "".join("require(%s);" % json.dumps(f) for f in fisiere) + "process.stdout.write(JSON.stringify(window.CAIETE))"
    r = subprocess.run(["node", "-e", cod], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print(r.stderr); sys.exit(1)
    return json.loads(r.stdout)

def cuvinte(s): return len(re.findall(r"\w+", s))
def propozitii(s): return [p for p in re.split(r"(?<=[.?:])\s+", s.strip()) if p]

def vizual(loc, v):
    if v is None: return
    t = v.get("tip")
    if t not in VIZUALE: erori.append(f"{loc}: vizual cu tip necunoscut {t}"); return
    for k in VIZUALE[t]:
        if k not in v: erori.append(f"{loc}: vizualul {t} nu are {k}")
    if t == "cantar":
        for k in ("stanga", "dreapta"):
            if not all(c in v.get(k, {}) for c in ("emoji", "nume", "cat")): erori.append(f"{loc}: cântarul are nevoie de emoji, nume, cat pe {k}")
    if t == "numar" and not (1 <= v.get("n", 0) <= 200): erori.append(f"{loc}: numărul trebuie între 1 și 200")
    if t == "lant" and not (2 <= len(v.get("pasi", [])) <= 5): erori.append(f"{loc}: lanțul are 2-5 pași")

def joc(loc, j):
    if j is None: return
    t = j.get("tip")
    if t not in ("ordine", "lant", "sortare"): erori.append(f"{loc}: joc cu tip necunoscut {t}"); return
    text_curat(loc + " joc", j.get("cerinta", "") + " " + j.get("bravo", ""))
    el = j.get("elemente", [])
    if not 3 <= len(el) <= 6: erori.append(f"{loc}: jocul are {len(el)} elemente, trebuie 3-6")
    nume = [e.get("nume", "") for e in el]
    if len(set(nume)) != len(nume): erori.append(f"{loc}: jocul are nume repetate")
    for e in el: text_curat(loc + " joc", e.get("nume", ""))
    if t == "sortare":
        c = j.get("cutii", [])
        if len(c) != 2: erori.append(f"{loc}: sortarea are 2 cutii")
        for x in c: text_curat(loc + " joc", x)
        folosite = {e.get("cutie") for e in el}
        if folosite != {0, 1}: erori.append(f"{loc}: fiecare cutie trebuie să primească ceva, și nimic în afara lor")

# Lucruri care nu au ce căuta într-o încercare făcută de un copil singur acasă
PERICOL = ["foc", "chibrit", "brichet", "lumânare", "cuțit", "foarfec", "aragaz", "cuptor", "priză", "fierbe", "fierbinte",
           "baie singur", "cadă", "piscin", "medicament", "detergent", "înghite", "gust", "mănânci", "mănânce", "cere cuiva", "roagă pe cineva"]

def incearca(loc, x):
    if x is None: erori.append(f"{loc}: lipsește „Încearcă și tu” (incearca)"); return
    for k in ("titlu", "pasi", "ceObservi"):
        if k not in x: erori.append(f"{loc} incearca: lipsește {k}")
    pasi = x.get("pasi", [])
    if not 2 <= len(pasi) <= 4: erori.append(f"{loc} incearca: 2-4 pași")
    tot = " ".join([x.get("titlu", ""), x.get("ceObservi", "")] + pasi + x.get("aiNevoie", []))
    text_curat(loc + " incearca", tot)
    for t in pasi:
        if cuvinte(t) > 18: erori.append(f"{loc} incearca: pas de {cuvinte(t)} cuvinte, maximum 18")
    if cuvinte(x.get("ceObservi", "")) > 40: erori.append(f"{loc} incearca: ceObservi peste 40 de cuvinte")
    for g in PERICOL:
        if re.search(r"(?<!\w)" + g, tot, re.I) and not x.get("cuAdult"): erori.append(f"{loc} incearca: „{g}” cere cuAdult: true sau altă încercare")

def text_curat(loc, s):
    if re.search(r"[—–]", s): erori.append(f"{loc}: liniuță lungă")
    if re.search(r"[şţŞŢ]", s): erori.append(f"{loc}: ș/ț cu sedilă (folosește virgula de dedesubt)")
    if "!" in s: erori.append(f"{loc}: semnul exclamării")
    if re.search(r"\b(super|uimitor|incredibil|fascinant)\w*", s, re.I): avert.append(f"{loc}: cuvânt de umplutură")
    for g in GRELE:
        if re.search(r"(?<!\w)" + g, s, re.I): erori.append(f"{loc}: cuvânt greu pentru un copil: „{g}”")

def variante(loc, opts, ans, lung):
    if len(opts) != 3: erori.append(f"{loc}: trebuie 3 variante, are {len(opts)}")
    if len(set(opts)) != len(opts): erori.append(f"{loc}: variante repetate")
    if not (isinstance(ans, int) and 0 <= ans < len(opts)): erori.append(f"{loc}: ans în afara variantelor"); return
    for o in opts: text_curat(loc, o)
    L = [len(o) for o in opts]
    lung.append(("lung" if L[ans] > max(L[:ans] + L[ans+1:]) else "scurt" if L[ans] < min(L[:ans] + L[ans+1:]) else "mijloc"))

def main():
    caiete = incarca()
    ids, nume_foto = set(), set()
    for c in caiete:
        de, pana = ZONE[c["id"]]
        lung = []
        for n, l in enumerate(c["lectii"], 1):
            L = l["id"]
            if L != f"{c['id']}-{n:02d}": erori.append(f"{L}: id-ul trebuia {c['id']}-{n:02d}")
            if L in ids: erori.append(f"{L}: id repetat")
            ids.add(L)
            for k in ("titlu", "emoji", "adancime", "ceCrezi", "bucati", "foto"):
                if k not in l: erori.append(f"{L}: lipsește {k}")
            if not (de <= l.get("adancime", -1) <= pana): erori.append(f"{L}: adâncimea {l.get('adancime')} nu e în zona {de}-{pana}")
            text_curat(L, l.get("titlu", ""))
            cc = l.get("ceCrezi", {})
            for k in ("q", "opts", "ans", "explic"):
                if k not in cc: erori.append(f"{L} ceCrezi: lipsește {k}")
            text_curat(L + " ceCrezi", cc.get("q", "") + " " + cc.get("explic", ""))
            variante(L + " ceCrezi", cc.get("opts", []), cc.get("ans"), lung)
            b = l.get("bucati", [])
            if not 3 <= len(b) <= 4: erori.append(f"{L}: are {len(b)} bucăți, trebuie 3-4")
            for i, x in enumerate(b, 1):
                loc = f"{L} bucata {i}"
                t = x.get("text", "")
                text_curat(loc, t + " " + x.get("q", ""))
                if cuvinte(t) > 45: erori.append(f"{loc}: {cuvinte(t)} cuvinte, maximum 45")
                for p in propozitii(t):
                    if cuvinte(p) > 15: erori.append(f"{loc}: propoziție de {cuvinte(p)} cuvinte, maximum 15: «{p[:50]}...»")
                if not x.get("dovada") or x["dovada"] not in t: erori.append(f"{loc}: dovada nu e copiată exact din text")
                if not str(x.get("sursa", "")).startswith("https://"): erori.append(f"{loc}: lipsește sursa https")
                variante(loc, x.get("opts", []), x.get("ans"), lung)
                vizual(loc, x.get("vizual"))
            joc(L, l.get("joc"))
            # „Încearcă și tu” scos pe 19 dec 2026 (Cristian: „extrem de degeaba ... scoate-le. pe toate.”)
            imagini = sum(1 for x in b if (x.get("vizual") or {}).get("tip") == "imagine")
            altele = sum(1 for x in b if x.get("vizual") and x["vizual"].get("tip") != "imagine")
            if altele < 1 or imagini > 2: erori.append(f"{L}: cel puțin un desen care compară (mărime, adâncime, număr, lanț, cântar) și cel mult 2 de tip imagine")
            if sum(1 for x in b if x.get("vizual")) < 2: erori.append(f"{L}: cel puțin 2 bucăți cu desen (vizual)")
            f = l.get("foto", [])
            if len(f) > 3: erori.append(f"{L}: maximum 3 fotografii")
            for p in f:
                loc = f"{L} foto {p.get('nume')}"
                for k in ("emoji", "nume", "adancime", "fapt", "sursa"):
                    if k not in p: erori.append(f"{loc}: lipsește {k}")
                if p.get("nume") in nume_foto: erori.append(f"{loc}: animal fotografiat deja în altă lecție")
                nume_foto.add(p.get("nume"))
                if not (de <= p.get("adancime", -1) <= pana): erori.append(f"{loc}: adâncimea nu e în zonă")
                if cuvinte(p.get("fapt", "")) > 30: erori.append(f"{loc}: faptul are peste 30 de cuvinte")
                if not str(p.get("sursa", "")).startswith("https://"): erori.append(f"{loc}: lipsește sursa https")
                text_curat(loc, p.get("fapt", ""))
        ordine = sum(1 for l in c["lectii"] if (l.get("joc") or {}).get("tip") == "ordine")
        if ordine > 4: erori.append(f"{c['id']}: {ordine} jocuri „ordine”, cel mult 4 pe caiet")
        if len(lung) >= 10:
            for fel in ("lung", "scurt"):
                k = lung.count(fel)
                if k / len(lung) > 0.4: erori.append(f"{c['id']}: răspunsul corect e cel mai {fel} în {k} din {len(lung)} întrebări (maximum 40%)")
        print(f"{c['id']}: {len(c['lectii'])} lecții, {len(lung)} întrebări; corectul cel mai lung {lung.count('lung')}, cel mai scurt {lung.count('scurt')}")
    cerinte = {}
    for c in caiete:
        for l in c["lectii"]:
            j = l.get("joc")
            if j: cerinte.setdefault(j["cerinta"], []).append(l["id"])
    for t, ids in cerinte.items():
        if len(ids) > 1: erori.append(f"jocul „{t}” se repetă în {', '.join(ids)}")
    for a in avert: print("ATENȚIE", a)
    for e in erori: print("GREȘIT", e)
    print("PASS" if not erori else f"{len(erori)} greșeli")
    sys.exit(1 if erori else 0)

main()
