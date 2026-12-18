// Caietul 2. Zona amurgului (200 - 1.000 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z2",
  nume: "Zona amurgului",
  de: 200, pana: 1000,
  lectii: [
    {
      id: "z2-01",
      titlu: "Lumina se stinge: roșul dispare primul",
      emoji: "🌆",
      incearca: {
        emoji: "🔴",
        titlu: "Roșul care pare negru",
        aiNevoie: ["un obiect roșu", "o cameră cu perdele"],
        pasi: ["Pune un obiect roșu pe masă, într-o cameră cu lumină.", "Trage perdelele și stinge lumina, ca să rămână foarte puțină.", "Uită-te la obiect după un minut."],
        ceObservi: "Când e puțină lumină, roșul arată tot mai închis, aproape negru. La fel arată animalele roșii din zona amurgului, unde nu mai ajunge lumină roșie.",
        cuAdult: false
      },
      adancime: 200,
      joc: {"tip": "ordine", "cerinta": "Pune în ordine, de sus în jos, ce se întâmplă cu lumina.", "elemente": [{"emoji": "☀️", "nume": "La suprafață: multă lumină"}, {"emoji": "🔴", "nume": "La 100 m: dispare lumina roșie"}, {"emoji": "🌆", "nume": "La 200 m: începe zona amurgului"}, {"emoji": "🌑", "nume": "La 1.000 m: întuneric tot timpul"}], "bravo": "Gata. Ai coborât prin lumină, până unde nu mai ajunge deloc."},
      ceCrezi: {
        q: "Ce culoare de lumină dispare prima în apa adâncă?",
        opts: ["Cea albastră", "Cea roșie", "Cea galbenă"],
        ans: 1,
        explic: "Cea roșie. Apa oprește întâi lumina roșie, încă de la 100 de metri."
      },
      bucati: [
        {
          text: "Între 200 și 1.000 de metri e zona amurgului. Acolo ajunge foarte puțină lumină. Mai jos, sub 1.000 de metri, e întuneric tot timpul.",
          q: "Cât de multă lumină ajunge în zona amurgului?",
          opts: ["Cât la suprafață", "Foarte puțină", "Nu ajunge deloc"],
          ans: 1,
          dovada: "Acolo ajunge foarte puțină lumină.",
          vizual: { tip: "adancime", metri: 200 },
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Lumina soarelui are mai multe culori. Apa oprește întâi lumina roșie. La 100 de metri, lumina roșie nu mai ajunge deloc.",
          q: "La ce adâncime nu mai ajunge lumina roșie?",
          opts: ["La 10 metri", "La 100 de metri", "La 1.000 de metri"],
          ans: 1,
          dovada: "La 100 de metri, lumina roșie nu mai ajunge deloc.",
          vizual: { tip: "adancime", metri: 100 },
          sursa: "https://oceanexplorer.noaa.gov/?p=1945 https://oceanexplorer.noaa.gov/facts/red-color.html"
        },
        {
          text: "Un animal roșu arată roșu pentru că reflectă lumina roșie. Jos nu mai e lumină roșie. Animalul roșu nu are ce să reflecte și arată negru.",
          q: "De ce arată negru un animal roșu din zona amurgului?",
          opts: ["Nu are lumină roșie de reflectat", "Apa îi schimbă culoarea în negru", "Se murdărește cu nisip de pe fund"],
          ans: 0,
          dovada: "Animalul roșu nu are ce să reflecte și arată negru.",
          vizual: { tip: "imagine", emoji: "🦀⬛", text: "roșu fără lumină roșie arată negru" },
          sursa: "https://oceanexplorer.noaa.gov/facts/red-color.html"
        },
        {
          text: "Multe animale din zona amurgului sunt roșii. Un crab roșu arată negru și se pierde în întuneric. Așa e mai greu de văzut, și pentru vânători, și pentru hrana lui.",
          q: "Ce le dă roșul animalelor din zona amurgului?",
          opts: ["Se pierd în întuneric", "Strălucesc în întuneric", "Le ține mai cald"],
          ans: 0,
          dovada: "se pierde în întuneric",
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone https://oceanexplorer.noaa.gov/?p=1945"
        }
      ],
      foto: [
        {
          emoji: "🦀",
          nume: "Crab roșu",
          adancime: 400,
          fapt: "Crabul roșu arată negru în zona amurgului, pentru că acolo nu mai ajunge lumină roșie.",
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        }
      ]
    },
    {
      id: "z2-02",
      titlu: "Ochi mari pentru puțină lumină",
      emoji: "👁️",
      incearca: {
        emoji: "📖",
        titlu: "Citește în lumină slabă",
        aiNevoie: ["o carte cu litere mari", "o cameră cu perdele"],
        pasi: ["Mergi într-o cameră și trage perdelele, ca să rămână puțină lumină.", "Ia o carte cu litere mari și uită-te la pagină.", "Deschide perdelele și uită-te iar la pagină."],
        ceObservi: "În lumină slabă vezi mai greu. Ochii mari ai peștilor din zona amurgului prind puținul de lumină care ajunge acolo.",
        cuAdult: false
      },
      adancime: 400,
      joc: {"tip": "sortare", "cerinta": "Lumină multă sau lumină puțină?", "cutii": ["Lumină multă", "Lumină puțină"], "elemente": [{"emoji": "☀️", "nume": "Zona luminată", "cutie": 0}, {"emoji": "🌆", "nume": "Zona amurgului", "cutie": 1}, {"emoji": "🏖️", "nume": "Plaja la prânz", "cutie": 0}, {"emoji": "🪟", "nume": "O cameră cu perdelele trase", "cutie": 1}, {"emoji": "🌞", "nume": "O zi de vară pe câmp", "cutie": 0}]},
      ceCrezi: {
        q: "De ce au atâția pești din zona amurgului ochi mari?",
        opts: ["Ca să prindă puțina lumină", "Ca să sperie peștii mai mari", "Ca să înoate mult mai repede"],
        ans: 0,
        explic: "Ochii mari ajută când lumina e slabă. În zona amurgului ajunge foarte puțină."
      },
      bucati: [
        {
          text: "În zona amurgului ajunge puțină lumină. Mulți pești de acolo au ochii mari pentru corpul lor. Ochii mari se pricep bine la lumina slabă.",
          q: "De ce ajută ochii mari în zona amurgului?",
          opts: ["Se pricep la lumina slabă", "Te fac să înoți mai repede", "Țin mai bine hrana în gură"],
          ans: 0,
          dovada: "Ochii mari se pricep bine la lumina slabă.",
          vizual: { tip: "imagine", emoji: "🐟👀", text: "ochi mari, pentru puțină lumină" },
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        },
        {
          text: "Ochii peștelui ochi-verde au o lentilă mare, ca sticla unei lupe. Ea adună puțina lumină care ajunge jos. Sub lumină albastră, ochii lui chiar strălucesc.",
          q: "Ce face lentila mare din ochiul peștelui ochi-verde?",
          opts: ["Adună puțina lumină", "Îl ferește de curenți", "Îl ajută să înoate"],
          ans: 0,
          dovada: "Ea adună puțina lumină care ajunge jos.",
          vizual: { tip: "imagine", emoji: "🔍👁️", text: "lentila adună lumina, ca o lupă" },
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        },
        {
          text: "Un pește numit cusk are ochi mari. Ochiul lui poate vedea lumina slabă făcută de alte animale. Unele animale din adânc își fac singure lumină.",
          q: "Ce poate vedea ochiul mare al peștelui cusk?",
          opts: ["Lumina făcută de alte animale", "Lumina soarelui de la suprafață", "Fundul oceanului de sub el"],
          ans: 0,
          dovada: "Ochiul lui poate vedea lumina slabă făcută de alte animale.",
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Calmarul uriaș are cei mai mari ochi dintre toate animalele. Un ochi are cam 25 de centimetri, cât o farfurie. Tu ai ochii de câțiva centimetri.",
          q: "Cam cât de mare e ochiul unui calmar uriaș?",
          opts: ["Cam 25 de centimetri", "Cam 2 centimetri, cât o unghie", "Cam 2 metri, cât o ușă"],
          ans: 0,
          dovada: "Un ochi are cam 25 de centimetri",
          vizual: { tip: "marime", emoji: "👁️", metri: 0.25, nume: "ochiul calmarului uriaș" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/giant-squid"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Ochi-verde",
          adancime: 400,
          fapt: "Peștele ochi-verde are lentile mari în ochi, care adună puțina lumină. Sub lumină albastră, ochii lui strălucesc.",
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        },
        {
          emoji: "🦑",
          nume: "Calmar uriaș",
          adancime: 700,
          fapt: "Calmarul uriaș are cei mai mari ochi din lumea animalelor, de cam 25 de centimetri. Unul a fost filmat viu în adânc, cam la 700 de metri.",
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/giant-squid https://www.scientificamerican.com/article/live-giant-squid-filmed-in-deep-ocean/"
        }
      ]
    },
    {
      id: "z2-03",
      titlu: "Apa apasă: o atmosferă la fiecare 10 metri",
      emoji: "🧱",
      incearca: {
        emoji: "📚",
        titlu: "Cărți pe palmă",
        aiNevoie: ["3 cărți subțiri"],
        pasi: ["Stai jos la masă și întinde o palmă.", "Pune pe palmă o carte, apoi încă una, apoi încă una.", "Simte cum apasă tot mai mult pe mână."],
        ceObservi: "Cu fiecare carte apasă mai mult. Sub apă e la fel: la fiecare 10 metri apasă încă o atmosferă, încă un strat de aer.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "ordine", "cerinta": "Pune în ordine, de la apăsarea cea mai mică la cea mai mare.", "elemente": [{"emoji": "🏖️", "nume": "La suprafață"}, {"emoji": "🏊", "nume": "La 10 metri"}, {"emoji": "🐟", "nume": "La 100 de metri"}, {"emoji": "🦑", "nume": "La 1.000 de metri"}, {"emoji": "🐋", "nume": "La 2.000 de metri"}], "bravo": "Gata. Cu cât cobori mai jos, cu atât apasă mai mult apa."},
      ceCrezi: {
        q: "Ce se întâmplă cu apăsarea apei când cobori mai adânc?",
        opts: ["Crește tot mai mult", "Rămâne la fel peste tot", "Scade tot mai mult"],
        ans: 0,
        explic: "Crește. La fiecare 10 metri în jos apasă încă o atmosferă."
      },
      bucati: [
        {
          text: "Aerul de deasupra ta apasă pe tine tot timpul. Pe uscat, apăsarea asta se numește o atmosferă. Nu o simți, pentru că ești obișnuită cu ea.",
          q: "Ce se numește o atmosferă?",
          opts: ["Cât apasă aerul de deasupra ta", "Cât de adâncă e o groapă din ocean", "Cât de repede curge apa într-un râu"],
          ans: 0,
          dovada: "Pe uscat, apăsarea asta se numește o atmosferă.",
          vizual: { tip: "imagine", emoji: "🌬️🧒", text: "aerul de deasupra ta apasă pe tine" },
          sursa: "https://oceanexplorer.noaa.gov/facts/animal-pressure.html https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-pressure-different-in-the-ocean/"
        },
        {
          text: "Și apa apasă, pentru că e grea. La fiecare 10 metri în jos apasă încă o atmosferă. La 10 metri apasă de două ori mai mult decât la suprafață.",
          q: "Cât se adaugă la apăsare la fiecare 10 metri în jos?",
          opts: ["Încă o atmosferă", "O jumătate de atmosferă", "Zece atmosfere"],
          ans: 0,
          dovada: "La fiecare 10 metri în jos apasă încă o atmosferă.",
          vizual: { tip: "adancime", metri: 10 },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-pressure-different-in-the-ocean/ https://oceanservice.noaa.gov/facts/pressure.html"
        },
        {
          text: "La 100 de metri apasă cam 10 atmosfere. La 2.000 de metri apasă cam 200 de atmosfere. Fiecare atmosferă e încă un strat de aer pe tine.",
          q: "Cam câte atmosfere apasă la 100 de metri?",
          opts: ["Cam 10", "Cam 2", "Cam 100"],
          ans: 0,
          dovada: "La 100 de metri apasă cam 10 atmosfere.",
          vizual: { tip: "cantar", stanga: { emoji: "🐟", nume: "atmosfere la 100 de metri", cat: 10 }, dreapta: { emoji: "🐋", nume: "atmosfere la 2.000 de metri", cat: 200 }, text: "la 2.000 de metri apasă de 20 de ori mai mult decât la 100" },
          sursa: "https://oceanexplorer.noaa.gov/facts/animal-pressure.html"
        },
        {
          text: "Animalele din adânc sunt făcute mai ales din apă, iar apa nu se lasă strivită. Unele urcă și coboară 1.000 de metri pe zi, fără să pățească nimic.",
          q: "De ce nu le strivește apăsarea pe animalele din adânc?",
          opts: ["Sunt făcute mai ales din apă", "Au o carapace foarte groasă pe corp", "Stau mereu lipite de fundul mării"],
          ans: 0,
          dovada: "Animalele din adânc sunt făcute mai ales din apă",
          vizual: { tip: "imagine", emoji: "🐟💧", text: "un corp făcut mai ales din apă nu se strivește" },
          sursa: "https://oceanexplorer.noaa.gov/facts/animal-pressure.html"
        }
      ],
      foto: []
    },
    {
      id: "z2-04",
      titlu: "Cea mai mare călătorie: sus noaptea, jos ziua",
      emoji: "🌙",
      incearca: {
        emoji: "🧸",
        titlu: "Drumul de o zi",
        aiNevoie: ["o jucărie mică", "un raft"],
        pasi: ["Pune jucăria pe covor: e ziua, animalul stă jos.", "Seara, mut-o pe un raft jos: animalul a urcat la suprafață.", "Dimineața, pune-o înapoi pe covor."],
        ceObservi: "Așa fac în fiecare zi multe animale din zona amurgului: seara urcă spre suprafață după hrană, dimineața coboară înapoi.",
        cuAdult: false
      },
      adancime: 450,
      joc: {"tip": "ordine", "cerinta": "O zi din viața unui animal din zona amurgului. Pune pașii în ordine.", "elemente": [{"emoji": "🌆", "nume": "Ziua stă jos, în zona amurgului"}, {"emoji": "🌇", "nume": "Seara urcă spre suprafață"}, {"emoji": "🌙", "nume": "Noaptea mănâncă aproape de suprafață"}, {"emoji": "🌅", "nume": "Dimineața coboară înapoi"}], "bravo": "Gata. Ai făcut drumul pe care îl fac animalele în fiecare zi."},
      ceCrezi: {
        q: "Când urcă animalele din zona amurgului spre suprafață?",
        opts: ["Seara și noaptea", "La prânz, când e cald", "Doar iarna"],
        ans: 0,
        explic: "Seara și noaptea. Urcă să mănânce, iar dimineața coboară înapoi."
      },
      bucati: [
        {
          text: "Ziua, multe animale stau jos, în zona amurgului. Când apune soarele, ele urcă spre suprafață să mănânce. Când răsare soarele, coboară din nou.",
          q: "Când coboară animalele înapoi în zona amurgului?",
          opts: ["Când răsare soarele", "Când apune soarele", "La miezul nopții, la ora 12"],
          ans: 0,
          dovada: "Când răsare soarele, coboară din nou.",
          vizual: { tip: "imagine", emoji: "🌅⬇️🐟", text: "dimineața coboară înapoi" },
          sursa: "https://twilightzone.whoi.edu/explore-the-otz/migration https://www.whoi.edu/press-room/news-release/new-study-sheds-light-on-why-some-animals-dive-to-the-dark-deep-sea"
        },
        {
          text: "Unele animale urcă și coboară cam 1.000 de metri pe zi. Asta e cam cât trei Turnuri Eiffel puse unul peste altul.",
          q: "Cam cât urcă și coboară unele animale într-o zi?",
          opts: ["Cam 1.000 de metri", "Cam 10 metri în sus și în jos", "Cam 100 de metri"],
          ans: 0,
          dovada: "Unele animale urcă și coboară cam 1.000 de metri pe zi.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://oceanexplorer.noaa.gov/facts/animal-pressure.html"
        },
        {
          text: "Oamenii de știință nu știu sigur de ce fac asta. O idee: așa scapă de vânători. Altă idee: noaptea mănâncă în apă mai caldă, iar ziua se odihnesc în apă mai rece.",
          q: "Ce cred oamenii de știință că le ajută la drumul zilnic?",
          opts: ["Scapă de vânători", "Fug de ploaie și de vânt", "Caută sare în apa de sus"],
          ans: 0,
          dovada: "O idee: așa scapă de vânători.",
          sursa: "https://twilightzone.whoi.edu/explore-the-otz/migration"
        },
        {
          text: "Drumul ăsta e cea mai mare migrație de animale de pe Pământ. Se face în fiecare zi, în tot oceanul. Vânători mari, ca tonul și peștele-sabie, urcă după ei.",
          q: "Cine urcă după animalele care fac drumul zilnic?",
          opts: ["Vânători mari, ca tonul", "Doar plantele mici", "Nimeni, ei sunt singuri"],
          ans: 0,
          dovada: "Vânători mari, ca tonul și peștele-sabie, urcă după ei.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "animale care urcă noaptea" }, { emoji: "🐟", nume: "peștele-sabie" }] },
          sursa: "https://twilightzone.whoi.edu/explore-the-otz/migration https://www.nationalgeographic.com/animals/article/deep-sea-creatures-twilight-zone https://www.whoi.edu/press-room/news-release/new-study-sheds-light-on-why-some-animals-dive-to-the-dark-deep-sea"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Pește-sabie",
          adancime: 450,
          fapt: "Peștele-sabie urmează drumul zilnic al hranei lui: urcă noaptea și coboară ziua, de obicei până la cam 450 de metri.",
          sursa: "https://www.whoi.edu/press-room/news-release/new-study-sheds-light-on-why-some-animals-dive-to-the-dark-deep-sea"
        }
      ]
    },
    {
      id: "z2-05",
      titlu: "Peștele-lanternă și luminițele de pe burtă",
      emoji: "🔦",
      incearca: {
        emoji: "✏️",
        titlu: "Desenează un pește-lanternă",
        aiNevoie: ["hârtie", "creion", "o riglă"],
        pasi: ["Desenează un pește lung de 15 centimetri, cât arată rigla.", "Pune un rând de puncte pe burta lui: sunt luminițele.", "Mai pune un rând de puncte pe lateral."],
        ceObservi: "Cei mai mulți pești-lanternă sunt mai mici decât peștele tău. Luminițele de pe burtă și de pe lateral îi ajută să se ascundă.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre peștele-lanternă?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "✨", "nume": "Are luminițe pe burtă", "cutie": 0}, {"emoji": "🌙", "nume": "Cei mai mulți urcă noaptea spre suprafață", "cutie": 0}, {"emoji": "🔝", "nume": "Are luminițele doar pe spate", "cutie": 1}, {"emoji": "🦐", "nume": "Mănâncă animale foarte mici", "cutie": 0}, {"emoji": "🐳", "nume": "Nu e mâncat de nimeni", "cutie": 1}]},
      ceCrezi: {
        q: "Unde are peștele-lanternă luminițele?",
        opts: ["Pe burtă", "Pe spate", "Pe coadă"],
        ans: 0,
        explic: "Pe burtă, și încă un rând pe lateral. Luminițele îl ascund de cei care vânează de jos."
      },
      bucati: [
        {
          text: "Peștele-lanternă e un pește mic din zona amurgului. Cei mai mulți au sub 15 centimetri. Există peste 245 de feluri de pești-lanternă.",
          q: "Cât de mari sunt cei mai mulți pești-lanternă?",
          opts: ["Sub 15 centimetri", "Peste un metru lungime", "Cât un delfin mare"],
          ans: 0,
          dovada: "Cei mai mulți au sub 15 centimetri.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.15, nume: "peștele-lanternă", sub: true },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Pe burta peștelui-lanternă sunt rânduri de luminițe. Fiecare fel are alt desen de luminițe, poate ca să se recunoască între ei.",
          q: "De ce poate fi diferit desenul de luminițe la fiecare fel?",
          opts: ["Ca să se recunoască între ei", "Ca să sperie plantele din jur", "Ca să se încălzească în apă"],
          ans: 0,
          dovada: "poate ca să se recunoască între ei",
          vizual: { tip: "imagine", emoji: "🐟✨", text: "luminițe pe burtă, un desen pentru fiecare fel" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Luminițele de pe burtă seamănă cu lumina slabă care vine de sus. Un vânător care stă dedesubt nu mai vede conturul peștelui. Așa se ascunde peștele-lanternă.",
          q: "De ce nu-l vede vânătorul de jos pe peștele-lanternă?",
          opts: ["Luminițele seamănă cu lumina de sus", "Peștele e transparent ca un geam curat", "Peștele stă ascuns lipit de fundul mării"],
          ans: 0,
          dovada: "seamănă cu lumina slabă care vine de sus.",
          vizual: { tip: "imagine", emoji: "🔦⬆️", text: "lumina de pe burtă se potrivește cu lumina de sus" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/ https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        },
        {
          text: "Noaptea, cei mai mulți pești-lanternă urcă spre suprafață. Îi mănâncă tonii, rechinii, delfinii și pinguinii. Ei mănâncă animale foarte mici care plutesc, ca cele din plancton.",
          q: "Cine mănâncă pești-lanternă?",
          opts: ["Tonii și rechinii", "Plantele mici", "Coralii de pe fundul mării"],
          ans: 0,
          dovada: "Îi mănâncă tonii, rechinii, delfinii și pinguinii.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "animale mici" }, { emoji: "🐟", nume: "pește-lanternă" }, { emoji: "🦈", nume: "rechini și toni" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        }
      ],
      foto: [
        {
          emoji: "🔦",
          nume: "Pește-lanternă",
          adancime: 500,
          fapt: "Peștele-lanternă are rânduri de luminițe pe burtă. Ele seamănă cu lumina de sus și îl ascund de vânătorii de jos.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        }
      ]
    },
    {
      id: "z2-06",
      titlu: "Calmarul și norul de cerneală",
      emoji: "🦑",
      incearca: {
        emoji: "🖍️",
        titlu: "Calmarul care fuge",
        aiNevoie: ["hârtie", "creioane"],
        pasi: ["Desenează un calmar mic în mijlocul foii.", "Desenează în spatele lui un nor mare, cu creionul negru.", "Desenează săgeți care arată încotro fuge calmarul."],
        ceObservi: "Vânătorul se uită la nor, iar calmarul fuge. Așa îl încurcă cerneala pe cel care îl urmărește.",
        cuAdult: false
      },
      adancime: 600,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre calmar?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "☁️", "nume": "Lasă un nor de cerneală", "cutie": 0}, {"emoji": "❤️", "nume": "Are trei inimi", "cutie": 0}, {"emoji": "💨", "nume": "Înoată împingând apa afară", "cutie": 0}, {"emoji": "1️⃣", "nume": "Are o singură inimă", "cutie": 1}, {"emoji": "🧊", "nume": "Stă mereu pe loc, nu înoată", "cutie": 1}]},
      ceCrezi: {
        q: "Ce face calmarul când se sperie?",
        opts: ["Lasă un nor de cerneală", "Se îngroapă în nisip", "Se face mic ca o piatră"],
        ans: 0,
        explic: "Lasă un nor de cerneală și fuge. Vânătorul rămâne încurcat."
      },
      bucati: [
        {
          text: "Ca și caracatița, calmarul are trei inimi. Două trimit sângele la branhii. A treia îl trimite în tot corpul.",
          q: "Câte inimi are un calmar?",
          opts: ["Două", "Trei", "Patru"],
          ans: 1,
          dovada: "calmarul are trei inimi",
          vizual: { tip: "numar", n: 3, emoji: "❤️" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/squid"
        },
        {
          text: "Când calmarul se sperie, lasă în apă un nor de cerneală. Norul îl încurcă pe vânător. Calmarul fuge în timp ce vânătorul se uită la nor.",
          q: "La ce folosește norul de cerneală?",
          opts: ["Îl încurcă pe vânător", "Îl hrănește pe calmar", "Îl ține cald"],
          ans: 0,
          dovada: "Norul îl încurcă pe vânător.",
          vizual: { tip: "imagine", emoji: "🦑☁️", text: "norul de cerneală îl încurcă pe vânător" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/squid"
        },
        {
          text: "Calmarul înoată ca o rachetă mică. Trage apă înăuntru și o împinge afară, cu putere, printr-o pâlnie. Așa poate fugi repede.",
          q: "Cum înoată calmarul repede?",
          opts: ["Împinge apa afară, cu putere", "Bate din coadă mare, ca peștii", "Se rostogolește cu valurile"],
          ans: 0,
          dovada: "Trage apă înăuntru și o împinge afară, cu putere, printr-o pâlnie.",
          vizual: { tip: "imagine", emoji: "🦑💨", text: "apa împinsă afară îl aruncă înainte" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/squid"
        },
        {
          text: "Și în adânc, în întuneric, calmarii dau cerneală. Oamenii de știință au coborât cu un robot. Au văzut asta la fiecare fel de calmar întâlnit. Nu știu încă de ce, când e deja întuneric.",
          q: "Ce nu știu încă oamenii de știință despre calmarii de adânc?",
          opts: ["De ce dau cerneală în întuneric", "Cum se numesc calmarii ăștia", "Câți metri coboară robotul"],
          ans: 0,
          dovada: "Nu știu încă de ce, când e deja întuneric.",
          sursa: "https://ucmp.berkeley.edu/science/profiles/bush_0704.php"
        }
      ],
      foto: []
    },
    {
      id: "z2-07",
      titlu: "Meduzele: fără creier, fără inimă",
      emoji: "🪼",
      incearca: {
        emoji: "🫀",
        titlu: "Inimă și creier",
        aiNevoie: ["mâinile tale"],
        pasi: ["Pune mâna pe piept și simte cum îți bate inima.", "Pune apoi mâna pe cap: sub ea e creierul tău.", "Gândește-te: meduza nu are nici inimă, nici creier."],
        ceObservi: "Tu ai inimă și creier. Meduza nu are niciuna, dar are o rețea de nervi cu care simte lumina și își dă seama ce se întâmplă în jur.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "sortare", "cerinta": "Meduza are sau nu are?", "cutii": ["Are", "Nu are"], "elemente": [{"emoji": "🧠", "nume": "Creier", "cutie": 1}, {"emoji": "❤️", "nume": "Inimă", "cutie": 1}, {"emoji": "🪼", "nume": "Tentacule care înțeapă", "cutie": 0}, {"emoji": "💧", "nume": "Aproape numai apă în corp", "cutie": 0}]},
      ceCrezi: {
        q: "Câte inimi are o meduză?",
        opts: ["Niciuna", "Una singură", "Trei, ca la calmar"],
        ans: 0,
        explic: "Niciuna. Nu are nici creier, nici inimă, și e făcută mai ales din apă."
      },
      bucati: [
        {
          text: "Meduza nu are creier, nici inimă, nici sânge. Are doar o rețea fină de nervi. Cu ea simte lumina și mirosurile.",
          q: "Cu ce simte meduza lumina?",
          opts: ["Cu o rețea de nervi", "Cu un creier mic și rotund", "Cu două inimi"],
          ans: 0,
          dovada: "Are doar o rețea fină de nervi.",
          vizual: { tip: "imagine", emoji: "🪼", text: "fără creier, fără inimă, fără sânge" },
          sursa: "https://oceanservice.noaa.gov/facts/jellyfish.html"
        },
        {
          text: "O meduză e făcută din apă aproape toată. Din 100 de părți, 95 sunt apă. Doar 5 sunt restul corpului.",
          q: "Cât din corpul meduzei e apă?",
          opts: ["Aproape tot", "Jumătate", "Foarte puțin"],
          ans: 0,
          dovada: "Din 100 de părți, 95 sunt apă.",
          vizual: { tip: "cantar", stanga: { emoji: "💧", nume: "apă, din 100 de părți", cat: 95 }, dreapta: { emoji: "🪼", nume: "restul corpului", cat: 5 }, text: "o meduză e 95 din 100 apă" },
          sursa: "https://oceanservice.noaa.gov/facts/jellyfish.html"
        },
        {
          text: "Meduza-cască trăiește mai ales în zona amurgului și e roșie. Are între 18 și 35 de centimetri lățime. Cea mai mare e mai lată decât o riglă de 30 de centimetri.",
          q: "Unde trăiește mai ales meduza-cască?",
          opts: ["În zona amurgului", "Pe plajă, în nisip", "În râuri"],
          ans: 0,
          dovada: "Meduza-cască trăiește mai ales în zona amurgului",
          vizual: { tip: "marime", emoji: "🪼", metri: 0.35, nume: "meduza-cască, cea mai mare" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/helmet-jellyfish"
        },
        {
          text: "Pe coroana meduzei-cască lucesc luminițe verzi-albăstrui. Ele îi avertizează pe pești și pe broaștele țestoase să stea departe. Meduza mănâncă creveți și pești mici.",
          q: "La ce folosesc luminițele de pe coroana meduzei-cască?",
          opts: ["Avertizează să stea departe", "Cheamă alte meduze să vină la ea", "Prind hrana și o duc la gură"],
          ans: 0,
          dovada: "Ele îi avertizează pe pești și pe broaștele țestoase să stea departe.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/helmet-jellyfish"
        }
      ],
      foto: [
        {
          emoji: "🪼",
          nume: "Meduza-cască",
          adancime: 500,
          fapt: "Meduza-cască e roșie și trăiește mai ales în zona amurgului. Nu are creier, iar luminițele de pe coroana ei avertizează peștii.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/helmet-jellyfish"
        }
      ]
    },
    {
      id: "z2-08",
      titlu: "Animalele transparente",
      emoji: "🫧",
      incearca: {
        emoji: "🪟",
        titlu: "Foaia care aproape dispare",
        aiNevoie: ["o foaie de plastic transparent", "o carte"],
        pasi: ["Pune foaia de plastic peste o carte. Se vede cartea prin ea?", "Ține foaia în fața ferestrei și uită-te prin ea.", "Înclină foaia, ca lumina să vină spre ea din lateral."],
        ceObservi: "Foaia lasă lumina să treacă, așa că abia se vede. Dar când lumina vine spre ea din lateral, lucește puțin. Așa pot fi văzute și animalele transparente.",
        cuAdult: false
      },
      adancime: 600,
      joc: {"tip": "sortare", "cerinta": "Transparent sau roșu?", "cutii": ["Transparent", "Roșu"], "elemente": [{"emoji": "🦑", "nume": "Calmarul-sticlă", "cutie": 0}, {"emoji": "🪼", "nume": "Meduza-cască", "cutie": 1}, {"emoji": "🦀", "nume": "Crabul roșu", "cutie": 1}]},
      ceCrezi: {
        q: "Ce înseamnă să fii transparent?",
        opts: ["Lumina trece prin tine", "Strălucești în întuneric", "Ești făcut din nisip"],
        ans: 0,
        explic: "Lumina trece prin corpul tău, ca printr-un geam, și abia se vede că ești acolo."
      },
      bucati: [
        {
          text: "Un vânător care stă dedesubt vede animalele ca umbre pe lumina slabă de sus. Un animal transparent nu face umbră. Lumina trece prin el.",
          q: "De ce nu e văzut de jos un animal transparent?",
          opts: ["Lumina trece prin el", "E prea mic ca să fie văzut", "E prea roșu"],
          ans: 0,
          dovada: "Lumina trece prin el.",
          vizual: { tip: "imagine", emoji: "🪟🦑", text: "lumina trece prin corp, deci nu face umbră" },
          sursa: "https://www.nationalgeographic.com/science/article/octopuses-and-squids-can-switch-camouflage-mode-to-stay-invisible-in-the-twilight-zone"
        },
        {
          text: "Calmarul-sticlă trăiește între 200 și 1.000 de metri. Corpul lui e aproape tot transparent. Doar ochii lui se văd.",
          q: "Ce se vede din calmarul-sticlă?",
          opts: ["Mai ales ochii", "Doar burta lui", "Doar coada lui"],
          ans: 0,
          dovada: "Doar ochii lui se văd.",
          vizual: { tip: "imagine", emoji: "🦑👀", text: "corp transparent, doar ochii se văd" },
          sursa: "https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        },
        {
          text: "Ochii se văd, așa că sub ochi calmarul-sticlă are luminițe. Ele lucesc slab, ca lumina de sus. Umbra ochilor dispare, ca la peștele-lanternă.",
          q: "Ce fac luminițele de sub ochii calmarului-sticlă?",
          opts: ["Ascund umbra ochilor", "Prind hrana din jurul lui", "Sperie toți vânătorii"],
          ans: 0,
          dovada: "Umbra ochilor dispare",
          sursa: "https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        },
        {
          text: "Un animal transparent tot reflectă puțină lumină. Unii calmari devin roșii când îi atinge lumina albastră a unui vânător. Roșul reflectă cam jumătate din cât reflectă corpul transparent.",
          q: "Ce fac unii calmari când îi atinge lumina albastră a unui vânător?",
          opts: ["Devin roșii", "Dispar în nisip", "Se fac mai mari"],
          ans: 0,
          dovada: "Unii calmari devin roșii când îi atinge lumina albastră a unui vânător.",
          vizual: { tip: "cantar", stanga: { emoji: "🪟", nume: "lumina reflectată de corpul transparent", cat: 2 }, dreapta: { emoji: "🔴", nume: "lumina reflectată de corpul roșu", cat: 1 }, text: "roșul reflectă cam jumătate din lumină" },
          sursa: "https://www.nationalgeographic.com/science/article/octopuses-and-squids-can-switch-camouflage-mode-to-stay-invisible-in-the-twilight-zone"
        }
      ],
      foto: [
        {
          emoji: "🫧",
          nume: "Calmar-sticlă",
          adancime: 600,
          fapt: "Calmarul-sticlă e aproape tot transparent. Doar ochii lui se văd, dar luminițele de sub ei îi ascund umbra.",
          sursa: "https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        }
      ]
    },
    {
      id: "z2-09",
      titlu: "Cașalotul coboară după calmari",
      emoji: "🐋",
      incearca: {
        emoji: "⏱️",
        titlu: "Cât ții aerul tu",
        aiNevoie: ["tu"],
        pasi: ["Stai jos, liniștit. Ia aer și ține-l cât numeri până la 5.", "Dă aerul afară și respiră normal.", "Gândește-te: cașalotul stă sub apă până la 45 de minute."],
        ceObservi: "Tu ai ținut aerul doar câteva secunde. Cașalotul rămâne sub apă până la 45 de minute, cam cât o oră de școală.",
        cuAdult: false
      },
      adancime: 600,
      joc: {"tip": "ordine", "cerinta": "O scufundare de cașalot. Pune pașii în ordine.", "elemente": [{"emoji": "💨", "nume": "Respiră la suprafață"}, {"emoji": "⬇️", "nume": "Coboară în zona amurgului"}, {"emoji": "🔊", "nume": "Își caută prada cu clicuri"}, {"emoji": "⬆️", "nume": "Urcă după până la 45 de minute"}, {"emoji": "😮‍💨", "nume": "Se odihnește câteva minute la suprafață"}], "bravo": "Gata. Cașalotul a făcut o scufundare întreagă pe o singură respirație."},
      ceCrezi: {
        q: "Cât timp poate sta un cașalot sub apă la o scufundare?",
        opts: ["Până la 45 de minute", "Cam 5 minute, nu mai mult", "Cam 3 ore, fără oprire"],
        ans: 0,
        explic: "Până la 45 de minute, pe o singură respirație. Apoi urcă să respire din nou."
      },
      bucati: [
        {
          text: "Cașalotul coboară de obicei cam 600 de metri adâncime. Acolo e zona amurgului. O scufundare ține până la 45 de minute, cam cât o oră de școală.",
          q: "Cât de adânc coboară de obicei cașalotul?",
          opts: ["Cam 600 de metri", "Cam 6 metri", "Cam 6.000 de metri"],
          ans: 0,
          dovada: "coboară de obicei cam 600 de metri adâncime",
          vizual: { tip: "adancime", metri: 600 },
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale https://www.fisheries.noaa.gov/feature-story/sperm-whales-revealing-mysteries-deep"
        },
        {
          text: "Cașalotul nu are branhii. Respiră aer, ca delfinul. După o scufundare lungă, urcă și se odihnește câteva minute la suprafață.",
          q: "Ce face cașalotul după o scufundare lungă?",
          opts: ["Respiră și se odihnește", "Mănâncă alge de pe stânci", "Doarme pe fundul mării"],
          ans: 0,
          dovada: "După o scufundare lungă, urcă și se odihnește câteva minute la suprafață.",
          vizual: { tip: "imagine", emoji: "🐋💨", text: "respiră aer la suprafață, ca delfinul" },
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale"
        },
        {
          text: "Cașalotul scoate clicuri și scârțâituri ca să-și găsească prada în întuneric. Mănâncă calmari, caracatițe, pești și rechini.",
          q: "Cum își găsește cașalotul prada în întuneric?",
          opts: ["Cu clicuri și scârțâituri", "Cu luminițe mari pe burtă", "Cu ochi mari, ca un calmar"],
          ans: 0,
          dovada: "clicuri și scârțâituri",
          vizual: { tip: "lant", pasi: [{ emoji: "🦑", nume: "calmar" }, { emoji: "🐋", nume: "cașalot" }] },
          sursa: "https://www.fisheries.noaa.gov/feature-story/sperm-whales-revealing-mysteries-deep https://www.fisheries.noaa.gov/species/sperm-whale"
        },
        {
          text: "O femelă de cașalot are cam 12 metri. Asta e cât 9 copii cât tine, culcați unul după altul. Masculul e și mai lung, cam 16 metri.",
          q: "Cât de lungă e o femelă de cașalot?",
          opts: ["Cam 12 metri", "Cam 2 metri", "Cam 40 de metri"],
          ans: 0,
          dovada: "O femelă de cașalot are cam 12 metri.",
          vizual: { tip: "marime", emoji: "🐋", metri: 12, nume: "femela de cașalot" },
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale"
        }
      ],
      foto: [
        {
          emoji: "🐋",
          nume: "Cașalot",
          adancime: 600,
          fapt: "Cașalotul se scufundă de obicei cam 600 de metri și poate sta sub apă până la 45 de minute, pe o singură respirație.",
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale"
        }
      ]
    },
    {
      id: "z2-10",
      titlu: "Cine pe cine mănâncă în zona amurgului",
      emoji: "🔗",
      incearca: {
        emoji: "🧸",
        titlu: "Șirul tău de jucării",
        aiNevoie: ["4 jucării sau 4 desene mici"],
        pasi: ["Alege 4 jucării sau desenează 4 cercuri pe hârtie.", "Pune-le în rând: animale mici, peștele-lanternă, calmarul, cașalotul.", "Treci cu degetul de la fiecare la cel care îl mănâncă."],
        ceObservi: "Șirul începe cu animalele mici din stânga. Fiecare e mâncat de cel de după el, iar la capăt e cașalotul.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "lant", "cerinta": "Construiește șirul cine pe cine mănâncă. Începe cu cel care e mâncat primul.", "elemente": [{"emoji": "🦐", "nume": "animale mici"}, {"emoji": "🔦", "nume": "peștele-lanternă"}, {"emoji": "🦑", "nume": "calmarul"}, {"emoji": "🐋", "nume": "cașalotul"}], "bravo": "Gata. Animalele mici sunt mâncate de peștele-lanternă, el de calmar, iar la capăt e cașalotul."},
      ceCrezi: {
        q: "Ce mănâncă un cașalot în zona amurgului?",
        opts: ["Plante mici", "Calmari", "Alge"],
        ans: 1,
        explic: "Calmari. Cașalotul coboară după ei, și mai mănâncă pești, rechini și alte animale."
      },
      bucati: [
        {
          text: "Peștele-lanternă mănâncă animale foarte mici care plutesc, ca cele din plancton. Ele sunt primele din șir. Peștele-lanternă e al doilea.",
          q: "Cine mănâncă animalele mici care plutesc?",
          opts: ["Peștele-lanternă", "Cașalotul care coboară", "Calmarul uriaș"],
          ans: 0,
          dovada: "Peștele-lanternă mănâncă animale foarte mici care plutesc",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "animale mici" }, { emoji: "🔦", nume: "peștele-lanternă" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Peștele-lanternă e mâncat de mulți. Îl mănâncă tonii, rechinii, delfinii și calmarii mari. Al treilea din șir poate fi un calmar.",
          q: "Cine mănâncă peștele-lanternă?",
          opts: ["Tonii și calmarii mari", "Doar plantele mici și algele", "Nimeni, e prea mic"],
          ans: 0,
          dovada: "Îl mănâncă tonii, rechinii, delfinii și calmarii mari.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "animale mici" }, { emoji: "🔦", nume: "peștele-lanternă" }, { emoji: "🦑", nume: "calmar" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Cașalotul mănâncă calmari. El coboară după ei în zona amurgului. În șir, cașalotul vine după calmar.",
          q: "Pe cine mănâncă cașalotul în zona amurgului?",
          opts: ["Calmari", "Plancton", "Alge"],
          ans: 0,
          dovada: "Cașalotul mănâncă calmari.",
          vizual: { tip: "imagine", emoji: "🦑🐋", text: "cașalotul coboară după calmari" },
          sursa: "https://www.fisheries.noaa.gov/feature-story/sperm-whales-revealing-mysteries-deep https://www.fisheries.noaa.gov/species/sperm-whale"
        },
        {
          text: "Șirul are patru trepte: animale mici, peștele-lanternă, calmarul și cașalotul. Fiecare e mâncat de cel de după el.",
          q: "Care e ultima treaptă a șirului?",
          opts: ["Cașalotul", "Calmarul", "Peștele-lanternă"],
          ans: 0,
          dovada: "Șirul are patru trepte: animale mici, peștele-lanternă, calmarul și cașalotul.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "animale mici" }, { emoji: "🔦", nume: "peștele-lanternă" }, { emoji: "🦑", nume: "calmarul" }, { emoji: "🐋", nume: "cașalotul" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/ https://www.fisheries.noaa.gov/species/sperm-whale"
        }
      ],
      foto: []
    }
  ]
});
