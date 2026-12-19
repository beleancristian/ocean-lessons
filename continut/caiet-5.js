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
        pasi: ["Desenează pe foaie o linie dreaptă de 11 centimetri, de sus în jos.", "Scrie sus „suprafața apei” și jos „fundul gropii”.", "Fiecare centimetru e un kilometru. Coboară cu degetul pe linie, câte un centimetru pe rând."],
        ceObservi: "Ai coborât 11 centimetri, adică aproape 11 kilometri adevărați. Atât de adâncă e Groapa Marianelor. Un kilometru are 1.000 de metri.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre Groapa Marianelor?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🌊", "nume": "E în Oceanul Pacific", "cutie": 0}, {"emoji": "📏", "nume": "Are doar 2.500 de metri adâncime", "cutie": 1}, {"emoji": "⛵", "nume": "Prima măsurătoare e din anul 1875", "cutie": 0}, {"emoji": "👥", "nume": "Mii de oameni au ajuns în Challenger Deep", "cutie": 1}, {"emoji": "🕳️", "nume": "Măsurătorile de azi dau aproape 11 kilometri", "cutie": 0}], "bravo": "Gata. Acum știi cum e făcută cea mai adâncă groapă."},
      ceCrezi: {
        q: "Submarinul nostru galben a ajuns deasupra Gropii Marianelor. Farul luminează un perete de stâncă care se pierde în întuneric. Dacă ai pune cel mai înalt munte de pe uscat pe fundul gropii, ar mai ieși vârful din apă?",
        opts: ["Da, vârful ar ieși deasupra apei", "Nu, muntele ar rămâne sub apă", "Ar ajunge exact la suprafață"],
        ans: 1,
        explic: "Nu. Everestul ar rămâne sub apă, iar deasupra vârfului ar mai fi peste un kilometru și jumătate de apă."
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
          text: "Locul cel mai adânc se numește Challenger Deep. Un muzeu din Londra spune că are 10.935 de metri, adică aproape 11 kilometri. NASA spune 10.994, cu vreo 40 de metri mai mult sau mai puțin. Numerele nu sunt chiar la fel.",
          q: "Ce spun măsurătorile despre adâncimea gropii?",
          opts: ["Numere puțin diferite, toate aproape de 11 kilometri", "Toate dau exact același număr, la metru", "Numere foarte diferite, de la 5 la 11 kilometri"],
          ans: 0,
          dovada: "Numerele nu sunt chiar la fel.",
          vizual: { tip: "adancime", metri: 10935 },
          sursa: "https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean https://science.nasa.gov/earth/earth-observatory/new-view-of-the-deepest-trench-77640"
        },
        {
          text: "Prima măsurătoare e din 1875. Oamenii de pe nava britanică Challenger au coborât în apă o frânghie cu o greutate. Le-au ieșit 8.183 de metri. Nu erau siguri de rezultat, așa că au măsurat încă o dată. A ieșit la fel.",
          q: "Cum e prima măsurătoare, din 1875, față de cele de azi?",
          opts: ["Dă o adâncime mai mică", "Dă o adâncime mai mare", "Dă aceeași adâncime"],
          ans: 0,
          dovada: "Le-au ieșit 8.183 de metri.",
          vizual: { tip: "cantar", stanga: { emoji: "⛵", nume: "în 1875 (metri)", cat: 8183 }, dreapta: { emoji: "🛰️", nume: "azi, după un muzeu din Londra (metri)", cat: 10935 }, text: "azi se măsoară mai adânc decât în 1875" },
          sursa: "https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean https://en.wikipedia.org/wiki/Challenger_expedition"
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
      titlu: "Apa care apasă",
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
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre apăsarea din adânc?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "⚖️", "nume": "Jos apasă de peste 1.000 de ori mai tare decât sus", "cutie": 0}, {"emoji": "🌊", "nume": "Apa apasă la fel, și sus, și jos", "cutie": 1}, {"emoji": "🐟", "nume": "Peștele-melc are un balon cu aer în corp", "cutie": 1}, {"emoji": "🫸", "nume": "Presiunea arată cât de tare te apasă apa", "cutie": 0}, {"emoji": "🚗", "nume": "Jos, apa apasă cu peste o tonă pe un pătrățel cât unghia degetului mic", "cutie": 0}], "bravo": "Gata. Acum știi ce simte un submarin la 11 kilometri adâncime."},
      ceCrezi: {
        q: "Pereții submarinului nostru galben scârțâie încet. Apa din jur apasă peste tot. Cât crezi că apasă jos, pe un pătrățel cât unghia degetului tău mic?",
        opts: ["Cât o portocală", "Cât un câine mare", "Cât o mașină mică"],
        ans: 2,
        explic: "Cât o mașină mică. Jos, apa apasă cu peste o tonă pe un pătrățel cât unghia degetului mic."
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
          text: "Jos, apa apasă cu peste o tonă pe un pătrățel cât unghia degetului tău mic. O tonă înseamnă 1.000 de kilograme, cam cât o mașină mică.",
          q: "Cât apasă apa, jos, pe un pătrățel cât unghia degetului mic?",
          opts: ["Peste o tonă, cât o mașină mică", "Cam o sută de kilograme, cât un om mare", "Cam un kilogram, cât o sticlă cu lapte"],
          ans: 0,
          dovada: "apasă cu peste o tonă pe un pătrățel",
          vizual: { tip: "imagine", emoji: "🚗👆", text: "cât o mașină mică, pe un pătrățel cât unghia" },
          sursa: "https://zmescience.com/science/to-the-bottom-of-the-earth-the-mariana-trench https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point"
        },
        {
          text: "Peștii-melc nu au un balon cu aer în corp, cum au mulți pești. Balonul îi ajută pe ceilalți pești să plutească. Un cercetător spune că e greu să ții aer în corp acolo. Presiunea e prea mare.",
          q: "De ce nu au peștii-melc un balon cu aer în corp?",
          opts: ["Aerul e greu de ținut în corp sub presiune", "Aerul lor iese încet afară, prin branhii și piele", "Nu au nevoie să înoate prea mult"],
          ans: 0,
          dovada: "e greu să ții aer în corp acolo",
          vizual: { tip: "imagine", emoji: "🐟🎈", text: "peștele-melc nu are balon cu aer în corp" },
          sursa: "https://www.smithsonianmag.com/smart-news/behold-the-deepest-fish-ever-filmed-180981937/"
        }
      ],
      foto: []
    },
    {
      id: "z5-03",
      titlu: "Un pește din întunericul gropilor",
      emoji: "🐟",
      incearca: {
        emoji: "🍼",
        titlu: "Sticla cu aer și sticla cu apă",
        aiNevoie: ["două sticle de plastic cu dop", "apă de la robinet"],
        pasi: ["Închide bine o sticlă goală. Strânge-o ușor cu o mână.", "Umple a doua sticlă cu apă până sus și închide-o bine.", "Strânge-o și pe ea la fel de ușor. Care se strânge mai mult?"],
        ceObservi: "Sticla cu aer se strânge puțin, cea cu apă aproape deloc. Peștele-melc nu are balon cu aer în corp, și de aceea presiunea îl strânge mai puțin.",
        cuAdult: false
      },
      adancime: 8300,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre peștele-melc?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🫧", "nume": "Corpul lui e moale ca jeleul", "cutie": 0}, {"emoji": "🐟", "nume": "Are solzi tari pe piele", "cutie": 1}, {"emoji": "🧲", "nume": "Își trage hrana în gură, ca un aspirator", "cutie": 0}, {"emoji": "📏", "nume": "A fost filmat la 8.336 de metri", "cutie": 0}, {"emoji": "👀", "nume": "Are ochi foarte mari", "cutie": 1}], "bravo": "Gata. Ai recunoscut peștele-melc."},
      ceCrezi: {
        q: "Am trecut de 8.000 de metri. Farul prinde un pește mic, care înoată încet. Cum crezi că sunt ochii unui pește din întuneric?",
        opts: ["Foarte mari, ca să prindă puțina lumină de acolo", "Foarte mici", "Mari și lucioși, ca ai unei pisici"],
        ans: 1,
        explic: "Foarte mici. Peștele-melc are ochi mici, deși trăiește în întuneric."
      },
      bucati: [
        {
          text: "Peștele filmat la cea mai mare adâncime a fost un pește-melc. Era un pui mic. Înota spre o capcană cu momeală. L-au filmat la 8.336 de metri, într-o groapă din sudul Japoniei.",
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
          text: "Oamenii de știință cred că peștii nu pot trăi mult mai adânc. Corpul lor are o substanță care îi ajută să reziste presiunii. Între 8.200 și 8.400 de metri, peștii nu mai pot strânge destulă.",
          q: "Ce cred oamenii de știință despre peștii de la mai mult de 8.400 de metri adâncime?",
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
        titlu: "Cât e un amfipod din Challenger Deep",
        aiNevoie: ["o foaie", "o riglă", "un creion"],
        pasi: ["Desenează pe foaie o linie de 5 centimetri.", "Pune lângă ea degetul tău mic, ca să compari.", "Desenează sub ea o linie de 2 centimetri, cât o boabă mare de fasole."],
        ceObservi: "Un amfipod din Challenger Deep are până la 5 centimetri. Rudele lui obișnuite, de la mal, nu ajung nici la jumătate din mărimea asta.",
        cuAdult: false
      },
      adancime: 10000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre amfipodele din groapă?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🦐", "nume": "Pot mânca lemn căzut în apă", "cutie": 0}, {"emoji": "🌱", "nume": "Mănâncă numai plante vii", "cutie": 1}, {"emoji": "📏", "nume": "Cele din Challenger Deep cresc până la 5 centimetri", "cutie": 0}, {"emoji": "🛡️", "nume": "Au pe corp un strat de gel cu aluminiu", "cutie": 0}, {"emoji": "☀️", "nume": "Trăiesc aproape de suprafață", "cutie": 1}], "bravo": "Gata. Ai aflat cine trăiește pe fundul gropii."},
      ceCrezi: {
        q: "Am trecut de 10.000 de metri. Pe fund se mișcă ceva mic, în lumina farului submarinului nostru galben. Cât de mare crezi că e un amfipod din groapă?",
        opts: ["Cam cât unghia ta", "Cam cât degetul tău mic", "Cam cât o riglă de școală"],
        ans: 1,
        explic: "Cam cât degetul tău mic. Cele din Challenger Deep ating 5 centimetri."
      },
      bucati: [
        {
          text: "Amfipodele sunt crustacee mici, rude cu racii. Unele trăiesc în Challenger Deep, la 10.000 de metri sau mai adânc. Acolo ajunge foarte puțină hrană de la suprafață.",
          q: "Unde trăiesc amfipodele din Challenger Deep?",
          opts: ["La 10.000 de metri sau mai adânc", "Aproape de suprafață, în apa caldă", "La 1.000 de metri adâncime, în întuneric"],
          ans: 0,
          dovada: "trăiesc în Challenger Deep, la 10.000 de metri sau mai adânc",
          vizual: { tip: "adancime", metri: 10000 },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        },
        {
          text: "Un amfipod din Challenger Deep ajunge la 5 centimetri. Rudele lui obișnuite, de la mal, nu ajung nici la jumătate din mărimea asta. Lângă Noua Zeelandă, într-o altă groapă, e un amfipod de 28 de centimetri.",
          q: "Cum e amfipodul din Challenger Deep față de rudele lui obișnuite?",
          opts: ["Mai mare, de peste două ori", "Cam la fel de mare", "Mai mic, ca să mănânce puțin"],
          ans: 0,
          dovada: "ajunge la 5 centimetri",
          vizual: { tip: "marime", emoji: "🦐", metri: 0.05, nume: "amfipodul din Challenger Deep" },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/ https://www.nbcnews.com/news/amp/wbna46243225"
        },
        {
          text: "Jos ajunge foarte puțină hrană de la suprafață. Amfipodele mănâncă aproape orice găsesc. Ele pot mânca și lemn, din copaci căzuți în apă și ajunși pe fund.",
          q: "Ce pot mânca amfipodele, când nu găsesc altceva?",
          opts: ["Lemn din copaci căzuți în apă", "Numai plancton viu, de la suprafață", "Numai pești mari pe care îi vânează"],
          ans: 0,
          dovada: "Ele pot mânca și lemn",
          vizual: { tip: "lant", pasi: [{ emoji: "🌳", nume: "copac căzut în apă" }, { emoji: "🦐", nume: "amfipodul" }] },
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/"
        },
        {
          text: "Pe corpul lor, oamenii de știință au găsit un strat de gel cu aluminiu. Ei cred că amfipodul scoate aluminiul din noroiul de pe fund. Stratul îi apără corpul, în apa de jos.",
          q: "Ce au găsit oamenii de știință pe corpul amfipodelor?",
          opts: ["Un strat de gel cu aluminiu", "Un strat gros de scoici lipite", "Solzi tari, ca la pești"],
          ans: 0,
          dovada: "un strat de gel cu aluminiu",
          vizual: { tip: "imagine", emoji: "🦐🛡️", text: "un scut de gel cu aluminiu, scos din noroi" },
          sursa: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6449124"
        }
      ],
      foto: [
        {
          emoji: "🦐",
          nume: "Amfipodul din Groapa Marianelor",
          adancime: 10000,
          fapt: "Amfipodul din Challenger Deep trăiește la 10.000 de metri sau mai adânc, poate mânca lemn căzut din copaci și are pe corp un strat de gel cu aluminiu.",
          sursa: "https://www.nationalgeographic.com/news/2012/8/120828-amphipods-oceans-mariana-trench-wood-science-animals/ https://pmc.ncbi.nlm.nih.gov/articles/PMC6449124"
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
        ceObservi: "Cabina lui Cameron avea 109 centimetri lățime, un pic mai puțin decât rândul tău. Atât loc a avut, singur, la 11 kilometri sub apă.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "ordine", "cerinta": "Cine a măsurat sau a coborât primul? Pune în ordine, de la cel mai vechi la cel mai nou.", "elemente": [{"emoji": "⛵", "nume": "Nava Challenger măsoară cu o frânghie"}, {"emoji": "🧑‍🚀", "nume": "Piccard și Walsh coboară cu Trieste"}, {"emoji": "🟡", "nume": "Cameron coboară singur"}], "bravo": "Gata. Ai pus în ordine drumul până în fundul gropii."},
      ceCrezi: {
        q: "Pe ecranul submarinului nostru galben apare o poză veche, în alb și negru. Primii doi oameni au ajuns jos în 1960. Cât crezi că au stat acolo?",
        opts: ["Cam 20 de minute", "Cam 3 ore", "Cam o oră și jumătate"],
        ans: 0,
        explic: "Cam 20 de minute. Apoi au urcat înapoi."
      },
      bucati: [
        {
          text: "Pe 23 ianuarie 1960, Jacques Piccard și Don Walsh au coborât în Challenger Deep. Au fost primii oameni acolo. Submarinul lor se numea Trieste. Noroiul moale ridicat de submarin a făcut apa tulbure, ca laptele.",
          q: "Cine au fost primii oameni ajunși în Challenger Deep?",
          opts: ["Jacques Piccard și Don Walsh", "James Cameron și Don Walsh", "Jacques Piccard și James Cameron"],
          ans: 0,
          dovada: "Au fost primii oameni acolo.",
          vizual: { tip: "adancime", metri: 10912 },
          sursa: "https://spectrum.ieee.org/don-walsh-describes-the-trip-to-the-bottom-of-the-mariana-trench https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean"
        },
        {
          text: "Pe drum s-a auzit un pocnet. O fereastră din plastic tare se crăpase, din cauza frigului și a apăsării. O ușă de oțel i-a ținut în siguranță.",
          q: "Ce s-a întâmplat cu o fereastră a submarinului Trieste?",
          opts: ["S-a crăpat, dar ei au rămas în siguranță", "S-a spart de tot și a intrat apa înăuntru", "S-a acoperit cu gheață și nu se mai vedea"],
          ans: 0,
          dovada: "O fereastră din plastic tare se crăpase",
          vizual: { tip: "imagine", emoji: "🪟❄️", text: "o fereastră crăpată de frig și apăsare" },
          sursa: "https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point https://spectrum.ieee.org/don-walsh-describes-the-trip-to-the-bottom-of-the-mariana-trench"
        },
        {
          text: "În 2012, regizorul James Cameron a coborât singur în Challenger Deep. Cabina lui avea 109 centimetri lățime. Asta e mai puțin decât înălțimea ta. Coborârea a durat 2 ore și 36 de minute.",
          q: "Ce a făcut James Cameron, în 2012, diferit de cei din 1960?",
          opts: ["A coborât singur în submarin", "A coborât primul din lume", "A coborât în doi, ca cei din 1960"],
          ans: 0,
          dovada: "a coborât singur în Challenger Deep",
          vizual: { tip: "marime", emoji: "🔵", metri: 1.09, nume: "cabina lui Cameron, lățimea", sub: true },
          sursa: "https://www.nationalgeographic.com/adventure/article/120325-james-cameron-mariana-trench-challenger-deepest-returns-science-sub"
        },
        {
          text: "Fundul arăta ca un deșert, cu pereți de stâncă. Cameron a strâns probe și a filmat. Urcarea a durat cam 70 de minute. A ieșit la suprafață la 500 de kilometri de insula Guam.",
          q: "Cum arăta fundul gropii, după cum a povestit Cameron?",
          opts: ["Ca un deșert, cu pereți de stâncă", "Plin de pești și crabi, ca un recif", "Plat și neted, fără niciun perete de stâncă"],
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
        pasi: ["Leagă o sfoară de o jucărie.", "Pune jucăria sub scaun, cu sfoara lăsată lungă.", "Stai în spatele scaunului și trage ușor sfoara, fără să te uiți."],
        ceObservi: "Ai mutat o jucărie de la distanță, printr-un fir. Piloții robotului Nereus făceau asta de pe o navă, iar un fir subțire ducea imaginile.",
        cuAdult: false
      },
      adancime: 10900,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre robotul Nereus?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🤖", "nume": "Avea oameni înăuntru", "cutie": 1}, {"emoji": "🚢", "nume": "Piloții lui stăteau pe o navă", "cutie": 0}, {"emoji": "🧵", "nume": "Un fir subțire ducea imaginile pe navă", "cutie": 0}, {"emoji": "⏱️", "nume": "A stat jos doar 20 de minute", "cutie": 1}, {"emoji": "📅", "nume": "A coborât în anul 2009", "cutie": 0}], "bravo": "Gata. Ai pilotat gândul până la fundul gropii."},
      ceCrezi: {
        q: "Coborâm iar, în urma unui robot fără oameni în el, numit Nereus. Robotul e legat de navă printr-un fir. Cât de gros crezi că e firul?",
        opts: ["Cam cât un fir de păr", "Cam cât un creion", "Cam cât o sfoară de rufe"],
        ans: 0,
        explic: "Cam cât un fir de păr. Prin el trec imaginile de pe fund."
      },
      bucati: [
        {
          text: "Nereus era un robot, fără oameni în el. A coborât în Challenger Deep pe 31 mai 2009, la 10.902 metri. Piloții îl conduceau de pe o navă, la suprafață.",
          q: "Unde erau piloții lui Nereus?",
          opts: ["Pe o navă, la suprafață", "Într-o stație de pe uscat", "Într-un submarin mic, lângă robot"],
          ans: 0,
          dovada: "Piloții îl conduceau de pe o navă",
          vizual: { tip: "adancime", metri: 10902 },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean"
        },
        {
          text: "Un fir subțire, aproape cât un fir de păr, ducea imaginile pe navă. Piloții vedeau fundul în direct. Nereus putea să înoate și fără fir, singur, dar în groapă a folosit firul.",
          q: "Ce ducea firul subțire pe navă?",
          opts: ["Imagini în direct de pe fund", "Probele de pământ adunate de robot", "Curent pentru farul robotului"],
          ans: 0,
          dovada: "ducea imaginile pe navă",
          vizual: { tip: "lant", pasi: [{ emoji: "🤖", nume: "robotul filmează" }, { emoji: "🧵", nume: "fir subțire" }, { emoji: "🚢", nume: "piloții văd pe navă" }] },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean"
        },
        {
          text: "Nereus a stat pe fund peste zece ore. Oamenii din 1960 au stat cam 20 de minute. Robotul a avut mult mai mult timp să se uite în jur.",
          q: "Cât a stat Nereus pe fund, față de oamenii din 1960?",
          opts: ["Mult mai mult, peste zece ore", "La fel de puțin, 20 de minute", "Un pic mai mult, cam o oră"],
          ans: 0,
          dovada: "Nereus a stat pe fund peste zece ore.",
          vizual: { tip: "cantar", stanga: { emoji: "🧑", nume: "oamenii din 1960 (minute)", cat: 20 }, dreapta: { emoji: "🤖", nume: "Nereus, cel puțin (minute)", cat: 600 }, text: "robotul a stat jos de mult mai mult timp" },
          sursa: "https://www.whoi.edu/press-room/news-release/hybrid-remotely-operated-vehicle-nereus-reaches-deepest-part-of-the-ocean https://spectrum.ieee.org/don-walsh-describes-the-trip-to-the-bottom-of-the-mariana-trench"
        },
        {
          text: "Cu brațul lui, Nereus a luat probe de pământ și pietre de pe fund. A lăsat acolo și o plăcuță, pe care s-au semnat oamenii de pe navă.",
          q: "Ce a lăsat Nereus pe fund?",
          opts: ["O plăcuță semnată de oamenii de pe navă", "Un steag al țării care a făcut robotul", "O cameră de filmat, rămasă să filmeze"],
          ans: 0,
          dovada: "A lăsat acolo și o plăcuță",
          vizual: { tip: "imagine", emoji: "🤖🪧", text: "o plăcuță lăsată pe fundul gropii" },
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
        pasi: ["Ia o foaie cu pătrățele și încadrează un pătrat de 10 pătrățele pe lățime și 10 pe înălțime.", "Colorează cu albastru 29 de pătrățele, în rânduri.", "Uită-te la pătrățelele rămase albe."],
        ceObservi: "Cele 29 de pătrățele albastre sunt partea de fund care e pe hartă, cam 3 din 10. Pătrățelele albe sunt partea care nu e încă pe hartă.",
        cuAdult: false
      },
      adancime: 8000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre harta fundului oceanului?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🗺️", "nume": "Harta arată dealurile și văile de sub apă", "cutie": 0}, {"emoji": "🚢", "nume": "Navele fac harta cu un aparat numit sonar", "cutie": 0}, {"emoji": "🔢", "nume": "Pe hartă sunt cam 3 părți din 10 din fundul oceanului", "cutie": 0}, {"emoji": "👀", "nume": "Oamenii au văzut aproape tot fundul adânc", "cutie": 1}, {"emoji": "🌏", "nume": "Seabed 2030 vrea harta doar pentru Pacific", "cutie": 1}], "bravo": "Gata. Încă ne rămâne mult de descoperit."},
      ceCrezi: {
        q: "Pe ecranul submarinului nostru galben apare harta fundului. Multe locuri sunt goale. Ce crezi că folosesc navele ca să facă harta fundului?",
        opts: ["Un sonar, care trimite sunete în apă", "Camere de filmat, coborâte pe cablu", "O sfoară lungă cu o piatră"],
        ans: 0,
        explic: "Un sonar. Navele trimit sunete spre fund și ascultă ecoul, apoi fac harta din ce află."
      },
      bucati: [
        {
          text: "O hartă a fundului arată dealurile și văile de sub apă. Navele trimit sunete spre fund, cu un aparat numit sonar, și ascultă ecoul. Hărțile Lunii și ale lui Marte sunt mai detaliate.",
          q: "Ce arată harta fundului oceanului?",
          opts: ["Dealurile și văile de sub apă", "Câți pești trăiesc acolo", "Cum se schimbă apa în fiecare zi"],
          ans: 0,
          dovada: "O hartă a fundului arată dealurile și văile de sub apă.",
          vizual: { tip: "imagine", emoji: "🗺️🚢", text: "harta fundului, făcută de nave cu sonar" },
          sursa: "https://oceanservice.noaa.gov/news/jun22/seabed-2030.html https://science.nasa.gov/earth/earth-observatory/new-view-of-the-deepest-trench-77640 https://www.scientificamerican.com/article/do-we-really-know-less-about-the-deep-sea-than-the-moon-or-mars/"
        },
        {
          text: "În aprilie 2026, aproape 29 din 100 de părți din fundul oceanului erau pe hartă. Asta înseamnă cam 3 din 10. Restul, cam 71 din 100, nu e încă pe hartă.",
          q: "Cât din fundul oceanului era pe hartă în aprilie 2026?",
          opts: ["Cam 3 din 10 părți", "Cam 7 din 10 părți", "Aproape tot, 9 din 10 părți"],
          ans: 0,
          dovada: "aproape 29 din 100 de părți",
          vizual: { tip: "cantar", stanga: { emoji: "🗺️", nume: "pus pe hartă, din 100 de părți", cat: 28.7 }, dreapta: { emoji: "❓", nume: "încă nepus pe hartă, din 100 de părți", cat: 71.3 }, text: "cam 3 din 10 sunt pe hartă, restul nu" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        },
        {
          text: "Imaginează-ți fundul adânc tăiat în 100.000 de bucăți. Oamenii au văzut cu ochii lor mai puțin de una. E mai puțin decât un fir de nisip dintr-o mână plină.",
          q: "Cât din fundul adânc au văzut oamenii cu ochii lor?",
          opts: ["Aproape nimic, cât un fir de nisip dintr-o mână", "Cam jumătate din tot fundul adânc de pe Pământ", "Aproape tot"],
          ans: 0,
          dovada: "Oamenii au văzut cu ochii lor mai puțin de una.",
          vizual: { tip: "imagine", emoji: "👀🌊", text: "aproape tot fundul adânc nu a fost văzut" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        },
        {
          text: "Un proiect numit Seabed 2030 adună hărțile făcute de mulți oameni. Vrea o hartă completă a fundului oceanului. Toate datele lui intră într-o hartă gratuită, pentru oricine.",
          q: "Ce vrea proiectul Seabed 2030?",
          opts: ["O hartă completă a fundului oceanului", "Să filmeze tot fundul adânc, cu roboți", "Să măsoare adâncimea doar în Pacific"],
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
        ceObservi: "Oamenii de știință au poreclit trei pești-melc după culori: mov, roz și albastru. Doar cel mov a fost prins, ceilalți au fost filmați.",
        cuAdult: false
      },
      adancime: 7500,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre animalele găsite de curând?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🟣", "nume": "Peștele-melc mov are cam 9 centimetri", "cutie": 0}, {"emoji": "🎣", "nume": "Toți cei trei pești au fost prinși", "cutie": 1}, {"emoji": "🦐", "nume": "Numele plasticus vine de la plasticul din corpul lui", "cutie": 0}, {"emoji": "🌎", "nume": "Groapa Atacama e lângă America de Sud", "cutie": 0}, {"emoji": "🪨", "nume": "Peștii noi au solzi tari, ca de armură", "cutie": 1}], "bravo": "Gata. Ai ținut minte ce s-a găsit de curând."},
      ceCrezi: {
        q: "Farul submarinului nostru galben prinde un animal pe care poate nu l-a mai văzut nimeni. Câte dintre animalele oceanului crezi că nu au fost încă descoperite?",
        opts: ["Cam 1 din 10, aproape toate sunt găsite", "Cam 1 din 2", "Cam 2 din 3, poate chiar mai multe"],
        ans: 2,
        explic: "Cam 2 din 3, poate chiar mai multe. Oamenii de știință estimează că cele mai multe nu sunt încă descoperite."
      },
      bucati: [
        {
          text: "În 2018, oamenii de știință au filmat trei pești-melc în Groapa Atacama. Păreau să fie feluri noi. Groapa e lângă coasta Americii de Sud. Peștii au aripioare delicate și corpul transparent.",
          q: "Unde au fost filmați cei trei pești-melc?",
          opts: ["În Groapa Atacama, lângă America de Sud", "În Groapa Marianelor, lângă Japonia și Filipine", "Lângă Polul Nord"],
          ans: 0,
          dovada: "în Groapa Atacama",
          vizual: { tip: "imagine", emoji: "🐟🌫️", text: "pești-melc cu corp transparent" },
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
          text: "În 2020, cercetătorii au găsit un amfipod nou și i-au dat un nume. Trăiește în Groapa Marianelor. Înăuntrul lui era plastic, la fel ca cel din sticlele de apă. L-au numit Eurythenes plasticus, adică „de la plastic”.",
          q: "De ce se numește noul amfipod plasticus?",
          opts: ["Au găsit plastic în corpul lui", "Trăiește în sticle de plastic aruncate", "Are corpul lucios ca plasticul"],
          ans: 0,
          dovada: "Înăuntrul lui era plastic",
          vizual: { tip: "imagine", emoji: "🦐🧴", text: "un animal nou, cu plastic în corp" },
          sursa: "https://www.ncl.ac.uk/press/articles/archive/2020/03/eurythenes-plasticus-/"
        },
        {
          text: "Oamenii de știință au făcut calcule. În ocean sunt între 700.000 și un milion de feluri de ființe vii. Cam două treimi, poate chiar mai multe, nu sunt încă descoperite. În fiecare an se confirmă aproape 2.000 de feluri noi.",
          q: "Câte feluri noi se confirmă în fiecare an?",
          opts: ["Aproape 2.000", "Aproape 20", "Aproape 200.000"],
          ans: 0,
          dovada: "aproape 2.000 de feluri noi",
          vizual: { tip: "cantar", stanga: { emoji: "🔍", nume: "descoperite, din 3 părți", cat: 1 }, dreapta: { emoji: "❓", nume: "încă nedescoperite, din 3 părți", cat: 2 }, text: "cam 2 din 3 nu sunt încă descoperite" },
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        }
      ],
      foto: [
        {
          emoji: "🟣",
          nume: "Peștele-melc mov",
          adancime: 7500,
          fapt: "Peștele-melc mov din Groapa Atacama are cam 9 centimetri și corpul transparent. A fost prins doar unul.",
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
        pasi: ["Stai lângă o fereastră închisă, cu hârtia și creionul.", "Uită-te afară timp de 2 minute și notează tot ce se mișcă.", "Citește-ți lista și numără câte lucruri ai văzut."],
        ceObservi: "Așa lucrează și cei de pe navă: privesc imaginile care vin și notează ce văd. Echipa din Atacama a strâns peste patru zile și patru nopți de filmări.",
        cuAdult: false
      },
      adancime: 8000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre munca de pe navă?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🌙", "nume": "Cercetătoarea a lucrat dimineața devreme și noaptea", "cutie": 0}, {"emoji": "📷", "nume": "Camerele au coborât pe fund de 27 de ori", "cutie": 0}, {"emoji": "🎈", "nume": "O cameră lasă jos greutăți și urcă singură", "cutie": 0}, {"emoji": "🖼️", "nume": "Echipa a strâns doar 11 poze", "cutie": 1}, {"emoji": "😴", "nume": "Nava se oprește noaptea, cât dorm toți", "cutie": 1}], "bravo": "Gata. Ai văzut cum se lucrează pe o navă de cercetare."},
      ceCrezi: {
        q: "Urcăm încet spre navă, la lumina zilei. Cu cine crezi că împarte camera un om de știință, pe o navă de explorare?",
        opts: ["Cu un alt om din echipă", "Cu nimeni, fiecare are camera lui", "Cu căpitanul navei"],
        ans: 0,
        explic: "Cu un alt om din echipă. O cercetătoare povestește că a împărțit camera cu o colegă."
      },
      bucati: [
        {
          text: "O cercetătoare a povestit despre o expediție de nouă zile, din 2024. A avut o tură dimineața devreme și una noaptea. Nava lucrează și în timp ce dormi tu.",
          q: "Când a lucrat cercetătoarea pe navă?",
          opts: ["Dimineața devreme și noaptea", "Numai la prânz, când e soare mare", "Numai după-amiaza"],
          ans: 0,
          dovada: "o tură dimineața devreme și una noaptea",
          vizual: { tip: "imagine", emoji: "🌙🚢", text: "schimburi de lucru, dimineața devreme și noaptea" },
          sursa: "https://www.ncei.noaa.gov/news/NCEIScientistatSea"
        },
        {
          text: "Mare parte din timp, ea a stat în camera de control a navei. Echipa urmărea acolo datele care veneau. Într-o după-amiază, pe ecrane a apărut un crater de vulcan. Era la vreo 1.500 de metri sub apă.",
          q: "Ce făcea echipa în camera de control?",
          opts: ["Urmărea datele care veneau pe ecrane", "Conducea nava ca un căpitan, la volan", "Desena hărți pe hârtie, cu creionul"],
          ans: 0,
          dovada: "Echipa urmărea acolo datele care veneau.",
          vizual: { tip: "adancime", metri: 1500 },
          sursa: "https://www.ncei.noaa.gov/news/NCEIScientistatSea"
        },
        {
          text: "În Groapa Atacama, echipa a coborât camere pe fund de 27 de ori. Toate filmările la un loc țin peste patru zile și patru nopți. Pe lângă ele, mai au și 11.000 de poze.",
          q: "De câte ori au coborât camerele?",
          opts: ["De 27 de ori", "De 7 ori", "De 270 de ori"],
          ans: 0,
          dovada: "de 27 de ori",
          vizual: { tip: "numar", n: 27, emoji: "📷" },
          sursa: "https://www.popsci.com/new-species-snailfish-deep-trenches/"
        },
        {
          text: "Unele camere de adâncime coboară fără cablu, trase în jos de niște greutăți. Jos filmează animalele care vin la momeală. Apoi nava le trimite un semnal prin apă. Ele lasă greutățile jos și urcă singure.",
          q: "Cum urcă o cameră de pe fund?",
          opts: ["Lasă jos niște greutăți și urcă singură", "Nava o trage în sus cu un cablu lung", "Un robot o ridică de pe fund"],
          ans: 0,
          dovada: "Ele lasă greutățile jos și urcă singure.",
          vizual: { tip: "lant", pasi: [{ emoji: "⬇️", nume: "coboară singură pe fund" }, { emoji: "📷", nume: "filmează animalele" }, { emoji: "📡", nume: "primește semnalul navei" }, { emoji: "⬆️", nume: "lasă greutățile și urcă" }] },
          sursa: "https://schmidtocean.org/cruise-log-post/if-you-love-something-let-it-go/"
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
        ceObservi: "Așa pornesc și cercetătorii: de la o întrebare la care nu are încă nimeni răspuns. Cercetătorii oceanului caută lucruri neobișnuite și neașteptate.",
        cuAdult: false
      },
      adancime: 8300,
      joc: {"tip": "sortare", "cerinta": "Recapitulare din tot caietul. Știm sau nu știm încă?", "cutii": ["Știm", "Nu știm încă"], "elemente": [{"emoji": "🐟", "nume": "Dacă trăiesc pești mai adânc de 8.400 de metri", "cutie": 1}, {"emoji": "🧑", "nume": "Cine a ajuns primul în Challenger Deep, în 1960", "cutie": 0}, {"emoji": "📏", "nume": "Cât de adâncă e groapa, la metru", "cutie": 1}, {"emoji": "🌊", "nume": "Cum arată cea mai mare parte a fundului adânc", "cutie": 1}, {"emoji": "🎥", "nume": "Un pește-melc a fost filmat la 8.336 de metri", "cutie": 0}], "bravo": "Gata. Acum știi ce știm și ce rămâne de aflat."},
      ceCrezi: {
        q: "Am urcat aproape de lumină, pe drumul spre casă. Crezi că oamenii au găsit deja toți peștii din ocean?",
        opts: ["Da, i-au găsit pe toți", "Nu, în adânc mai sunt animale noi de găsit", "Aproape toți, mai lipsesc doar câțiva"],
        ans: 1,
        explic: "Nu. Oamenii de știință cred că în ocean mai sunt multe animale necunoscute, și poate printre ele și pești."
      },
      bucati: [
        {
          text: "Cineva a spus că a văzut un pește plat sub 10.000 de metri. Oamenii se îndoiesc de asta. Poate era un castravete de mare, un animal fără oase.",
          q: "E sigur că s-a văzut un pește plat sub 10.000 de metri?",
          opts: ["Nu e sigur, oamenii se îndoiesc de asta", "E sigur, a fost filmat de multe ori", "E sigur, a fost prins și adus sus"],
          ans: 0,
          dovada: "Oamenii se îndoiesc de asta",
          vizual: { tip: "adancime", metri: 10000 },
          sursa: "https://www.nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html"
        },
        {
          text: "Cam două treimi din animalele oceanului nu sunt încă descoperite. Poate sunt chiar mai multe. Nu știm încă ce fel de animale sunt.",
          q: "Ce spun oamenii de știință despre animalele încă necunoscute?",
          opts: ["Sunt cam două treimi, poate chiar mai multe", "Sunt foarte puține, sub o zecime", "Sunt toate prea mici și prea ascunse ca să le găsim"],
          ans: 0,
          dovada: "Cam două treimi din animalele oceanului nu sunt încă descoperite.",
          sursa: "https://oceanexplorer.noaa.gov/facts/explored.html"
        },
        {
          text: "Nici adâncimea exactă a gropii nu e sigură. Trei surse dau trei numere: 10.935, 10.983 și 10.994 de metri. Toate sunt între 10.900 și 11.000.",
          q: "Care e adâncimea gropii, după aceste trei surse?",
          opts: ["Între 10.900 și 11.000 de metri", "Între 8.000 și 9.000 de metri", "Exact 10.000 de metri"],
          ans: 0,
          dovada: "Toate sunt între 10.900 și 11.000.",
          vizual: { tip: "adancime", metri: 10983 },
          sursa: "https://www.nationalgeographic.com/science/article/accidental-implosion-yields-new-measurement-for-oceans-deepest-point https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean https://science.nasa.gov/earth/earth-observatory/new-view-of-the-deepest-trench-77640"
        },
        {
          text: "Cercetătorii oceanului spun că explorarea înseamnă să cauți lucruri neobișnuite și neașteptate. Cea mai mare parte din fundul adânc n-a fost văzută încă de oameni.",
          q: "Ce caută exploratorii în adânc?",
          opts: ["Lucruri neobișnuite și neașteptate", "Doar lucruri pe care le știm deja", "Doar animale mari, ușor de văzut"],
          ans: 0,
          dovada: "lucruri neobișnuite și neașteptate",
          vizual: { tip: "imagine", emoji: "🔦🌊", text: "tot ce nu am văzut încă" },
          sursa: "https://oceanexplorer.noaa.gov/?p=1856 https://oceanexplorer.noaa.gov/facts/explored.html"
        }
      ],
      foto: []
    }
  ]
});
