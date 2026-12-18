// Caietul 3. Zona întunecată (1.000 - 4.000 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z3",
  nume: "Zona întunecată",
  de: 1000, pana: 4000,
  lectii: [
    {
      id: "z3-01",
      titlu: "Aici nu ajunge deloc lumina soarelui",
      emoji: "🌑",
      incearca: {
        emoji: "🙈",
        titlu: "Întunericul din palme",
        aiNevoie: ["mâinile tale"],
        pasi: ["Stai pe un scaun, într-o cameră luminată.", "Acoperă-ți ochii cu palmele, strâns, și numără până la 5.", "Ia mâinile de la ochi și uită-te în jur."],
        ceObservi: "Cu palmele pe ochi nu vezi nimic. Așa e jos, sub 1.000 de metri: lumina soarelui nu mai ajunge deloc. Singura lumină o fac animalele.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "ordine", "cerinta": "Pune etajele oceanului în ordine, de sus în jos.", "elemente": [{"emoji": "☀️", "nume": "Zona luminată"}, {"emoji": "🌆", "nume": "Zona amurgului"}, {"emoji": "🌑", "nume": "Zona întunecată"}], "bravo": "Gata. Zona întunecată e al treilea etaj al oceanului."},
      ceCrezi: {
        q: "Câtă lumină de la soare ajunge sub 1.000 de metri adâncime?",
        opts: ["Doar o geană de lumină", "Deloc, e întuneric", "Cam jumătate din cea de sus"],
        ans: 1,
        explic: "Deloc. Sub 1.000 de metri lumina soarelui nu mai ajunge."
      },
      bucati: [
        {
          text: "Imaginează-ți că cobori în ocean cu un lift. Sus e lumină. Mai jos lumina se stinge. Sub 1.000 de metri nu mai ajunge niciun fir de lumină de la soare.",
          q: "Ce se întâmplă cu lumina soarelui sub 1.000 de metri?",
          opts: ["Nu mai ajunge deloc", "Ajunge doar ziua", "Ajunge slab, ca seara"],
          ans: 0,
          dovada: "Sub 1.000 de metri nu mai ajunge niciun fir de lumină de la soare.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://whoi.edu/know-your-ocean/ocean-topics/how-the-ocean-works/ocean-zones/midnight-zone"
        },
        {
          text: "Mai ții minte etajele oceanului din caietul 1? Zona întunecată e al treilea etaj. Ea ține de la 1.000 până la 4.000 de metri. Sunt 3.000 de metri, cam cât 9 Turnuri Eiffel puse unul peste altul.",
          q: "Până la ce adâncime ține zona întunecată?",
          opts: ["Până la 4.000 de metri", "Până la 2.000 de metri", "Până la 11.000 de metri"],
          ans: 0,
          dovada: "Ea ține de la 1.000 până la 4.000 de metri.",
          vizual: { tip: "adancime", metri: 4000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Oamenii îi mai spun și „zona de la miezul nopții”. Aici e întuneric tot timpul. Singura lumină de aici vine de la animalele care o fac singure.",
          q: "De unde vine singura lumină din zona întunecată?",
          opts: ["De la animale", "De la lună", "De la fundul oceanului"],
          ans: 0,
          dovada: "Singura lumină de aici vine de la animalele care o fac singure.",
          vizual: { tip: "imagine", emoji: "🌑✨", text: "întuneric, cu mici lumini de la animale" },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z3-02",
      titlu: "Animale care își fac singure lumina",
      emoji: "✨",
      incearca: {
        emoji: "🖍️",
        titlu: "Lumini în întuneric",
        aiNevoie: ["hârtie neagră sau albastru închis", "creion alb sau galben"],
        pasi: ["Desenează pe hârtia închisă la culoare un pește, doar cu linii subțiri.", "Adaugă câteva puncte mari de lumină pe burta lui.", "Uită-te la desen de la depărtare."],
        ceObservi: "Pe hârtia închisă la culoare se văd mai ales punctele de lumină. În zona întunecată, multe animale își fac singure lumina și se văd așa.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "De unde vine lumina?", "cutii": ["De la soare", "O fac animalele"], "elemente": [{"emoji": "🏖️", "nume": "Lumina de pe plajă", "cutie": 0}, {"emoji": "🌑", "nume": "Lumina de la 2.000 de metri adâncime", "cutie": 1}, {"emoji": "🎣", "nume": "Lumina undiței peștelui-pescar", "cutie": 1}, {"emoji": "🐟", "nume": "Lumina de pe burta peștelui-viperă", "cutie": 1}, {"emoji": "🌤️", "nume": "Lumina de la suprafața mării", "cutie": 0}]},
      ceCrezi: {
        q: "De unde are lumină un animal din zona întunecată?",
        opts: ["Și-o face singur, în corpul lui", "O strânge de la soare", "O primește de la alte animale"],
        ans: 0,
        explic: "Își face singur lumina, în corp. Asta se numește bioluminescență."
      },
      bucati: [
        {
          text: "Unele animale își fac singure lumina, în corpul lor. Cuvântul pentru asta e bioluminescență, adică lumină făcută de un animal viu.",
          q: "Ce înseamnă bioluminescență?",
          opts: ["Lumină făcută de un animal viu", "Lumină care vine de la lună", "Lumină care se vede doar iarna"],
          ans: 0,
          dovada: "Unele animale își fac singure lumina, în corpul lor.",
          vizual: { tip: "imagine", emoji: "🐟✨", text: "lumină făcută de un animal viu" },
          sursa: "https://oceanservice.noaa.gov/facts/biolum.html"
        },
        {
          text: "Cercetătorii au numărat animalele din ocean, de la suprafață până la 3.900 de metri. Din 100 de animale văzute, 76 își puteau face singure lumina.",
          q: "Din 100 de animale văzute în ocean, câte își puteau face lumină?",
          opts: ["Cam 76", "Cam 24", "Cam 10"],
          ans: 0,
          dovada: "Din 100 de animale văzute, 76 își puteau face singure lumina.",
          vizual: { tip: "cantar", stanga: { emoji: "✨", nume: "din 100 de animale își pot face lumină", cat: 76 }, dreapta: { emoji: "🌑", nume: "din 100 de animale nu pot", cat: 24 }, text: "76 din 100 de animale își pot face lumină" },
          sursa: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5379559/"
        },
        {
          text: "Animalele folosesc lumina în mai multe feluri. Unele o folosesc ca să se ferească de cei care le vânează. Altele atrag hrana cu ea.",
          q: "La ce folosește lumina unui animal din adânc?",
          opts: ["Să se ferească sau să atragă hrană", "Să se încălzească în apa rece din jur", "Să vadă soarele de acolo, de jos"],
          ans: 0,
          dovada: "Altele atrag hrana cu ea.",
          vizual: { tip: "imagine", emoji: "🐟💡", text: "lumina atrage hrana sau alungă dușmanul" },
          sursa: "https://oceanservice.noaa.gov/facts/biolum.html"
        }
      ],
      foto: []
    },
    {
      id: "z3-03",
      titlu: "Peștele-pescar și „undița” lui care luminează",
      emoji: "🎣",
      incearca: {
        emoji: "🧸",
        titlu: "Fă-ți un pește-pescar",
        aiNevoie: ["un creion", "un fir de ață", "hârtie galbenă", "o jucărie de pluș"],
        pasi: ["Rupe un cerc mic din hârtia galbenă și leagă-l de ață.", "Leagă ața de capătul creionului, ca la o undiță.", "Ține creionul pe frunte și lasă cercul să atârne în fața gurii."],
        ceObservi: "Așa arată peștele-pescar: o tijă pe frunte și o lumină care atârnă în fața gurii. Peștii mici vin spre lumină, iar el așteaptă.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "ordine", "cerinta": "Cum prinde peștele-pescar hrana? Pune pașii în ordine.", "elemente": [{"emoji": "🎣", "nume": "Peștele stă nemișcat, cu lumina în față"}, {"emoji": "💡", "nume": "Lumina strălucește în întuneric"}, {"emoji": "🐟", "nume": "Un pește mic vine spre lumină"}, {"emoji": "🦷", "nume": "Peștele-pescar îl prinde cu gura lui mare"}], "bravo": "Gata. Peștele-pescar nu aleargă după hrană, o așteaptă."},
      ceCrezi: {
        q: "La ce îi folosește peștelui-pescar lumina de pe frunte?",
        opts: ["Cheamă pești mici lângă gura lui", "Vede cu ea tot ce e în jurul lui", "Se încălzește cu ea în apa rece"],
        ans: 0,
        explic: "Cheamă pești mici aproape de gura lui."
      },
      bucati: [
        {
          text: "Peștele-pescar are pe frunte o tijă lungă, ca o undiță. La capătul ei atârnă o lumină. Lumina stă chiar în fața gurii lui.",
          q: "Unde e lumina peștelui-pescar?",
          opts: ["La capătul unei tije de pe frunte", "Pe coada lui lungă și subțire, la spate", "Înăuntrul gurii lui"],
          ans: 0,
          dovada: "La capătul ei atârnă o lumină.",
          vizual: { tip: "imagine", emoji: "🎣🐟", text: "o undiță cu lumină, pe fruntea peștelui" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        },
        {
          text: "Lumina din undiță vine de la bacterii. Bacteriile sunt ființe vii foarte mici. Ele trăiesc în capătul undiței și strălucesc acolo.",
          q: "De unde vine lumina din undița peștelui-pescar?",
          opts: ["De la bacterii mici", "De la soarele de sus", "De la ochii peștelui"],
          ans: 0,
          dovada: "Lumina din undiță vine de la bacterii.",
          vizual: { tip: "imagine", emoji: "🦠💡", text: "bacterii mici fac lumina" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        },
        {
          text: "Un pește mic vede lumina și vine spre ea. Peștele-pescar stă nemișcat. Când peștele mic e aproape, îl prinde cu gura mare și cu dinții.",
          q: "Cum prinde peștele-pescar hrana?",
          opts: ["Așteaptă și o prinde când vine aproape", "Aleargă după ea prin tot oceanul", "O trage spre gura lui cu ajutorul undiței"],
          ans: 0,
          dovada: "Când peștele mic e aproape, îl prinde cu gura mare și cu dinții.",
          vizual: { tip: "lant", pasi: [{ emoji: "💡", nume: "lumina strălucește" }, { emoji: "🐟", nume: "peștele mic vine aproape" }, { emoji: "🦷", nume: "gura îl prinde" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        },
        {
          text: "Femela peștelui-pescar poate avea până la 29 de centimetri. Masculul are doar 2,8 centimetri, cam cât un capac de sticlă. Masculul e cam de zece ori mai mic.",
          q: "Cât de mare e masculul față de femelă?",
          opts: ["Cam de zece ori mai mic", "La fel de mare ca femela", "De două ori mai mare"],
          ans: 0,
          dovada: "Masculul e cam de zece ori mai mic.",
          vizual: { tip: "cantar", stanga: { emoji: "🎣", nume: "femela, până la (centimetri)", cat: 29 }, dreapta: { emoji: "🐟", nume: "masculul (centimetri)", cat: 2.8 }, text: "masculul e cam de zece ori mai mic" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        }
      ],
      foto: [
        {
          emoji: "🎣",
          nume: "Peștele-pescar",
          adancime: 1000,
          fapt: "Peștele-pescar are pe frunte o undiță cu lumină. Lumina vine de la bacterii mici care trăiesc în ea.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        }
      ]
    },
    {
      id: "z3-04",
      titlu: "Calmarul colosal și ochii lui uriași",
      emoji: "🦑",
      incearca: {
        emoji: "📏",
        titlu: "Cât de mare e un ochi de calmar",
        aiNevoie: ["o riglă lungă sau o bandă de măsurat", "o minge de fotbal, dacă ai"],
        pasi: ["Măsoară 27 de centimetri și ține degetele la cele două capete.", "Ține degetele lângă față.", "Dacă ai o minge de fotbal, pune-o lângă obraz."],
        ceObservi: "Între degete vezi cât de mare e ochiul unui calmar colosal viu, cam cât o minge de fotbal. E mult mai mare decât ochiul tău.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals despre calmarul colosal?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "👁️", "nume": "Ochiul lui e cam cât o minge de fotbal", "cutie": 0}, {"emoji": "☀️", "nume": "Stă la suprafață, în soare", "cutie": 1}, {"emoji": "🔭", "nume": "Oamenii au găsit doar nouă calmari mari din 1925 încoace", "cutie": 0}, {"emoji": "💡", "nume": "Ochii mari îl ajută să strângă puțina lumină din jur", "cutie": 0}, {"emoji": "🙈", "nume": "Nu are ochi", "cutie": 1}]},
      ceCrezi: {
        q: "Cât de mari sunt ochii calmarului colosal?",
        opts: ["Cât o minge de fotbal", "Cât o nucă", "Cât o roată de bicicletă"],
        ans: 0,
        explic: "Cât o minge de fotbal, cam 27 de centimetri."
      },
      bucati: [
        {
          text: "Calmarul colosal trăiește în ape foarte adânci, cam la 1.000 de metri. Acolo nu ajunge lumina soarelui.",
          q: "Cam la ce adâncime trăiește calmarul colosal?",
          opts: ["Cam la 1.000 de metri", "Cam la 50 de metri, lângă suprafață", "Cam la 10 metri"],
          ans: 0,
          dovada: "Calmarul colosal trăiește în ape foarte adânci, cam la 1.000 de metri.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/anatomy-colossal-squid/eyes-colossal-squid"
        },
        {
          text: "Ochiul unui calmar colosal viu are cam 27 de centimetri. E cam cât o minge de fotbal.",
          q: "Cât de mare e ochiul unui calmar colosal viu?",
          opts: ["Cam 27 de centimetri", "Cam 3 centimetri, cât o monedă", "Cam 2 metri"],
          ans: 0,
          dovada: "Ochiul unui calmar colosal viu are cam 27 de centimetri.",
          vizual: { tip: "marime", emoji: "👁️", metri: 0.27, nume: "ochiul calmarului colosal" },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/anatomy-colossal-squid/eyes-colossal-squid"
        },
        {
          text: "Ochiul are o pupilă mare. Ea strânge cât mai multă lumină. Jos, în întuneric, orice fărâmă de lumină ajută.",
          q: "De ce are calmarul colosal ochi atât de mari?",
          opts: ["Ca să strângă puțina lumină din jur", "Ca să sperie alte animale din apropiere", "Ca să vadă soarele de jos"],
          ans: 0,
          dovada: "Ea strânge cât mai multă lumină.",
          vizual: { tip: "imagine", emoji: "👁️🌑", text: "ochi mare, care strânge puțina lumină" },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/anatomy-colossal-squid/eyes-colossal-squid"
        },
        {
          text: "Un calmar colosal prins în anul 2003 avea 5,4 metri în total. Asta e cam cât patru copii de 8 ani, unul după altul.",
          q: "Cât avea calmarul colosal prins în anul 2003?",
          opts: ["5,4 metri", "54 de centimetri", "54 de metri"],
          ans: 0,
          dovada: "Un calmar colosal prins în anul 2003 avea 5,4 metri în total.",
          vizual: { tip: "marime", emoji: "🦑", metri: 5.4, nume: "calmarul colosal prins în 2003" },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/colossal-squid-te-papa/"
        }
      ],
      foto: [
        {
          emoji: "🦑",
          nume: "Calmarul colosal",
          adancime: 1000,
          fapt: "Calmarul colosal are ochi de cam 27 de centimetri. Din 1925 încoace, oamenii au găsit doar nouă exemplare mari.",
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/colossal-squid-te-papa/"
        }
      ]
    },
    {
      id: "z3-05",
      titlu: "Apa e rece toată ziua, tot anul",
      emoji: "🧊",
      incearca: {
        emoji: "🥛",
        titlu: "Cât de rece e în adânc",
        aiNevoie: ["un pahar de plastic cu apă", "frigiderul"],
        pasi: ["Pune paharul cu apă în frigider, cu voie de la părinți.", "Lasă-l acolo o oră.", "Scoate paharul și ține-l strâns în palme."],
        ceObservi: "Apa din frigider are cam 4 grade. Tot atât de rece e apa din zona întunecată, în fiecare zi din an.",
        cuAdult: false
      },
      adancime: 2000,
      joc: {"tip": "ordine", "cerinta": "Pune apele în ordine, de la cea mai caldă la cea mai rece.", "elemente": [{"emoji": "🔥", "nume": "Apa de la suprafață, în cel mai cald loc din Golful Persic"}, {"emoji": "🌑", "nume": "Apa din zona întunecată"}, {"emoji": "🧊", "nume": "Apa de la suprafață, în cel mai rece loc de lângă Polul Nord"}], "bravo": "Gata. Apa din adânc are 4 grade, cu mult mai puțin decât în Golful Persic."},
      ceCrezi: {
        q: "Cum se schimbă temperatura apei din zona întunecată de la o zi la alta?",
        opts: ["Nu se schimbă, rămâne cam la 4 grade", "Crește ziua și scade noaptea, ca afară", "Se schimbă de la o vară la alta"],
        ans: 0,
        explic: "Aproape deloc. Apa de aici rămâne cam la 4 grade."
      },
      bucati: [
        {
          text: "Apa din zona întunecată are cam 4 grade. Cam la fel de rece e și aerul din frigider. Ține minte: jos nu e nici apă caldă, nici gheață.",
          q: "Cam cât de rece e apa din zona întunecată?",
          opts: ["Cam 4 grade, ca în frigider", "Cam 20 de grade, ca într-o seară de vară", "Sub zero, ca gheața"],
          ans: 0,
          dovada: "Apa din zona întunecată are cam 4 grade.",
          vizual: { tip: "imagine", emoji: "🧊🌊", text: "apă de cam 4 grade, ca în frigider" },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://www.fda.gov/food/buy-store-serve-safe-food/refrigerator-thermometers-cold-facts-about-food-safety"
        },
        {
          text: "Apa de la suprafață poate fi mult mai caldă. În Golful Persic apa de la suprafață poate avea până la 36 de grade.",
          q: "Cât de caldă poate fi apa de la suprafață în Golful Persic?",
          opts: ["Până la 36 de grade", "Până la 4 grade", "Până la 100 de grade"],
          ans: 0,
          dovada: "În Golful Persic apa de la suprafață poate avea până la 36 de grade.",
          vizual: { tip: "cantar", stanga: { emoji: "🌑", nume: "apa din zona întunecată (grade)", cat: 4 }, dreapta: { emoji: "🔥", nume: "suprafața din Golful Persic, cel mult (grade)", cat: 36 }, text: "de 9 ori mai cald la suprafață, în Golful Persic" },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Temperatura din zona întunecată nu se schimbă. Rămâne aproape la fel toată ziua și tot anul. Deasupra ei, temperatura apei se schimbă de la un anotimp la altul.",
          q: "Cum e temperatura apei din zona întunecată?",
          opts: ["Aproape mereu la fel", "Mai caldă vara, mai rece iarna", "Mai rece iarna"],
          ans: 0,
          dovada: "Temperatura din zona întunecată nu se schimbă.",
          vizual: { tip: "adancime", metri: 2000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z3-06",
      titlu: "„Zăpada marină”: hrana care cade de sus",
      emoji: "❄️",
      incearca: {
        emoji: "📄",
        titlu: "Fulgi care cad încet",
        aiNevoie: ["hârtie", "o masă"],
        pasi: ["Rupe hârtia în 20 de bucățele mici, cât unghia.", "Stai în picioare lângă masă și dă-le drumul din mână.", "Uită-te cum coboară."],
        ceObservi: "Bucățelele cad încet și se rotesc. Zăpada marină cade la fel, dar mult mai mult timp: unii fulgi cad săptămâni întregi până ajung pe fund.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "ordine", "cerinta": "Drumul zăpezii marine. Pune pașii în ordine.", "elemente": [{"emoji": "🐟", "nume": "Plante și animale mor în apa de sus"}, {"emoji": "❄️", "nume": "Resturile devin fulgi de zăpadă marină"}, {"emoji": "⏳", "nume": "Fulgii cad săptămâni întregi"}, {"emoji": "🦐", "nume": "Animalele din adânc îi prind sau îi adună"}], "bravo": "Gata. Zăpada marină aduce hrană în întunericul de jos."},
      ceCrezi: {
        q: "Din ce e făcută zăpada marină?",
        opts: ["Din cristale de gheață", "Din resturi de plante și animale", "Din sare adunată la fund"],
        ans: 1,
        explic: "Din resturi de plante și animale moarte, plus alte bucățele."
      },
      bucati: [
        {
          text: "Din apa de sus cad bucățele mici, ca niște fulgi de zăpadă. Se numesc zăpadă marină. Sunt făcute mai ales din plante și animale moarte, plus alte resturi.",
          q: "Din ce sunt făcuți fulgii de zăpadă marină?",
          opts: ["Mai ales din plante și animale moarte", "Din gheață adusă de curenți de la poli", "Din nisip fin de pe plajă"],
          ans: 0,
          dovada: "Sunt făcute mai ales din plante și animale moarte, plus alte resturi.",
          vizual: { tip: "imagine", emoji: "❄️🌊", text: "fulgi făcuți din resturi, nu din gheață" },
          sursa: "https://oceanservice.noaa.gov/facts/marinesnow.html"
        },
        {
          text: "Fulgii cad încet. Unii cad săptămâni întregi până ajung pe fund. Pe drum, fulgii cresc. Unii ajung să aibă câțiva centimetri.",
          q: "Cât de repede cad fulgii de zăpadă marină?",
          opts: ["Încet, uneori săptămâni întregi", "În câteva secunde, ca o piatră grea", "Cam într-o oră"],
          ans: 0,
          dovada: "Unii cad săptămâni întregi până ajung pe fund.",
          vizual: { tip: "imagine", emoji: "⏳❄️", text: "unii fulgi cad săptămâni întregi" },
          sursa: "https://oceanservice.noaa.gov/facts/marinesnow.html"
        },
        {
          text: "Pentru multe animale din adâncuri, zăpada marină e hrană. Unele o prind din apă. Altele o adună de pe fund.",
          q: "La ce le folosește zăpada marină animalelor din adânc?",
          opts: ["E hrană pentru ele", "Le ține de cald", "Le dă lumină"],
          ans: 0,
          dovada: "Pentru multe animale din adâncuri, zăpada marină e hrană.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "plante și animale moarte" }, { emoji: "❄️", nume: "zăpada marină" }, { emoji: "🦐", nume: "animale din adânc" }] },
          sursa: "https://oceanservice.noaa.gov/facts/marinesnow.html"
        },
        {
          text: "Fulgii se adună pe fund. Așa se face un mâl gros și moale. El acoperă cam trei sferturi din fundul adânc al oceanului.",
          q: "Cât din fundul adânc al oceanului e acoperit de mâl?",
          opts: ["Cam trei sferturi", "Cam a zecea parte", "Nimic, e numai piatră"],
          ans: 0,
          dovada: "El acoperă cam trei sferturi din fundul adânc al oceanului.",
          vizual: { tip: "cantar", stanga: { emoji: "🟫", nume: "din fundul adânc e acoperit de mâl (din 100)", cat: 75 }, dreapta: { emoji: "🪨", nume: "din fundul adânc nu e acoperit (din 100)", cat: 25 }, text: "trei sferturi din fundul adânc e acoperit de mâl" },
          sursa: "https://oceanservice.noaa.gov/facts/marinesnow.html"
        }
      ],
      foto: []
    },
    {
      id: "z3-07",
      titlu: "Guri mari și stomacuri care se întind: anghila-pelican",
      emoji: "🐟",
      incearca: {
        emoji: "🧦",
        titlu: "Stomac care se întinde",
        aiNevoie: ["un ciorap lung", "o minge mică"],
        pasi: ["Ține ciorapul de margine, cu ambele mâini.", "Bagă încet mingea în ciorap.", "Uită-te cum se întinde ciorapul."],
        ceObservi: "Ciorapul se întinde ca să încapă mingea. Gâtul și stomacul anghilei-pelican se lărgesc la fel, ca să încapă animale mari.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals despre anghila-pelican?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🥅", "nume": "Își umflă gura ca pe o plasă", "cutie": 0}, {"emoji": "👀", "nume": "Are ochi foarte mari", "cutie": 1}, {"emoji": "💡", "nume": "Are o lumină la vârful cozii", "cutie": 0}, {"emoji": "🎈", "nume": "Stomacul i se poate lărgi", "cutie": 0}, {"emoji": "🏃", "nume": "Înoată foarte repede", "cutie": 1}]},
      ceCrezi: {
        q: "Cum își folosește anghila-pelican gura ca să prindă hrană?",
        opts: ["O umflă ca pe o plasă", "Fuge repede după pești", "O bagă în nisip"],
        ans: 0,
        explic: "Își umflă gura ca pe o plasă mare și adună hrana."
      },
      bucati: [
        {
          text: "Anghila-pelican are cam un metru lungime, ceva mai puțin decât tine. Când vede hrană, își umflă gura ca pe o plasă mare.",
          q: "Cum își folosește anghila-pelican gura?",
          opts: ["Și-o umflă ca pe o plasă", "O ține mereu închisă, ca pe un lacăt", "O bagă în nisip"],
          ans: 0,
          dovada: "Când vede hrană, își umflă gura ca pe o plasă mare.",
          vizual: { tip: "marime", emoji: "🐟", metri: 1, nume: "anghila-pelican", sub: true },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        },
        {
          text: "Ochii ei sunt foarte mici. Ea nu se poate baza pe ochi ca să-și găsească hrana. Nici înotul nu e punctul ei tare.",
          q: "De ce nu se poate baza anghila-pelican pe ochi?",
          opts: ["Are ochii foarte mici", "Ține ochii închiși toată ziua", "Are ochii pe coadă"],
          ans: 0,
          dovada: "Ochii ei sunt foarte mici.",
          vizual: { tip: "imagine", emoji: "👁️🐟", text: "ochi foarte mici" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        },
        {
          text: "La vârful cozii are o lumină roz, uneori roșie. Lumina atrage hrana aproape de gura ei.",
          q: "Unde are anghila-pelican lumina?",
          opts: ["La vârful cozii", "Pe frunte, ca peștele-pescar", "În mijlocul burții"],
          ans: 0,
          dovada: "La vârful cozii are o lumină roz, uneori roșie.",
          vizual: { tip: "imagine", emoji: "💡🐟", text: "lumină roz, la vârful cozii" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        },
        {
          text: "Gâtul și stomacul ei se pot lărgi. Așa încape multă hrană în ea. Trăiește între 500 și 3.000 de metri adâncime.",
          q: "Ce se întâmplă cu stomacul ei când mănâncă mult?",
          opts: ["Se lărgește", "Rămâne la fel", "Se face mai mic"],
          ans: 0,
          dovada: "Gâtul și stomacul ei se pot lărgi.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Anghila-pelican",
          adancime: 1000,
          fapt: "Anghila-pelican își umflă gura ca pe o plasă mare și poate prinde un calmar sau o grămadă de creveți.",
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        }
      ]
    },
    {
      id: "z3-08",
      titlu: "Când o balenă moare și cade pe fund, hrănește animale ani întregi",
      emoji: "🐋",
      incearca: {
        emoji: "🦴",
        titlu: "Balena care dispare, dar nu toată",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează o balenă mare, întinsă pe fundul mării.", "Desenează încă o dată balena, dar numai oasele ei.", "Desenează animale mici în jurul oaselor."],
        ceObservi: "Animalele mănâncă mai întâi carnea, în câteva luni. Oasele rămân și hrănesc animale mici ani întregi, chiar zeci de ani.",
        cuAdult: false
      },
      adancime: 2891,
      joc: {"tip": "ordine", "cerinta": "Ce se întâmplă cu o balenă moartă? Pune pașii în ordine.", "elemente": [{"emoji": "🐋", "nume": "Balena moare și coboară spre fund"}, {"emoji": "🦀", "nume": "Animalele mănâncă carnea în câteva luni"}, {"emoji": "🪱", "nume": "Viermii și bacteriile trăiesc din oase"}, {"emoji": "🦴", "nume": "Scheletul hrănește animale ani, chiar zeci de ani"}], "bravo": "Gata. O balenă hrănește animale din adânc ani întregi."},
      ceCrezi: {
        q: "Cât timp poate hrăni animalele din adânc o balenă moartă?",
        opts: ["Câteva zile, apoi dispare", "Ani, chiar zeci de ani", "Doar cât ține o noapte"],
        ans: 1,
        explic: "Ani, chiar zeci de ani. Carnea se termină repede, dar oasele le hrănesc mult timp."
      },
      bucati: [
        {
          text: "Când o balenă moare, corpul ei coboară încet spre fund. Oamenii de știință numesc asta „balenă căzută”. O balenă căzută e un ospăț pentru animalele din adânc.",
          q: "Ce se numește „balenă căzută”?",
          opts: ["O balenă moartă, ajunsă pe fund", "O balenă vie care sare sus din apă", "O balenă care doarme jos"],
          ans: 0,
          dovada: "O balenă căzută e un ospăț pentru animalele din adânc.",
          vizual: { tip: "imagine", emoji: "🐋⬇️", text: "balena moartă coboară spre fund" },
          sursa: "https://oceanservice.noaa.gov/facts/whale-fall.html"
        },
        {
          text: "Lângă coasta Californiei, cercetătorii au găsit o balenă căzută la 2.891 de metri adâncime. Pe ea trăiau animale nemaivăzute.",
          q: "Cam la ce adâncime a fost găsită balena căzută?",
          opts: ["La 2.891 de metri", "La 289 de metri adâncime", "La 28 de metri"],
          ans: 0,
          dovada: "au găsit o balenă căzută la 2.891 de metri adâncime.",
          vizual: { tip: "adancime", metri: 2891 },
          sursa: "https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/"
        },
        {
          text: "Mai întâi, animalele mănâncă carnea balenei. Asta durează doar câteva luni. După aceea rămân oasele.",
          q: "Cât durează până animalele termină de mâncat carnea?",
          opts: ["Câteva luni", "Câteva ore, într-o singură zi", "Câțiva ani"],
          ans: 0,
          dovada: "Asta durează doar câteva luni.",
          sursa: "https://oceanservice.noaa.gov/facts/whale-fall.html"
        },
        {
          text: "Scheletul balenei poate hrăni animale ani de zile, chiar zeci de ani. Pe o singură balenă pot trăi sute de feluri de animale.",
          q: "Cât timp poate hrăni animalele scheletul unei balene?",
          opts: ["Ani de zile, chiar zeci de ani", "Câteva săptămâni, apoi dispare tot", "O singură zi"],
          ans: 0,
          dovada: "Scheletul balenei poate hrăni animale ani de zile, chiar zeci de ani.",
          vizual: { tip: "imagine", emoji: "🦴🪱", text: "oasele hrănesc animale ani întregi" },
          sursa: "https://oceanservice.noaa.gov/facts/whale-fall.html https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/"
        }
      ],
      foto: [
        {
          emoji: "🪱",
          nume: "Viermele Osedax",
          adancime: 2891,
          fapt: "Viermele Osedax își face rădăcini în oasele balenei. Bacteriile din rădăcini sparg grăsimea din os, iar viermele trăiește din ea.",
          sursa: "https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/"
        }
      ]
    },
    {
      id: "z3-09",
      titlu: "Peștele-viperă",
      emoji: "🐍",
      incearca: {
        emoji: "🖐️",
        titlu: "Dinți care fac o cușcă",
        aiNevoie: ["mâinile tale", "o bucățică de hârtie"],
        pasi: ["Pune bucățica de hârtie pe masă, în fața ta.", "Lasă degetele de la ambele mâini în jos, depărtate, ca niște dinți.", "Apropie mâinile peste hârtie, ca să faci o cușcă."],
        ceObservi: "Degetele tale fac o cușcă în jurul hârtiei. Dinții peștelui-viperă fac la fel în jurul peștelui prins: nu mai are pe unde să scape.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "Are peștele-viperă așa ceva?", "cutii": ["Are", "Nu are"], "elemente": [{"emoji": "🦷", "nume": "Colți lungi, care trec de ochi", "cutie": 0}, {"emoji": "💡", "nume": "Lumini slabe pe burtă", "cutie": 0}, {"emoji": "📏", "nume": "Un corp lung de 3 metri", "cutie": 1}, {"emoji": "🪡", "nume": "Dinți subțiri, ca niște ace", "cutie": 0}, {"emoji": "🪽", "nume": "Aripi, ca o pasăre", "cutie": 1}]},
      ceCrezi: {
        q: "Cum își ține peștele-viperă hrana, ca să nu scape?",
        opts: ["Dinții lui fac o cușcă", "O ține strâns cu niște brațe", "O lipește cu clei"],
        ans: 0,
        explic: "Dinții lui subțiri fac o cușcă și peștele prins nu mai scapă."
      },
      bucati: [
        {
          text: "Peștele-viperă din Oceanul Pacific crește până la 30 de centimetri. Asta e cât o riglă de școală. E mic, dar are o gură înfricoșătoare.",
          q: "Cât de lung crește peștele-viperă?",
          opts: ["Până la 30 de centimetri", "Până la 3 metri, cât un autobuz", "Până la 3 centimetri"],
          ans: 0,
          dovada: "Peștele-viperă din Oceanul Pacific crește până la 30 de centimetri.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.3, nume: "peștele-viperă", sub: true },
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        },
        {
          text: "Doi colți lungi ies din falca de jos și trec de ochi. Dinții lui sunt subțiri, ca niște ace.",
          q: "Cum sunt dinții peștelui-viperă?",
          opts: ["Subțiri, ca niște ace", "Mici și rotunzi, ca niște perle", "Mari și plați, ca la o vacă"],
          ans: 0,
          dovada: "Dinții lui sunt subțiri, ca niște ace.",
          vizual: { tip: "imagine", emoji: "🐟🦷", text: "colți lungi, mai sus de ochi" },
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        },
        {
          text: "Dinții lui fac o cușcă. Peștele prins în ea nu mai poate scăpa. Gura lui se deschide destul de larg ca să încapă animale mari.",
          q: "De ce nu mai scapă peștele prins de peștele-viperă?",
          opts: ["Dinții lui fac o cușcă", "Îl ține strâns cu niște brațe", "Îl lipește cu clei"],
          ans: 0,
          dovada: "Peștele prins în ea nu mai poate scăpa.",
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        },
        {
          text: "Pe burtă are lumini slabe. În fiecare noapte urcă spre apa de sus ca să mănânce. Trăiește între 200 și 1.500 de metri.",
          q: "Ce face peștele-viperă în fiecare noapte?",
          opts: ["Urcă spre apa de sus", "Rămâne mereu pe fund, jos", "Iese la mal"],
          ans: 0,
          dovada: "În fiecare noapte urcă spre apa de sus ca să mănânce.",
          vizual: { tip: "adancime", metri: 1500 },
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        }
      ],
      foto: [
        {
          emoji: "🐍",
          nume: "Peștele-viperă",
          adancime: 1000,
          fapt: "Peștele-viperă are doi colți atât de lungi că trec de ochi, iar dinții lui fac o cușcă din care hrana nu mai scapă.",
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        }
      ]
    },
    {
      id: "z3-10",
      titlu: "Cum vânezi pe întuneric",
      emoji: "🔦",
      incearca: {
        emoji: "🤚",
        titlu: "Simte mișcarea fără să vezi",
        aiNevoie: ["o masă"],
        pasi: ["Pune palma pe masă și închide ochii.", "Cere cuiva să bată ușor cu degetul în masă, departe de tine.", "Spune din ce parte simți mișcarea."],
        ceObservi: "Poți simți mișcarea chiar și cu ochii închiși. Peștii din zona întunecată simt la fel mișcările apei și află așa că hrana e aproape.",
        cuAdult: false
      },
      adancime: 1500,
      joc: {"tip": "sortare", "cerinta": "Cum își găsește hrana?", "cutii": ["Cu lumină", "Simte mișcările apei"], "elemente": [{"emoji": "🎣", "nume": "Peștele-pescar", "cutie": 0}, {"emoji": "🐟", "nume": "Peștele-balenă", "cutie": 1}, {"emoji": "🐟", "nume": "Anghila-pelican", "cutie": 0}, {"emoji": "🦷", "nume": "Peștele-colț", "cutie": 1}]},
      ceCrezi: {
        q: "Cum află un pește din zona întunecată că hrana e aproape?",
        opts: ["Poate simți mișcările apei", "Se uită după lumina soarelui", "Așteaptă să vină lumina"],
        ans: 0,
        explic: "Unii pești simt mișcările apei. Alții își cheamă hrana cu o lumină."
      },
      bucati: [
        {
          text: "În zona întunecată e puțină hrană. E greu să găsești hrană fără să obosești. Un animal care înoată mult își pierde repede puterile.",
          q: "De ce e greu să vânezi în zona întunecată?",
          opts: ["Hrana e puțină și căutatul obosește", "Hrana fuge foarte repede de ei", "Apa e prea caldă și nu se poate înota"],
          ans: 0,
          dovada: "E greu să găsești hrană fără să obosești.",
          vizual: { tip: "imagine", emoji: "🔦🐟", text: "hrană puțină, în întuneric" },
          sursa: "https://oceanexplorer.noaa.gov/?p=5414"
        },
        {
          text: "O soluție e lumina. Peștele-pescar și anghila-pelican își cheamă hrana cu o lumină. Ei nu mai caută hrana. Așteaptă și o lasă să vină la ei.",
          q: "Cum reușesc să nu obosească peștii care își cheamă hrana cu lumina?",
          opts: ["Așteaptă ca hrana să vină", "Înoată toată ziua, fără oprire", "Se ascund pe fund"],
          ans: 0,
          dovada: "Așteaptă și o lasă să vină la ei.",
          vizual: { tip: "lant", pasi: [{ emoji: "💡", nume: "lumina cheamă" }, { emoji: "🐟", nume: "hrana vine singură" }, { emoji: "🦷", nume: "gura o prinde" }] },
          sursa: "https://oceanexplorer.noaa.gov/?p=5414"
        },
        {
          text: "O altă soluție e să simtă mișcările apei. Peștele-balenă are pe corp găurele mici. Ele simt mișcările apei. Ochii lui nu pot forma imagini.",
          q: "Ce simt găurelele peștelui-balenă?",
          opts: ["Mișcările apei", "Lumina soarelui", "Mirosul florilor"],
          ans: 0,
          dovada: "Ele simt mișcările apei.",
          vizual: { tip: "imagine", emoji: "🐟〰️", text: "găurelele simt cum se mișcă apa" },
          sursa: "https://www.mbari.org/animal/whalefish/"
        },
        {
          text: "Peștele-colț stă nemișcat și așteaptă. Linia întunecată de pe părțile corpului lui simte chiar și mișcări foarte mici. Are doar 18 centimetri.",
          q: "Cum așteaptă hrana peștele-colț?",
          opts: ["Stă nemișcat și simte mișcările", "Aleargă după fiecare pește pe care îl vede", "Sapă în nisipul de jos"],
          ans: 0,
          dovada: "Peștele-colț stă nemișcat și așteaptă.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.18, nume: "peștele-colț", sub: true },
          sursa: "https://www.mbari.org/animal/fangtooth/"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Peștele-balenă",
          adancime: 1500,
          fapt: "Peștele-balenă are ochi fără lentile, care nu pot forma imagini. Găurelele mari de pe corp îi arată cum se mișcă apa.",
          sursa: "https://www.mbari.org/animal/whalefish/"
        }
      ]
    }
  ]
});
