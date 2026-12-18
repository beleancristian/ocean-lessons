// Caietul 5. Gropile oceanului (6.000 - 11.000 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z5",
  nume: "Gropile oceanului",
  de: 6000, pana: 11000,
  lectii: [
    {
      id: "z5-01",
      titlu: "Groapa Marianelor: locul cel mai adânc",
      emoji: "🕳️",
      incearca: {
        emoji: "📏",
        titlu: "O groapă de 11 centimetri",
        aiNevoie: ["o foaie", "o riglă", "un creion"],
        pasi: ["Desenează pe foaie o linie dreaptă de 11 centimetri, de sus în jos.", "Scrie sus „suprafața apei” și jos „fundul gropii”.", "Fiecare centimetru e un kilometru. Coboară cu degetul pe linie, un centimetru pe rând."],
        ceObservi: "Ai coborât 11 centimetri, adică aproape 11 kilometri adevărați. Atât de adâncă e Groapa Marianelor. Un kilometru are 1.000 de metri.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre Groapa Marianelor?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🌊", "nume": "E în Oceanul Pacific", "cutie": 0}, {"emoji": "📏", "nume": "Are doar 2.500 de metri adâncime", "cutie": 1}, {"emoji": "⛵", "nume": "Prima măsurătoare e din anul 1875", "cutie": 0}, {"emoji": "👥", "nume": "Mii de oameni au ajuns în Challenger Deep", "cutie": 1}, {"emoji": "🕳️", "nume": "Măsurătorile de azi dau aproape 11 kilometri", "cutie": 0}], "bravo": "Gata. Acum știi cum e făcută cea mai adâncă groapă."},
      ceCrezi: {
        q: "Submarinul nostru mic a ajuns deasupra Groapei Marianelor. Farul arată un perete de stâncă ce se pierde în întuneric. Dacă ai pune cel mai înalt munte de pe uscat pe fundul gropii, ar mai ieși vârful din apă?",
        opts: ["Da, vârful ar ieși deasupra apei", "Nu, muntele ar rămâne sub apă", "Ar ajunge exact la suprafață"],
        ans: 1,
        explic: "Nu. Adâncimea gropii întrece înălțimea celor mai înalți munți de pe uscat, așa că vârful ar rămâne sub apă."
      },
      bucati: [
        {
          text: "Groapa Marianelor e în Oceanul Pacific, între Japonia și Filipine. E un șanț lung în fundul oceanului. Se întinde pe 2.500 de kilometri, ca un arc.",
          q: "Ce fel de loc e Groapa Marianelor?",
          opts: ["Un șanț lung în fundul oceanului", "Un munte înalt din mijlocul oceanului", "O insulă mare, cu un lac înăuntru"],
          ans: 0,
          dovada: "Se întinde pe 2.500 de kilometri, ca un arc.",
          vizual: { tip: "imagine", emoji: "🗺️🌊", text: "un șanț lung de 2.500 de kilometri" },
          sursa: "https://www.ncl.ac.uk/press/articles/archive/2020/03/eurythenes-plasticus-/ https://science.nasa.gov/earth/earth-observatory/new-view-of-the-deepest-trench-77640"
        },
        {
          text: "Locul cel mai adânc se numește Challenger Deep. Un muzeu din Londra scrie 10.935 de metri. NASA scrie 10.994 de metri, plus sau minus 40. Măsurătorile nu dau exact același număr.",
          q: "Ce spun măsurătorile despre adâncimea gropii?",
          opts: ["Numere puțin diferite, toate aproape de 11 kilometri", "Toate dau exact același număr, la metru", "Dau numere foarte diferite între ele, de la 5 la 11 kilometri"],
          ans: 0,
          dovada: "Măsurătorile nu dau exact același număr.",
          vizual: { tip: "adancime", metri: 10935 },
          sursa: "https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean https://science.nasa.gov/earth/earth-observatory/new-view-of-the-deepest-trench-77640"
        },
        {
          text: "Prima măsurătoare e din 1875. Oamenii de știință de pe nava HMS Challenger au găsit 8.183 de metri. Ei au fost prudenți cu rezultatul. Măsurătorile de azi dau un număr mai mare.",
          q: "Cum e prima măsurătoare, din 1875, față de cele de azi?",
          opts: ["Dă o adâncime mai mică", "Dă o adâncime mai mare", "Dă aceeași adâncime"],
          ans: 0,
          dovada: "au găsit 8.183 de metri",
          vizual: { tip: "cantar", stanga: { emoji: "⛵", nume: "în 1875 (metri)", cat: 8183 }, dreapta: { emoji: "🛰️", nume: "azi, după un muzeu din Londra (metri)", cat: 10935 }, text: "azi se măsoară mai adânc decât în 1875" },
          sursa: "https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean"
        },
        {
          text: "Până în 2022, doar 27 de oameni au ajuns în Challenger Deep. Primii au fost Don Walsh și Jacques Piccard, în 1960. Despre ei vei afla mai departe.",
          q: "Câți oameni au ajuns în Challenger Deep până în 2022?",
          opts: ["27 de oameni", "270 de oameni", "2.700 de oameni"],
          ans: 0,
          dovada: "doar 27 de oameni au ajuns în Challenger Deep",
          vizual: { tip: "numar", n: 27, emoji: "🧑" },
          sursa: "https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z5-02",
      titlu: "Cât de tare apasă apa acolo",
      emoji: "🫸",
      incearca: {
        emoji: "📚",
        titlu: "Cărțile care apasă",
        aiNevoie: ["3 cărți ușoare", "o masă"],
        pasi: ["Pune palma pe masă, cu degetele întinse.", "Pune pe ea o carte ușoară și simte cât apasă.", "Adaugă încă două cărți, una câte una, și simte din nou."],
        ceObservi: "Cu cât sunt mai multe cărți deasupra, cu atât apasă mai tare. În adânc, deasupra ta e foarte multă apă, și apasă și ea foarte tare.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre apăsarea din adânc?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "⚖️", "nume": "Jos apasă de peste 1.000 de ori mai tare decât sus", "cutie": 0}, {"emoji": "🌊", "nume": "Apa apasă la fel peste tot", "cutie": 1}, {"emoji": "🐟", "nume": "Peștele-melc are un balon cu aer în corp", "cutie": 1}, {"emoji": "🫸", "nume": "Presiunea arată cât de tare te apasă apa", "cutie": 0}, {"emoji": "🧱", "nume": "Pe un pătrat de 2,5 centimetri apasă opt tone", "cutie": 0}], "bravo": "Gata. Acum știi ce simte un submarin la 11 kilometri adâncime."},
      ceCrezi: {
        q: "Pereții submarinului scârțâie încet. Cum crezi că e apăsarea apei aici, față de cea de la suprafața mării?",
        opts: ["Cam la fel ca la suprafață", "Puțin mai mare decât la suprafață", "Mult mai mare decât la suprafață"],
        ans: 2,
        explic: "Uriașă. În Challenger Deep, apăsarea e de peste 1.000 de ori mai mare decât la nivelul mării."
      },
      bucati: [
        {
          text: "Presiunea e cât de tare te apasă apa din jur. La nivelul mării, e mică. În Challenger Deep, presiunea e de peste 1.000 de ori mai mare.",
          q: "Ce arată presiunea?",
          opts: ["Cât de tare te apasă apa din jur", "Cât de rece e apa din jur", "Cât de repede se mișcă apa din jur"],
          ans: 0,
          dovada: "Presiunea e cât de tare te apasă apa din jur.",
          vizual: { tip: "cantar", stanga: { emoji: "🏖️", nume: "apăsarea la nivelul mării", cat: 1 }, dreapta: { emoji: "🕳️", nume: "apăsarea în Challenger Deep, cel puțin", cat: 1000 }, text: "jos apasă de peste 1.000 de ori mai tare" },
          sursa: "https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean"
        },
        {
          text: "National Geographic scrie că jos apasă opt tone pe un inch pătrat. Un inch are 2,5 centimetri. Imaginează-ți un pătrat cât lățimea a două degete de-ale tale.",
          q: "Cât apasă apa, jos, pe un pătrat cu latura de 2,5 centimetri?",
          opts: ["Opt tone", "Opt kilograme", "Opt grame"],
          ans: 0,
          dovada: "jos apasă opt tone pe un inch pătrat",
          vizual: { tip: "numar", n: 8, emoji: "🧱" },
          sursa: "https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point"
        },
        {
          text: "Peștii-melc nu au un balon cu aer în corp, cum au mulți pești. Un om de știință spune că e greu să ții un gol cu aer. Presiunea de jos e prea mare.",
          q: "De ce nu au peștii-melc un balon cu aer în corp?",
          opts: ["Un gol cu aer e greu de ținut sub presiune", "Aerul lor iese încet afară, prin branhii și piele", "Nu au nevoie să înoate prea mult"],
          ans: 0,
          dovada: "e greu să ții un gol cu aer",
          vizual: { tip: "imagine", emoji: "🐟🎈", text: "peștele-melc nu are balon cu aer în corp" },
          sursa: "https://www.smithsonianmag.com/smart-news/behold-the-deepest-fish-ever-filmed-180981937/"
        }
      ],
      foto: []
    },
    {
      id: "z5-03",
      titlu: "Peștele-melc: cel mai adânc pește filmat",
      emoji: "🐟",
      incearca: {
        emoji: "🍼",
        titlu: "Sticla care se strânge",
        aiNevoie: ["o sticlă de plastic goală, cu dop"],
        pasi: ["Închide bine sticla goală cu dopul ei.", "Strânge-o ușor cu amândouă mâinile, fără să te chinui.", "Simți cum se strânge? Înăuntru e doar aer."],
        ceObservi: "Sticla se strânge, pentru că înăuntru are aer. Un balon cu aer ar fi greu de ținut în adânc. Peștele-melc nu are așa ceva în corp.",
        cuAdult: false
      },
      adancime: 8300,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre peștele-melc?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🫧", "nume": "Corpul lui e moale ca jeleul", "cutie": 0}, {"emoji": "🐟", "nume": "Are solzi tari pe piele", "cutie": 1}, {"emoji": "🧲", "nume": "Își trage hrana în gură, ca un aspirator", "cutie": 0}, {"emoji": "📏", "nume": "A fost filmat la 8.336 de metri", "cutie": 0}, {"emoji": "👀", "nume": "Are ochi foarte mari", "cutie": 1}], "bravo": "Gata. Ai recunoscut peștele-melc."},
      ceCrezi: {
        q: "Farul prinde un pește mic care înoată încet. Cum crezi că sunt ochii unui pește care trăiește atât de adânc?",
        opts: ["Foarte mari, ca să prindă puțină lumină", "Foarte mici", "Nu are deloc ochi"],
        ans: 1,
        explic: "Foarte mici. Peștele-melc are ochi mici, deși trăiește în întuneric."
      },
      bucati: [
        {
          text: "Cel mai adânc pește filmat a fost un pește-melc. Era un pui mic. Înota spre o capcană cu momeală. L-au filmat la 8.336 de metri, într-o groapă din sudul Japoniei.",
          q: "Ce fel de pește a fost filmat cel mai adânc?",
          opts: ["Un pește-melc mic și tânăr", "Un pește-lanternă adult, din zona amurgului", "Un pește-pescar mare, cu undiță"],
          ans: 0,
          dovada: "L-au filmat la 8.336 de metri",
          vizual: { tip: "adancime", metri: 8336 },
          sursa: "https://www.nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html https://www.smithsonianmag.com/smart-news/behold-the-deepest-fish-ever-filmed-180981937/"
        },
        {
          text: "Peștele-melc are corpul moale ca jeleul, cu forma unui mormoloc. Pielea lui e netedă, fără solzi. Ochii lui sunt mici. Prin corp se vede lumina.",
          q: "Ce poți spune despre pielea peștelui-melc?",
          opts: ["E netedă, fără solzi", "E acoperită cu solzi tari", "E plină de țepi ascuțiți"],
          ans: 0,
          dovada: "Pielea lui e netedă, fără solzi.",
          vizual: { tip: "imagine", emoji: "🐟💧", text: "corp moale, transparent, fără solzi" },
          sursa: "https://www.smithsonianmag.com/smart-news/behold-the-deepest-fish-ever-filmed-180981937/"
        },
        {
          text: "Peștele-melc mănâncă crustacee mici. Crustaceele sunt animale mici, rude cu racii. Peștele le trage în gură, ca un aspirator.",
          q: "Cum își prinde peștele-melc hrana?",
          opts: ["O trage în gură, ca un aspirator", "O vânează cu dinți lungi și ascuțiți", "O prinde cu o lumină, ca peștele-pescar"],
          ans: 0,
          dovada: "Peștele le trage în gură, ca un aspirator.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "crustacee mici" }, { emoji: "🐟", nume: "peștele-melc" }] },
          sursa: "https://www.smithsonianmag.com/smart-news/behold-the-deepest-fish-ever-filmed-180981937/"
        },
        {
          text: "Oamenii de știință cred că peștii nu pot trăi mult mai adânc. Corpul lor are o substanță care îi ajută să reziste presiunii. Între 8.200 și 8.400 de metri, nu mai poate strânge destulă.",
          q: "Ce cred oamenii de știință despre peștii mai adânci de 8.400 de metri?",
          opts: ["Probabil că nu pot trăi acolo", "Trăiesc acolo în număr mare", "Trăiesc acolo, dar sunt mai mari"],
          ans: 0,
          dovada: "Oamenii de știință cred că peștii nu pot trăi mult mai adânc.",
          sursa: "https://www.nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Peștele-melc",
          adancime: 8300,
          fapt: "Un pește-melc mic și tânăr a fost filmat la 8.336 de metri, cel mai adânc loc la care a fost filmat un pește.",
          sursa: "https://www.nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html"
        }
      ]
    },
    {
      id: "z5-04",
      titlu: "Amfipodele: crustacee mici de pe fundul gropilor",
      emoji: "🦐",
      incearca: {
        emoji: "📏",
        titlu: "Cât e un amfipod uriaș",
        aiNevoie: ["o foaie", "o riglă", "un creion"],
        pasi: ["Desenează pe foaie o linie de 5 centimetri.", "Pune lângă ea degetul tău mic, ca să compari.", "Desenează deasupra o linie mai mică de jumătate: un purice de mare."],
        ceObservi: "Un amfipod uriaș din groapă are până la 5 centimetri. Ruda lui, puricele de mare, e de mai mult de două ori mai mică.",
        cuAdult: false
      },
      adancime: 10000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre amfipodele din groapă?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🦐", "nume": "Pot mânca lemn căzut în apă", "cutie": 0}, {"emoji": "🌱", "nume": "Mănâncă numai plante vii", "cutie": 1}, {"emoji": "📏", "nume": "Cresc până la 5 centimetri", "cutie": 0}, {"emoji": "🪤", "nume": "Stau în roiuri, multe la un loc", "cutie": 0}, {"emoji": "☀️", "nume": "Trăiesc aproape de suprafață", "cutie": 1}], "bravo": "Gata. Ai aflat cine trăiește pe fundul gropii."},
      ceCrezi: {
        q: "Pe fund se mișcă ceva mic, în farul nostru. Cât de mare crezi că e un amfipod uriaș din groapă?",
        opts: ["Cam cât o gărgăriță mică", "Cam cât degetul tău mic", "Cam cât brațul tău întreg"],
        ans: 1,
        explic: "Cam cât degetul tău mic. Amfipodele de aici cresc până la 5 centimetri."
      },
      bucati: [
        {
          text: "Amfipodele sunt crustacee mici, rude cu racii. Cele din Challenger Deep trăiesc la 10.000 de metri sau mai adânc. Acolo stau în roiuri, multe la un loc.",
          q: "Unde trăiesc amfipodele din Challenger Deep?",
          opts: ["La 10.000 de metri sau mai adânc", "Aproape de suprafață, în apa caldă", "La 1.000 de metri adâncime, în întuneric"],
          ans: 0,
          dovada: "trăiesc la 10.000 de metri sau mai adânc",
          vizual: { tip: "adancime", metri: 10000 },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        },
        {
          text: "Amfipodele din groapă sunt uriașe față de rudele lor. Ating 5 centimetri. Asta e mai mult de dublul unui purice de mare.",
          q: "Față de rudele lor, cum sunt amfipodele din groapă?",
          opts: ["Mult mai mari, de peste două ori", "Cam la fel de mari ca rudele lor mici", "Mai mici, ca să mănânce mai puțin"],
          ans: 0,
          dovada: "Ating 5 centimetri.",
          vizual: { tip: "marime", emoji: "🦐", metri: 0.05, nume: "amfipodul uriaș" },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        },
        {
          text: "Jos ajunge foarte puțină hrană de la suprafață. Amfipodele mănâncă aproape orice găsesc. Ele pot mânca și lemn, din copaci căzuți în apă și coborâți pe fund.",
          q: "Ce pot mânca amfipodele, când nu găsesc altceva?",
          opts: ["Lemn din copaci căzuți în apă", "Numai plancton viu, de la suprafață", "Numai pești mari pe care îi vânează"],
          ans: 0,
          dovada: "Ele pot mânca și lemn",
          vizual: { tip: "lant", pasi: [{ emoji: "🌳", nume: "copac căzut în apă" }, { emoji: "🦐", nume: "amfipodul" }] },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        },
        {
          text: "În 2009, oamenii de știință au lăsat jos capcane cu momeală. Erau făcute în parte din sticle de plastic reciclate. După trei ore, aproape 200 de amfipode erau înăuntru.",
          q: "Din ce erau făcute în parte capcanele?",
          opts: ["Din sticle de plastic reciclate", "Din oțel gros, ca pereții unui submarin", "Din plasă groasă de pescar, cu plumbi"],
          ans: 0,
          dovada: "Erau făcute în parte din sticle de plastic reciclate.",
          vizual: { tip: "imagine", emoji: "🪤🍼", text: "capcane făcute și din sticle reciclate" },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        }
      ],
      foto: [
        {
          emoji: "🦐",
          nume: "Amfipodul Hirondellea gigas",
          adancime: 10000,
          fapt: "Amfipodul Hirondellea gigas trăiește la 10.000 de metri sau mai adânc și poate mânca lemn căzut din copaci.",
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        }
      ]
    },
    {
      id: "z5-05",
      titlu: "Oamenii care au coborât până acolo",
      emoji: "🧑‍🚀",
      incearca: {
        emoji: "📄",
        titlu: "Cabina lui Cameron, în foi",
        aiNevoie: ["4 foi A4"],
        pasi: ["Pune pe podea patru foi A4, pe lung, cap la cap.", "O foaie are cam 30 de centimetri, deci rândul are cam 120.", "Cabina lui Cameron era ceva mai îngustă decât rândul tău."],
        ceObservi: "Cabina lui Cameron avea 109 centimetri lățime, puțin mai puțin decât rândul tău. Atât loc a avut, singur, la 11 kilometri sub apă.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "ordine", "cerinta": "Cum a fost coborârea lui Cameron? Pune pașii în ordine.", "elemente": [{"emoji": "⬇️", "nume": "Coboară, 2 ore și 36 de minute"}, {"emoji": "📷", "nume": "Strânge probe și filmează pe fund"}, {"emoji": "⬆️", "nume": "Urcă, cam 70 de minute"}, {"emoji": "🏝️", "nume": "Iese la suprafață, lângă insula Guam"}], "bravo": "Gata. Ai urmat toată coborârea lui Cameron."},
      ceCrezi: {
        q: "Pe ecran apare o poză veche în alb și negru. Primii doi oameni au ajuns jos în 1960. Cât crezi că au stat acolo?",
        opts: ["Cam 20 de minute", "Cam 3 ore întregi", "Cam 2 zile întregi"],
        ans: 0,
        explic: "Cam 20 de minute. Apoi au urcat înapoi."
      },
      bucati: [
        {
          text: "Pe 23 ianuarie 1960, Jacques Piccard și Don Walsh au coborât în Challenger Deep. Au fost primii oameni acolo. Au folosit un submarin special, numit Trieste. Au ajuns la 10.911 metri.",
          q: "Cine au fost primii oameni ajunși în Challenger Deep?",
          opts: ["Jacques Piccard și Don Walsh", "James Cameron și Don Walsh", "Jacques Piccard și James Cameron"],
          ans: 0,
          dovada: "Au fost primii oameni acolo.",
          vizual: { tip: "adancime", metri: 10911 },
          sursa: "https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point"
        },
        {
          text: "Ei au stat jos cam 20 de minute. Din cauza frigului, o fereastră din plastic tare s-a crăpat. Fereastra a rezistat, iar ei au urcat înapoi.",
          q: "Ce s-a întâmplat cu o fereastră a submarinului Trieste?",
          opts: ["S-a crăpat de frig, dar a rezistat", "S-a spart de tot și a intrat apa înăuntru", "S-a acoperit cu gheață și nu se mai vedea"],
          ans: 0,
          dovada: "o fereastră din plastic tare s-a crăpat",
          vizual: { tip: "imagine", emoji: "🪟❄️", text: "fereastra s-a crăpat de frig, dar a rezistat" },
          sursa: "https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point"
        },
        {
          text: "În 2012, regizorul James Cameron a coborât singur în Challenger Deep. Cabina lui avea 109 centimetri lățime. Asta e mai puțin decât înălțimea ta. Coborârea a durat 2 ore și 36 de minute.",
          q: "Ce a făcut James Cameron, în 2012, diferit de cei din 1960?",
          opts: ["A coborât singur în submarin", "A coborât primul om din toată lumea", "A coborât fără submarin, doar cu costum"],
          ans: 0,
          dovada: "a coborât singur în Challenger Deep",
          vizual: { tip: "marime", emoji: "🔵", metri: 1.09, nume: "cabina lui Cameron, lățimea", sub: true },
          sursa: "https://www.nationalgeographic.com/adventure/article/120325-james-cameron-mariana-trench-challenger-deepest-returns-science-sub"
        },
        {
          text: "Fundul arăta ca un deșert, cu pereți de stâncă. Cameron a strâns probe și a filmat. Urcarea a durat cam 70 de minute. A ieșit la suprafață la 500 de kilometri de insula Guam.",
          q: "Cum arăta fundul gropii, după povestea lui Cameron?",
          opts: ["Ca un deșert, cu pereți de stâncă", "Ca o pădure deasă de alge, cu pești", "Ca un câmp plin de pești și de corali"],
          ans: 0,
          dovada: "arăta ca un deșert",
          vizual: { tip: "imagine", emoji: "🏜️", text: "un fund ca un deșert, cu pereți de stâncă" },
          sursa: "https://www.nationalgeographic.com/adventure/article/120325-james-cameron-mariana-trench-challenger-deepest-returns-science-sub"
        }
      ],
      foto: []
    },
    {
      id: "z5-06",
      titlu: "Roboții care coboară în locul oamenilor",
      emoji: "🤖",
      incearca: {
        emoji: "🧵",
        titlu: "Condu o jucărie de departe",
        aiNevoie: ["o sfoară lungă", "o jucărie ușoară", "un scaun"],
        pasi: ["Leagă un capăt al sforii de jucărie.", "Pune jucăria sub scaun, cu sfoara lăsată lungă.", "Stai în spatele scaunului și trage ușor sfoara, fără să te uiți."],
        ceObservi: "Ai mutat o jucărie de la distanță, printr-un fir. Piloții robotului Nereus făceau asta de pe o navă, iar un cablu subțire ducea imaginile.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre robotul Nereus?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🤖", "nume": "Avea oameni înăuntru", "cutie": 1}, {"emoji": "🚢", "nume": "Piloții lui stăteau pe o navă", "cutie": 0}, {"emoji": "🧵", "nume": "Un cablu subțire ducea imaginile pe navă", "cutie": 0}, {"emoji": "⏱️", "nume": "A stat jos doar 20 de minute", "cutie": 1}, {"emoji": "📅", "nume": "A coborât în anul 2009", "cutie": 0}], "bravo": "Gata. Ai pilotat gândul până la fundul gropii."},
      ceCrezi: {
        q: "Am urcat din groapă. Pe ecran apare un robot care coboară singur, fără oameni înăuntru. Cum crezi că îl conduc piloții?",
        opts: ["Printr-un cablu subțire, de pe navă", "Cu unde, ca o jucărie cu telecomandă", "Din cabina unui submarin mic"],
        ans: 0,
        explic: "Printr-un cablu subțire, de pe navă. Robotul poate și să înoate singur, fără cablu."
      },
      bucati: [
        {
          text: "Nereus era un robot, fără oameni în el. A coborât în Challenger Deep pe 31 mai 2009, la 10.902 metri. Piloții îl conduceau de pe o navă, la suprafață.",
          q: "Unde erau piloții lui Nereus?",
          opts: ["Pe o navă, la suprafață", "Într-o stație de pe uscat", "În robotul de pe fund"],
          ans: 0,
          dovada: "Piloții îl conduceau de pe o navă",
          vizual: { tip: "adancime", metri: 10902 },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean"
        },
        {
          text: "Un cablu foarte subțire, cu fibră optică, ducea imaginile pe navă. Piloții vedeau fundul în direct. Robotul putea și să înoate singur, fără cablu.",
          q: "Ce ducea cablul subțire pe navă?",
          opts: ["Imagini în direct de pe fund", "Curent pentru farul robotului", "Apă curată pentru robot"],
          ans: 0,
          dovada: "ducea imaginile pe navă",
          vizual: { tip: "lant", pasi: [{ emoji: "🤖", nume: "robotul filmează" }, { emoji: "🧵", nume: "cablu subțire" }, { emoji: "🚢", nume: "piloții văd pe navă" }] },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean"
        },
        {
          text: "Nereus a stat pe fund peste zece ore. Oamenii din 1960 au stat cam 20 de minute. Robotul a avut mult mai mult timp să se uite în jur.",
          q: "Cât a stat Nereus pe fund, față de oamenii din 1960?",
          opts: ["Mult mai mult, peste zece ore", "La fel de puțin, 20 de minute", "Un pic mai mult, cam o oră"],
          ans: 0,
          dovada: "Nereus a stat pe fund peste zece ore.",
          vizual: { tip: "cantar", stanga: { emoji: "🧑", nume: "oamenii din 1960 (minute)", cat: 20 }, dreapta: { emoji: "🤖", nume: "Nereus, cel puțin (minute)", cat: 600 }, text: "robotul a stat jos de mult mai mult timp" },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point"
        },
        {
          text: "Cu brațul lui, Nereus a luat probe de pământ și pietre de pe fund. A lăsat acolo și un semn, pe care se semnaseră oamenii de pe navă.",
          q: "Ce a lăsat Nereus pe fund?",
          opts: ["Un semn semnat de oamenii de pe navă", "O cameră de filmat, uitată pe fund din greșeală", "O hartă mare a gropii, desenată de roboți"],
          ans: 0,
          dovada: "A lăsat acolo și un semn",
          vizual: { tip: "imagine", emoji: "🤖🪧", text: "un semn lăsat pe fundul gropii" },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z5-07",
      titlu: "Cât din fundul oceanului nu am văzut încă",
      emoji: "🗺️",
      incearca: {
        emoji: "🟦",
        titlu: "29 de pătrate din 100",
        aiNevoie: ["un caiet cu pătrățele", "un creion albastru"],
        pasi: ["Desenează un pătrat mare, cu 10 pătrățele pe lat și 10 pe înalt.", "Colorează cu albastru 29 de pătrățele, în rânduri.", "Uită-te la pătrățelele rămase albe."],
        ceObservi: "Cele 29 de pătrățele albastre sunt partea de fund care e pe hartă, cam 3 din 10. Pătrățelele albe sunt partea care nu e încă pe hartă.",
        cuAdult: false
      },
      adancime: 8000,
      joc: {"tip": "ordine", "cerinta": "Cât știm din fundul oceanului? Pune în ordine, de la cel mai puțin la cel mai mult.", "elemente": [{"emoji": "👀", "nume": "Văzut cu camere: mai puțin de 0,001 din 100"}, {"emoji": "🗺️", "nume": "Pus pe hartă: 28,7 din 100"}, {"emoji": "🌊", "nume": "Tot fundul oceanului: 100 din 100"}], "bravo": "Gata. Încă ne rămâne mult de descoperit."},
      ceCrezi: {
        q: "Pe ecranul submarinului apare harta fundului. Multe locuri sunt goale. Ce crezi că folosesc navele ca să facă harta fundului?",
        opts: ["Un sonar, aparat care măsoară fundul", "Fotografii făcute din avion, în zile senine", "O sfoară lungă cu o piatră"],
        ans: 0,
        explic: "Un sonar. Navele de cercetare strâng date cu sonarul și apoi le fac hartă."
      },
      bucati: [
        {
          text: "O hartă a fundului arată dealurile și văile de sub apă. Ca să facă harta, navele folosesc sonar. Datele se strâng apoi într-o hartă mare, gratuită.",
          q: "Ce arată harta fundului oceanului?",
          opts: ["Dealurile și văile de sub apă", "Câți pești trăiesc acolo", "Cum se schimbă apa în fiecare zi"],
          ans: 0,
          dovada: "O hartă a fundului arată dealurile și văile de sub apă.",
          vizual: { tip: "imagine", emoji: "🗺️🚢", text: "harta fundului, făcută de nave cu sonar" },
          sursa: "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year https://www.ncei.noaa.gov/news/NCEIScientistatSea"
        },
        {
          text: "În aprilie 2026, 28,7 din 100 de părți din fundul oceanului erau pe hartă. E cam 3 din 10. Restul, cam 71 din 100, nu e încă pe hartă.",
          q: "Cât din fundul oceanului era pe hartă în aprilie 2026?",
          opts: ["Cam 3 din 10 părți", "Cam 7 din 10 părți", "Aproape tot, 9 din 10 părți"],
          ans: 0,
          dovada: "28,7 din 100 de părți",
          vizual: { tip: "cantar", stanga: { emoji: "🗺️", nume: "pus pe hartă, din 100 de părți", cat: 28.7 }, dreapta: { emoji: "❓", nume: "încă nepus pe hartă, din 100 de părți", cat: 71.3 }, text: "cam 3 din 10 sunt pe hartă, restul nu" },
          sursa: "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year https://oceanexplorer.noaa.gov/facts/explored.html"
        },
        {
          text: "Peste 90 din 100 de părți din ocean sunt adânci. Din fundul adânc, oamenii au văzut cu ochii mai puțin de 0,001 din 100. Asta înseamnă mai puțin de o bucățică dintr-o sută de mii.",
          q: "Cât din fundul adânc au văzut oamenii cu ochii lor?",
          opts: ["Aproape nimic, mai puțin de 1 din 100.000", "Cam jumătate din tot fundul adânc de pe Pământ", "Aproape tot"],
          ans: 0,
          dovada: "oamenii au văzut cu ochii mai puțin de 0,001 din 100",
          vizual: { tip: "imagine", emoji: "👀🌊", text: "aproape tot fundul adânc nu a fost văzut" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        },
        {
          text: "Un proiect numit Seabed 2030 adună hărțile făcute de mulți oameni. Vrea o hartă completă a fundului oceanului. Toate datele lui intră într-o hartă gratuită, pentru oricine.",
          q: "Ce vrea proiectul Seabed 2030?",
          opts: ["O hartă completă a fundului oceanului", "Să adune toți peștii din groapă într-un acvariu", "Să măsoare adâncimea doar în Pacific"],
          ans: 0,
          dovada: "Vrea o hartă completă a fundului oceanului.",
          sursa: "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year"
        }
      ],
      foto: []
    },
    {
      id: "z5-08",
      titlu: "Animale descoperite de curând",
      emoji: "🔦",
      incearca: {
        emoji: "🎨",
        titlu: "Pune o poreclă unui animal nou",
        aiNevoie: ["o foaie", "creioane colorate"],
        pasi: ["Desenează un pește cu corp moale și transparent.", "Colorează-i doar aripioarele, într-o singură culoare.", "Scrie sub el o poreclă după culoare, ca oamenii de știință."],
        ceObservi: "Oamenii de știință au poreclit trei pești-melc noi după culori: mov, roz și albastru. Doar cel mov a fost prins, ceilalți au fost filmați.",
        cuAdult: false
      },
      adancime: 7500,
      joc: {"tip": "sortare", "cerinta": "În ce groapă trăiește?", "cutii": ["Groapa Marianelor", "Groapa Atacama"], "elemente": [{"emoji": "🦐", "nume": "Amfipodul cu plastic în corp", "cutie": 0}, {"emoji": "🟣", "nume": "Peștele-melc mov", "cutie": 1}, {"emoji": "🔵", "nume": "Peștele-melc albastru", "cutie": 1}, {"emoji": "🌳", "nume": "Amfipodul care mănâncă lemn", "cutie": 0}, {"emoji": "🩷", "nume": "Peștele-melc roz", "cutie": 1}], "bravo": "Gata. Ai pus animalele noi în gropile lor."},
      ceCrezi: {
        q: "Farul prinde un animal pe care poate nu l-a mai văzut nimeni. Cât din animalele oceanului crezi că nu au fost încă descoperite?",
        opts: ["Cam 1 din 10, aproape toate sunt găsite", "Cam 1 din 2", "Cam 2 din 3, poate chiar mai multe"],
        ans: 2,
        explic: "Cam 2 din 3, poate chiar mai multe. Oamenii de știință estimează că cele mai multe nu sunt încă descoperite."
      },
      bucati: [
        {
          text: "În 2018, oamenii de știință au filmat trei pești-melc noi, în Groapa Atacama. Groapa e lângă coasta Americii de Sud. Peștii au aripioare delicate și corpul transparent.",
          q: "Unde au fost filmați cei trei pești-melc noi?",
          opts: ["În Groapa Atacama, lângă America de Sud", "În Groapa Marianelor, lângă Japonia și Filipine", "Lângă Polul Nord"],
          ans: 0,
          dovada: "în Groapa Atacama",
          vizual: { tip: "imagine", emoji: "🐟🌫️", text: "pești-melc noi, cu corp transparent" },
          sursa: "https://www.popsci.com/new-species-snailfish-deep-trenches/"
        },
        {
          text: "Cei trei pești au primit porecle după culori: mov, roz și albastru. Cel mov are cam 9 centimetri. Doar el a fost prins, ceilalți doi au fost doar filmați.",
          q: "Care dintre cei trei pești-melc a fost prins?",
          opts: ["Cel mov", "Cel roz", "Cel albastru"],
          ans: 0,
          dovada: "Doar el a fost prins",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.09, nume: "peștele-melc mov", sub: true },
          sursa: "https://www.popsci.com/new-species-snailfish-deep-trenches/"
        },
        {
          text: "În 2020, oamenii de știință au descris un amfipod nou din Groapa Marianelor. Au găsit în el plastic, de felul celui din sticle de apă. De aceea l-au numit Eurythenes plasticus.",
          q: "De ce se numește noul amfipod plasticus?",
          opts: ["Au găsit plastic în corpul lui", "Trăiește în sticle de plastic aruncate", "Are corpul lucios ca plasticul"],
          ans: 0,
          dovada: "Au găsit în el plastic",
          vizual: { tip: "imagine", emoji: "🦐🧴", text: "un animal nou, cu plastic în corp" },
          sursa: "https://www.ncl.ac.uk/press/articles/archive/2020/03/eurythenes-plasticus-/"
        },
        {
          text: "În ocean trăiesc, după estimări, între 700.000 și un milion de feluri de animale. Cam două treimi, poate chiar mai multe, nu sunt încă descoperite. În fiecare an se acceptă aproape 2.000 de animale noi.",
          q: "Câte animale noi se acceptă în fiecare an?",
          opts: ["Aproape 2.000", "Aproape 20", "Aproape 200.000"],
          ans: 0,
          dovada: "aproape 2.000 de animale noi",
          vizual: { tip: "cantar", stanga: { emoji: "🔍", nume: "descoperite, din 3 părți", cat: 1 }, dreapta: { emoji: "❓", nume: "încă nedescoperite, din 3 părți", cat: 2 }, text: "cam 2 din 3 nu sunt încă descoperite" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        }
      ],
      foto: [
        {
          emoji: "🟣",
          nume: "Peștele-melc mov",
          adancime: 7500,
          fapt: "Peștele-melc mov din Groapa Atacama are cam 9 centimetri și corpul transparent. Doar unul a fost prins.",
          sursa: "https://www.popsci.com/new-species-snailfish-deep-trenches/"
        }
      ]
    },
    {
      id: "z5-09",
      titlu: "O zi pe navă, cu cei care cercetează adâncul",
      emoji: "🚢",
      incearca: {
        emoji: "👁️",
        titlu: "Cercetătoarea de la fereastră",
        aiNevoie: ["o hârtie", "un creion", "un ceas sau un cronometru"],
        pasi: ["Stai la fereastră cu hârtia și creionul.", "Uită-te afară timp de 2 minute și notează tot ce se mișcă.", "Citește-ți lista și numără cât de multe lucruri ai văzut."],
        ceObservi: "Așa lucrează și cei de pe navă: privesc imaginile care vin și notează ce văd. Echipa din Atacama a strâns peste 100 de ore de filmări.",
        cuAdult: false
      },
      adancime: 8000,
      joc: {"tip": "ordine", "cerinta": "Cum se folosește o capcană cu momeală? Pune pașii în ordine.", "elemente": [{"emoji": "⬇️", "nume": "Coboară capcana cu momeală pe fund"}, {"emoji": "⏳", "nume": "Capcana stă trei ore jos"}, {"emoji": "⬆️", "nume": "Capcana e scoasă afară"}, {"emoji": "🔢", "nume": "Oamenii numără animalele prinse"}], "bravo": "Gata. Așa se prind amfipodele din groapă."},
      ceCrezi: {
        q: "Urcăm încet spre navă. Cu cine crezi că împarte camera un om de știință, pe o navă de explorare?",
        opts: ["Cu un alt om din echipă", "Cu nimeni, fiecare are camera lui", "Cu toți ceilalți, într-o sală mare"],
        ans: 0,
        explic: "Cu un alt om din echipă. O cercetătoare povestește că a împărțit camera cu o colegă."
      },
      bucati: [
        {
          text: "O cercetătoare a povestit o expediție de nouă zile, din 2024. A avut o tură de dimineață devreme și una de noapte. Nava lucrează și în timp ce dormi tu.",
          q: "Când a lucrat cercetătoarea pe navă?",
          opts: ["Dimineața devreme și noaptea", "Numai la prânz, când e soare mare", "Numai după-amiaza"],
          ans: 0,
          dovada: "A avut o tură de dimineață devreme și una de noapte.",
          vizual: { tip: "imagine", emoji: "🌙🚢", text: "ture de dimineață devreme și de noapte" },
          sursa: "https://www.ncei.noaa.gov/news/NCEIScientistatSea"
        },
        {
          text: "Mare parte din timp, ea a stat în Mission Control, camera de control a navei. Echipa urmărea acolo datele care veneau. Uneori schimba și drumul navei.",
          q: "Ce făcea echipa în camera de control?",
          opts: ["Urmărea datele și schimba drumul navei", "Conducea robotul fără să-l vadă, din memorie", "Desena hărți pe hârtie"],
          ans: 0,
          dovada: "Echipa urmărea acolo datele care veneau.",
          vizual: { tip: "imagine", emoji: "🖥️🚢", text: "camera de control a navei" },
          sursa: "https://www.ncei.noaa.gov/news/NCEIScientistatSea"
        },
        {
          text: "În Groapa Atacama, echipa a lăsat camere să cadă pe fund de 27 de ori. A strâns peste 100 de ore de filmări și 11.000 de poze.",
          q: "De câte ori au lăsat cercetătorii camerele să cadă pe fund?",
          opts: ["De 27 de ori", "De 7 ori", "De 270 de ori"],
          ans: 0,
          dovada: "de 27 de ori",
          vizual: { tip: "numar", n: 27, emoji: "📷" },
          sursa: "https://www.popsci.com/new-species-snailfish-deep-trenches/"
        },
        {
          text: "O capcană cu momeală se coboară pe fund. Acolo stă trei ore. Apoi se scoate afară, iar oamenii numără ce a prins. În 2009, o astfel de capcană a adus aproape 200 de amfipode.",
          q: "Ce se întâmplă cu capcana după ce stă pe fund?",
          opts: ["Se scoate afară și se numără ce a prins", "Rămâne acolo pentru totdeauna, ca o stație", "O mută un robot în altă groapă"],
          ans: 0,
          dovada: "Apoi se scoate afară, iar oamenii numără ce a prins.",
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        }
      ],
      foto: []
    },
    {
      id: "z5-10",
      titlu: "Întrebările la care încă nu știm răspunsul",
      emoji: "❓",
      incearca: {
        emoji: "📝",
        titlu: "Întrebarea ta pentru ocean",
        aiNevoie: ["o foaie", "un creion"],
        pasi: ["Scrie sus pe foaie: „Ce nu știe nimeni încă despre ocean?”.", "Scrie trei întrebări ale tale despre adâncul oceanului.", "Încercuiește întrebarea la care ai vrea cel mai mult să afli răspunsul."],
        ceObservi: "Așa pornesc și cercetătorii: de la o întrebare la care nu are încă nimeni răspuns. NOAA spune că exploratorii caută lucruri neobișnuite și neașteptate.",
        cuAdult: false
      },
      adancime: 8300,
      joc: {"tip": "sortare", "cerinta": "Știm sau nu știm încă?", "cutii": ["Știm", "Nu știm încă"], "elemente": [{"emoji": "🐟", "nume": "Cât de adânc pot trăi peștii", "cutie": 1}, {"emoji": "🧑", "nume": "Cine a ajuns primul în Challenger Deep, în 1960", "cutie": 0}, {"emoji": "📏", "nume": "Cât de adâncă e groapa, la metru", "cutie": 1}, {"emoji": "🌊", "nume": "Cum arată cea mai mare parte a fundului adânc", "cutie": 1}, {"emoji": "🎥", "nume": "Un pește-melc a fost filmat la 8.336 de metri", "cutie": 0}], "bravo": "Gata. Acum știi ce știm și ce rămâne de aflat."},
      ceCrezi: {
        q: "Am urcat aproape de lumină. Crezi că oamenii de știință știu exact cât de adâncă e groapa, la metru?",
        opts: ["Da, au măsurat-o la metru", "Aproape, dar măsurătorile au o mică greșeală", "Nu, oamenii nu au reușit să o măsoare niciodată"],
        ans: 1,
        explic: "Aproape, dar măsurătorile dau numere puțin diferite, fiecare cu o mică greșeală posibilă."
      },
      bucati: [
        {
          text: "Oamenii de știință cred că peștii nu pot trăi sub 8.400 de metri. Un pește a fost raportat mai adânc. Oamenii se îndoiesc de asta.",
          q: "Cât de sigur e un pește mai adânc de 8.400 de metri?",
          opts: ["Nu e sigur, oamenii se îndoiesc de el", "E dovedit de mii de filmări", "Nu a fost raportat niciun pește mai adânc, deloc"],
          ans: 0,
          dovada: "Oamenii se îndoiesc de asta",
          vizual: { tip: "adancime", metri: 8400 },
          sursa: "https://www.nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html"
        },
        {
          text: "Cam două treimi din animalele oceanului nu sunt încă descoperite. Poate sunt chiar mai multe. Nu știm încă ce fel de animale ar fi ele.",
          q: "Ce spun oamenii de știință despre animalele încă necunoscute?",
          opts: ["Sunt cam două treimi, poate chiar mai multe", "Sunt foarte puține, sub o zecime", "Sunt toate prea mici și prea ascunse ca să le găsim"],
          ans: 0,
          dovada: "Cam două treimi din animalele oceanului nu sunt încă descoperite.",
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        },
        {
          text: "Nici adâncimea exactă a gropii nu e sigură. National Geographic scrie 10.983 de metri. Un muzeu din Londra scrie 10.935. NASA scrie 10.994. Toate sunt între 10.900 și 11.000.",
          q: "Care e adâncimea gropii, după aceste trei surse?",
          opts: ["Între 10.900 și 11.000 de metri", "Între 8.000 și 9.000 de metri, cam jumătate", "Exact 10.000 de metri"],
          ans: 0,
          dovada: "Toate sunt între 10.900 și 11.000.",
          vizual: { tip: "adancime", metri: 10983 },
          sursa: "https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean https://science.nasa.gov/earth/earth-observatory/new-view-of-the-deepest-trench-77640"
        },
        {
          text: "Oamenii au văzut cu ochii mai puțin de 0,001 din 100 din fundul adânc. Restul e încă o poveste de aflat. Exploratorii caută lucruri neobișnuite și neașteptate.",
          q: "Ce caută exploratorii în adânc?",
          opts: ["Lucruri neobișnuite și neașteptate", "Doar lucruri pe care le știm deja de mult", "Doar comori scufundate"],
          ans: 0,
          dovada: "Exploratorii caută lucruri neobișnuite și neașteptate.",
          vizual: { tip: "imagine", emoji: "🔦🌊", text: "tot ce nu am văzut încă" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html https://oceanexplorer.noaa.gov/?p=1856"
        }
      ],
      foto: []
    }
  ]
});
