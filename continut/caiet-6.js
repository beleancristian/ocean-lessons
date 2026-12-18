// Caietul 6. Înapoi la suprafață (0 - 200 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z6",
  nume: "Înapoi la suprafață",
  de: 0, pana: 200,
  lectii: [
    {
      id: "z6-01",
      titlu: "Marea Neagră: apa fără oxigen",
      emoji: "🌊",
      adancime: 150,
      incearca: {
        emoji: "🥛",
        titlu: "Straturi care nu se amestecă",
        aiNevoie: ["un pahar transparent", "apă de la robinet", "o lingură de ulei"],
        pasi: ["Umple un pahar transparent până la jumătate cu apă de la robinet.", "Toarnă deasupra o lingură de ulei. Nu bea nimic din pahar.", "Amestecă cu lingura, apoi lasă paharul pe masă și privește 10 secunde."],
        ceObservi: "Uleiul urcă singur înapoi deasupra, pentru că e mai ușor decât apa. Și în Marea Neagră apa mai grea stă jos, iar cea mai ușoară sus, așa că straturile nu se amestecă.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Apă cu oxigen sau fără oxigen?", "cutii": ["Are oxigen", "Fără oxigen"], "elemente": [{"emoji": "🌊", "nume": "Marea Neagră, la 20 de metri", "cutie": 0}, {"emoji": "🏞️", "nume": "Marea Neagră, la 50 de metri", "cutie": 0}, {"emoji": "🕳️", "nume": "Marea Neagră, la 300 de metri", "cutie": 1}, {"emoji": "⚫", "nume": "Marea Neagră, la 1.000 de metri", "cutie": 1}, {"emoji": "🌑", "nume": "Marea Neagră, la 2.000 de metri", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău urcă acum prin Marea Neagră și trece de 300 de metri. Cum e apa de acolo?",
        opts: ["La fel ca sus, doar mai rece", "Plină de pești mari, ca în ocean", "Fără aproape deloc oxigen"],
        ans: 2,
        explic: "Sub 150 de metri oxigenul scade aproape de zero. Animalele și plantele nu pot trăi acolo."
      },
      bucati: [
        {
          text: "Marea Neagră are două straturi de apă. Sus, până la cam 150 de metri, apa e mai puțin sărată și are oxigen. Oxigenul vine mai ales din râuri, ca Dunărea.",
          q: "Cum e apa din primii 150 de metri ai Mării Negre?",
          opts: ["Mai puțin sărată, cu oxigen din râuri", "Foarte sărată, fără aproape deloc oxigen", "La fel de sărată ca jos, doar mai caldă"],
          ans: 0,
          dovada: "Sus, până la cam 150 de metri, apa e mai puțin sărată și are oxigen.",
          vizual: { tip: "adancime", metri: 150 },
          sursa: "https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160"
        },
        {
          text: "Mai jos e apă mai sărată. Ea vine din Marea Mediterană, prin strâmtoarea Bosfor. Apa sărată e mai grea, așa că stă jos, sub cea mai puțin sărată. Cele două straturi aproape nu se amestecă.",
          q: "De ce aproape nu se amestecă apa de sus cu cea de jos?",
          opts: ["Apa de jos e mai caldă și rămâne jos", "Apa sărată e mai grea și rămâne jos", "Un curent puternic le ține separate"],
          ans: 1,
          dovada: "Apa sărată e mai grea, așa că stă jos, sub cea mai puțin sărată.",
          vizual: { tip: "imagine", emoji: "🧂⚖️", text: "apa sărată e mai grea și stă jos" },
          sursa: "https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160"
        },
        {
          text: "Oxigenul vine doar de sus, din aer și din râuri. Jos nu mai ajunge. Sub 150 de metri, apa are aproape zero oxigen. Unele surse spun 150, altele 200 de metri.",
          q: "De la ce adâncime se spune că apa Mării Negre nu mai are oxigen?",
          opts: ["Cam de la 15 până la 20 de metri", "Cam de la 150 până la 200 de metri", "Cam de la 1.500 până la 2.000 de metri"],
          ans: 1,
          dovada: "Sub 150 de metri, apa are aproape zero oxigen.",
          sursa: "https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160 https://www.bugetul.ro/sunetele-misterioase-din-adancul-marii-negre-si-ce-au-descoperit-cercetatorii-in-zonele-fara-oxigen/"
        },
        {
          text: "Animalele și plantele nu pot trăi în apa fără oxigen. Acolo bacteriile, ființe vii foarte mici, fac un gaz care miroase a ouă stricate. Mai mult de 8 din 10 găleți de apă din Marea Neagră sunt așa.",
          q: "Care dintre ele poate trăi în apa fără oxigen din Marea Neagră?",
          opts: ["Calcanul, pentru că e un pește de fund", "Delfinul, pentru că se scufundă adânc", "Bacteriile, ființele vii foarte mici"],
          ans: 2,
          dovada: "Acolo bacteriile, ființe vii foarte mici, fac un gaz care miroase a ouă stricate.",
          vizual: { tip: "cantar", stanga: { emoji: "⚫", nume: "apă fără oxigen, din 100 de părți", cat: 80 }, dreapta: { emoji: "🌊", nume: "apă cu oxigen, din 100 de părți", cat: 20 }, text: "mai mult de 8 din 10 găleți de apă din Marea Neagră nu au oxigen" },
          sursa: "https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160 https://www.bugetul.ro/sunetele-misterioase-din-adancul-marii-negre-si-ce-au-descoperit-cercetatorii-in-zonele-fara-oxigen/"
        }
      ],
      foto: []
    },
    {
      id: "z6-02",
      titlu: "Animalele Mării Negre",
      emoji: "🐟",
      adancime: 30,
      incearca: {
        emoji: "🎨",
        titlu: "Desenează un calcan",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează un oval mare și plat, ca un pește văzut de sus.", "Desenează amândoi ochii pe partea de sus, aproape unul de altul.", "Colorează-l ca nisipul și adaugă puncte mici, ca să se ascundă."],
        ceObservi: "Calcanul adult stă pe fund cu amândoi ochii sus. Culoarea de nisip și petele mici îl ascund. Puiul are ochi pe ambele părți și se aplatizează abia pe la 10 centimetri.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Cu ce respiră?", "cutii": ["Cu branhii", "Cu plămâni"], "elemente": [{"emoji": "🐟", "nume": "Calcanul", "cutie": 0}, {"emoji": "🦈", "nume": "Pisica de mare", "cutie": 0}, {"emoji": "🐟", "nume": "Hamsia", "cutie": 0}, {"emoji": "🐬", "nume": "Delfinul comun", "cutie": 1}, {"emoji": "🐬", "nume": "Marsuinul", "cutie": 1}]},
      ceCrezi: {
        q: "Am ieșit din apa fără oxigen și trecem pe lângă fundul mării. Care pește stă culcat pe nisip, ca o clătită?",
        opts: ["Hamsia", "Calcanul", "Stavridul"],
        ans: 1,
        explic: "Calcanul. E plat, stă pe nisip și are amândoi ochii sus."
      },
      bucati: [
        {
          text: "Cercetătorii din Constanța au tras plase prin apă, la 15 până la 63 de metri. Au prins șase feluri de pești: hamsie, șprot, merlan, stavrid, limbă de mare și scorpie de mare. Au prins și meduze.",
          q: "Ce altceva, pe lângă pești, au adus plasele cercetătorilor?",
          opts: ["Meduze", "Delfini", "Raci de apă dulce"],
          ans: 0,
          dovada: "Au prins și meduze.",
          vizual: { tip: "numar", n: 6, emoji: "🐟" },
          sursa: "https://radioconstanta.ro/?p=445100"
        },
        {
          text: "Calcanul stă culcat pe nisip sau pe pietre. Când se naște, are ochi pe ambele părți ale capului. Pe la 10 centimetri începe să se aplatizeze. La adult, amândoi ochii sunt pe partea de sus.",
          q: "Unde sunt ochii unui calcan adult?",
          opts: ["Câte unul pe fiecare parte", "Amândoi pe partea de sus", "Unul sus și unul pe burtă"],
          ans: 1,
          dovada: "La adult, amândoi ochii sunt pe partea de sus.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.1, nume: "puiul de calcan, când începe să se aplatizeze", sub: true },
          sursa: "https://burgasmuseums.bg/en/encdetail/kalkan-379"
        },
        {
          text: "Culoarea de nisip, petele mici și plăcile tari de pe piele îl ascund pe fund. Calcanul așteaptă și prinde pești mici, crabi, creveți și scoici. Puii mănâncă plancton, ca în prima lecție.",
          q: "Cum își prinde calcanul hrana?",
          opts: ["Urmărește bancurile de pești mici", "Sapă după ea în nisip", "Stă ascuns pe fund și așteaptă"],
          ans: 2,
          dovada: "Calcanul așteaptă și prinde pești mici",
          sursa: "https://burgasmuseums.bg/en/encdetail/kalkan-379"
        },
        {
          text: "Pisica de mare e un rechin, nu o pisică. Trăiește pe fund, în același loc cu calcanul. Un biolog spune că vine aproape de țărm ca să-și lase ouăle.",
          q: "Ce fel de animal e pisica de mare?",
          opts: ["Un pește plat, ca și calcanul", "Un rechin care trăiește pe fund", "Un delfin mic, care urcă la mal"],
          ans: 1,
          dovada: "Pisica de mare e un rechin, nu o pisică.",
          sursa: "https://www.digi24.ro/stiri/sci-tech/natura-si-mediu/pisica-de-mare-filmata-in-marea-neagra-ce-inseamna-prezenta-speciei-1448389"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Calcan",
          adancime: 30,
          fapt: "Calcanul se naște cu ochi pe ambele părți ale capului. Adult, are amândoi ochii pe partea de sus.",
          sursa: "https://burgasmuseums.bg/en/encdetail/kalkan-379"
        },
        {
          emoji: "🦈",
          nume: "Pisica de mare",
          adancime: 20,
          fapt: "Pisica de mare e un rechin care trăiește pe fund. Un biolog spune că vine lângă țărm să-și lase ouăle.",
          sursa: "https://www.digi24.ro/stiri/sci-tech/natura-si-mediu/pisica-de-mare-filmata-in-marea-neagra-ce-inseamna-prezenta-speciei-1448389"
        },
        {
          emoji: "🐬",
          nume: "Delfin comun",
          adancime: 10,
          fapt: "Delfinul comun din Marea Neagră mănâncă mai ales șprot și hamsie.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        }
      ]
    },
    {
      id: "z6-03",
      titlu: "Plasticul din ocean",
      emoji: "🧴",
      adancime: 0,
      incearca: {
        emoji: "🏠",
        titlu: "Câte lucruri de plastic are camera ta",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Alege o cameră, de exemplu camera ta.", "Numără lucrurile de plastic pe care le vezi: jucării, sticle, pungi.", "Scrie pe hârtie câte sunt și încercuiește-le pe cele folosite o singură dată."],
        ceObservi: "Plasticul e peste tot în casă. În mare ajung mai ales lucrurile aruncate pe jos, ca sticlele și cutiile de la mâncarea la pachet.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Cum ajunge un pahar de plastic în mare? Pune pașii în ordine.", "elemente": [{"emoji": "🥤", "nume": "Un pahar de plastic ajunge pe jos"}, {"emoji": "🌧️", "nume": "Ploaia și vântul îl duc în râu"}, {"emoji": "🏞️", "nume": "Râul îl duce în mare"}, {"emoji": "🧩", "nume": "În mare se sparge în bucăți tot mai mici"}], "bravo": "Gata. Ai urmărit drumul plasticului de pe jos până în mare."},
      ceCrezi: {
        q: "Am urcat aproape de suprafață și vedem o sticlă de plastic plutind. Ce se întâmplă cu ea în timp?",
        opts: ["Se topește în apa sărată, ca zahărul", "Se sparge în bucăți tot mai mici", "Se scufundă și dispare după o zi"],
        ans: 1,
        explic: "Nu dispare. Se sparge încet în bucăți tot mai mici."
      },
      bucati: [
        {
          text: "Plasticul ajunge în ocean de pe uscat. Vântul și ploaia îl duc în râuri. Râurile îl duc în mare. Mai ajung în mare și plase de pescuit pierdute.",
          q: "Cum ajunge în mare plasticul de pe stradă?",
          opts: ["Delfinii îl cară de pe plajă în larg", "Se topește și curge prin canale", "Vântul și ploaia îl duc în râuri"],
          ans: 2,
          dovada: "Vântul și ploaia îl duc în râuri.",
          vizual: { tip: "imagine", emoji: "🌧️🏞️", text: "vântul și ploaia duc plasticul în râuri" },
          sursa: "https://oceanservice.noaa.gov/hazards/marinedebris/plastics-in-the-ocean.html"
        },
        {
          text: "Plasticul nu putrezește. Se sparge încet în bucăți mici. Bucățile mai mici de 5 milimetri se numesc microplastic. Cinci milimetri sunt cam cât radiera de pe un creion.",
          q: "Ce este microplasticul?",
          opts: ["Plastic făcut special ca peștii să-l mănânce", "Bucăți de plastic cât radiera unui creion", "Plastic care plutește doar la suprafață"],
          ans: 1,
          dovada: "Bucățile mai mici de 5 milimetri se numesc microplastic.",
          vizual: { tip: "imagine", emoji: "🧩🔍", text: "bucăți de plastic cât radiera unui creion sau mai mici" },
          sursa: "https://www.nps.gov/articles/oceanplastics.htm https://oceanservice.noaa.gov/facts/microplastics.html"
        },
        {
          text: "Nimeni nu știe cifra exactă. Se crede că în ocean ajunge, pe minut, o mașină de gunoi cu plastic. Din gunoiul de pe mări, până la 90 de bucăți din 100 sunt de plastic.",
          q: "Din 100 de bucăți de gunoi care plutesc pe mare, câte sunt de plastic?",
          opts: ["Până la 10", "Până la 50", "Până la 90"],
          ans: 2,
          dovada: "Din gunoiul de pe mări, până la 90 de bucăți din 100 sunt de plastic.",
          vizual: { tip: "cantar", stanga: { emoji: "🧴", nume: "bucăți de plastic, din 100 de bucăți de gunoi", cat: 90 }, dreapta: { emoji: "🥫", nume: "alte feluri de gunoi, din 100", cat: 10 }, text: "până la 90 din 100 de bucăți de gunoi de pe mare sunt de plastic" },
          sursa: "https://www.nps.gov/articles/oceanplastics.htm https://oceanservice.noaa.gov/hazards/marinedebris/plastics-in-the-ocean.html"
        },
        {
          text: "Păsările, țestoasele și peștii pot lua plasticul drept mâncare și îl înghit. Alte animale se încurcă în plase pierdute sau în plastic mare. Așa se pot îmbolnăvi sau pot muri.",
          q: "De ce înghit animalele plastic?",
          opts: ["Îl iau drept hrană", "Au nevoie de el ca să crească", "Îl găsesc mai ușor decât hrana lor"],
          ans: 0,
          dovada: "pot lua plasticul drept mâncare și îl înghit",
          sursa: "https://www.nps.gov/articles/oceanplastics.htm https://oceanservice.noaa.gov/hazards/marinedebris/plastics-in-the-ocean.html"
        }
      ],
      foto: []
    },
    {
      id: "z6-04",
      titlu: "Pescuitul și cât pește rămâne",
      emoji: "🎣",
      adancime: 100,
      incearca: {
        emoji: "🍚",
        titlu: "Numără ca un cercetător",
        aiNevoie: ["un castron", "orez sau fasole", "o lingură"],
        pasi: ["Pune în castron o mână mare de orez, fără să numeri boabele.", "Ia o linguriță de orez și numără boabele din ea.", "Repetă de trei ori și compară cele trei numere."],
        ceObservi: "Din câteva linguri poți ghici cam cât orez e în tot castronul. Cercetătorii trag plase de cercetare și numără ce prind, ca să afle cât pește e în mare.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre pești?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🌍", "nume": "Din 100 de grupuri de pești din lume, cam 65 sunt pescuite cu măsură", "cutie": 0}, {"emoji": "🌊", "nume": "În Marea Neagră și Mediterană, toate grupurile sunt pescuite cu măsură", "cutie": 1}, {"emoji": "📈", "nume": "Din 2013, peștele din Marea Neagră și Mediterană s-a mai refăcut", "cutie": 0}, {"emoji": "🐟", "nume": "Hamsia din Marea Neagră e tot mai mare", "cutie": 1}, {"emoji": "🎣", "nume": "Cercetătorii trag plase de cercetare ca să numere peștii", "cutie": 0}]},
      ceCrezi: {
        q: "Trecem pe lângă bărcile de pescuit. Cine hotărăște cât pește au voie să prindă pescarii într-un an?",
        opts: ["Fiecare pescar, după cum se pricepe", "Statul, după ce cercetătorii numără peștii", "Peștii, care pleacă dacă sunt prea mulți prinși"],
        ans: 1,
        explic: "Statul, după ce cercetătorii numără peștii. Cu cifrele lor se stabilește cota de pescuit, adică cât pește se poate prinde."
      },
      bucati: [
        {
          text: "Pescarii prind pești ca să mâncăm și noi. Cercetătorii trag plase de cercetare și numără ce prind. Cu cifrele lor se hotărăște cât pește au voie să prindă pescarii.",
          q: "La ce folosesc plasele de cercetare?",
          opts: ["Să prindă pești vii pentru acvarii", "Să sperie peștii ca să plece de la mal", "Să afle cât pește mai e în mare acum"],
          ans: 2,
          dovada: "Cercetătorii trag plase de cercetare și numără ce prind.",
          vizual: { tip: "imagine", emoji: "🎣📊", text: "cercetătorii numără peștii, iar cifrele hotărăsc cât se prinde" },
          sursa: "https://radioconstanta.ro/?p=445100"
        },
        {
          text: "Un grup de pești înseamnă pești de același fel dintr-o zonă de mare. Cercetătorii au studiat 2.570 de grupuri. Din 100 de grupuri, cam 65 sunt pescuite cu măsură. Alte 35 sunt pescuite prea mult.",
          q: "Cum sunt pescuite cele mai multe grupuri de pești din lume?",
          opts: ["Cu măsură", "Prea mult", "Nu sunt pescuite deloc"],
          ans: 0,
          dovada: "Din 100 de grupuri, cam 65 sunt pescuite cu măsură.",
          vizual: { tip: "cantar", stanga: { emoji: "✅", nume: "grupuri pescuite cu măsură, din 100", cat: 65 }, dreapta: { emoji: "⚠️", nume: "grupuri pescuite prea mult, din 100", cat: 35 }, text: "în lume, cam 65 din 100 de grupuri sunt pescuite cu măsură" },
          sursa: "https://www.fao.org/newsroom/detail/fao-releases-the-most-detailed-global-assessment-of-marine-fish-stocks-to-date/"
        },
        {
          text: "În Marea Neagră și Mediterană, doar 35 din 100 de grupuri sunt pescuite cu măsură. Din 2013, presiunea pescuitului a scăzut. Cantitatea de pește din mare a crescut cu 15 la sută. Cercetătorii văd primele semne de refacere.",
          q: "Ce arată cifrele din 2013 încoace, pentru Marea Neagră și Mediterană?",
          opts: ["Peștele a dispărut aproape cu totul", "Peștele a început să se refacă", "Nu s-a schimbat nimic"],
          ans: 1,
          dovada: "Cercetătorii văd primele semne de refacere.",
          vizual: { tip: "cantar", stanga: { emoji: "✅", nume: "grupuri pescuite cu măsură, din 100", cat: 35 }, dreapta: { emoji: "⚠️", nume: "grupuri pescuite prea mult, din 100", cat: 65 }, text: "în Marea Neagră și Mediterană, doar 35 din 100 de grupuri sunt pescuite cu măsură" },
          sursa: "https://www.fao.org/newsroom/detail/fao-releases-the-most-detailed-global-assessment-of-marine-fish-stocks-to-date/"
        },
        {
          text: "Hamsia din Marea Neagră e tot mai mică, spun cercetătorii din Constanța. Ei au măsurat pești aproape zece ani. Diferențele sunt mici, de câțiva milimetri. Dacă datele cer, pescuitul se poate opri într-o zonă sau pentru o perioadă.",
          q: "Ce se poate face dacă peștii din mare se micșorează?",
          opts: ["Să se oprească pescuitul pentru o vreme", "Să se prindă mai multe hamsii, ca să fie loc", "Să se hrănească peștii din bărci"],
          ans: 0,
          dovada: "Dacă datele cer, pescuitul se poate opri într-o zonă sau pentru o perioadă.",
          sursa: "https://www.euronews.ro/articole/hamsia-din-marea-neagra-tot-mai-mica-semnalul-de-alarma-al-specialistilor"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Hamsia",
          adancime: 50,
          fapt: "Hamsia din Marea Neagră e tot mai mică, spun cercetătorii din Constanța. Diferențele sunt de câțiva milimetri.",
          sursa: "https://www.euronews.ro/articole/hamsia-din-marea-neagra-tot-mai-mica-semnalul-de-alarma-al-specialistilor"
        }
      ]
    },
    {
      id: "z6-05",
      titlu: "Coralii care se albesc",
      emoji: "🪸",
      adancime: 10,
      incearca: {
        emoji: "🎨",
        titlu: "Coralul care își pierde culoarea",
        aiNevoie: ["hârtie", "creioane colorate", "o radieră"],
        pasi: ["Desenează un coral cu creioane colorate vii.", "Adaugă puncte mici verzi pe el. Ele sunt algele din coral.", "Șterge cu radiera punctele și o parte din culoare."],
        ceObservi: "Coralul tău a rămas aproape alb, ca un coral albit. Algele dau coralului culoarea și hrana. Fără ele, el e palid, dar încă poate fi viu.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Cum se albește un coral? Pune pașii în ordine.", "elemente": [{"emoji": "🪸", "nume": "Coralul trăiește cu alge în el și are culoare"}, {"emoji": "🌡️", "nume": "Apa se încălzește prea mult"}, {"emoji": "💨", "nume": "Coralul își dă afară algele"}, {"emoji": "🤍", "nume": "Pielea devine transparentă și se vede scheletul alb"}], "bravo": "Gata. Ai urmărit cum un coral colorat se albește."},
      ceCrezi: {
        q: "Urcăm lângă un recif și vedem un coral alb ca hârtia. Ce crezi că i s-a întâmplat?",
        opts: ["Valurile i-au spălat toată culoarea", "Apa din jur s-a încălzit prea mult", "Peștii i-au mâncat toată culoarea"],
        ans: 1,
        explic: "Cel mai des, apa s-a încălzit prea mult. Atunci coralul își dă afară algele care îi dau culoarea."
      },
      bucati: [
        {
          text: "În corali trăiesc alge foarte mici. Ele dau coralului culoarea lui. Ele sunt și hrana lui principală.",
          q: "Ce primește coralul de la algele din el?",
          opts: ["Schelet și brațe", "Căldură și lumină", "Culoare și hrană"],
          ans: 2,
          dovada: "Ele dau coralului culoarea lui.",
          vizual: { tip: "imagine", emoji: "🪸🌿", text: "algele mici dau coralului culoarea și hrana" },
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html"
        },
        {
          text: "Principala cauză e apa prea caldă. Atunci coralul își dă afară algele. Pielea lui devine transparentă și se vede scheletul alb. Așa se albește un coral.",
          q: "De ce arată alb un coral albit?",
          opts: ["Algele din el au devenit albe", "I se vede scheletul, fără alge", "Apa îi spală culoarea de pe schelet"],
          ans: 1,
          dovada: "Atunci coralul își dă afară algele.",
          vizual: { tip: "imagine", emoji: "🪸🤍", text: "fără alge, coralul se vede alb" },
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html https://coralreef.noaa.gov/digital-corals/visual-media/infographics/water-temp-coral-bleaching-diagram/"
        },
        {
          text: "Un coral alb nu e neapărat mort. Dacă stresul nu e prea mare, coralul poate prinde alge noi și își revine. Dacă stresul se repetă sau ține mult, coralul moare.",
          q: "Ce se poate întâmpla cu un coral albit, dacă stresul nu e prea mare?",
          opts: ["Rămâne alb pentru totdeauna", "Moare în câteva zile, fără șansă", "Își revine și prinde alge noi"],
          ans: 2,
          dovada: "coralul poate prinde alge noi și își revine",
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html https://coralreef.noaa.gov/digital-corals/visual-media/infographics/water-temp-coral-bleaching-diagram/"
        },
        {
          text: "În 2005 a fost o albire mare. Statele Unite au pierdut jumătate din recifele lor din Caraibe, într-un an.",
          q: "Cât din recifele din Caraibe au pierdut Statele Unite în 2005?",
          opts: ["Un sfert", "Jumătate", "Aproape toate"],
          ans: 1,
          dovada: "jumătate din recifele lor din Caraibe, într-un an",
          vizual: { tip: "cantar", stanga: { emoji: "🪸", nume: "recife rămase, din 100", cat: 50 }, dreapta: { emoji: "🤍", nume: "recife pierdute într-un an, din 100", cat: 50 }, text: "Statele Unite au pierdut jumătate din recifele din Caraibe în 2005" },
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html"
        }
      ],
      foto: [
        {
          emoji: "🌿",
          nume: "Algele din corali",
          adancime: 10,
          fapt: "Algele din corali se numesc zooxantele. Ele dau coralului culoarea și hrana principală.",
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html"
        }
      ]
    },
    {
      id: "z6-06",
      titlu: "Ariile protejate din mare",
      emoji: "🛟",
      adancime: 20,
      incearca: {
        emoji: "🗺️",
        titlu: "Harta unui loc protejat",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează o bucată de mare, cu țărm și câțiva pești.", "Trage o linie punctată în jurul unui loc: aici e aria protejată.", "Scrie lângă ea două reguli, de exemplu: fără pescuit, fără ancore."],
        ceObservi: "O arie protejată e un loc cu reguli. În rezervația din Florida, pescuitul și ancorele sunt interzise, iar peștii mari au devenit mai mulți.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "În rezervația din Florida, s-a întâmplat sau nu?", "cutii": ["S-a întâmplat după 2001", "Nu s-a întâmplat"], "elemente": [{"emoji": "🐟", "nume": "Peștii mari au devenit mai mulți", "cutie": 0}, {"emoji": "📏", "nume": "Peștii mari au devenit mai mari", "cutie": 0}, {"emoji": "💸", "nume": "Pescarii din zonă au pierdut bani", "cutie": 1}, {"emoji": "🎣", "nume": "Pescuitul a fost permis în rezervație", "cutie": 1}, {"emoji": "🧺", "nume": "Capturile de pește din zonă au crescut", "cutie": 0}]},
      ceCrezi: {
        q: "Ne apropiem de țărm. Cam câtă mare din toată lumea e trecută oficial ca arie protejată?",
        opts: ["Cam 1 parte din 100", "Cam 10 părți din 100", "Cam 50 de părți din 100"],
        ans: 1,
        explic: "Cam 10 părți din 100. Dar multe dintre aceste locuri nu sunt conduse activ, spun cei care le numără."
      },
      bucati: [
        {
          text: "Un loc din mare poate fi trecut ca arie protejată. NOAA spune că ele ocrotesc locuri importante din ocean. Acolo sunt reguli, ca să fie ocrotit ce trăiește în apă.",
          q: "Ce este o arie protejată din mare?",
          opts: ["O parte de mare în care nu are voie nimeni, niciodată", "Un loc important al mării, ocrotit prin reguli", "O zonă în care apa e curățată cu filtre"],
          ans: 1,
          dovada: "NOAA spune că ele ocrotesc locuri importante din ocean.",
          sursa: "https://marineprotectedareas.noaa.gov/"
        },
        {
          text: "În 2001, în Florida, o bucată de mare a fost închisă pescuitului și ancorelor. Peștii mari, ca meroul negru și cel roșu, au devenit mai mulți și mai mari. Pescarii din zonă nu au pierdut bani.",
          q: "Ce s-a întâmplat cu peștii mari din rezervația din Florida?",
          opts: ["Au plecat în alte părți ale mării", "Au rămas la fel ca înainte", "Au devenit mai mulți și mai mari"],
          ans: 2,
          dovada: "Peștii mari, ca meroul negru și cel roșu, au devenit mai mulți și mai mari.",
          vizual: { tip: "imagine", emoji: "🐟📈", text: "în rezervație, peștii mari au devenit mai mulți și mai mari" },
          sursa: "https://www.noaa.gov/noaa-tortugas-marine-reserve-yields-more-larger-fish"
        },
        {
          text: "România are 2 arii protejate marine, spune o pagină a Comisiei Europene. Cea mai mare e partea de mare a Deltei Dunării. În Marea Neagră nu există încă o arie protejată peste granița dintre două țări.",
          q: "Care e cea mai mare arie protejată marină a României?",
          opts: ["Partea de mare a Deltei Dunării", "Golful din jurul Constanței", "Zona din jurul Insulei Șerpilor"],
          ans: 0,
          dovada: "Cea mai mare e partea de mare a Deltei Dunării.",
          vizual: { tip: "numar", n: 2, emoji: "🛟" },
          sursa: "https://maritime-spatial-planning.ec.europa.eu/practices/conservation-and-protection-black-sea-through-new-mpas"
        },
        {
          text: "Un loc trecut pe hartă nu e mereu și bine păzit. Pagina IUCN spune că multe arii protejate din mare nu sunt conduse activ. Regulile au fost verificate doar pentru o mică parte din ocean.",
          q: "Ce spune IUCN despre multe arii protejate din mare?",
          opts: ["Sunt păzite zi și noapte", "Sunt prea mici ca să conteze", "Nu sunt conduse activ"],
          ans: 2,
          dovada: "multe arii protejate din mare nu sunt conduse activ",
          sursa: "https://iucn.org/story/202604/world-reaches-milestone-nature-10-ocean-now-officially-protected"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Meroul negru",
          adancime: 30,
          fapt: "Meroul negru a devenit mai numeros și mai mare în rezervația Tortugas din Florida, după ce pescuitul a fost oprit.",
          sursa: "https://www.noaa.gov/noaa-tortugas-marine-reserve-yields-more-larger-fish"
        }
      ]
    },
    {
      id: "z6-07",
      titlu: "Ce face, de fapt, un biolog marin",
      emoji: "🔬",
      adancime: 0,
      incearca: {
        emoji: "🔍",
        titlu: "Fii biolog o zi",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Alege un animal sau o plantă pe care le vezi de la fereastră sau din casă.", "Privește-l 3 minute, fără să-l atingi.", "Scrie 3 lucruri despre el și desenează-l."],
        ceObservi: "Un biolog marin studiază viața din mare. Tu ai studiat acum o viață mică, de lângă tine: ai privit atent, ai notat și ai desenat.",
        cuAdult: false
      },
      ceCrezi: {
        q: "Barca de cercetare a ajuns la mal. Cât crezi că știu oamenii despre ce trăiește în adâncurile oceanului?",
        opts: ["Aproape tot, pentru că au explorat tot fundul", "Foarte puțin, cele mai multe nu au fost descoperite", "Tot ce trăiește sub 1.000 de metri, dar nimic mai sus"],
        ans: 1,
        explic: "Foarte puțin. Biologa Diva Amon spune că cele mai multe ființe din adâncuri nu au fost încă descoperite."
      },
      bucati: [
        {
          text: "Un biolog marin e un om de știință care studiază viața din apă. Unii studiază un singur fel de animal sau de plantă. Alții studiază cum trăiesc la un loc toate ființele dintr-un loc.",
          q: "Ce poate studia un biolog marin?",
          opts: ["Doar peștii care se pot prinde cu undița", "Un singur fel de animal sau un loc întreg", "Doar animalele care trăiesc lângă suprafață"],
          ans: 1,
          dovada: "Unii studiază un singur fel de animal sau de plantă.",
          vizual: { tip: "imagine", emoji: "🔬🌊", text: "un fel de animal sau un loc întreg" },
          sursa: "https://purdue.edu/science/careers/what_can_i_do_with_a_major/Career Pages/marine-biologist.html"
        },
        {
          text: "Diva Amon e biolog marin. Ea studiază animalele din adâncuri și cum le schimbă oamenii casa. Cea mai adâncă scufundare a ei a fost la cam 2.600 de metri.",
          q: "Ce studiază Diva Amon?",
          opts: ["Planctonul din apa de lângă suprafață", "Animalele din adâncurile oceanului", "Doar animalele din Marea Neagră"],
          ans: 1,
          dovada: "Ea studiază animalele din adâncuri",
          vizual: { tip: "adancime", metri: 2600 },
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        },
        {
          text: "Munca ei are trei părți: cercetare, reguli și povești. Ea merge în expediții și face cercetare. Vorbește cu cei care hotărăsc regulile pentru mare. Povestește oamenilor ce a aflat.",
          q: "Ce face un biolog ca Diva, pe lângă cercetare?",
          opts: ["Pescuiește animalele pe care le studiază", "Construiește submarinele", "Vorbește cu cei care hotărăsc regulile"],
          ans: 2,
          dovada: "Vorbește cu cei care hotărăsc regulile pentru mare.",
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        },
        {
          text: "NOAA numără 12 feluri de meserii în explorarea oceanului. Unii fac hărți ale fundului, alții fac chimie sau scriu programe de calculator. Alții conduc corabia, desenează sau predau.",
          q: "Cine mai lucrează în explorarea oceanului, pe lângă biologi?",
          opts: ["Doar scafandrii care coboară în adâncuri", "Cei care fac hărți sau scriu programe", "Doar pescarii care ies cu bărcile"],
          ans: 1,
          dovada: "Alții conduc corabia, desenează sau predau.",
          vizual: { tip: "numar", n: 12, emoji: "🧭" },
          sursa: "https://oceanexplorer.noaa.gov/explainers/careers/"
        }
      ],
      foto: []
    },
    {
      id: "z6-08",
      titlu: "Cum devii biolog marin",
      emoji: "🎓",
      adancime: 0,
      incearca: {
        emoji: "📓",
        titlu: "Întrebările unui explorator",
        aiNevoie: ["o foaie", "un creion"],
        pasi: ["Scrie sus pe foaie: Întrebările mele despre mare.", "Scrie 3 întrebări la care nu știi răspunsul.", "Alege una și desenează cum crezi tu că e răspunsul."],
        ceObservi: "Ai început ca un explorator: curios despre natură. NOAA spune că a rămâne curios e un început bun. Păstrează foaia și vezi peste un an cât ai aflat.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Drumul spre meseria de biolog marin. Pune pașii în ordine.", "elemente": [{"emoji": "📚", "nume": "Înveți bine la școală și ești curioasă"}, {"emoji": "🎓", "nume": "Faci o facultate de biologie sau despre mare"}, {"emoji": "🔬", "nume": "Faci un master sau un doctorat"}], "bravo": "Gata. Ai urmat drumul până la cercetător."},
      ceCrezi: {
        q: "Am ajuns pe uscat. Cât de multă școală face un biolog marin?",
        opts: ["Doar liceul, apoi învață mai departe pe mare", "Facultate, iar unii și master sau doctorat", "Nicio facultate, se învață doar la bord"],
        ans: 1,
        explic: "O facultate, iar unii fac și master sau doctorat, ca să cerceteze mai departe."
      },
      bucati: [
        {
          text: "NOAA spune: un început bun e să înveți bine și să fii curios despre natură. Mai târziu, experiența se capătă prin cursuri sau stagii. Un stagiu e o perioadă în care înveți lângă oameni care lucrează deja în domeniu.",
          q: "Care e un început bun, spune NOAA?",
          opts: ["Să înveți pe de rost numele tuturor peștilor din ocean", "Să înveți bine și să fii curios despre natură", "Să te scufunzi cât mai adânc, cât mai repede"],
          ans: 1,
          dovada: "un început bun e să înveți bine și să fii curios despre natură",
          sursa: "https://oceanexplorer.noaa.gov/explainers/careers/"
        },
        {
          text: "Diva Amon a crescut în Trinidad și Tobago. Ca fetiță, îi plăceau plaja, înotul cu mască și ieșirile cu barca. Se uita la apă și își dorea să vadă ce trăiește în adânc.",
          q: "Ce își dorea Diva când se uita la mare?",
          opts: ["Să prindă cel mai mare pește din mare", "Să vadă ce trăiește în adâncuri", "Să construiască o barcă mare"],
          ans: 1,
          dovada: "își dorea să vadă ce trăiește în adânc",
          vizual: { tip: "imagine", emoji: "🏖️🤿", text: "o fetiță care își dorea să vadă ce e în adânc" },
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        },
        {
          text: "Mulți încep cu o facultate. Poți alege biologie, chimie sau o facultate despre pământ și mare. După facultate, unii fac un master sau un doctorat, ca să cerceteze mai departe.",
          q: "Ce poți alege la facultate ca să ajungi biolog marin?",
          opts: ["Doar jurnalism, drept sau economie", "Biologie, chimie sau științele mării", "Doar medicină, arhitectură sau drept"],
          ans: 1,
          dovada: "Poți alege biologie, chimie sau o facultate despre pământ și mare.",
          vizual: { tip: "lant", pasi: [{ emoji: "🎓", nume: "facultate" }, { emoji: "📚", nume: "master" }, { emoji: "🔬", nume: "doctorat" }] },
          sursa: "https://purdue.edu/science/careers/what_can_i_do_with_a_major/Career Pages/marine-biologist.html"
        },
        {
          text: "La facultate, Diva a aflat cât de puțin au văzut oamenii din adâncul oceanului. Dorința ei s-a mutat de la explorare la ocrotire. Ea a început să vrea să ocrotească adâncul.",
          q: "Ce a început să vrea Diva, după ce a aflat cât de puțin se știe?",
          opts: ["Să se oprească din scufundări pentru totdeauna", "Să se mute într-un oraș departe de mare", "Să ocrotească adâncul, nu doar să-l vadă"],
          ans: 2,
          dovada: "Dorința ei s-a mutat de la explorare la ocrotire.",
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        }
      ],
      foto: []
    },
    {
      id: "z6-09",
      titlu: "Ce poți face tu pentru mare",
      emoji: "🙋",
      adancime: 0,
      incearca: {
        emoji: "📝",
        titlu: "Ce arunc într-o zi",
        aiNevoie: ["o foaie", "un creion"],
        pasi: ["Scrie sus pe foaie: Ce aruncă casa mea azi.", "Până diseară, fă o liniuță pentru fiecare lucru folosit o singură dată pe care îl arunci.", "Numără liniuțele și scrie numărul mare pe foaie."],
        ceObservi: "Elevii din lecție fac la fel, doar că pe o săptămână. Numărul îi ajută să găsească ce pot arunca mai puțin.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Singură sau cu clasa?", "cutii": ["Pot face singură", "Fac împreună cu clasa"], "elemente": [{"emoji": "🍴", "nume": "Spun „nu, mulțumesc” tacâmurilor de plastic", "cutie": 0}, {"emoji": "🚰", "nume": "Folosesc mereu aceeași sticlă pentru apă", "cutie": 0}, {"emoji": "🗒️", "nume": "Notăm o săptămână tot ce aruncă clasa", "cutie": 1}, {"emoji": "🗣️", "nume": "Îi îndemnăm pe colegi să spună „nu, mulțumesc”", "cutie": 1}, {"emoji": "🛍️", "nume": "Iau o pungă de cumpărături folosită iar și iar", "cutie": 0}]},
      ceCrezi: {
        q: "Am ieșit pe plajă. De unde poate începe un copil să ajute marea?",
        opts: ["Numai de pe o barcă de cercetare, în larg", "De acasă și de la școală, cu pași mici", "Doar după ce devine om mare, adult"],
        ans: 1,
        explic: "De acasă și de la școală. Cei de la NOAA dau exemple chiar pentru elevi."
      },
      bucati: [
        {
          text: "NOAA, agenția americană a oceanelor, are patru idei pentru acasă: refuză, refolosește, redu, reciclează. A refuza înseamnă să spui „nu, mulțumesc” la lucrurile folosite o singură dată. Un exemplu sunt tacâmurile de plastic de la mâncarea la pachet.",
          q: "Ce înseamnă să refuzi, la ideile NOAA?",
          opts: ["Să arunci tot plasticul din casă, odată pentru totdeauna", "Să spui „nu, mulțumesc” la ce folosești o singură dată", "Să nu mai cumperi niciodată nimic din magazine"],
          ans: 1,
          dovada: "A refuza înseamnă să spui „nu, mulțumesc” la lucrurile folosite o singură dată.",
          vizual: { tip: "numar", n: 4, emoji: "♻️" },
          sursa: "https://marinedebris.noaa.gov/how-help/home"
        },
        {
          text: "A refolosi înseamnă să folosești același lucru iar și iar. De exemplu: aceeași sticlă pentru apă, aceeași pungă de cumpărături, aceeași cutie pentru mâncare. NOAA spune că acestea sunt locuri ușoare de început.",
          q: "Care e un loc ușor de început, spun cei de la NOAA?",
          opts: ["O sticlă nouă cumpărată în fiecare zi", "O pungă nouă la fiecare cumpărătură", "O sticlă de apă folosită iar și iar"],
          ans: 2,
          dovada: "NOAA spune că acestea sunt locuri ușoare de început.",
          vizual: { tip: "imagine", emoji: "🚰🛍️", text: "aceeași sticlă, aceeași pungă, aceeași cutie" },
          sursa: "https://marinedebris.noaa.gov/how-help/home"
        },
        {
          text: "La școală, elevii pot nota o săptămână tot ce aruncă clasa. La sfârșit adună totul și caută idei ca să arunce mai puțin. Alții își îndeamnă colegii să spună „nu, mulțumesc” lucrurilor de unică folosință.",
          q: "Cum află elevii cât gunoi aruncă clasa?",
          opts: ["Notează o săptămână tot ce aruncă", "Cântăresc fiecare pungă de gunoi pe zi", "Strâng gunoiul din tot orașul"],
          ans: 0,
          dovada: "elevii pot nota o săptămână tot ce aruncă clasa",
          sursa: "https://marinedebris.noaa.gov/how-help/school"
        },
        {
          text: "Există o aplicație numită Marine Debris Tracker. Cu ea notezi gunoiul găsit, la plajă sau pe terenul de joacă. Folosește-o pe telefon, împreună cu un adult.",
          q: "Unde poți nota gunoiul găsit, cu aplicația Marine Debris Tracker?",
          opts: ["Doar pe o barcă de cercetare, în larg", "La plajă sau pe terenul de joacă", "Doar la Marea Neagră, lângă oraș"],
          ans: 1,
          dovada: "notezi gunoiul găsit, la plajă sau pe terenul de joacă",
          sursa: "https://marinedebris.noaa.gov/how-help/school"
        }
      ],
      foto: []
    },
    {
      id: "z6-10",
      titlu: "Toată coborârea, de sus până jos și înapoi",
      emoji: "🔁",
      adancime: 0,
      incearca: {
        emoji: "🗺️",
        titlu: "Harta coborârii tale",
        aiNevoie: ["o foaie lungă", "creioane colorate"],
        pasi: ["Trage pe foaie 5 linii, una sub alta, ca niște etaje.", "Scrie la fiecare etaj numele zonei: luminată, amurgului, întunecată, câmpia adâncă, gropile.", "Desenează în fiecare etaj un animal pe care îl știi."],
        ceObservi: "Ai făcut harta coborârii. Zona luminată ține până la 200 de metri, iar sub 1.000 de metri e întuneric tot timpul.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Pune în ordine, de sus în jos, ce ai întâlnit în coborâre.", "elemente": [{"emoji": "🐬", "nume": "Delfinul, lângă suprafață"}, {"emoji": "🐋", "nume": "Cașalotul, la cam 600 de metri"}, {"emoji": "🪱", "nume": "Viermele Osedax, la 2.891 de metri"}, {"emoji": "🕳️", "nume": "Groapa Marianelor, la 10.994 de metri"}], "bravo": "Gata. Ai refăcut coborârea, de la delfin până în cea mai adâncă groapă."},
      ceCrezi: {
        q: "Submarinul tău a urcat tot drumul înapoi. Cam cât de adânc ai coborât în cea mai adâncă groapă?",
        opts: ["Cam 1 kilometru", "Cam 11 kilometri", "Cam 100 de kilometri"],
        ans: 1,
        explic: "Cam 11 kilometri. Cea mai adâncă groapă din ocean are aproape 11.000 de metri."
      },
      bucati: [
        {
          text: "Ai urcat toate etajele oceanului. Zona luminată ține de la suprafață până la 200 de metri. Zona amurgului merge de la 200 la 1.000 de metri. Sub 1.000 de metri începe întunericul.",
          q: "Care zonă vine imediat sub zona luminată?",
          opts: ["Zona întunecată", "Zona amurgului", "Câmpia adâncă"],
          ans: 1,
          dovada: "Zona amurgului merge de la 200 la 1.000 de metri.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Zona întunecată ține de la 1.000 la 4.000 de metri. Singura lumină de acolo vine de la animalele care o fac singure. Pe urmă vine câmpia adâncă, până la 6.000 de metri. Mai jos sunt gropile.",
          q: "De unde vine singura lumină din zona întunecată?",
          opts: ["De la lumina soarelui, foarte slabă", "De la animalele care o fac singure", "De la vulcanii de pe fund"],
          ans: 1,
          dovada: "Singura lumină de acolo vine de la animalele care o fac singure.",
          vizual: { tip: "adancime", metri: 4000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Cea mai adâncă groapă e Groapa Marianelor, de 10.994 de metri. Pe drum ai întâlnit delfinul lângă suprafață. Cașalotul se scufundă cam 600 de metri, în zona amurgului. Viermele Osedax a trăit la 2.891 de metri.",
          q: "În ce zonă se scufundă cașalotul?",
          opts: ["În zona luminată", "În zona întunecată", "În zona amurgului"],
          ans: 2,
          dovada: "Cașalotul se scufundă cam 600 de metri, în zona amurgului.",
          vizual: { tip: "adancime", metri: 600 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://www.fisheries.noaa.gov/species/sperm-whale https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/"
        },
        {
          text: "La întoarcere ai trecut prin Marea Neagră. Sub 150 de metri, apa ei nu mai are oxigen. Animalele trăiesc deasupra, în apa cu oxigen, iar bacteriile trăiesc jos.",
          q: "Unde trăiesc animalele Mării Negre, față de apa fără oxigen?",
          opts: ["Sub ea, pe fundul întunecat al mării", "Deasupra ei, în apa cu oxigen", "În ea, ca peștii din groapă"],
          ans: 1,
          dovada: "Animalele trăiesc deasupra, în apa cu oxigen",
          vizual: { tip: "adancime", metri: 150 },
          sursa: "https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160"
        }
      ],
      foto: []
    }
  ]
});
