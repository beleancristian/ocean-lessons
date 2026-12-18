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
        ceObservi: "Apa din frigider îți răcește mâinile. Pe fundul oceanului apa are sub 4 grade și nu se încălzește niciodată, nici vara. Animalele de acolo trăiesc tot timpul în frig.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Câmpia adâncă: așa e sau nu e așa?", "cutii": ["Așa e", "Nu e așa"], "elemente": [{"emoji": "🛣️", "nume": "Foarte plată", "cutie": 0}, {"emoji": "🟫", "nume": "Acoperită cu mâl", "cutie": 0}, {"emoji": "🧊", "nume": "Apă aproape înghețată", "cutie": 0}, {"emoji": "☀️", "nume": "Lumină de la soare", "cutie": 1}, {"emoji": "⛰️", "nume": "Plină de munți abrupți", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul nostru a trecut de 4.000 de metri și a aprins farul. Cum crezi că arată locul în care ajungem?",
        opts: ["Un loc plin de stânci ascuțite și crăpături", "O câmpie lată și aproape netedă", "O plajă cu nisip auriu"],
        ans: 1,
        explic: "O câmpie lată și aproape netedă, acoperită cu mâl, adică noroi moale."
      },
      bucati: [
        {
          text: "Submarinul nostru a coborât sub 4.000 de metri. Aici începe câmpia adâncă, adică fundul oceanului. Ea ține până la 6.000 de metri. Sunt 2.000 de metri, cam cât 6 Turnuri Eiffel puse unul peste altul.",
          q: "Până la ce adâncime ține câmpia adâncă?",
          opts: ["Până la 5.000 de metri", "Până la 6.000 de metri", "Până la 11.000 de metri"],
          ans: 1,
          dovada: "Ea ține până la 6.000 de metri.",
          vizual: { tip: "adancime", metri: 6000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Fundul câmpiei e unul dintre cele mai plate locuri de pe Pământ. Imaginează-ți că mergi 300 de metri, cam cât 3 terenuri de fotbal. De obicei ai urca cel mult cât o riglă de 30 de centimetri.",
          q: "Cum e fundul câmpiei adânci în cele mai multe locuri?",
          opts: ["Foarte plat, aproape fără pante", "Plin de dealuri mari, unul după altul", "Cu trepte late, ca o scară"],
          ans: 0,
          dovada: "unul dintre cele mai plate locuri de pe Pământ",
          vizual: { tip: "cantar", stanga: { emoji: "📏", nume: "cât urci pe 300 de metri (centimetri)", cat: 30 }, dreapta: { emoji: "🥅", nume: "cât mergi (centimetri)", cat: 30000 }, text: "pe 300 de metri urci cel mult cât o riglă" },
          sursa: "https://utmsi.utexas.edu/science-and-the-sea/radio-program/abyssal-plains/"
        },
        {
          text: "În multe locuri, fundul e acoperit cu mâl, adică noroi moale. Mâlul se strânge foarte încet, de-a lungul multor ani. În unele locuri, stratul de mâl e gros de sute de metri.",
          q: "Ce este mâlul de pe fundul oceanului?",
          opts: ["Noroi moale, strâns încet în timp", "Nisip uscat, adus de vânt de pe uscat", "Piatră tare, dar rece"],
          ans: 0,
          dovada: "fundul e acoperit cu mâl, adică noroi moale",
          vizual: { tip: "imagine", emoji: "🟫🌊", text: "mâl: noroi moale pe fundul oceanului" },
          sursa: "https://utmsi.utexas.edu/science-and-the-sea/radio-program/abyssal-plains/ https://oceanexplorer.noaa.gov/ocean-facts/"
        },
        {
          text: "Apa de aici e aproape înghețată, sub 4 grade. Nu ajunge nicio rază de soare. Hrana cade de sus, ca zăpada marină din caietul 3. Unele animale mănâncă doar o dată la câteva luni.",
          q: "Cum ajunge hrana la animalele din câmpia adâncă?",
          opts: ["Cade de sus, ca o ninsoare", "O vânează la suprafață", "O cresc din plante de pe fund"],
          ans: 0,
          dovada: "Hrana cade de sus, ca zăpada marină din caietul 3.",
          vizual: { tip: "lant", pasi: [{ emoji: "❄️", nume: "zăpada marină cade de sus" }, { emoji: "🦐", nume: "animalele de pe fund" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/the-deep-ocean-is-more-dynamic-than-you-think/ https://utmsi.utexas.edu/science-and-the-sea/radio-program/abyssal-plains/"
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
        titlu: "Un castravete-porc mărime naturală",
        aiNevoie: ["o riglă", "hârtie", "un creion"],
        pasi: ["Cu rigla, desenează pe hârtie o linie de 17 centimetri.", "Desenează în jurul liniei un corp moale, ca un cârnat gros.", "Adaugă dedesubt picioare lungi și subțiri."],
        ceObservi: "Un castravete-porc mare are cel mult 17 centimetri, cam cât un telefon. Stă pe picioare lungi, deasupra mâlului pe care îl mănâncă.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre castraveții de mare?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🐛", "nume": "Sunt animale, nu legume", "cutie": 0}, {"emoji": "🦔", "nume": "Au țepi ca ariciul de mare", "cutie": 1}, {"emoji": "🟫", "nume": "Mănâncă mâl", "cutie": 0}, {"emoji": "🥒", "nume": "Castravetele-porc are 1,5 metri", "cutie": 1}, {"emoji": "🌊", "nume": "Unul înoată des", "cutie": 0}]},
      ceCrezi: {
        q: "Farul submarinului arată niște bulgări moi care se mișcă încet pe mâl. Ce crezi că fac ei acolo?",
        opts: ["Mănâncă mâlul de sub ei", "Își păzesc ouăle de peștii flămânzi", "Vânează pești mici"],
        ans: 0,
        explic: "Mănâncă mâlul. În el sunt bucățele de hrană căzute de sus."
      },
      bucati: [
        {
          text: "Castraveții de mare sunt animale, nu legume. Sunt rude îndepărtate cu steaua de mare și cu ariciul de mare. Pielea lor e moale, nu au țepi. În lume sunt peste o mie de feluri.",
          q: "Ce sunt castraveții de mare?",
          opts: ["Animale, rude cu steaua de mare", "Plante moi, care cresc pe fund, ca algele", "Pești fără solzi"],
          ans: 0,
          dovada: "Castraveții de mare sunt animale, nu legume.",
          vizual: { tip: "imagine", emoji: "🥒🌊", text: "animal moale, fără țepi, nu legumă" },
          sursa: "https://oceanservice.noaa.gov/facts/seacuke.html"
        },
        {
          text: "Un castravete de mare trăiește în câmpia adâncă: castravetele-porc, între 1.000 și 6.000 de metri. Stă pe picioare lungi, deasupra mâlului. Ajunge cel mult la 17 centimetri, cam cât un telefon.",
          q: "Cum stă castravetele-porc pe fund?",
          opts: ["Pe picioare lungi, peste mâl", "Îngropat în mâl, ca o scoică", "Prins de o stâncă, ca un coral"],
          ans: 0,
          dovada: "Stă pe picioare lungi, deasupra mâlului.",
          vizual: { tip: "marime", emoji: "🥒", metri: 0.17, nume: "castravetele-porc, cel mult" },
          sursa: "https://www.mbari.org/animal/sea-pig/"
        },
        {
          text: "Castraveții de mare mănâncă mâl. În mâl sunt bucățele de plante și animale moarte, căzute de sus. Cu niște picioare mici din jurul gurii, ei adună bucățelele de hrană.",
          q: "De ce mănâncă castraveții de mare mâl?",
          opts: ["În mâl sunt resturi de hrană", "Mâlul îi ajută să stea pe loc, pe fund", "Mâlul le face pielea mai tare și mai groasă"],
          ans: 0,
          dovada: "În mâl sunt bucățele de plante și animale moarte, căzute de sus.",
          vizual: { tip: "lant", pasi: [{ emoji: "🍂", nume: "bucățele moarte, căzute de sus" }, { emoji: "🥒", nume: "castravetele de mare" }] },
          sursa: "https://www.mbari.org/?p=86751 https://oceanservice.noaa.gov/facts/seacuke.html"
        },
        {
          text: "Cei mai mulți se târăsc pe fund. Ei înoată doar când sunt în pericol. Unul de la mare adâncime înoată des: își mișcă niște flapuri, ca niște aripioare, și se ridică de pe fund.",
          q: "Cum se ridică de pe fund castravetele de mare care înoată des?",
          opts: ["Mișcă niște flapuri, ca aripioarele", "Își umflă corpul cu apă, ca un balon", "Se împinge cu picioarele lungi"],
          ans: 0,
          dovada: "își mișcă niște flapuri, ca niște aripioare",
          vizual: { tip: "imagine", emoji: "🥒💨", text: "un castravete de mare care înoată" },
          sursa: "https://oceanexplorer.noaa.gov/ocean-fact/what-is-a-headless-chicken-monster/"
        }
      ],
      foto: [
        {
          emoji: "🥒",
          nume: "Castravete-porc",
          adancime: 4000,
          fapt: "Castravetele-porc stă pe picioare lungi, deasupra mâlului, și mănâncă mâl. Trăiește între 1.000 și 6.000 de metri adâncime.",
          sursa: "https://www.mbari.org/animal/sea-pig/"
        }
      ]
    },
    {
      id: "z4-03",
      titlu: "Peștele-trepied: stă pe aripioare ca pe picioare",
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
      joc: {"tip": "sortare", "cerinta": "Ce face peștele-trepied și ce nu face?", "cutii": ["Face", "Nu face"], "elemente": [{"emoji": "🔺", "nume": "Stă pe fire lungi din aripioare", "cutie": 0}, {"emoji": "🌀", "nume": "Stă cu fața spre curent", "cutie": 0}, {"emoji": "⏳", "nume": "Așteaptă hrana pe loc", "cutie": 0}, {"emoji": "🏃", "nume": "Aleargă pe fund după pradă", "cutie": 1}, {"emoji": "⛏️", "nume": "Sapă mâlul cu botul", "cutie": 1}]},
      ceCrezi: {
        q: "Farul submarinului a găsit un pește care nu înoată, ci stă nemișcat pe fund. Ce crezi că face acolo?",
        opts: ["Așteaptă să-i vină hrana", "Doarme, ca un pește obosit", "Sapă după viermi în mâl"],
        ans: 0,
        explic: "Stă și așteaptă ca hrana să vină cu curentul."
      },
      bucati: [
        {
          text: "Peștele-trepied trăiește între 900 și 4.720 de metri adâncime. Stă pe fund. El e sprijinit pe fire foarte lungi din aripioarele de sub burtă și din coadă. Sunt ca trei picioare.",
          q: "Pe ce se sprijină peștele-trepied?",
          opts: ["Pe fire lungi din aripioare și coadă", "Pe niște picioare mici și groase, ca de crab", "Pe pietre pe care le cară după el"],
          ans: 0,
          dovada: "sprijinit pe fire foarte lungi din aripioarele de sub burtă și din coadă",
          vizual: { tip: "adancime", metri: 4720 },
          sursa: "https://fishesofaustralia.net.au/home/species/2779 https://fishbase.se/summary/SpeciesSummary.php?id=9136"
        },
        {
          text: "Peștele stă cu fața spre curent. Își ține aripioarele din față ridicate, ca să simtă prada adusă de apă. Mănâncă mai ales crustacee mici, cam ca cele din plancton.",
          q: "Cum își găsește hrana peștele-trepied?",
          opts: ["Așteaptă pe loc și simte curentul", "Aleargă pe fund după pradă, ca un crab", "Sapă mâlul cu botul, să scoată viermi"],
          ans: 0,
          dovada: "Peștele stă cu fața spre curent.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "crustacee mici" }, { emoji: "🐟", nume: "peștele-trepied" }] },
          sursa: "https://fishbase.se/summary/SpeciesSummary.php?id=9136 https://fishesofaustralia.net.au/home/species/2779"
        },
        {
          text: "Peștele-trepied ajunge cel puțin la 37 de centimetri. E mai lung decât o riglă de școală de 30 de centimetri. Nu e mare, dar cu picioarele lui lungi pare mult mai înalt.",
          q: "Cât de lung e peștele-trepied față de o riglă de 30 de centimetri?",
          opts: ["Puțin mai lung", "De trei ori mai lung", "Mult mai scurt"],
          ans: 0,
          dovada: "E mai lung decât o riglă de școală de 30 de centimetri.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.37, nume: "peștele-trepied, cel puțin" },
          sursa: "https://fishesofaustralia.net.au/home/species/2779"
        },
        {
          text: "Fiecare pește-trepied are în același corp și părți de mamă, și părți de tată. Un pește de felul ăsta e și mamă, și tată în același timp.",
          q: "Ce e neobișnuit la corpul unui pește-trepied?",
          opts: ["Are părți de mamă și de tată în același corp", "Are două inimi și sânge albastru, ca o caracatiță", "Are ochi mari pe vârful tuturor aripioarelor"],
          ans: 0,
          dovada: "Fiecare pește-trepied are în același corp și părți de mamă, și părți de tată.",
          sursa: "https://fishesofaustralia.net.au/home/species/2779"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Peștele-trepied",
          adancime: 4000,
          fapt: "Peștele-trepied stă pe fire lungi din aripioare și coadă, cu fața spre curent. Se întâlnește de la 900 până la 4.720 de metri adâncime.",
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
        titlu: "Aripioare lângă urechi",
        aiNevoie: ["mâinile tale"],
        pasi: ["Stai în picioare și ține mâinile îndoite lângă urechi.", "Mișcă palmele încet în sus și în jos, de 10 ori, ca două aripioare.", "Închide ochii și imaginează-ți că plutești în apă."],
        ceObservi: "Caracatița Dumbo are aripioare mari lângă ochi, ca niște urechi. Bate din ele și înoată, fără să împingă apa afară, ca alte caracatițe.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Caracatița Dumbo: așa e sau nu e așa?", "cutii": ["Așa e", "Nu e așa"], "elemente": [{"emoji": "👂", "nume": "Are aripioare ca niște urechi", "cutie": 0}, {"emoji": "🪽", "nume": "Înoată bătând din aripioare", "cutie": 0}, {"emoji": "📏", "nume": "Cele mai multe au 20-30 de centimetri", "cutie": 0}, {"emoji": "🏃", "nume": "Aleargă pe fund pe picioare lungi", "cutie": 1}, {"emoji": "🐋", "nume": "E mare cât o balenă", "cutie": 1}]},
      ceCrezi: {
        q: "Un animal cu două aripioare mari trece pe lângă submarin, la 4.000 de metri. Ce crezi că ar putea mânca?",
        opts: ["Plancton, filtrat din apă, ca o balenă", "Melci, viermi și crustacee mici", "Pești mari, vânați în haită"],
        ans: 1,
        explic: "Melci, viermi și crustacee mici, găsite pe fund."
      },
      bucati: [
        {
          text: "Caracatița Dumbo are două aripioare mari, deasupra ochilor. Ele seamănă cu urechile elefantului Dumbo din desenul animat. De aceea i se spune așa.",
          q: "De ce se numește caracatița Dumbo?",
          opts: ["Are aripioare ca urechile lui Dumbo", "E la fel de grea și de mare ca un elefant", "Scoate un sunet puternic, ca un elefant"],
          ans: 0,
          dovada: "Ele seamănă cu urechile elefantului Dumbo din desenul animat.",
          vizual: { tip: "imagine", emoji: "🐙🐘", text: "aripioare mari, ca urechile lui Dumbo" },
          sursa: "https://oceanexplorer.noaa.gov/?p=14491"
        },
        {
          text: "Caracatițele obișnuite se mișcă împingând apa afară, ca un jet. Îți amintești de caracatița cu trei inimi? Caracatița Dumbo aproape nu mai face asta. Ea înoată bătând din aripioare.",
          q: "Cum înoată de obicei caracatița Dumbo?",
          opts: ["Bătând din aripioarele de lângă ochi", "Împingând apa afară cu putere, ca un jet", "Târându-se pe brațe, ca un crab"],
          ans: 0,
          dovada: "Ea înoată bătând din aripioare.",
          vizual: { tip: "imagine", emoji: "🐙🌊", text: "înoată bătând din aripioare" },
          sursa: "https://oceanexplorer.noaa.gov/?p=14491"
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
          text: "De obicei trăiește la 3.000 sau 4.000 de metri. În 2019, o cameră a filmat una la 6.957 de metri, în Groapa Java. Nicio caracatiță nu fusese văzută până atunci atât de adânc.",
          q: "Ce a fost neobișnuit la caracatița filmată în Groapa Java?",
          opts: ["Era cea mai adâncă caracatiță văzută vreodată", "Era cea mai mare și mai grea caracatiță din lume", "Era singura care stătea pe loc"],
          ans: 0,
          dovada: "Nicio caracatiță nu fusese văzută până atunci atât de adânc.",
          vizual: { tip: "adancime", metri: 6957 },
          sursa: "https://phys.org/news/2020-06-footage-captured-cephalopod-deepest-ocean.html https://boem.gov/newsroom/ocean-science-news/dumbo-octopus-whimsical-survivor-deep"
        }
      ],
      foto: [
        {
          emoji: "🐙",
          nume: "Caracatița Dumbo",
          adancime: 4000,
          fapt: "Caracatița Dumbo înoată bătând din aripioarele de lângă ochi. Una a fost filmată la 6.957 de metri, cea mai adâncă caracatiță văzută.",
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
        pasi: ["Desenează în mijlocul foii un corp mic, cât o monedă.", "Desenează opt picioare lungi și subțiri, patru de fiecare parte.", "Desenează la vârful fiecărui picior o steluță: lumina de pe picioare."],
        ceObservi: "Păianjenul de mare uriaș are picioare foarte lungi, mult mai lungi decât corpul. La unele feluri, lumina vine chiar din picioare.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Păianjenul de mare uriaș: adevărat sau fals?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🦵", "nume": "Are opt picioare lungi", "cutie": 0}, {"emoji": "🥤", "nume": "Mănâncă cu o trompă, ca un pai", "cutie": 0}, {"emoji": "🕸️", "nume": "Țese o plasă ca să prindă hrana", "cutie": 1}, {"emoji": "✨", "nume": "La unii, lumina vine din picioare", "cutie": 0}, {"emoji": "🟫", "nume": "Mănâncă mâl, ca castravetele de mare", "cutie": 1}]},
      ceCrezi: {
        q: "Pe fund trece încet un animal cu picioare uriașe, mai lungi decât corpul. Ce crezi că face cu ele?",
        opts: ["Merge pe ele pe fundul oceanului", "Înoată, bătând cu ele ca niște vâsle", "Prinde cu ele pradă, ca într-o plasă"],
        ans: 0,
        explic: "Merge pe ele. Picioarele lungi îl duc ușor pe fundul adânc."
      },
      bucati: [
        {
          text: "Păianjenul de mare uriaș are opt picioare lungi și subțiri. Ele îl duc ușor pe fundul adânc. Trăiește până la 4.000 de metri adâncime. Ajunge cam la jumătate de metru.",
          q: "Cât de mare ajunge un păianjen de mare uriaș?",
          opts: ["Cam 50 de centimetri", "Cam 5 centimetri", "Cam 1,3 metri, cât tine"],
          ans: 0,
          dovada: "Ajunge cam la jumătate de metru.",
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
          text: "În 2017, lângă Australia, cercetătorii au cercetat ape adânci. Au cercetat între 1.000 și 5.000 de metri. Au găsit doi păianjeni de mare uriași cu lumină în picioare. Nimeni nu știe încă la ce le folosește.",
          q: "Din ce parte a corpului vine lumina păianjenilor de mare?",
          opts: ["Din picioare", "Din ochii lui mari", "Din trompa lungă"],
          ans: 0,
          dovada: "doi păianjeni de mare uriași cu lumină în picioare",
          vizual: { tip: "imagine", emoji: "🕷️✨", text: "lumina vine din picioare" },
          sursa: "https://www.discoverwildlife.com/animal-facts/marine-animals/glowing-blue-sea-spider"
        }
      ],
      foto: [
        {
          emoji: "🕷️",
          nume: "Păianjen de mare uriaș",
          adancime: 4000,
          fapt: "Păianjenul de mare uriaș are opt picioare lungi și mănâncă anemone și meduze. Unele feluri își fac lumină în picioare.",
          sursa: "https://www.mbari.org/animal/giant-sea-spider/"
        }
      ]
    },
    {
      id: "z4-06",
      titlu: "Izvoarele calde de pe fundul oceanului",
      emoji: "♨️",
      incearca: {
        emoji: "🎨",
        titlu: "Desenează un izvor cald",
        aiNevoie: ["hârtie", "un creion albastru", "un creion roșu"],
        pasi: ["Desenează fundul oceanului, cu o crăpătură în el.", "Cu albastru, desenează săgeți: apa rece care intră în crăpătură.", "Cu roșu, desenează săgeți: apa încălzită care iese afară."],
        ceObservi: "Desenul tău arată cum se face un izvor cald: apa rece intră, se încălzește lângă magmă și iese. Apa lui poate ajunge la cam 400 de grade.",
        cuAdult: false
      },
      adancime: 5000,
      joc: {"tip": "ordine", "cerinta": "Cum se face un izvor cald de pe fund? Pune pașii în ordine.", "elemente": [{"emoji": "💧", "nume": "Apa rece intră prin crăpăturile fundului"}, {"emoji": "🌋", "nume": "Magma încălzește apa"}, {"emoji": "♨️", "nume": "Apa caldă țâșnește înapoi în ocean"}], "bravo": "Gata. Așa se face un izvor cald: apa intră, se încălzește și iese."},
      ceCrezi: {
        q: "Pe ecranul submarinului apare o coloană de fum negru, care iese din fund. Ce crezi că e?",
        opts: ["Apă foarte încălzită, plină de minerale", "Mâl ridicat de curent din fundul mării", "Bule de aer scăpate de la un alt submarin"],
        ans: 0,
        explic: "Apă foarte încălzită, care iese din fundul oceanului, plină de minerale."
      },
      bucati: [
        {
          text: "În unele locuri, apa de pe fund ajunge lângă roci topite, numite magmă. Apa rece intră prin crăpăturile fundului, se încălzește și țâșnește înapoi. Așa se face un izvor cald.",
          q: "Cum se face un izvor cald pe fundul oceanului?",
          opts: ["Apa intră în crăpături, se încălzește și iese", "Soarele încălzește de sus apa de pe fund, ca într-o oală", "Un curent cald aduce apă încălzită din locuri îndepărtate"],
          ans: 0,
          dovada: "Apa rece intră prin crăpăturile fundului, se încălzește și țâșnește înapoi.",
          vizual: { tip: "lant", pasi: [{ emoji: "💧", nume: "apa rece intră" }, { emoji: "🌋", nume: "magma o încălzește" }, { emoji: "♨️", nume: "izvorul cald" }] },
          sursa: "https://oceanservice.noaa.gov/facts/vents.html"
        },
        {
          text: "Apa de pe fund are sub 4 grade. Apa din izvoare ajunge la cam 400 de grade. Totuși nu fierbe, pentru că e apăsată foarte tare de apa de deasupra.",
          q: "De ce nu fierbe apa din izvoarele de pe fund, deși e atât de încălzită?",
          opts: ["E apăsată foarte tare de apa de deasupra", "E apă foarte sărată, iar sarea o împiedică", "Se răcește repede în apa din jur"],
          ans: 0,
          dovada: "Totuși nu fierbe, pentru că e apăsată foarte tare de apa de deasupra.",
          vizual: { tip: "cantar", stanga: { emoji: "🧊", nume: "apa de pe fund, cel mult (grade)", cat: 4 }, dreapta: { emoji: "♨️", nume: "apa din izvor, cam (grade)", cat: 400 }, text: "apa din izvor are de 100 de ori mai multe grade" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/the-deep-ocean-is-more-dynamic-than-you-think/ https://oceanservice.noaa.gov/facts/vents.html"
        },
        {
          text: "Cel mai adânc izvor cald găsit se numește Piccard. E la cam 5.000 de metri adâncime, adică în câmpia adâncă. E cu 800 de metri mai jos decât cel de dinainte.",
          q: "Unde e cel mai adânc izvor cald găsit?",
          opts: ["În câmpia adâncă, la cam 5.000 de metri", "În zona luminată, lângă țărm", "În zona întunecată, la cam 1.000 de metri adâncime"],
          ans: 0,
          dovada: "E la cam 5.000 de metri adâncime, adică în câmpia adâncă.",
          vizual: { tip: "adancime", metri: 5000 },
          sursa: "https://www.whoi.edu/oceanus/feature/a-hunt-for-unusual-seafloor-animals-and-vents/"
        },
        {
          text: "Oamenii au găsit primele izvoare calde. În jurul lor erau multe animale pe care nu le mai văzuse nimeni. Aceste animale nu depind de soare.",
          q: "Ce au găsit oamenii în jurul primelor izvoare calde?",
          opts: ["Multe animale nemaivăzute până atunci", "Doar roci goale și apă încălzită, fără animale", "Mâl gros, fără nicio viață"],
          ans: 0,
          dovada: "multe animale pe care nu le mai văzuse nimeni",
          vizual: { tip: "imagine", emoji: "♨️🪱", text: "animale în jurul izvoarelor calde" },
          sursa: "https://oceanservice.noaa.gov/facts/vents.html https://www.whoi.edu/oceanus/feature/a-hunt-for-unusual-seafloor-animals-and-vents/"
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
        aiNevoie: ["un perete liber"],
        pasi: ["Stai cu spatele lipit de un perete, drept.", "Fă 3 pași mari înainte, cam 1,8 metri.", "Uită-te înapoi: atâta poate avea un vierme tubular uriaș."],
        ceObservi: "Tu ai cam 1,30 metri. Un vierme tubular uriaș poate ajunge la cam 1,8 metri, mai mult decât tine, stând într-un tub lipit de fund.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "sortare", "cerinta": "Ce are viermele tubular uriaș?", "cutii": ["Are", "Nu are"], "elemente": [{"emoji": "🔴", "nume": "Un smoc roșu în vârf", "cutie": 0}, {"emoji": "🦠", "nume": "Bacterii în corp", "cutie": 0}, {"emoji": "👄", "nume": "Gură", "cutie": 1}, {"emoji": "🫃", "nume": "Stomac", "cutie": 1}, {"emoji": "🏠", "nume": "Un tub în care stă", "cutie": 0}]},
      ceCrezi: {
        q: "Submarinul s-a oprit lângă niște tuburi înalte, cu vârfuri roșii, care se leagănă în apă. Cât de înalte crezi că sunt?",
        opts: ["Cât un deget", "Cât un om mare", "Cât o clădire cu trei etaje"],
        ans: 1,
        explic: "Cam cât un om mare. Unele ajung la cam 1,8 metri, mai mult decât tine."
      },
      bucati: [
        {
          text: "Viermele tubular uriaș stă într-un tub, cu un smoc roșu în vârf. Unii ajung cam la 1,8 metri, mai mult decât tine. Trăiesc în grupuri mari, lângă izvoarele calde.",
          q: "Cum arată viermele tubular uriaș?",
          opts: ["Un tub, cu un smoc roșu în vârf", "Un șarpe lung și subțire, fără tub", "O sferă mică și moale, roșie"],
          ans: 0,
          dovada: "stă într-un tub, cu un smoc roșu în vârf",
          vizual: { tip: "marime", emoji: "🪱", metri: 1.8, nume: "viermele tubular uriaș, cel mai înalt" },
          sursa: "https://www.whoi.edu/oceanus/feature/deep-sea-tubeworms-get-versatile-inside-help"
        },
        {
          text: "Viermele tubular nu are gură, nici stomac. Smocul roșu e ca niște branhii. Prin el, viermele ia din apă oxigen și o substanță care iese din izvor.",
          q: "La ce îi folosește viermelui smocul roșu?",
          opts: ["Ia din apă ce îi trebuie", "Prinde animale mici, ca o plasă", "Îl apără, ca un scut"],
          ans: 0,
          dovada: "Viermele tubular nu are gură, nici stomac.",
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
          text: "Cei mai cunoscuți viermi uriași trăiesc lângă izvoare la cam 2.500 de metri. Asta e mai sus decât câmpia adâncă. De aceea aici nu avem o fotografie de el pentru caiet.",
          q: "Unde trăiesc cei mai cunoscuți viermi tubulari uriași?",
          opts: ["La cam 2.500 de metri, mai sus de câmpia adâncă", "În mijlocul câmpiei adânci, la cam 5.000 de metri", "Aproape de țărm, în apă puțin adâncă"],
          ans: 0,
          dovada: "Cei mai cunoscuți viermi uriași trăiesc lângă izvoare la cam 2.500 de metri.",
          vizual: { tip: "adancime", metri: 2500 },
          sursa: "https://www.nhm.ac.uk/discover/news/2024/october/hidden-ecosystems-discovered-seafloor-beneath-hydrothermal-vents.html"
        }
      ],
      foto: []
    },
    {
      id: "z4-08",
      titlu: "Viață fără soare: bacteriile care fac hrană din substanțe",
      emoji: "🧪",
      incearca: {
        emoji: "🗒️",
        titlu: "Două feluri de hrană",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Împarte foaia în două cu o linie. Scrie sus: „din lumină” și „din substanțe”.", "În stânga desenează soarele și o plantă.", "În dreapta desenează un izvor cald și o bacterie."],
        ceObservi: "Plantele mici și plantele din grădină își fac hrana din lumină. Bacteriile din izvoare și-o fac din substanțe, fără soare.",
        cuAdult: false
      },
      adancime: 5000,
      joc: {"tip": "sortare", "cerinta": "Hrană făcută din lumină sau din substanțe?", "cutii": ["Din lumina soarelui", "Din substanțe din apă"], "elemente": [{"emoji": "🌱", "nume": "Plantele mici din plancton", "cutie": 0}, {"emoji": "🌿", "nume": "Iarba de mare", "cutie": 0}, {"emoji": "🦠", "nume": "Bacteriile din izvoarele calde", "cutie": 1}, {"emoji": "🪱", "nume": "Bacteriile din corpul viermelui", "cutie": 1}]},
      ceCrezi: {
        q: "Lângă izvor, farul arată multe animale, deși nu ajunge lumina. Ce crezi că ar putea face hrană fără lumină de soare?",
        opts: ["O plantă mare, cu rădăcini", "Niște ființe foarte mici", "Un pește mare, vânător"],
        ans: 1,
        explic: "Niște ființe foarte mici, numite bacterii."
      },
      bucati: [
        {
          text: "Plantele mici din plancton își fac hrana din lumina soarelui. Ții minte de ele din caietul 1? Jos nu ajunge nicio rază. Totuși acolo trăiesc bacterii care își fac hrana altfel.",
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
          text: "Cu energia asta, bacteriile fac zahăr, adică hrană. Procesul se numește chemosinteză. Înseamnă hrană făcută din substanțe, nu din lumină.",
          q: "Ce fac bacteriile cu energia din substanțele izvoarelor?",
          opts: ["Fac zahăr, adică hrană", "Fac lumină, ca peștii luminoși", "Fac oxigen, ca plantele mici"],
          ans: 0,
          dovada: "Procesul se numește chemosinteză.",
          vizual: { tip: "imagine", emoji: "🦠🍬", text: "bacteriile fac zahăr, fără soare" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Multe bacterii trăiesc în corpul unor animale, cum e viermele tubular. Animalul le dă adăpost și ce le trebuie. Ele îi dau o parte din zahărul făcut.",
          q: "Ce primește animalul de la bacteriile din corpul lui?",
          opts: ["O parte din zahărul făcut", "Lumină pentru drum", "Căldură, ca să nu înghețe"],
          ans: 0,
          dovada: "Ele îi dau o parte din zahărul făcut.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        }
      ],
      foto: []
    },
    {
      id: "z4-09",
      titlu: "Cum află oamenii cum arată fundul: cu sunetul",
      emoji: "🔊",
      incearca: {
        emoji: "👏",
        titlu: "Ecoul din casă",
        aiNevoie: ["o cameră mare sau un hol", "palmele tale"],
        pasi: ["Stai în mijlocul unei camere mari sau al unui hol.", "Bate o singură dată din palme, tare, și ascultă.", "Încearcă și într-o cameră mică, plină de perne sau haine."],
        ceObservi: "În camera mare auzi ecoul: sunetul se lovește de pereți și se întoarce. Un vas face la fel cu fundul oceanului.",
        cuAdult: false
      },
      adancime: 4000,
      joc: {"tip": "ordine", "cerinta": "Cum află un vas cât de adânc e fundul? Pune pașii în ordine.", "elemente": [{"emoji": "🚢", "nume": "Vasul trimite un sunet în apă"}, {"emoji": "🌊", "nume": "Sunetul lovește fundul"}, {"emoji": "👂", "nume": "Ecoul se întoarce la vas"}, {"emoji": "🖥️", "nume": "Calculatorul măsoară cât a durat drumul"}], "bravo": "Gata. Cu cât durează mai mult drumul, cu atât fundul e mai adânc."},
      ceCrezi: {
        q: "Pe ecranul submarinului apare o hartă colorată a fundului, făcută de un vas de la suprafață. Cu ce crezi că a fost făcută?",
        opts: ["Cu fotografii făcute din avion", "Cu sunete trimise în apă", "Cu un robot care a măsurat tot fundul"],
        ans: 1,
        explic: "Cu sunete trimise în apă, care se întorc ca ecoul."
      },
      bucati: [
        {
          text: "Lumina nu ajunge jos, iar noi nu vedem departe în apă. Sunetul ajunge în apă mai departe decât lumina. De aceea oamenii folosesc sunetul ca să cerceteze oceanul.",
          q: "De ce folosesc oamenii sunetul ca să cerceteze oceanul?",
          opts: ["Ajunge în apă mai departe decât lumina", "Se aude și pe uscat, de pe mal", "Nu sperie animalele din adânc"],
          ans: 0,
          dovada: "Sunetul ajunge în apă mai departe decât lumina.",
          vizual: { tip: "imagine", emoji: "🔊🌊", text: "sunetul străbate apa" },
          sursa: "https://oceanservice.noaa.gov/facts/sonar.html"
        },
        {
          text: "Un vas trimite în apă un sunet scurt. Sunetul lovește fundul și se întoarce, ca ecoul. Calculatorul măsoară cât a durat drumul dus-întors. Așa află cât de adânc e fundul.",
          q: "Ce măsoară calculatorul ca să afle cât de adânc e fundul?",
          opts: ["Cât timp durează până se întoarce sunetul", "Cât de tare e sunetul când pleacă", "Ce culoare are apa lângă vas"],
          ans: 0,
          dovada: "Calculatorul măsoară cât a durat drumul dus-întors.",
          vizual: { tip: "lant", pasi: [{ emoji: "🚢", nume: "vasul trimite sunetul" }, { emoji: "🌊", nume: "sunetul lovește fundul" }, { emoji: "👂", nume: "ecoul se întoarce" }] },
          sursa: "https://oceanservice.noaa.gov/facts/sonar.html https://oceanexplorer.noaa.gov/technology/sonar/multibeam.html"
        },
        {
          text: "Vasele mari nu trimit un singur sunet, ci mai multe deodată, ca într-un evantai. Așa văd o fâșie lată de fund, nu doar un punct de sub vas.",
          q: "Ce avantaj are un sunet trimis ca într-un evantai?",
          opts: ["Măsoară o fâșie lată din fund deodată", "Ajunge mai adânc decât unul singur", "Se aude mai tare în apă"],
          ans: 0,
          dovada: "Așa văd o fâșie lată de fund",
          vizual: { tip: "imagine", emoji: "🚢📡", text: "mai multe sunete deodată, ca un evantai" },
          sursa: "https://oceanexplorer.noaa.gov/technology/sonar/multibeam.html"
        },
        {
          text: "În vara lui 2022, oamenii cartografiaseră cam 23 din 100 de părți din fundul oceanului. Mai mult de 3 din 4 părți așteaptă încă. Ei vor harta întreagă până în 2030.",
          q: "Cât din fundul oceanului era cartografiat în vara lui 2022?",
          opts: ["Mai puțin de 1 din 4 părți", "Cam 2 din 4 părți", "Aproape tot"],
          ans: 0,
          dovada: "cartografiaseră cam 23 din 100 de părți din fundul oceanului",
          vizual: { tip: "cantar", stanga: { emoji: "🗺️", nume: "din 100 de părți, cartografiate", cat: 23 }, dreapta: { emoji: "❓", nume: "din 100 de părți, necartografiate", cat: 77 }, text: "în 2022 erau cartografiate cam 23 din 100 de părți" },
          sursa: "https://oceanservice.noaa.gov/news/jun22/seabed-2030.html"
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
        titlu: "Șirul viermelui tubular",
        aiNevoie: ["3 bucăți de hârtie", "un creion"],
        pasi: ["Scrie pe câte o hârtie: substanțe din izvor, bacterii, vierme tubular.", "Pune hârtiile în rând, de la începutul hranei până la vierme.", "Treci cu degetul de la fiecare hârtie la următoarea."],
        ceObservi: "Hrana pornește de la substanțele din izvor, trece prin bacterii și ajunge la vierme. Soarele nu apare nicăieri în șir.",
        cuAdult: false
      },
      adancime: 5000,
      joc: {"tip": "lant", "cerinta": "Pune în ordine drumul hranei, de la început până la vierme.", "elemente": [{"emoji": "🌋", "nume": "substanțe din izvor"}, {"emoji": "🦠", "nume": "bacterii"}, {"emoji": "🪱", "nume": "vierme tubular"}], "bravo": "Gata. Substanțele din izvor ajung la bacterii, iar bacteriile îl hrănesc pe vierme."},
      ceCrezi: {
        q: "Din submarin vezi mai multe animale. Care dintre ele nu mănâncă nimic cu gura?",
        opts: ["Peștele-trepied", "Păianjenul de mare", "Viermele tubular"],
        ans: 2,
        explic: "Viermele tubular. Nu are gură, iar hrana lui o fac bacteriile din corp."
      },
      bucati: [
        {
          text: "În câmpia adâncă, hrana are două începuturi. Primul vine de sus: resturi de plante și animale moarte, care cad încet. Al doilea e în izvoare: bacteriile fac zahăr din substanțe.",
          q: "Care sunt cele două începuturi ale hranei în câmpia adâncă?",
          opts: ["Resturile căzute de sus și bacteriile din izvoare", "Plantele mari de pe fund și algele", "Lumina soarelui și căldura izvoarelor"],
          ans: 0,
          dovada: "hrana are două începuturi",
          vizual: { tip: "imagine", emoji: "❄️🦠", text: "două începuturi ale hranei" },
          sursa: "https://www.mbari.org/?p=86751 https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-do-deep-sea-organisms-get-energy"
        },
        {
          text: "Resturile căzute se amestecă în mâl. Castravetele-porc mănâncă mâlul, cu bucățelele de hrană din el. Sursele pe care le-am citit nu spun cine îl mănâncă mai departe pe el.",
          q: "Ce mănâncă castravetele-porc?",
          opts: ["Mâl, cu resturile din el", "Pești mici care trec", "Bacterii din izvoare"],
          ans: 0,
          dovada: "Castravetele-porc mănâncă mâlul, cu bucățelele de hrană din el.",
          vizual: { tip: "lant", pasi: [{ emoji: "🍂", nume: "resturi căzute de sus" }, { emoji: "🟫", nume: "mâl" }, { emoji: "🥒", nume: "castravetele-porc" }] },
          sursa: "https://www.mbari.org/animal/sea-pig/ https://www.mbari.org/?p=86751"
        },
        {
          text: "Al doilea șir pornește din izvor. Substanțele din izvor ajung la bacterii. Bacteriile fac zahăr, iar viermele tubular primește o parte din el.",
          q: "Ce vine primul în șirul viermelui tubular?",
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
