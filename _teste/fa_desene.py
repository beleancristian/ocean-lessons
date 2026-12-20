"""Desenele din pagină, luate din ilustrațiile video-urilor lui Neon (./local<cheie>/assets/img/sN.jpg).
Rulare: python -X utf8 _teste/fa_desene.py  -> desene/*.webp + desene/lista.js (+ foaie de control în _teste/video-foi/desene.jpg)
Fiecare intrare: "proiect/sN" sau ("proiect/sN", fx, fy, latura) - fx, fy = centrul tăieturii (0-1), latura = partea din lățime.
Ce nu are desen rămâne cu emoji-ul din caiet."""
import os, re
from PIL import Image

AICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SURSA = "./local"
OUT = os.path.join(AICI, "desene")

# fundalul fiecărei zone: două desene puse unul sub altul, topite la mijloc (sus, jos)
ZONE = {"z1": ("z1-10/s1", "z1-10/s4"), "z2": ("z2-04/s2", "z2-04/s4"), "z3": ("z3-02/s1", "z3-02/s3"),
        "z4": ("z3-06/s5", "z4-06/s5"), "z5": ("z5-01/s5", "z5-01/s1"), "z6": ("z6-01/s1", "z1-10/s1")}

LECTII = {
    "z1-01": "z1-01/s1", "z1-02": "z1-10/s2", "z1-03": ("z1-03/s4", .45, .45, .7), "z1-04": ("cur-z1/s2", .45, .45, .7),
    "z1-05": "cur-z1/s3", "z1-06": "cur-z1/s4", "z1-07": "cur-z1/s5", "z1-09": ("cur-z1/s6", .5, .5, .8),
    "z1-10": "z1-10/s1",
    "z2-01": "z2-01/s2", "z2-02": ("cur-z2/s1", .45, .42, .7), "z2-03": ("z2-03/s3", .5, .2, .6), "z2-04": "z2-04/s1",
    "z2-05": ("cur-z2/s3", .5, .45, .75), "z2-06": "cur-z2/s4", "z2-07": "cur-z2/s5", "z2-08": "z3-02/s2",
    "z2-09": ("cur-z2/s6", .5, .42, .75), "z2-10": "z2-04/s5",
    "z3-01": "z3-02/s1", "z3-02": "z3-02/s3", "z3-03": ("cur-z3/s2", .5, .48, .7), "z3-04": ("cur-z3/s3", .5, .4, .7),
    "z3-05": "cur-z3/s1", "z3-06": "z3-06/s3", "z3-07": ("cur-z3/s4", .45, .3, .65), "z3-08": "z3-08/s2",
    "z3-09": ("cur-z3/s5", .5, .48, .75), "z3-10": "z3-02/s5",
    "z4-01": "cur-z4/s1", "z4-02": "cur-z4/s2", "z4-03": "cur-z4/s3", "z4-04": "cur-z4/s4", "z4-05": "cur-z4/s5",
    "z4-06": "z4-06/s3", "z4-07": "z4-08/s5", "z4-08": "z4-08/s3", "z4-09": "z4-09/s4", "z4-10": "z4-06/s4",
    "z5-01": "z5-01/s1", "z5-02": "z5-02/s3", "z5-03": "cur-z5/s1", "z5-04": ("cur-z5/s2", .55, .72, .7), "z5-05": "z5-01/s4",
    "z5-06": "z5-06/s4", "z5-07": "z4-09/s5", "z5-08": "z5-02/s4", "z5-09": "z5-06/s3", "z5-10": "cur-z5/s4", "z6-04": ("extra/pescuit", .5, .4, .8), "z6-02": ("cur-z6/s1", .45, .62, .8), "z6-05": "cur-z6/s4", "z6-06": "cur-z6/s5", "z6-09": ("cur-z6/s6", .5, .42, .75), "z1-08": ("z6-03/s3", .32, .72, .62),
    "z6-01": "z6-01/s1", "z6-03": "z6-03/s3", "z6-07": ("z6-07/s1", .5, .55, .72), "z6-08": ("z6-07/s5", .5, .55, .72), "z6-10": "z1-01/s1",
}

ANIMALE = {
    "Afalin": "cur-z1/s2", "Marsuin": ("extra/marsuin", .45, .52, .9), "Ochi-verde": ("extra/ochi-verde", .45, .5, .85), "Calmar-sticlă": ("extra/calmar-sticla", .5, .5, .98), "Meroul negru": ("extra/merou-negru", .5, .5, .85), "Algele din corali": ("extra/alge-corali", .5, .5, .8), "Prochlorococcus": ("extra/prochlorococcus", .5, .5, .8), "Calcan": ("cur-z6/s1", .45, .62, .8), "Pisica de mare": ("cur-z6/s2", .45, .45, .85), "Vulpea de mare": ("cur-z6/s3", .5, .45, .85), "Broasca țestoasă verde": ("z6-03/s3", .34, .7, .66), "Căluț de mare": "cur-z1/s3", "Caracatiță": "cur-z1/s4",
    "Polip de coral": "cur-z1/s5", "Câinele de mare": "cur-z1/s6", "Crab roșu": "z2-01/s4",
    "Peștele cu cap transparent": "cur-z2/s1", "Calmar uriaș": "cur-z2/s2", "Pește-sabie": "z2-04/s3",
    "Pește-lanternă": "cur-z2/s3", "Meduza-cască": "cur-z2/s5", "Cașalot": "cur-z2/s6",
    "Peștele-pescar": "cur-z3/s2", "Calmarul colosal": "cur-z3/s3", "Anghila-pelican": ("cur-z3/s4", .45, .32, .7),
    "Viermele Osedax": "z3-08/s5", "Peștele-viperă": "cur-z3/s5", "Peștele-balenă": "cur-z3/s6",
    "Castravete-porc": "cur-z4/s2", "Peștele-trepied": "cur-z4/s3", "Caracatița Dumbo": "cur-z4/s4",
    "Păianjen de mare uriaș": "cur-z4/s5", "Peștele-melc": "cur-z5/s1", "Amfipodul din Groapa Marianelor": "cur-z5/s6",
    "Peștele-melc mov": "z5-02/s4",
}


# lecțiile al căror desen dă o siluetă recunoscută (verificat pe _teste/video-foi/siluete.png); umbra din hubloul de pe prima pagină
SILUETE = ["z1-05", "z2-05", "z2-07", "z2-08", "z3-04", "z3-09", "z4-02", "z4-03", "z4-04", "z4-05", "z5-02", "z5-08", "z5-10"]


def silueta(im, fx, fy, lat):
    import statistics
    from PIL import ImageFilter, ImageChops
    c = taie(im, fx, min(max(fy, .4), .6), min(.95, lat * 1.25), 1.3).resize((240, 312))
    px = c.load(); w, h = c.size
    edge = [px[x, 0] for x in range(w)] + [px[x, h - 1] for x in range(w)] + [px[0, y] for y in range(h)] + [px[w - 1, y] for y in range(h)]
    bg = tuple(int(statistics.median(e[i] for e in edge)) for i in range(3))
    m = ImageChops.difference(c, Image.new("RGB", c.size, bg)).convert("L")
    m = m.point(lambda x: 255 if x > 50 else 0).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(2))
    o = Image.new("RGBA", c.size, (4, 26, 46, 0)); o.putalpha(m)
    return o


def deschide(cheie):
    proiect, s = cheie.split("/")
    p = f"{SURSA}/ocean-{proiect}/assets/img/{s}.jpg"
    if not os.path.exists(p):
        return None
    return Image.open(p).convert("RGB")


def taie(im, fx, fy, latura, raport):
    W, H = im.size
    w = W * latura; h = w * raport
    x = min(max(W * fx - w / 2, 0), W - w); y = min(max(H * fy - h / 2, 0), H - h)
    return im.crop((int(x), int(y), int(x + w), int(y + h)))


def slug(t):
    t = t.lower()
    for a, b in zip("ăâîșțşţ", "aaistst"):
        t = t.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def main():
    os.makedirs(OUT, exist_ok=True)
    lista = {"zone": {}, "lectii": {}, "animale": {}}
    control = []
    for z, (ka, kb) in ZONE.items():
        a, b = deschide(ka), deschide(kb)
        if a is None or b is None:
            continue
        a = taie(a, .5, .5, .86, 1.62).resize((540, 875)); b = taie(b, .5, .5, .86, 1.62).resize((540, 875))
        W, H, SUP = 540, 1600, 150  # cele două se suprapun pe 150 px, cu trecere lină
        im = Image.new("RGB", (W, H))
        masca = Image.new("L", (W, 875), 255)
        for y in range(875 - SUP, 875):
            masca.paste(int(255 * (875 - y) / SUP), (0, y, W, y + 1))
        im.paste(b, (0, H - 875)); im.paste(a, (0, 0), masca)
        f = f"z-{z}.webp"; im.save(os.path.join(OUT, f), quality=62); lista["zone"][z] = f
    for idl, v in LECTII.items():
        k, fx, fy, lat = (v, .5, .45, .72) if isinstance(v, str) else v
        im = deschide(k)
        if im is None:
            continue
        im = taie(im, fx, fy, lat, 1).resize((224, 224))
        f = f"l-{idl}.webp"; im.save(os.path.join(OUT, f), quality=74); lista["lectii"][idl] = f; control.append(im)
        if idl in SILUETE:
            silueta(deschide(k), fx, fy, lat).save(os.path.join(OUT, f"s-{idl}.webp"), quality=80); lista.setdefault("siluete", {})[idl] = f"s-{idl}.webp"
        # varianta mare, 4:3, pentru primul ecran de citit al lecțiilor fără film
        mare = taie(deschide(k), fx, min(max(fy, .35), .6), .9, .75).resize((540, 405))
        mare.save(os.path.join(OUT, f"m-{idl}.webp"), quality=68); lista.setdefault("mari", {})[idl] = f"m-{idl}.webp"
    for nume, v in ANIMALE.items():
        k, fx, fy, lat = (v, .5, .45, .8) if isinstance(v, str) else v
        im = deschide(k)
        if im is None:
            continue
        im = taie(im, fx, fy, lat, 1.15).resize((320, 368))
        f = f"a-{slug(nume)}.webp"; im.save(os.path.join(OUT, f), quality=74); lista["animale"][nume] = f
    import json
    open(os.path.join(OUT, "lista.js"), "w", encoding="utf-8").write(
        "// Desenele din pagină (făcute din ilustrațiile video-urilor; le generează _teste/fa_desene.py). Lipsă = emoji.\nwindow.DESENE = "
        + json.dumps(lista, ensure_ascii=False, indent=1) + ";\n")
    if control:
        S = Image.new("RGB", (10 * 112, ((len(control) + 9) // 10) * 112))
        for i, im in enumerate(control):
            S.paste(im.resize((112, 112)), ((i % 10) * 112, (i // 10) * 112))
        os.makedirs(os.path.join(AICI, "_teste", "video-foi"), exist_ok=True)
        S.save(os.path.join(AICI, "_teste", "video-foi", "desene.jpg"), quality=80)
    total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    print(f"zone {len(lista['zone'])}, lecții {len(lista['lectii'])}, animale {len(lista['animale'])}, {total / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
