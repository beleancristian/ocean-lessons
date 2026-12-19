// Caietul 4. Câmpia adâncă (4.000 - 6.000 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z4",
  nume: "Câmpia adâncă",
  de: 4000, pana: 6000,
  lectii: [
    {
      id: "z4-01",
      titlu: "Fundul oceanului: mâl, frig și întuneric",
      emoji: "🏜️",
      incearca: {
        emoji: "🥛",
        titlu: "Cât de rece e jos",
        aiNevoie: ["un pahar", "apă rece din frigider"],
        pasi: ["Toarnă apă rece din frigider într-un pahar.", "Ține paharul în mâini cât numeri până la 10.", "Gândește-te: pe fundul oceanului apa e la fel de rece sau mai rece."],
        ceObservi: "Apa din frigider îți răcește mâinile. Pe fundul oceanului apa are sub 4 grade, aproape ca gheața. Animalele de acolo trăiesc tot timpul în frig.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Câmpia adâncă: așa e sau nu e așa?", "cutii": ["Așa e", "Nu e așa"], "elemente": [{"emoji": "🛣️", "nume": "Fundul e foarte plat", "cutie": 0}, {"emoji": "🟫", "nume": "E acoperită cu mâl", "cutie": 0}, {"emoji": "🧊", "nume": "Apa e aproape înghețată", "cutie": 0}, {"emoji": "❄️", "nume": "Hrana cade de sus", "cutie": 0}, {"emoji": "☀️", "nume": "Ajunge lumină de la soare", "cutie": 1}, {"emoji": "🌱", "nume": "Hrana crește din plante de pe fund", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben a trecut de 4.000 de metri și aprinde farul. Afară nu ajunge nicio rază de soare. Cât de rece crezi că e apa?",
        opts: ["Aproape înghețată", "Călduță, ca într-o cadă", "Rece, ca apa unui lac vara"],
        ans: 0,
        explic: "Aproape înghețată: are sub 4 grade, chiar și vara."
      },
      bucati: [
        {
          text: "Aici începe câmpia adâncă, între 4.000 și 6.000 de metri adâncime. Ea acoperă cea mai mare parte din fundul oceanului. Diferența e de 2.000 de metri. Cât 6 Turnuri Eiffel puse unul peste altul.",
          q: "Între ce adâncimi se întinde câmpia adâncă?",
          opts: ["Între 4.000 și 6.000 de metri", "Între 1.000 și 4.000 de metri", "Între 6.000 și 11.000 de metri"],
          ans: 0,
          dovada: "Aici începe câmpia adâncă, între 4.000 și 6.000 de metri adâncime.",
          vizual: { tip: "adancime", metri: 6000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://www.noaa.gov/ocean-floor-features-resource-collection"
        },
        {
          text: "Fundul câmpiei e în multe locuri mai plat decât o clătită. Imaginează-ți că mergi 300 de metri, cam cât 3 terenuri de fotbal. Urci cel mult cât o riglă de 30 de centimetri.",
          q: "Cum e fundul câmpiei adânci în multe locuri?",
          opts: ["Foarte plat, aproape fără urcușuri", "Plin de dealuri mari, unul după altul", "Cu trepte late, ca o scară"],
          ans: 0,
          dovada: "mai plat decât o clătită",
          vizual: { tip: "cantar", stanga: { emoji: "📏", nume: "cât urci pe 300 de metri (centimetri)", cat: 30 }, dreapta: { emoji: "🥅", nume: "cât mergi (centimetri)", cat: 30000 }, text: "pe 300 de metri urci cel mult cât o riglă" },
          sursa: "https://utmsi.utexas.edu/science-and-the-sea/radio-program/abyssal-plains/"
        },
        {
          text: "În multe locuri, fundul e acoperit cu mâl, adică noroi moale. Mâlul se strânge foarte încet, de-a lungul multor ani. În unele locuri, mâlul e mai gros decât e de înalt Turnul Eiffel.",
          q: "Ce este mâlul de pe fundul oceanului?",
          opts: ["Noroi moale, strâns încet în timp", "Nisip fin, adus de valuri de pe plajă", "Cenușă căzută de la vulcani"],
          ans: 0,
          dovada: "fundul e acoperit cu mâl, adică noroi moale",
          vizual: { tip: "imagine", emoji: "🟫🌊", text: "mâl: noroi moale pe fundul oceanului" },
          sursa: "https://utmsi.utexas.edu/science-and-the-sea/radio-program/abyssal-plains/"
        },
        {
          text: "Apa de aici are sub 4 grade, aproape ca gheața. Nu ajunge nicio rază de soare. Hrana cade de sus, ca zăpada marină din caietul 3.",
          q: "Cum ajunge hrana la animalele din câmpia adâncă?",
          opts: ["Cade de sus, ca o ninsoare", "O aduc peștii mari de la suprafață", "Crește din plante mici de pe fund"],
          ans: 0,
          dovada: "Hrana cade de sus, ca zăpada marină din caietul 3.",
          vizual: { tip: "lant", pasi: [{ emoji: "❄️", nume: "zăpada marină cade de sus" }, { emoji: "🦐", nume: "animalele de pe fund" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/the-deep-ocean-is-more-dynamic-than-you-think/ https://noaa.gov/jetstream/ocean/layers-of-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z4-02",
      titlu: "Castraveții de mare",
      emoji: "🥒",
      incearca: {
        emoji: "📏",
        titlu: "Un castravete-porc în mărime naturală",
        aiNevoie: ["o riglă", "hârtie", "un creion"],
        pasi: ["Cu rigla, desenează pe hârtie o linie de 17 centimetri.", "Desenează în jurul liniei un corp moale, ca un cârnat gros.", "Desenează dedesubt picioare lungi, ca niște catalige, groase și rotunjite la capăt."],
        ceObservi: "Cel mai mare castravete-porc are 17 centimetri, mai mult de jumătate de riglă. Stă pe picioare lungi, umflate cu apă, deasupra mâlului moale.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre castraveții de mare?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🐛", "nume": "Sunt animale, nu legume", "cutie": 0}, {"emoji": "🦔", "nume": "Au țepi ca ariciul de mare", "cutie": 1}, {"emoji": "🟫", "nume": "Mănâncă mâl", "cutie": 0}, {"emoji": "🥒", "nume": "Castravetele-porc are 1,5 metri", "cutie": 1}, {"emoji": "🌊", "nume": "Unul înoată des", "cutie": 0}]},
      ceCrezi: {
        q: "Am ajuns pe fund. Farul submarinului tău galben luminează niște bulgări moi, care se plimbă încet pe mâl. Cât de mari crezi că sunt?",
        opts: ["Cât unghia ta", "Mai mult de jumătate de riglă", "Mai mari decât tine"],
        ans: 1,
        explic: "Cei mai mari au 17 centimetri, mai mult de jumătate de riglă."
      },
      bucati: [
        {
          text: "Castraveții de mare sunt animale, nu legume. Sunt rude îndepărtate cu steaua de mare și cu ariciul de mare. Au pielea moale, ca o geantă de piele, și nu au țepi. În lume sunt peste o mie de feluri.",
          q: "Ce sunt castraveții de mare?",
          opts: ["Animale, rude cu steaua de mare", "Plante moi, care cresc pe fund, ca algele", "Pești fără solzi"],
          ans: 0,
          dovada: "Castraveții de mare sunt animale, nu legume.",
          vizual: { tip: "imagine", emoji: "🥒🌊", text: "animal moale, fără țepi, nu legumă" },
          sursa: "https://oceanservice.noaa.gov/facts/seacuke.html"
        },
        {
          text: "Castravetele-porc stă pe picioare lungi, ca niște catalige, deasupra mâlului moale. Picioarele lui se umflă și se dezumflă cu apă. Ajunge cel mult la 17 centimetri. Uneori cară în spate pui de crab.",
          q: "Cum stă castravetele-porc pe fund?",
          opts: ["Pe picioare lungi, deasupra mâlului", "Îngropat în mâl, doar cu gura afară", "Lipit de o stâncă, ca un melc"],
          ans: 0,
          dovada: "stă pe picioare lungi, ca niște catalige, deasupra mâlului moale",
          vizual: { tip: "marime", emoji: "🥒", metri: 0.17, nume: "castravetele-porc, cel mult" },
          sursa: "https://www.mbari.org/animal/sea-pig/ https://interactiveoceans.washington.edu/05/2023/sea-pig/"
        },
        {
          text: "Castraveții de mare mănâncă mâl. În mâl sunt bucățele de plante și animale moarte, căzute de sus. Cu picioarele mici din jurul gurii, ei adună bucățelele. Cam ca râmele de pe uscat, ajută hrana să se întoarcă în ocean.",
          q: "De ce mănâncă castraveții de mare mâl?",
          opts: ["În mâl sunt resturi de hrană", "Mâlul îi ajută să stea pe loc, pe fund", "Mâlul le face pielea mai tare și mai groasă"],
          ans: 0,
          dovada: "În mâl sunt bucățele de plante și animale moarte, căzute de sus.",
          vizual: { tip: "lant", pasi: [{ emoji: "🍂", nume: "bucățele moarte, căzute de sus" }, { emoji: "🥒", nume: "castravetele de mare" }] },
          sursa: "https://oceanservice.noaa.gov/facts/seacuke.html https://www.mbari.org/animal/sea-pig/"
        },
        {
          text: "Cei mai mulți se târăsc pe fund și înoată doar când sunt în pericol. Unul de la mare adâncime înoată des. Mișcă niște cute de piele, ca niște aripioare, și se ridică de pe fund.",
          q: "Cum se ridică de pe fund castravetele de mare care înoată des?",
          opts: ["Mișcă niște cute de piele, ca aripioarele", "Își umflă corpul cu apă, ca un balon", "Se împinge cu picioarele lungi"],
          ans: 0,
          dovada: "Mișcă niște cute de piele, ca niște aripioare",
          vizual: { tip: "imagine", emoji: "🥒💨", text: "un castravete de mare care înoată" },
          sursa: "https://oceanexplorer.noaa.gov/ocean-fact/what-is-a-headless-chicken-monster/ https://oceanservice.noaa.gov/facts/seacuke.html"
        }
      ],
      foto: [
        {
          emoji: "🥒",
          nume: "Castravete-porc",
          adancime: 4000,
          fapt: "Castravetele-porc stă pe picioare lungi și mănâncă mâl. Trăiește între 1.000 și 6.000 de metri adâncime. Uneori cară în spate pui de crab.",
          sursa: "https://www.mbari.org/animal/sea-pig/"
        }
      ]
    },
    {
      id: "z4-03",
      titlu: "Peștele-trepied",
      emoji: "🐟",
      incearca: {
        emoji: "🔺",
        titlu: "Desenează un pește-trepied",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Desenează un pește mic, cu botul ridicat.", "Desenează sub el trei linii lungi: două de sub burtă și una de la coadă.", "Desenează o săgeată care vine spre botul lui: curentul."],
        ceObservi: "Peștele-trepied stă pe trei fire lungi, ca un aparat foto pe trepied. Stă cu fața spre curent și așteaptă să-i vină hrana.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Ce face peștele-trepied și ce nu face?", "cutii": ["Face", "Nu face"], "elemente": [{"emoji": "🔺", "nume": "Stă pe fire lungi din aripioare", "cutie": 0}, {"emoji": "🌀", "nume": "Stă cu fața spre curent", "cutie": 0}, {"emoji": "⏳", "nume": "Așteaptă hrana pe loc", "cutie": 0}, {"emoji": "🏃", "nume": "Aleargă pe fund după pradă", "cutie": 1}, {"emoji": "💡", "nume": "Face lumină cu picioarele", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben găsește un pește care stă nemișcat deasupra mâlului moale, pe niște fire lungi. Ce crezi că are la capătul lor, ca să nu se afunde?",
        opts: ["Niște pernițe, ca niște tălpi", "Niște cârlige care se înfig în mâl", "Niște pietre grele, legate de ele"],
        ans: 0,
        explic: "Niște pernițe, ca niște tălpi. Ele îl țin deasupra mâlului."
      },
      bucati: [
        {
          text: "Trăiește între 900 și aproape 5.000 de metri adâncime. Stă pe fund, sprijinit pe fire foarte lungi. Firele pornesc din aripioarele de sub burtă și din coadă. La capăt, firele au niște pernițe, ca să nu se afunde în mâlul moale.",
          q: "Pe ce se sprijină peștele-trepied?",
          opts: ["Pe fire lungi din aripioare și coadă", "Pe niște picioare mici și groase, ca de crab", "Pe pietre pe care le cară după el"],
          ans: 0,
          dovada: "Stă pe fund, sprijinit pe fire foarte lungi.",
          vizual: { tip: "adancime", metri: 4720 },
          sursa: "https://fishesofaustralia.net.au/home/species/2779 https://fishbase.se/summary/SpeciesSummary.php?id=9136"
        },
        {
          text: "Peștele stă cu fața spre curent. Își ține aripioarele din față ridicate. Oamenii de știință cred că așa simte prada adusă de apă. Mănâncă mai ales crustacee mici, adică rude mărunte ale creveților și crabilor.",
          q: "Cum își găsește hrana peștele-trepied?",
          opts: ["Așteaptă pe loc și simte curentul", "Aleargă pe fund după pradă, ca un crab", "Sapă în mâl cu botul, ca să scoată viermi"],
          ans: 0,
          dovada: "Peștele stă cu fața spre curent.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "crustacee mici" }, { emoji: "🐟", nume: "peștele-trepied" }] },
          sursa: "https://fishbase.se/summary/SpeciesSummary.php?id=9136 https://fishesofaustralia.net.au/home/species/2779"
        },
        {
          text: "Peștele-trepied ajunge cam la 40 de centimetri. Asta e mai mult decât o riglă de școală de 30 de centimetri. Uneori „umblă” pe fund. Cercetătorii au văzut urmele lăsate de el.",
          q: "Cât de lung e peștele-trepied față de o riglă de 30 de centimetri?",
          opts: ["Puțin mai lung", "De trei ori mai lung", "La fel de lung"],
          ans: 0,
          dovada: "Asta e mai mult decât o riglă de școală de 30 de centimetri.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.4, nume: "peștele-trepied, cam" },
          sursa: "https://fishesofaustralia.net.au/home/species/2779 https://fishbase.se/summary/SpeciesSummary.php?id=9136"
        },
        {
          text: "Fiecare pește-trepied are în același corp părți de mamă și părți de tată. Un pește de felul ăsta e și mamă, și tată în același timp.",
          q: "Ce e neobișnuit la corpul unui pește-trepied?",
          opts: ["Poate fi și mamă, și tată", "Masculii sunt mult mai mari decât femelele", "Femelele își poartă ouăle în gură"],
          ans: 0,
          dovada: "Un pește de felul ăsta e și mamă, și tată în același timp.",
          sursa: "https://fishesofaustralia.net.au/home/species/2779"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Peștele-trepied",
          adancime: 4000,
          fapt: "Peștele-trepied stă pe fire lungi din aripioare și coadă, cu fața spre curent. E și mamă, și tată în același timp.",
          sursa: "https://fishesofaustralia.net.au/home/species/2779"
        }
      ]
    },
    {
      id: "z4-04",
      titlu: "Caracatița Dumbo",
      emoji: "🐙",
      incearca: {
        emoji: "👂",
        titlu: "Aripioare ca ale lui Dumbo",
        aiNevoie: ["mâinile tale"],
        pasi: ["Stai în picioare și ține mâinile îndoite lângă urechi.", "Mișcă palmele încet în sus și în jos, de 10 ori, ca două aripioare.", "Închide ochii și imaginează-ți că plutești în apă."],
        ceObservi: "Caracatița Dumbo are aripioare mari deasupra ochilor, ca niște urechi. Ea înoată mai ales bătând din ele, nu aruncând un jet de apă.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Caracatița Dumbo: așa e sau nu e așa?", "cutii": ["Așa e", "Nu e așa"], "elemente": [{"emoji": "👂", "nume": "Are aripioare chiar deasupra ochilor", "cutie": 0}, {"emoji": "🪽", "nume": "Înoată mai ales bătând din aripioare", "cutie": 0}, {"emoji": "📏", "nume": "Cele mai multe au 20-30 de centimetri", "cutie": 0}, {"emoji": "🖋️", "nume": "Aruncă cerneală când e în pericol", "cutie": 1}, {"emoji": "🦷", "nume": "Își taie prada cu un cioc tare", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben se învârte încet. În fața farului, ceva bate din două aripioare mari. Ce crezi că mănâncă?",
        opts: ["Plancton, filtrat din apă, ca o balenă", "Melci, viermi și crustacee mici", "Pești mari, vânați în haită"],
        ans: 1,
        explic: "Melci, viermi și crustacee mici, găsite pe fund."
      },
      bucati: [
        {
          text: "Caracatița Dumbo are două aripioare mari, chiar deasupra ochilor. Ele seamănă cu urechile elefantului Dumbo din desenul animat. De aceea i se spune așa.",
          q: "Unde are aripioarele caracatița Dumbo?",
          opts: ["Chiar deasupra ochilor", "La capătul brațelor", "Pe spate, lângă coadă"],
          ans: 0,
          dovada: "chiar deasupra ochilor",
          vizual: { tip: "imagine", emoji: "🐙🐘", text: "aripioare mari, ca urechile lui Dumbo" },
          sursa: "https://oceanexplorer.noaa.gov/?p=14491 https://boem.gov/newsroom/ocean-science-news/dumbo-octopus-whimsical-survivor-deep"
        },
        {
          text: "Caracatițele obișnuite se mișcă aruncând apa cu putere, ca un jet. Îți amintești de caracatița cu trei inimi? Dumbo înoată mai ales bătând din aripioare. Ea nu are nici cerneală.",
          q: "Cum înoată de obicei caracatița Dumbo?",
          opts: ["Bătând din aripioarele de lângă ochi", "Aruncând apa cu putere, ca un jet", "Târându-se pe brațe, ca un crab"],
          ans: 0,
          dovada: "Dumbo înoată mai ales bătând din aripioare.",
          vizual: { tip: "imagine", emoji: "🐙🌊", text: "înoată bătând din aripioare" },
          sursa: "https://oceanexplorer.noaa.gov/?p=14491 https://boem.gov/newsroom/ocean-science-news/dumbo-octopus-whimsical-survivor-deep"
        },
        {
          text: "Cele mai multe au între 20 și 30 de centimetri. Asta e cam cât o riglă de școală. Sar pe pradă și o înghit întreagă. Mănâncă melci, viermi și crustacee mici.",
          q: "Cum își mănâncă prada caracatița Dumbo?",
          opts: ["O înghite întreagă", "O taie în bucăți cu brațele", "O ține în gură și o suge"],
          ans: 0,
          dovada: "Sar pe pradă și o înghit întreagă.",
          vizual: { tip: "marime", emoji: "🐙", metri: 0.3, nume: "caracatița Dumbo, cam cât o riglă" },
          sursa: "https://boem.gov/newsroom/ocean-science-news/dumbo-octopus-whimsical-survivor-deep"
        },
        {
          text: "Trăiește de obicei la 3.000 sau 4.000 de metri. O cameră a filmat una la aproape 7.000 de metri. Era în Groapa Java, o vale uriașă de pe fund. Înainte, nicio caracatiță nu fusese văzută mai jos de 5.145 de metri.",
          q: "Ce a fost neobișnuit la caracatița filmată în Groapa Java?",
          opts: ["Era caracatița văzută cel mai adânc", "Era cea mai mare caracatiță filmată", "Era singura care stătea pe loc"],
          ans: 0,
          dovada: "nicio caracatiță nu fusese văzută mai jos de 5.145 de metri",
          vizual: { tip: "adancime", metri: 6957 },
          sursa: "https://phys.org/news/2020-06-footage-captured-cephalopod-deepest-ocean.html https://boem.gov/newsroom/ocean-science-news/dumbo-octopus-whimsical-survivor-deep"
        }
      ],
      foto: [
        {
          emoji: "🐙",
          nume: "Caracatița Dumbo",
          adancime: 4000,
          fapt: "Caracatița Dumbo are aripioare deasupra ochilor și nu are cerneală. Una a fost filmată la aproape 7.000 de metri, mai adânc decât orice altă caracatiță.",
          sursa: "https://phys.org/news/2020-06-footage-captured-cephalopod-deepest-ocean.html"
        }
      ]
    },
    {
      id: "z4-05",
      titlu: "Păianjenii de mare",
      emoji: "🕷️",
      incearca: {
        emoji: "🕸️",
        titlu: "Picioare mai lungi decât corpul",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Desenează în mijlocul foii un corp mic, cât o monedă.", "Desenează opt picioare lungi și subțiri, patru de fiecare parte.", "Desenează câteva puncte luminoase pe picioare, nu pe corp."],
        ceObservi: "Păianjenul de mare uriaș are picioare foarte lungi, mult mai lungi decât corpul. La unele feluri, lumina vine doar din picioare.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Păianjenul de mare uriaș: adevărat sau fals?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🦵", "nume": "Are opt picioare lungi", "cutie": 0}, {"emoji": "🥤", "nume": "Mănâncă cu o trompă, ca un pai", "cutie": 0}, {"emoji": "🕸️", "nume": "Țese o plasă ca să prindă hrana", "cutie": 1}, {"emoji": "✨", "nume": "La unii, lumina vine din picioare", "cutie": 0}, {"emoji": "🫁", "nume": "Respiră cu plămâni, ca noi", "cutie": 1}, {"emoji": "🌬️", "nume": "Ia oxigen prin pielea corpului", "cutie": 0}]},
      ceCrezi: {
        q: "Submarinul tău galben trece pe lângă un animal cu picioare uriașe, mai lungi decât corpul. Ce crezi că face cu ele?",
        opts: ["Merge pe ele pe fundul oceanului", "Înoată, dând din ele ca din niște vâsle", "Prinde cu ele pradă, ca într-o plasă"],
        ans: 0,
        explic: "Merge pe ele. Picioarele lungi îl duc ușor pe fundul adânc."
      },
      bucati: [
        {
          text: "Păianjenul de mare uriaș are opt picioare lungi și subțiri. Ele îl duc ușor pe fundul adânc. Trăiește până la 4.000 de metri adâncime. Ajunge cam la 50 de centimetri, aproape două rigle de școală.",
          q: "Cât de mare ajunge un păianjen de mare uriaș?",
          opts: ["Cam 50 de centimetri", "Cam 5 centimetri", "Cam 1,3 metri, cât tine"],
          ans: 0,
          dovada: "Ajunge cam la 50 de centimetri",
          vizual: { tip: "marime", emoji: "🕷️", metri: 0.5, nume: "păianjen de mare uriaș" },
          sursa: "https://www.mbari.org/animal/giant-sea-spider/"
        },
        {
          text: "Păianjenul de mare nu țese plasă. Are o trompă lungă, ca un pai, și suge cu ea hrana. Mănâncă anemone de mare, meduze și alte animale fără oase.",
          q: "Cu ce mănâncă păianjenul de mare?",
          opts: ["Cu o trompă lungă, ca un pai", "Cu doi clești mari, ca un crab", "Cu o plasă de mătase"],
          ans: 0,
          dovada: "Are o trompă lungă, ca un pai, și suge cu ea hrana.",
          vizual: { tip: "lant", pasi: [{ emoji: "🪸", nume: "anemone și meduze" }, { emoji: "🕷️", nume: "păianjenul de mare" }] },
          sursa: "https://www.mbari.org/animal/giant-sea-spider/"
        },
        {
          text: "Păianjenul de mare nu are plămâni. Ia oxigenul prin pielea tare a corpului. Corpul lui e atât de mic, încât unele părți din el intră în picioare.",
          q: "Cum ia păianjenul de mare oxigenul?",
          opts: ["Prin pielea tare a corpului", "Din bulele pe care le prinde la suprafață", "Din mâlul pe care îl mănâncă"],
          ans: 0,
          dovada: "Ia oxigenul prin pielea tare a corpului.",
          vizual: { tip: "imagine", emoji: "🕷️🫧", text: "oxigen prin piele, fără plămâni" },
          sursa: "https://oceanexplorer.noaa.gov/facts/sea-spiders.html"
        },
        {
          text: "În 2017, lângă Australia, cercetătorii au explorat ape adânci. Au mers între 1.000 și 5.000 de metri. Au găsit păianjeni de mare cu lumină doar în picioare. Oamenii de știință nu știu încă la ce le folosește.",
          q: "Din ce parte a corpului vine lumina păianjenilor de mare?",
          opts: ["Din picioare", "Din ochii lor mari", "Din trompa lungă"],
          ans: 0,
          dovada: "păianjeni de mare cu lumină doar în picioare",
          vizual: { tip: "imagine", emoji: "🕷️✨", text: "lumina vine din picioare" },
          sursa: "https://www.discoverwildlife.com/animal-facts/marine-animals/glowing-blue-sea-spider"
        }
      ],
      foto: [
        {
          emoji: "🕷️",
          nume: "Păianjen de mare uriaș",
          adancime: 4000,
          fapt: "Păianjenul de mare uriaș are opt picioare lungi și mănâncă anemone și meduze. La unele feluri, lumina vine doar din picioare.",
          sursa: "https://www.mbari.org/animal/giant-sea-spider/ https://www.discoverwildlife.com/animal-facts/marine-animals/glowing-blue-sea-spider"
        }
      ]
    },
    {
      id: "z4-06",
      titlu: "Fum negru pe fundul oceanului",
      emoji: "♨️",
      incearca: {
        emoji: "🎨",
        titlu: "Desenează un izvor cald",
        aiNevoie: ["hârtie", "un creion albastru", "un creion roșu"],
        pasi: ["Desenează fundul oceanului, cu o crăpătură în el.", "Cu albastru, desenează săgeți: apa rece care intră în crăpătură.", "Cu roșu, desenează săgeți: apa încălzită care iese afară."],
        ceObservi: "Desenul tău arată cum se face un izvor cald: apa rece intră, se încălzește lângă piatra topită și iese. Apa lui poate trece de 370 de grade.",
        cuAdult: false
      },
      adancime: 5000,
      joc: {"tip": "ordine", "cerinta": "Cum se face un izvor cald de pe fund? Pune pașii în ordine.", "elemente": [{"emoji": "💧", "nume": "Apa rece intră prin crăpăturile de pe fund"}, {"emoji": "🌋", "nume": "Magma încălzește apa"}, {"emoji": "♨️", "nume": "Apa caldă țâșnește înapoi în ocean"}], "bravo": "Gata. Așa se face un izvor cald: apa intră, se încălzește și iese."},
      ceCrezi: {
        q: "Submarinul tău galben vede cum din fund se ridică un nor negru, ca un fum. Acolo jos nu arde nimic. Ce crezi că e norul?",
        opts: ["Apă foarte fierbinte, plină de minerale", "Mâl ridicat de un curent de pe fund", "Cerneală aruncată de un animal mare"],
        ans: 0,
        explic: "Apă foarte fierbinte, plină de minerale. Mineralele sunt negre, de aceea apa pare fum."
      },
      bucati: [
        {
          text: "Sub fund e magmă, adică piatră topită și fierbinte, ca lava din vulcani. Apa rece intră prin crăpăturile de pe fund, se încălzește și țâșnește înapoi. Așa se face un izvor cald.",
          q: "Cum se face un izvor cald pe fundul oceanului?",
          opts: ["Apa intră în crăpături, se încălzește și iese", "Soarele încălzește de sus apa de pe fund, ca într-o oală", "Un curent cald aduce apă fierbinte din locuri îndepărtate"],
          ans: 0,
          dovada: "Apa rece intră prin crăpăturile de pe fund, se încălzește și țâșnește înapoi.",
          vizual: { tip: "lant", pasi: [{ emoji: "💧", nume: "apa rece intră" }, { emoji: "🌋", nume: "magma o încălzește" }, { emoji: "♨️", nume: "izvorul cald" }] },
          sursa: "https://oceanservice.noaa.gov/facts/vents.html"
        },
        {
          text: "Apa din izvoare poate trece de 370 de grade. Apa care fierbe în oală are doar 100. Totuși apa din izvor nu fierbe, fiindcă e apăsată foarte tare de apa de deasupra.",
          q: "De ce nu fierbe apa din izvoarele de pe fund, deși e atât de fierbinte?",
          opts: ["E apăsată foarte tare de apa de deasupra", "E apă foarte sărată, iar sarea o împiedică", "Se răcește repede în apa din jur"],
          ans: 0,
          dovada: "nu fierbe, fiindcă e apăsată foarte tare de apa de deasupra",
          vizual: { tip: "cantar", stanga: { emoji: "🍲", nume: "apa care fierbe în oală (grade)", cat: 100 }, dreapta: { emoji: "♨️", nume: "apa din izvor, peste (grade)", cat: 370 }, text: "apa din izvor poate fi de aproape 4 ori mai încălzită" },
          sursa: "https://oceanservice.noaa.gov/facts/vents.html https://www.whoi.edu/know-your-ocean/ocean-topics/seafloor-below/hydrothermal-vents/"
        },
        {
          text: "Când a fost găsit, izvorul Piccard era cel mai adânc izvor cald cunoscut. E în Marea Caraibilor, cam la 5.000 de metri adâncime. Era cu 800 de metri mai jos decât cel de dinainte.",
          q: "Unde e izvorul Piccard, față de câmpia adâncă?",
          opts: ["Cam la aceeași adâncime ca ea", "Mult mai sus, aproape de suprafață", "Mult mai jos decât toată câmpia"],
          ans: 0,
          dovada: "cam la 5.000 de metri adâncime",
          vizual: { tip: "adancime", metri: 5000 },
          sursa: "https://www.whoi.edu/oceanus/feature/a-hunt-for-unusual-seafloor-animals-and-vents/"
        },
        {
          text: "În 1977, oamenii au găsit primele izvoare calde de pe fundul oceanului. În jurul lor trăiau multe animale nemaivăzute până atunci. Ele nu depind de lumina soarelui.",
          q: "Ce au găsit oamenii în jurul primelor izvoare calde?",
          opts: ["Multe animale nemaivăzute până atunci", "Doar roci goale și apă fierbinte, fără animale", "Mâl gros, fără nicio viață"],
          ans: 0,
          dovada: "multe animale nemaivăzute până atunci",
          vizual: { tip: "imagine", emoji: "♨️🪱", text: "animale în jurul izvoarelor calde" },
          sursa: "https://oceanservice.noaa.gov/facts/vents.html https://www.whoi.edu/know-your-ocean/ocean-topics/seafloor-below/hydrothermal-vents/"
        }
      ],
      foto: []
    },
    {
      id: "z4-07",
      titlu: "Viermii tubulari care trăiesc lângă izvoare",
      emoji: "🪱",
      incearca: {
        emoji: "📐",
        titlu: "Cât de înalt e un vierme tubular",
        aiNevoie: ["o riglă de 30 de centimetri", "un perete liber"],
        pasi: ["Pune rigla pe podea, lipită de un perete.", "Mut-o de 6 ori, cap la cap, de-a lungul peretelui.", "Ridică-te lângă capătul rândului: viermele tubular uriaș e mai înalt decât tine."],
        ceObservi: "Șase rigle una după alta fac cam 1,8 metri. Un vierme tubular uriaș poate fi atât de înalt, mai mult decât tine, stând într-un tub lipit de fund.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Ce are viermele tubular uriaș?", "cutii": ["Are", "Nu are"], "elemente": [{"emoji": "🔴", "nume": "Un smoc roșu în vârf", "cutie": 0}, {"emoji": "🦠", "nume": "Bacterii în corp", "cutie": 0}, {"emoji": "👄", "nume": "Gură", "cutie": 1}, {"emoji": "🫃", "nume": "Stomac", "cutie": 1}, {"emoji": "🏠", "nume": "Un tub în care stă", "cutie": 0}]},
      ceCrezi: {
        q: "Submarinul tău galben se oprește lângă niște tuburi înalte, cu vârfuri roșii, care se leagănă în apă. Cât de înalte crezi că sunt?",
        opts: ["Cât o sticlă de apă", "Cât un om mare", "Cât o casă cu două etaje"],
        ans: 1,
        explic: "Cam cât un om mare. Unele ajung cam la 1,8 metri, mai mult decât tine."
      },
      bucati: [
        {
          text: "Viermele tubular uriaș stă într-un tub, cu un smoc roșu în vârf. Unii ajung cam la 1,8 metri, mai mult decât tine. Trăiesc în grupuri mari, lângă izvoarele calde.",
          q: "Cum arată viermele tubular uriaș?",
          opts: ["Un tub, cu un smoc roșu la capăt", "O scoică mare, cu un smoc roșu", "Un șarpe lung, care înoată liber"],
          ans: 0,
          dovada: "stă într-un tub, cu un smoc roșu în vârf",
          vizual: { tip: "marime", emoji: "🪱", metri: 1.8, nume: "viermele tubular uriaș, cel mai înalt" },
          sursa: "https://www.whoi.edu/oceanus/feature/deep-sea-tubeworms-get-versatile-inside-help https://www.whoi.edu/know-your-ocean/ocean-topics/seafloor-below/hydrothermal-vents/"
        },
        {
          text: "Smocul roșu e ca niște branhii. Prin el, viermele ia din apă oxigen și o substanță care iese din izvor. Sângele lui le duce mai departe. Viermele nu are gură, nici stomac.",
          q: "La ce îi folosește viermelui smocul roșu?",
          opts: ["Ia din apă ce îi trebuie", "Prinde animale mici, ca o plasă", "Îl apără, ca un scut"],
          ans: 0,
          dovada: "Prin el, viermele ia din apă oxigen și o substanță care iese din izvor.",
          vizual: { tip: "imagine", emoji: "🪱🚫", text: "fără gură și fără stomac" },
          sursa: "https://www.whoi.edu/oceanus/feature/deep-sea-tubeworms-get-versatile-inside-help"
        },
        {
          text: "În corpul viermelui trăiesc bacterii, adică ființe vii foarte mici. Ele fac hrană din substanțele izvorului. Viermele le dă adăpost și ce le trebuie. Ele îi dau hrană.",
          q: "Cine face hrana viermelui tubular?",
          opts: ["Bacteriile din corpul lui", "Peștii care trec pe lângă el", "Smocul lui roșu, în apă"],
          ans: 0,
          dovada: "În corpul viermelui trăiesc bacterii",
          vizual: { tip: "lant", pasi: [{ emoji: "🦠", nume: "bacteriile fac hrană" }, { emoji: "🪱", nume: "viermele tubular" }] },
          sursa: "https://www.whoi.edu/oceanus/feature/deep-sea-tubeworms-get-versatile-inside-help https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Viermele tubular crește repede. Într-un an, tubul lui alb se lungește cam cu 80 de centimetri. Asta e mai mult decât două rigle și jumătate puse una după alta.",
          q: "Cu cât se lungește într-un an tubul unui vierme tubular?",
          opts: ["Cam cu 80 de centimetri", "Cam cu 8 centimetri", "Cam cu 8 metri"],
          ans: 0,
          dovada: "Într-un an, tubul lui alb se lungește cam cu 80 de centimetri.",
          vizual: { tip: "marime", emoji: "🪱", metri: 0.8, nume: "cât crește tubul într-un an" },
          sursa: "https://www.whoi.edu/oceanus/feature/deep-sea-tubeworms-get-versatile-inside-help"
        }
      ],
      foto: []
    },
    {
      id: "z4-08",
      titlu: "Hrană făcută fără soare",
      emoji: "🧪",
      incearca: {
        emoji: "🗒️",
        titlu: "Două feluri de hrană",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Împarte foaia în două cu o linie. Scrie sus: „din lumină” și „din substanțe”.", "În stânga desenează soarele și o plantă mică.", "În dreapta desenează un izvor cald și o bacterie."],
        ceObservi: "Plantele mici își fac hrana din lumină. Bacteriile din izvoare și-o fac din substanțe, fără soare.",
        cuAdult: false
      },
      adancime: 5000,
      joc: {"tip": "sortare", "cerinta": "Hrană făcută din lumină sau din substanțe?", "cutii": ["Din lumina soarelui", "Din substanțe din apă"], "elemente": [{"emoji": "🌱", "nume": "Plantele mici din plancton", "cutie": 0}, {"emoji": "🦠", "nume": "Bacteriile din izvoarele calde", "cutie": 1}, {"emoji": "🪱", "nume": "Bacteriile din corpul viermelui", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben se apropie de un izvor. Farul luminează multe animale, deși nu ajunge nicio rază de soare. Ce crezi că le hrănește?",
        opts: ["Niște plante mari, cu rădăcini în mâl", "Niște ființe foarte mici, din apă", "Niște pești mari, vânători"],
        ans: 1,
        explic: "Niște ființe foarte mici, numite bacterii."
      },
      bucati: [
        {
          text: "Plantele mici din plancton își fac hrana din lumina soarelui. Le ții minte din caietul 1? Jos nu ajunge nicio rază. Totuși acolo trăiesc bacterii care își fac hrana altfel.",
          q: "De ce nu pot plantele mici să-și facă hrana pe fundul oceanului?",
          opts: ["Acolo nu ajunge lumina soarelui", "Acolo apa e prea sărată pentru ele", "Acolo nu e deloc oxigen"],
          ans: 0,
          dovada: "Jos nu ajunge nicio rază.",
          vizual: { tip: "imagine", emoji: "☀️🌱", text: "plantele mici au nevoie de lumină" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Din izvoarele calde ies în apă substanțe din adâncul Pământului. Bacteriile le amestecă cu oxigenul din apă. Din amestec capătă energie, ca tine din mâncare.",
          q: "De unde iau energie bacteriile din adânc?",
          opts: ["Din substanțele care ies din izvoare", "Din lumina animalelor luminoase", "Din căldura soarelui, prinsă în apă"],
          ans: 0,
          dovada: "Din izvoarele calde ies în apă substanțe din adâncul Pământului.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌋", nume: "substanțe din izvor" }, { emoji: "🦠", nume: "bacterii" }, { emoji: "🍬", nume: "zahăr, adică hrană" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Cu energia asta, bacteriile fac zahăr, adică hrană. Ele nu au nevoie de lumină. Așa pot trăi acolo unde soarele nu ajunge niciodată.",
          q: "Ce fac bacteriile cu energia din substanțele izvoarelor?",
          opts: ["Fac zahăr, adică hrană", "Fac lumină, ca peștii luminoși", "Fac oxigen, ca plantele mici"],
          ans: 0,
          dovada: "bacteriile fac zahăr, adică hrană",
          vizual: { tip: "imagine", emoji: "🦠🍬", text: "bacteriile fac zahăr, fără soare" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Lângă izvoare mai trăiesc scoici, melci și creveți. Mulți mănâncă bacteriile. La unii, bacteriile trăiesc chiar în corp, ca la viermele tubular.",
          q: "Ce mănâncă scoicile, melcii și creveții de lângă izvoare?",
          opts: ["Bacterii", "Alge, crescute la lumina soarelui", "Pești mici care trec pe lângă ei"],
          ans: 0,
          dovada: "Mulți mănâncă bacteriile.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-topics/ocean-life/ecosystems/life-at-vents-seeps/ https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        }
      ],
      foto: []
    },
    {
      id: "z4-09",
      titlu: "Cum desenăm harta fundului, pe întuneric",
      emoji: "🔊",
      incearca: {
        emoji: "👏",
        titlu: "Cum răsună sunetul",
        aiNevoie: ["o cameră cu perne sau haine moi", "un hol sau o cameră goală", "palmele tale"],
        pasi: ["Stai într-o cameră plină de perne și haine moi. Bate o singură dată din palme.", "Mergi pe un hol gol, cu pereți goi. Bate o singură dată din palme.", "Ascultă și compară: unde se aude sunetul mai mult timp?"],
        ceObservi: "Pe holul gol sunetul se lovește de pereții tari și se întoarce, așa că răsună mai mult. Perdelele, pernele și hainele îl înghit. Sonarul unei nave folosește sunetul care se întoarce.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "ordine", "cerinta": "Cum află o navă cât de adânc e fundul? Pune pașii în ordine.", "elemente": [{"emoji": "🚢", "nume": "Nava trimite un sunet în apă"}, {"emoji": "🌊", "nume": "Sunetul lovește fundul"}, {"emoji": "👂", "nume": "Ecoul se întoarce la navă"}, {"emoji": "🖥️", "nume": "Calculatorul măsoară cât a durat drumul"}], "bravo": "Gata. Cu cât durează mai mult drumul, cu atât fundul e mai adânc."},
      ceCrezi: {
        q: "Submarinul tău galben primește pe ecran o hartă colorată a fundului, făcută de o navă de la suprafață. Cu ce crezi că a fost făcută?",
        opts: ["Cu fotografii făcute din avion", "Cu sunete trimise în apă", "Cu un robot care a măsurat tot fundul"],
        ans: 1,
        explic: "Cu sunete trimise în apă, care se întorc ca ecoul."
      },
      bucati: [
        {
          text: "Lumina nu ajunge jos, dar sunetul ajunge mult mai departe prin apă. Prin apă, sunetul merge de peste 4 ori mai repede decât prin aer. Delfinii scot pocnituri scurte și ascultă ecoul, ca să-și găsească hrana.",
          q: "De ce folosesc oamenii sunetul ca să cerceteze oceanul?",
          opts: ["Ajunge în apă mai departe decât lumina", "Se aude și pe uscat, de pe mal", "Nu sperie animalele din adânc"],
          ans: 0,
          dovada: "sunetul ajunge mult mai departe prin apă",
          vizual: { tip: "cantar", stanga: { emoji: "💨", nume: "sunetul în aer (metri pe secundă)", cat: 340 }, dreapta: { emoji: "🌊", nume: "sunetul în apa mării (metri pe secundă)", cat: 1500 }, text: "prin apă, sunetul merge de peste 4 ori mai repede" },
          sursa: "https://oceanservice.noaa.gov/facts/sonar.html https://dosits.org/tutorials/science/tutorial-speed https://dosits.org/animals/use-of-sound/marine-mammals-feeding"
        },
        {
          text: "O navă trimite în apă un sunet scurt. Sunetul lovește fundul și se întoarce, ca ecoul. Calculatorul măsoară cât a durat drumul dus-întors. Așa află cât de adânc e fundul.",
          q: "Ce măsoară calculatorul ca să afle cât de adânc e fundul?",
          opts: ["Cât timp durează până se întoarce sunetul", "Cât de tare e sunetul când pleacă", "Ce culoare are apa lângă navă"],
          ans: 0,
          dovada: "Calculatorul măsoară cât a durat drumul dus-întors.",
          vizual: { tip: "lant", pasi: [{ emoji: "🚢", nume: "nava trimite sunetul" }, { emoji: "🌊", nume: "sunetul lovește fundul" }, { emoji: "👂", nume: "ecoul se întoarce" }] },
          sursa: "https://oceanservice.noaa.gov/facts/sonar.html https://oceanexplorer.noaa.gov/technology/sonar/multibeam.html"
        },
        {
          text: "Navele mari trimit mai multe sunete deodată, în formă de evantai. Așa văd o fâșie lată de fund, nu doar un punct de sub navă.",
          q: "Ce vede o navă mare dintr-o singură trecere?",
          opts: ["O fâșie lată de fund, de o parte și de alta", "Doar un punct, chiar sub ea", "Tot fundul oceanului dintr-odată"],
          ans: 0,
          dovada: "Așa văd o fâșie lată de fund",
          vizual: { tip: "imagine", emoji: "🚢📡", text: "mai multe sunete deodată, ca un evantai" },
          sursa: "https://oceanexplorer.noaa.gov/technology/sonar/multibeam.html"
        },
        {
          text: "În aprilie 2026, aproape 29 din 100 de părți din fund erau puse pe hartă. Asta înseamnă mai puțin de o treime. Restul nu e încă pus pe hartă.",
          q: "Cât din fundul oceanului e pus pe hartă?",
          opts: ["Mai puțin de o treime", "Cam jumătate", "Aproape tot"],
          ans: 0,
          dovada: "aproape 29 din 100 de părți din fund erau puse pe hartă",
          vizual: { tip: "cantar", stanga: { emoji: "🗺️", nume: "puse pe hartă, din 100 de părți", cat: 28.7 }, dreapta: { emoji: "❓", nume: "încă nepuse pe hartă, din 100 de părți", cat: 71.3 }, text: "în aprilie 2026, cam 3 din 10 părți erau pe hartă" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        }
      ],
      foto: []
    },
    {
      id: "z4-10",
      titlu: "Cine pe cine mănâncă, fără soare",
      emoji: "🔗",
      incearca: {
        emoji: "🔗",
        titlu: "Cele două drumuri ale hranei",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Desenează pe foaie două rânduri, fiecare cu trei căsuțe.", "Primul rând: resturi care cad de sus, mâl, castravete-porc. Leagă-le cu săgeți.", "Al doilea rând: substanțe din izvor, bacterii, vierme tubular. Leagă-le cu săgeți."],
        ceObservi: "În câmpia adâncă, hrana vine pe două drumuri: de sus și din izvoare. Doar pe al doilea nu apare deloc soarele.",
        cuAdult: false
      },
      adancime: 5000,
      joc: {"tip": "lant", "cerinta": "Pune în ordine drumul hranei, de la început până la vierme.", "elemente": [{"emoji": "🌋", "nume": "substanțe din izvor"}, {"emoji": "🦠", "nume": "bacterii"}, {"emoji": "🪱", "nume": "vierme tubular"}], "bravo": "Gata. Substanțele din izvor ajung la bacterii, iar bacteriile îl hrănesc pe vierme."},
      ceCrezi: {
        q: "Submarinul tău galben a ajuns la capătul drumului. Imaginează-ți că soarele s-ar stinge de la o zi la alta. Care animale de aici ar rămâne primele fără hrană?",
        opts: ["Cele care mănâncă ce cade de sus", "Cele care trăiesc lângă izvoare", "Niciuna, toate ar avea hrană"],
        ans: 0,
        explic: "Cele care mănâncă ce cade de sus, pentru că resturile vin de la plantele și animalele din apa luminată."
      },
      bucati: [
        {
          text: "În câmpia adâncă, hrana vine pe două drumuri. Primul vine de sus: resturi de plante și animale moarte, care cad încet. Ele au crescut în apa luminată de soare. Al doilea e în izvoare: bacteriile fac zahăr din substanțe.",
          q: "Care sunt cele două drumuri ale hranei în câmpia adâncă?",
          opts: ["Resturile căzute de sus și bacteriile din izvoare", "Plantele mari de pe fund și algele", "Lumina soarelui și căldura izvoarelor"],
          ans: 0,
          dovada: "hrana vine pe două drumuri",
          vizual: { tip: "imagine", emoji: "❄️🦠", text: "două începuturi ale hranei" },
          sursa: "https://www.mbari.org/animal/sea-pig/ https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Resturile căzute se amestecă în mâl. Castravetele-porc mănâncă mâlul, cu bucățelele de hrană din el. În golful Monterey, din California, oamenii îl văd foarte des.",
          q: "Ce mănâncă castravetele-porc?",
          opts: ["Mâl, cu resturile din el", "Pești mici care trec", "Bacterii din izvoare"],
          ans: 0,
          dovada: "Castravetele-porc mănâncă mâlul, cu bucățelele de hrană din el.",
          vizual: { tip: "lant", pasi: [{ emoji: "🍂", nume: "resturi căzute de sus" }, { emoji: "🟫", nume: "mâl" }, { emoji: "🥒", nume: "castravetele-porc" }] },
          sursa: "https://www.mbari.org/animal/sea-pig/"
        },
        {
          text: "Al doilea drum pornește din izvor. Substanțele din izvor ajung la bacterii. Bacteriile fac zahăr, iar viermele tubular primește o parte din el.",
          q: "Ce vine primul pe drumul hranei până la viermele tubular?",
          opts: ["Substanțele din izvor", "Bacteriile", "Zahărul"],
          ans: 0,
          dovada: "Substanțele din izvor ajung la bacterii.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌋", nume: "substanțe din izvor" }, { emoji: "🦠", nume: "bacterii" }, { emoji: "🪱", nume: "vierme tubular" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Vânătorii își găsesc hrana în felul lor. Peștele-trepied așteaptă crustacee mici. Păianjenul de mare suge anemone și meduze. Caracatița Dumbo înghite melci, viermi și crustacee mici.",
          q: "Cine mănâncă anemone și meduze?",
          opts: ["Păianjenul de mare", "Peștele-trepied", "Castravetele-porc"],
          ans: 0,
          dovada: "Păianjenul de mare suge anemone și meduze.",
          vizual: { tip: "lant", pasi: [{ emoji: "🪸", nume: "anemone și meduze" }, { emoji: "🕷️", nume: "păianjenul de mare" }] },
          sursa: "https://www.mbari.org/animal/giant-sea-spider/ https://fishbase.se/summary/SpeciesSummary.php?id=9136 https://boem.gov/newsroom/ocean-science-news/dumbo-octopus-whimsical-survivor-deep"
        }
      ],
      foto: []
    }
  ]
});
