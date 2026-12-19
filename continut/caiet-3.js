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
        pasi: ["Stai pe un scaun, într-o cameră luminată.", "Acoperă-ți ochii ușor cu palmele, fără să apeși pe ei, și numără până la 5.", "Ia mâinile de la ochi și uită-te în jur."],
        ceObservi: "Cu palmele pe ochi nu vezi nimic. Așa e jos, sub 1.000 de metri: lumina soarelui nu mai ajunge deloc. Singura lumină o fac animalele.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "Unde mai ajunge lumina soarelui?", "cutii": ["Ajunge puțină lumină", "Întuneric tot timpul"], "elemente": [{"emoji": "🌆", "nume": "Zona amurgului", "cutie": 0}, {"emoji": "🌑", "nume": "Zona întunecată", "cutie": 1}, {"emoji": "🔦", "nume": "La 2.000 de metri", "cutie": 1}, {"emoji": "🌅", "nume": "La 500 de metri", "cutie": 0}, {"emoji": "🕳️", "nume": "Fundul celei mai adânci gropi", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău mic a trecut de 1.000 de metri. Stingi farul. Ce crezi că se vede pe geam?",
        opts: ["Întuneric, cu mici luminițe făcute de animale", "Albastru închis, cu puțină lumină de la soare", "Albastru deschis, ca într-o piscină"],
        ans: 0,
        explic: "Întuneric, cu mici luminițe. Soarele nu mai ajunge aici, iar luminile le fac animalele."
      },
      bucati: [
        {
          text: "Imaginează-ți că stai în submarinul tău mic. Sus era lumină. Mai jos lumina s-a stins treptat. Sub 1.000 de metri nu mai ajunge niciun fir de lumină de la soare.",
          q: "Ce se întâmplă cu lumina soarelui sub 1.000 de metri?",
          opts: ["Nu mai ajunge deloc", "Ajunge doar ziua", "Ajunge slab, ca seara"],
          ans: 0,
          dovada: "Sub 1.000 de metri nu mai ajunge niciun fir de lumină de la soare.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://whoi.edu/know-your-ocean/ocean-topics/how-the-ocean-works/ocean-zones/midnight-zone"
        },
        {
          text: "Mai ții minte etajele oceanului din caietul 1? Zona întunecată ține de la 1.000 până la 4.000 de metri. Un bloc cu 10 etaje are cam 30 de metri. Pentru 3.000 de metri ar trebui cam 100 de blocuri, unul peste altul.",
          q: "Câte blocuri cu 10 etaje, puse unul peste altul, ar acoperi toată zona întunecată?",
          opts: ["Cam 100 de blocuri", "Cam 10 blocuri", "Cam 1.000 de blocuri"],
          ans: 0,
          dovada: "Pentru 3.000 de metri ar trebui cam 100 de blocuri, unul peste altul.",
          vizual: { tip: "adancime", metri: 4000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Oamenii îi mai spun și „zona de la miezul nopții”. Aici e întuneric tot timpul. Singura lumină de aici vine de la animalele care o fac singure.",
          q: "Cum se mai numește zona întunecată?",
          opts: ["Zona de la miezul nopții", "Zona amurgului, din etajul de sus", "Zona luminată, cea de la suprafață"],
          ans: 0,
          dovada: "Oamenii îi mai spun și „zona de la miezul nopții”.",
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
        aiNevoie: ["hârtie neagră sau albastru închis", "un creion galben sau alb"],
        pasi: ["Desenează pe hârtia închisă la culoare un pește cu creionul galben sau alb, doar cu linii subțiri.", "Adaugă câteva puncte mari pe burta lui, tot cu creionul galben sau alb.", "Uită-te la desen de la depărtare."],
        ceObservi: "Pe hârtia închisă la culoare se văd mai ales punctele de lumină. În zona întunecată, multe animale își fac singure lumina și se văd așa.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "De unde vine lumina?", "cutii": ["De la soare", "O fac animalele"], "elemente": [{"emoji": "🏖️", "nume": "Lumina de pe plajă", "cutie": 0}, {"emoji": "🌑", "nume": "Lumina de la 2.000 de metri adâncime", "cutie": 1}, {"emoji": "🐟", "nume": "Lumina unui animal din adânc, cu care atrage hrană", "cutie": 1}, {"emoji": "🦠", "nume": "Lumina unor bacterii din adânc", "cutie": 1}, {"emoji": "🌤️", "nume": "Lumina de la suprafața mării", "cutie": 0}]},
      ceCrezi: {
        q: "Cu farul stins, apar luminițe dincolo de geamul submarinului. Ce crezi că sunt?",
        opts: ["Animale care își fac singure lumina", "Pietre care strălucesc pe fundul mării", "Lumină de la soare, care ajunge pe ici pe colo"],
        ans: 0,
        explic: "Sunt animale care își fac singure lumina, în corpul lor."
      },
      bucati: [
        {
          text: "Unele ființe vii își fac singure lumina, în corpul lor. Cuvântul pentru asta e bioluminescență, adică lumină făcută de o ființă vie. O fac animale, dar și bacterii. Bacteriile sunt atât de mici că nu le vezi cu ochiul liber.",
          q: "Ce înseamnă bioluminescență?",
          opts: ["Lumină făcută de o ființă vie", "Lumină care se reflectă pe corpul unui animal", "Lumină de la soare, păstrată în apă"],
          ans: 0,
          dovada: "Unele ființe vii își fac singure lumina, în corpul lor.",
          vizual: { tip: "imagine", emoji: "🐟✨", text: "lumină făcută de o ființă vie" },
          sursa: "https://oceanservice.noaa.gov/facts/biolum.html"
        },
        {
          text: "Într-un loc din ocean, lângă coasta Californiei, cercetătorii au numărat animalele. S-au uitat de la suprafață până la 3.900 de metri. Din 100 de animale văzute, cam 76 își puteau face singure lumina. Asta înseamnă cam 3 din 4.",
          q: "Ce au arătat numărătoarea și desenul cercetătorilor?",
          opts: ["Cele mai multe animale își pot face lumină", "Doar câteva animale își pot face lumină", "Jumătate din animale își pot face lumină"],
          ans: 0,
          dovada: "Din 100 de animale văzute, cam 76 își puteau face singure lumina.",
          vizual: { tip: "cantar", stanga: { emoji: "✨", nume: "din 100 de animale își pot face lumină", cat: 76 }, dreapta: { emoji: "🌑", nume: "din 100 de animale nu pot", cat: 24 }, text: "76 din 100 de animale își pot face lumină" },
          sursa: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5379559/"
        },
        {
          text: "Animalele folosesc lumina în mai multe feluri. Unele o folosesc ca să se ferească de cei care le vânează. Altele atrag hrana cu ea.",
          q: "La ce le folosește lumina animalelor din adânc?",
          opts: ["Să se apere sau să atragă hrană", "Să găsească drumul spre suprafață", "Să se încălzească în apa rece"],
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
        emoji: "🧵",
        titlu: "Fă-ți un pește-pescar",
        aiNevoie: ["un pai sau o lingură de lemn", "un fir de ață", "hârtie galbenă", "bandă adezivă"],
        pasi: ["Rupe un cerc mic din hârtia galbenă și leagă-l de capătul unui fir de ață.", "Lipește celălalt capăt al aței cu bandă adezivă de un pai sau de o lingură de lemn.", "Ține capătul paiului pe frunte, ca să atârne cercul în fața ta."],
        ceObservi: "Așa arată peștele-pescar: un fir lung pe frunte și o lumină care atârnă în fața gurii. Peștii mici vin spre lumină, iar el așteaptă.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "ordine", "cerinta": "Cum prinde peștele-pescar hrana? Pune pașii în ordine.", "elemente": [{"emoji": "🦠", "nume": "Bacteriile din undiță fac lumină"}, {"emoji": "🎣", "nume": "Peștele-pescar stă nemișcat"}, {"emoji": "🐟", "nume": "Un pește mic vine spre lumină"}, {"emoji": "🦷", "nume": "Peștele-pescar îl prinde cu gura mare"}], "bravo": "Gata. Peștele-pescar nu aleargă după hrană, o așteaptă."},
      ceCrezi: {
        q: "Submarinul tău mic coboară mai departe. Dincolo de geam atârnă în întuneric o lumină mică. Cine crezi că o ține?",
        opts: ["Un pește cu gura mare, care așteaptă", "O meduză, care plutește pe acolo", "Un crab, care umblă pe fundul mării"],
        ans: 0,
        explic: "Un pește-pescar. Lumina lui cheamă pești mici aproape de gura lui."
      },
      bucati: [
        {
          text: "Peștele-pescar are pe frunte un fir lung, ca un băț de undiță. La capătul lui atârnă o lumină. Lumina stă chiar în fața gurii lui.",
          q: "Unde e lumina peștelui-pescar?",
          opts: ["La capătul unui fir de pe frunte", "Pe coada lui lungă și subțire", "Pe burtă, în mijlocul corpului"],
          ans: 0,
          dovada: "La capătul lui atârnă o lumină.",
          vizual: { tip: "imagine", emoji: "🎣🐟", text: "o undiță cu lumină, pe fruntea peștelui" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        },
        {
          text: "Lumina din undiță vine de la bacterii. Bacteriile sunt ființe vii atât de mici că nu le vezi cu ochiul liber. Ele trăiesc în capătul undiței și strălucesc acolo.",
          q: "De unde vine lumina din undița peștelui-pescar?",
          opts: ["De la bacterii care trăiesc în ea", "De la ochii peștelui, care strălucesc", "De la un animal mic, prins în undiță"],
          ans: 0,
          dovada: "Lumina din undiță vine de la bacterii.",
          vizual: { tip: "imagine", emoji: "🦠💡", text: "bacterii mici fac lumina" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        },
        {
          text: "Un pește mic vede lumina și vine spre ea. Peștele-pescar stă nemișcat. Când peștele mic e aproape, îl prinde cu gura mare și cu dinții.",
          q: "Cum prinde peștele-pescar hrana?",
          opts: ["Așteaptă și o prinde când vine aproape", "Aleargă după ea prin tot oceanul", "O trage spre gura lui cu undița"],
          ans: 0,
          dovada: "Când peștele mic e aproape, îl prinde cu gura mare și cu dinții.",
          vizual: { tip: "lant", pasi: [{ emoji: "💡", nume: "lumina strălucește" }, { emoji: "🐟", nume: "peștele mic vine aproape" }, { emoji: "🦷", nume: "gura îl prinde" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/anglerfish"
        },
        {
          text: "La unele feluri de pește-pescar, femela ajunge la 29 de centimetri. Masculul are doar 2,8 centimetri, e cam de zece ori mai mic. Masculul se prinde de femelă și rămâne lipit de ea.",
          q: "Ce face masculul peștelui-pescar când găsește o femelă?",
          opts: ["Se prinde de ea și rămâne lipit", "O ajută să prindă hrană, cu lumina lui", "Se întoarce singur, în adâncul oceanului"],
          ans: 0,
          dovada: "Masculul se prinde de femelă și rămâne lipit de ea.",
          vizual: { tip: "cantar", stanga: { emoji: "🎣", nume: "femela, la unele feluri (centimetri)", cat: 29 }, dreapta: { emoji: "🐟", nume: "masculul (centimetri)", cat: 2.8 }, text: "masculul e cam de zece ori mai mic" },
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
        aiNevoie: ["o riglă de 30 de centimetri", "o minge de fotbal, dacă ai"],
        pasi: ["Pune degetul mare la 0 pe riglă și arătătorul la 27 de centimetri.", "Lasă rigla jos și ține degetele depărtate la fel.", "Ține degetele în fața ta, cu brațul întins, ca să vezi cât de mare e ochiul."],
        ceObservi: "Între degete vezi cât de mare e ochiul unui calmar colosal viu, cam cât o minge de fotbal. Dacă ai o minge, ține-o lângă degete și compară.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals despre calmarul colosal?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "👁️", "nume": "Ochiul lui e cam cât o minge de fotbal", "cutie": 0}, {"emoji": "☀️", "nume": "Stă la suprafață, în soare", "cutie": 1}, {"emoji": "🔭", "nume": "Din 1925 încoace, oamenii au găsit doar nouă calmari colosali mari", "cutie": 0}, {"emoji": "🌑", "nume": "Punctul negru din ochiul lui lasă să intre multă lumină", "cutie": 0}, {"emoji": "🙈", "nume": "Nu are ochi", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău mic caută un calmar colosal. Oamenii l-au găsit des sau rar, în ultimii aproape 100 de ani?",
        opts: ["Rar, doar câțiva calmari mari", "Des, zeci în fiecare an", "Des, dar numai mici"],
        ans: 0,
        explic: "Rar. Calmarul colosal trăiește foarte jos și e greu de găsit."
      },
      bucati: [
        {
          text: "Calmarul colosal trăiește foarte jos, cam la 1.000 de metri. Acolo nu ajunge lumina soarelui. Din 1925 încoace, oamenii au găsit doar nouă calmari colosali mari.",
          q: "Unde trăiește calmarul colosal?",
          opts: ["Foarte jos, unde nu ajunge soarele", "Lângă suprafață, unde e cald", "Pe fundul mării, în nisip"],
          ans: 0,
          dovada: "Calmarul colosal trăiește foarte jos, cam la 1.000 de metri.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/anatomy-colossal-squid/eyes-colossal-squid https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/colossal-squid-te-papa/"
        },
        {
          text: "Ochiul unui calmar colosal viu are cam 27 de centimetri. E cam cât o minge de fotbal. Ochiul tău e mult mai mic.",
          q: "Cu ce se compară ochiul unui calmar colosal viu?",
          opts: ["Cu o minge de fotbal", "Cu o portocală", "Cu o roată de bicicletă"],
          ans: 0,
          dovada: "Ochiul unui calmar colosal viu are cam 27 de centimetri.",
          vizual: { tip: "marime", emoji: "👁️", metri: 0.27, nume: "ochiul calmarului colosal" },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/anatomy-colossal-squid/eyes-colossal-squid"
        },
        {
          text: "Ochiul are un punct negru mare în mijloc. Prin el intră multă lumină în ochi. Jos, în întuneric, orice fărâmă de lumină ajută.",
          q: "La ce îi folosește calmarului punctul negru mare din ochi?",
          opts: ["Lasă să intre multă lumină", "Îl apără de lumina soarelui", "Sperie dușmanii din jur"],
          ans: 0,
          dovada: "Prin el intră multă lumină în ochi.",
          vizual: { tip: "imagine", emoji: "👁️🌑", text: "ochi mare, care strânge puțina lumină" },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/anatomy-colossal-squid/eyes-colossal-squid"
        },
        {
          text: "Un calmar colosal prins în anul 2003 avea 5,4 metri în total. E mai lung decât o mașină mică. E mai scurt decât un autobuz.",
          q: "Un calmar colosal de 5,4 metri e mai lung decât ce?",
          opts: ["O mașină mică", "Un autobuz", "Un bloc cu 10 etaje"],
          ans: 0,
          dovada: "E mai lung decât o mașină mică.",
          vizual: { tip: "marime", emoji: "🦑", metri: 5.4, nume: "calmarul colosal prins în 2003" },
          sursa: "https://www.tepapa.govt.nz/discover-collections/read-watch-play/science/colossal-squid-te-papa/"
        }
      ],
      foto: [
        {
          emoji: "🦑",
          nume: "Calmarul colosal",
          adancime: 1000,
          fapt: "Calmarul colosal are ochi cam de 27 de centimetri. Din 1925 încoace, oamenii au găsit doar nouă calmari mari.",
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
        aiNevoie: ["două pahare de plastic", "o sticlă cu apă din frigider", "apă de la robinet"],
        pasi: ["Umple un pahar de plastic cu apă din sticla care stă în frigider.", "Ține paharul strâns în palme și numără până la 10.", "Umple alt pahar cu apă de la robinet, ține-l în palme și compară."],
        ceObservi: "Apa din frigider are cam 4 grade. Tot atât de rece e apa din zona întunecată, în fiecare zi din an.",
        cuAdult: false
      },
      adancime: 2000,
      joc: {"tip": "sortare", "cerinta": "Cam 4 grade sau mult mai caldă?", "cutii": ["Cam 4 grade", "Mult mai caldă"], "elemente": [{"emoji": "🌑", "nume": "Apa din zona întunecată, vara", "cutie": 0}, {"emoji": "🌑", "nume": "Apa din zona întunecată, iarna", "cutie": 0}, {"emoji": "🧊", "nume": "Aerul din frigider", "cutie": 0}, {"emoji": "🔥", "nume": "Apa de la suprafață, într-o mare foarte caldă din Asia", "cutie": 1}]},
      ceCrezi: {
        q: "Pe peretele submarinului e un termometru. Dacă ai sta jos un an întreg, cum s-ar schimba temperatura de pe termometru?",
        opts: ["Aproape deloc, tot anul la fel", "Ar fi mai mare vara, mai mică iarna", "Ar fi mai mare ziua, mai mică noaptea"],
        ans: 0,
        explic: "Aproape deloc. Apa de aici rămâne cam la 4 grade, tot anul."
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
          text: "Apa de la suprafață poate fi mult mai caldă. Golful Persic e o mare foarte caldă din Asia. Vara, în unele locuri, apa de la suprafață poate avea peste 35 de grade.",
          q: "Ce e adevărat despre apa din Golful Persic și cea din zona întunecată?",
          opts: ["Cea din Golful Persic poate fi mult mai caldă", "Cea din zona întunecată e mai caldă, fiindcă e aproape de pământ", "Sunt la fel de calde, fiindcă sunt amândouă în ocean"],
          ans: 0,
          dovada: "Vara, în unele locuri, apa de la suprafață poate avea peste 35 de grade.",
          vizual: { tip: "cantar", stanga: { emoji: "🌑", nume: "apa din zona întunecată (grade)", cat: 4 }, dreapta: { emoji: "🔥", nume: "suprafața din Golful Persic, vara, peste (grade)", cat: 35 }, text: "vara, la suprafață în Golful Persic, apa poate trece de 35 de grade" },
          sursa: "https://os.copernicus.org/articles/21/3241/2025/"
        },
        {
          text: "Temperatura din zona întunecată nu se schimbă. Rămâne aproape la fel toată ziua și tot anul. Deasupra ei, temperatura apei se schimbă de la un anotimp la altul.",
          q: "Unde se schimbă temperatura apei, de la vară la iarnă?",
          opts: ["Doar mai sus, aproape de suprafață", "Doar jos, în zona întunecată", "Peste tot în ocean, la fel de mult"],
          ans: 0,
          dovada: "Deasupra ei, temperatura apei se schimbă de la un anotimp la altul.",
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
        q: "Dincolo de geamul submarinului trec fulgi albi, care coboară încet. Cât crezi că sunt de mari?",
        opts: ["Unii ajung la câțiva centimetri", "Toți sunt mici, cât un fir de nisip", "Toți sunt mari, cât o minge"],
        ans: 0,
        explic: "Unii ajung la câțiva centimetri. Fulgii cresc pe drum."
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
          opts: ["Încet, uneori săptămâni întregi", "Repede, într-o singură zi", "Într-o oră sau două"],
          ans: 0,
          dovada: "Unii cad săptămâni întregi până ajung pe fund.",
          vizual: { tip: "imagine", emoji: "⏳❄️", text: "unii fulgi cad săptămâni întregi" },
          sursa: "https://oceanservice.noaa.gov/facts/marinesnow.html"
        },
        {
          text: "Pentru multe animale din adâncuri, zăpada marină e hrană. Unele o prind din apă. Altele o adună de pe fund.",
          q: "La ce le folosește zăpada marină animalelor din adânc?",
          opts: ["E hrană pentru ele", "Își fac din ea un adăpost", "Le ascunde de dușmani"],
          ans: 0,
          dovada: "Pentru multe animale din adâncuri, zăpada marină e hrană.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "plante și animale moarte" }, { emoji: "❄️", nume: "zăpada marină" }, { emoji: "🦐", nume: "animale din adânc" }] },
          sursa: "https://oceanservice.noaa.gov/facts/marinesnow.html"
        },
        {
          text: "Fulgii se adună pe fund. Așa se face un strat gros de noroi moale, numit mâl. El acoperă cam 3 din 4 părți din fundul adânc al oceanului.",
          q: "Cât din fundul adânc al oceanului e acoperit de mâl?",
          opts: ["Cam 3 din 4 părți", "Cam 1 din 10 părți", "Aproape nimic, e numai piatră"],
          ans: 0,
          dovada: "El acoperă cam 3 din 4 părți din fundul adânc al oceanului.",
          vizual: { tip: "cantar", stanga: { emoji: "🟫", nume: "din fundul adânc e acoperit de mâl (din 100)", cat: 75 }, dreapta: { emoji: "🪨", nume: "din fundul adânc nu e acoperit (din 100)", cat: 25 }, text: "3 din 4 părți din fundul adânc sunt acoperite de mâl" },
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
        aiNevoie: ["un ciorap lung", "o minge de tenis sau o portocală"],
        pasi: ["Ține ciorapul de margine, cu ambele mâini.", "Bagă încet în ciorap mingea de tenis sau portocala.", "Uită-te cum se întinde ciorapul."],
        ceObservi: "Ciorapul se întinde ca să încapă mingea. Gâtul și stomacul anghilei-pelican se lărgesc la fel, ca să încapă hrană multă.",
        cuAdult: false
      },
      adancime: 1000,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals despre anghila-pelican?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🥅", "nume": "Își umflă gura ca o plasă", "cutie": 0}, {"emoji": "👀", "nume": "Are ochi foarte mari", "cutie": 1}, {"emoji": "💡", "nume": "Are o lumină la vârful cozii", "cutie": 0}, {"emoji": "🎈", "nume": "Stomacul i se poate lărgi", "cutie": 0}, {"emoji": "☀️", "nume": "Trăiește lângă suprafață, în soare", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău mic zărește un pește lung cam cât tine, cu o lumină la coadă. Ce culoare crezi că are lumina?",
        opts: ["Roz, uneori roșie", "Albastră, ca a altor animale", "Verde, ca iarba"],
        ans: 0,
        explic: "Roz, uneori roșie. E lumina anghilei-pelican."
      },
      bucati: [
        {
          text: "Anghila-pelican are cam un metru lungime, ceva mai puțin decât tine. Când simte hrană aproape, își umflă gura ca o plasă mare.",
          q: "Cum își folosește anghila-pelican gura?",
          opts: ["Și-o umflă ca o plasă", "Mușcă hrana cu dinți mari, ca un rechin", "O folosește ca să înoate mai repede"],
          ans: 0,
          dovada: "Când simte hrană aproape, își umflă gura ca o plasă mare.",
          vizual: { tip: "marime", emoji: "🐟", metri: 1, nume: "anghila-pelican", sub: true },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        },
        {
          text: "Ochii ei sunt foarte mici, mai mici decât ai altor animale din adânc. Ea nu se poate baza pe ochi ca să-și găsească hrana.",
          q: "De ce nu se poate baza anghila-pelican pe ochi?",
          opts: ["Ochii ei sunt foarte mici", "Nu are deloc ochi", "În adânc niciun animal nu vede"],
          ans: 0,
          dovada: "Ochii ei sunt foarte mici",
          vizual: { tip: "imagine", emoji: "👁️🐟", text: "ochi foarte mici" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        },
        {
          text: "La vârful cozii are o lumină roz, uneori roșie. Oamenii de știință cred că lumina atrage hrana aproape de gura ei.",
          q: "Unde are anghila-pelican lumina?",
          opts: ["La vârful cozii", "Pe frunte, ca peștele-pescar", "În mijlocul burții"],
          ans: 0,
          dovada: "La vârful cozii are o lumină roz, uneori roșie.",
          vizual: { tip: "imagine", emoji: "💡🐟", text: "lumină roz, la vârful cozii" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        },
        {
          text: "Gâtul și stomacul ei se pot lărgi. Așa încape multă hrană în ea. Trăiește între 500 și 3.000 de metri adâncime.",
          q: "Cum încape în ea multă hrană sau un animal mare?",
          opts: ["Gâtul și stomacul i se lărgesc", "Rupe hrana în bucăți mici, cu dinții", "Mănâncă puțin, dar de multe ori"],
          ans: 0,
          dovada: "Gâtul și stomacul ei se pot lărgi.",
          vizual: { tip: "adancime", metri: 3000 },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/pelican-eel/"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Anghila-pelican",
          adancime: 1000,
          fapt: "Anghila-pelican își umflă gura ca o plasă mare și poate prinde un calmar sau o grămadă de creveți.",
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
      joc: {"tip": "ordine", "cerinta": "Ce se întâmplă cu o balenă moartă? Pune pașii în ordine.", "elemente": [{"emoji": "🐋", "nume": "Balena moare și coboară spre fund"}, {"emoji": "🦀", "nume": "Animalele mănâncă carnea în câteva luni"}, {"emoji": "🦴", "nume": "Rămân doar oasele"}, {"emoji": "🪱", "nume": "Oasele hrănesc animale ani de zile"}], "bravo": "Gata. O balenă hrănește animale din adânc ani întregi."},
      ceCrezi: {
        q: "Farul submarinului luminează pe fund un schelet uriaș de balenă. Cum crezi că a ajuns acolo?",
        opts: ["A murit sus și a coborât încet", "A înotat până jos și a rămas acolo", "Curenții au adus-o de la mal"],
        ans: 0,
        explic: "A murit sus și corpul ei a coborât încet spre fund."
      },
      bucati: [
        {
          text: "Când o balenă moare, corpul ei coboară încet spre fund. Oamenii de știință îi spun „balenă căzută”. O balenă căzută e un ospăț pentru animalele din adânc.",
          q: "De ce vin atâtea animale la o balenă căzută?",
          opts: ["Găsesc multă hrană într-un singur loc", "Se încălzesc lângă corpul ei", "Se ascund în ea de dușmani"],
          ans: 0,
          dovada: "O balenă căzută e un ospăț pentru animalele din adânc.",
          vizual: { tip: "imagine", emoji: "🐋⬇️", text: "balena moartă coboară spre fund" },
          sursa: "https://oceanservice.noaa.gov/facts/whale-fall.html"
        },
        {
          text: "Mai întâi, animalele mănâncă carnea balenei. Asta durează câteva luni, în funcție de cât de mare e balena. După aceea rămân oasele. Oasele pot hrăni animale ani de zile, chiar zeci de ani.",
          q: "Care hrănește animalele mai mult timp: carnea sau oasele?",
          opts: ["Oasele, mult mai mult decât carnea", "Carnea, fiindcă e mai multă", "Țin la fel de mult"],
          ans: 0,
          dovada: "Oasele pot hrăni animale ani de zile, chiar zeci de ani.",
          vizual: { tip: "imagine", emoji: "🦴🪱", text: "oasele hrănesc animale ani întregi" },
          sursa: "https://oceanservice.noaa.gov/facts/whale-fall.html https://utmsi.utexas.edu/science-and-the-sea/print-article/whale-falls/"
        },
        {
          text: "Lângă coasta Californiei, cercetătorii au găsit o balenă căzută la 2.891 de metri adâncime. Pe oasele ei trăiau viermi numiți Osedax. Ei nu au nici gură, nici stomac.",
          q: "Ce e ciudat la viermii Osedax?",
          opts: ["Nu au nici gură, nici stomac", "Mănâncă doar carnea balenei, nu și oasele", "Prind animale mici cu ochii lor mari"],
          ans: 0,
          dovada: "Ei nu au nici gură, nici stomac.",
          vizual: { tip: "adancime", metri: 2891 },
          sursa: "https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/"
        },
        {
          text: "Viermii Osedax își bagă în oase niște „rădăcini” verzi. În rădăcini trăiesc bacterii. Ele sparg grăsimea din oase, iar viermele trăiește din ea.",
          q: "Cum își iau hrana viermii Osedax?",
          opts: ["Bacteriile sparg grăsimea din oase", "Înghit bucăți de carne, cu gura lor", "Prind fulgi de zăpadă marină din apă"],
          ans: 0,
          dovada: "Ele sparg grăsimea din oase, iar viermele trăiește din ea.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦴", nume: "grăsime în oase" }, { emoji: "🦠", nume: "bacteriile o sparg" }, { emoji: "🪱", nume: "viermele trăiește din ea" }] },
          sursa: "https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/"
        }
      ],
      foto: [
        {
          emoji: "🪱",
          nume: "Viermele Osedax",
          adancime: 2891,
          fapt: "Viermele Osedax nu are nici gură, nici stomac. Își face rădăcini în oasele balenei, iar bacteriile din ele sparg grăsimea din os.",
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
      joc: {"tip": "sortare", "cerinta": "Are peștele-viperă așa ceva?", "cutii": ["Are", "Nu are"], "elemente": [{"emoji": "🦷", "nume": "Colți lungi, care trec de ochi", "cutie": 0}, {"emoji": "💡", "nume": "Lumini slabe pe burtă", "cutie": 0}, {"emoji": "👁️", "nume": "Ochi cât o minge de fotbal", "cutie": 1}, {"emoji": "🪡", "nume": "Dinți subțiri, ca niște ace", "cutie": 0}, {"emoji": "🪽", "nume": "Aripi, ca o pasăre", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău mic zărește un pește-viperă. Noaptea, el face o călătorie. Încotro crezi că merge?",
        opts: ["Urcă spre apa de sus, să mănânce", "Coboară mai jos, să doarmă", "Rămâne unde e, nu se mută"],
        ans: 0,
        explic: "Urcă spre apa de sus, ca să mănânce, apoi se întoarce."
      },
      bucati: [
        {
          text: "Peștele-viperă din Oceanul Pacific crește până la 30 de centimetri. Asta e cât o riglă de școală. E mic, dar are o gură înfricoșătoare.",
          q: "Cât de mare e un pește-viperă din Pacific, față de tine?",
          opts: ["Cam cât o riglă de școală", "Cam cât tine, de 1,30 metri", "Cam cât un deget, de 3 centimetri"],
          ans: 0,
          dovada: "Peștele-viperă din Oceanul Pacific crește până la 30 de centimetri.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.3, nume: "peștele-viperă", sub: true },
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        },
        {
          text: "Doi colți lungi ies din falca de jos și trec de ochi. Dinții lui sunt subțiri, ca niște ace.",
          q: "Cum sunt colții peștelui-viperă?",
          opts: ["Atât de lungi, că trec de ochi", "Mici, ascunși în gură", "Scurți, dar foarte groși"],
          ans: 0,
          dovada: "Doi colți lungi ies din falca de jos și trec de ochi.",
          vizual: { tip: "imagine", emoji: "🐟🦷", text: "colți lungi, mai sus de ochi" },
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        },
        {
          text: "Când peștele-viperă își deschide gura, dinții lui fac o cușcă. Peștele prins în ea nu mai poate scăpa.",
          q: "De ce nu mai scapă peștele prins de peștele-viperă?",
          opts: ["Dinții lui fac o cușcă", "Îl amețește cu o lumină puternică", "Îl lovește cu coada până nu mai poate înota"],
          ans: 0,
          dovada: "Peștele prins în ea nu mai poate scăpa.",
          sursa: "https://www.mbari.org/animal/pacific-viperfish/"
        },
        {
          text: "Pe burtă are lumini slabe. Oamenii de știință cred că luminile îi ascund conturul de dușmanii de dedesubt. În fiecare noapte urcă spre apa de sus ca să mănânce.",
          q: "La ce îi folosesc peștelui-viperă luminile de pe burtă?",
          opts: ["Îi ascund conturul de dușmanii de dedesubt", "Îi luminează drumul prin întuneric", "Îi arată unde e sus și unde e jos"],
          ans: 0,
          dovada: "Oamenii de știință cred că luminile îi ascund conturul de dușmanii de dedesubt.",
          vizual: { tip: "adancime", metri: 1500 },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/sloanes-viperfish https://www.mbari.org/animal/pacific-viperfish/"
        }
      ],
      foto: [
        {
          emoji: "🐍",
          nume: "Peștele-viperă",
          adancime: 1000,
          fapt: "Peștele-viperă are doi colți atât de lungi, încât trec de ochi, iar dinții lui fac o cușcă din care hrana nu mai scapă.",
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
        aiNevoie: ["o masă", "o radieră"],
        pasi: ["Ține o radieră în mâna dreaptă, deasupra capătului mesei, departe de tine.", "Pune palma stângă pe masă și închide ochii.", "Dă drumul radierei pe masă și simte cu palma."],
        ceObservi: "Poți simți mișcarea chiar și cu ochii închiși. Peștii din zona întunecată simt la fel mișcările apei și află așa că hrana e aproape.",
        cuAdult: false
      },
      adancime: 1500,
      joc: {"tip": "sortare", "cerinta": "Cum își găsește hrana?", "cutii": ["Cu lumină", "Simte mișcările apei"], "elemente": [{"emoji": "🎣", "nume": "Peștele-pescar", "cutie": 0}, {"emoji": "🐟", "nume": "Peștele-balenă", "cutie": 1}, {"emoji": "🐟", "nume": "Anghila-pelican", "cutie": 0}, {"emoji": "🦷", "nume": "Peștele-colț", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău mic a ajuns la 1.500 de metri. Hrana de aici e puțină. Cum crezi că se mișcă peștii, față de cei de sus?",
        opts: ["Mulți stau nemișcați, ca să nu obosească", "Toți înoată mult, ca să găsească hrană", "Se mișcă la fel ca cei de sus"],
        ans: 0,
        explic: "Mulți stau nemișcați și așteaptă hrana, ca să nu obosească."
      },
      bucati: [
        {
          text: "În zona întunecată e puțină hrană. E greu să găsești hrană fără să obosești. Un animal care înoată mult își pierde repede puterile.",
          q: "De ce e greu să vânezi în zona întunecată?",
          opts: ["Hrana e puțină și căutatul obosește", "Hrana fuge mult mai repede decât ei", "Apa rece îi face somnoroși și nu mai vor hrană"],
          ans: 0,
          dovada: "E greu să găsești hrană fără să obosești.",
          vizual: { tip: "imagine", emoji: "🔦🐟", text: "hrană puțină, în întuneric" },
          sursa: "https://oceanexplorer.noaa.gov/?p=5414"
        },
        {
          text: "O soluție e lumina. Peștele-pescar, pe care l-ai întâlnit mai devreme, își cheamă hrana cu o lumină. El nu o mai caută. Așteaptă și o lasă să vină la el.",
          q: "Cum face peștele-pescar să nu obosească când își caută hrana?",
          opts: ["Așteaptă ca hrana să vină la el", "Înoată încet, dar toată ziua", "Se odihnește des, pe fund"],
          ans: 0,
          dovada: "Așteaptă și o lasă să vină la el.",
          vizual: { tip: "lant", pasi: [{ emoji: "💡", nume: "lumina cheamă" }, { emoji: "🐟", nume: "hrana vine singură" }, { emoji: "🦷", nume: "gura o prinde" }] },
          sursa: "https://oceanexplorer.noaa.gov/?p=5414"
        },
        {
          text: "O altă soluție e să simtă mișcările apei. Peștele-balenă are pe cap și pe corp găurele mari. Ele simt mișcările apei. Ochii lui nu pot forma imagini, așa că nu vede cum arată lucrurile din jur.",
          q: "Ce simt găurelele peștelui-balenă?",
          opts: ["Mișcările apei din jur", "Mirosul hranei din apă", "Căldura corpului altor pești"],
          ans: 0,
          dovada: "Ele simt mișcările apei.",
          vizual: { tip: "imagine", emoji: "🐟〰️", text: "găurelele simt cum se mișcă apa" },
          sursa: "https://www.mbari.org/animal/whalefish/"
        },
        {
          text: "Peștele-colț stă nemișcat și așteaptă. Linia întunecată de pe laturile corpului lui simte chiar și mișcări foarte mici. El crește până la 18 centimetri, cam cât un creion.",
          q: "Cu ce simte peștele-colț mișcările din jur?",
          opts: ["Cu linia de pe laturile corpului", "Cu o lumină lungă, de pe frunte", "Cu doi colți lungi, din fața gurii"],
          ans: 0,
          dovada: "Linia întunecată de pe laturile corpului lui simte chiar și mișcări foarte mici.",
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
