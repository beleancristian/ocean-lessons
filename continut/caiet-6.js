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
      titlu: "Marea Neagră și ce ascunde jos",
      emoji: "🌊",
      adancime: 150,
      incearca: {
        emoji: "🥛",
        titlu: "Straturi care nu se amestecă",
        aiNevoie: ["un pahar de plastic transparent", "apă de la robinet", "o lingură de ulei", "un șervețel"],
        pasi: ["Umple paharul până la jumătate cu apă, împreună cu un adult.", "Toarnă deasupra o lingură de ulei și amestecă cu lingura.", "Lasă paharul pe masă și privește 10 secunde. Adună uleiul cu șervețelul, nu-l vărsa în chiuvetă."],
        ceObservi: "Uleiul urcă singur deasupra, pentru că e mai ușor decât apa. Și în Marea Neagră apa dulce din râuri, mai ușoară, stă deasupra apei sărate.",
        cuAdult: true
      },
      joc: {"tip": "sortare", "cerinta": "Apă cu oxigen sau fără oxigen?", "cutii": ["Are oxigen", "Fără oxigen"], "elemente": [{"emoji": "🏖️", "nume": "Apa de lângă plajă, unde e mică", "cutie": 0}, {"emoji": "🌊", "nume": "Apa de la 50 de metri adâncime", "cutie": 0}, {"emoji": "🕳️", "nume": "Apa de la 300 de metri adâncime", "cutie": 1}, {"emoji": "🚢", "nume": "Apa unde stă corabia veche, la peste 2 kilometri", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben a ieșit din groapă și urcă spre casă, prin Marea Neagră. Ce crezi că au găsit cercetătorii pe fundul ei, la peste 2 kilometri adâncime?",
        opts: ["O corabie veche de peste 2.000 de ani", "Bucăți mici de lemn, rămase dintr-o corabie", "Un tun de fier, de pe o navă mai nouă"],
        ans: 0,
        explic: "O corabie grecească, veche de cel puțin 2.400 de ani. Vei afla în lecție de ce s-a păstrat."
      },
      bucati: [
        {
          text: "Marea Neagră are două straturi de apă. Jos e apă sărată și grea. Ea vine din Marea Mediterană, printr-un canal îngust, numit strâmtoarea Bosfor. Sus stă apa dulce din râuri, ca Dunărea, mai ușoară.",
          q: "De ce stă apa dulce din râuri deasupra celei din adânc?",
          opts: ["Pentru că e mai ușoară decât apa sărată", "Pentru că e mai caldă și urcă mereu", "Pentru că un curent puternic o ține sus"],
          ans: 0,
          dovada: "Sus stă apa dulce din râuri, ca Dunărea, mai ușoară.",
          vizual: { tip: "imagine", emoji: "💧🧂", text: "apa dulce, mai ușoară, stă peste apa sărată" },
          sursa: "https://www.reflexions.uliege.be/cms/c_423483/en/the-black-sea-has-lost-more-than-a-third-of-its-habitable-volume https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160"
        },
        {
          text: "Oxigenul de sus vine din aer și de la plantele foarte mici din apă. Le știi din lecția despre plancton. Straturile aproape nu se amestecă, așa că oxigenul nu coboară. De la vreo 150 de metri în jos, aproape nu mai e oxigen.",
          q: "De unde ia oxigen apa din stratul de sus?",
          opts: ["Din fundul mării, de la bacterii", "Doar din apa râurilor", "Din aer și de la plantele mici din apă"],
          ans: 2,
          dovada: "Oxigenul de sus vine din aer și de la plantele foarte mici din apă",
          vizual: { tip: "adancime", metri: 150 },
          sursa: "https://www.reflexions.uliege.be/cms/c_423483/en/the-black-sea-has-lost-more-than-a-third-of-its-habitable-volume https://uol.de/en/news/article/sulfur-enhances-carbon-storage-in-the-black-sea-1-5160"
        },
        {
          text: "Animalele și plantele nu pot trăi în apa fără oxigen. Cam 9 din 10 găleți de apă din Marea Neagră sunt așa. Lângă plajă, unde apa e mică, e oxigen și e bună de înot.",
          q: "Din 10 găleți de apă din Marea Neagră, câte nu au oxigen?",
          opts: ["Cam 1", "Cam 5", "Cam 9"],
          ans: 2,
          dovada: "Cam 9 din 10 găleți de apă din Marea Neagră sunt așa.",
          vizual: { tip: "cantar", stanga: { emoji: "⚫", nume: "apă fără oxigen, din 100 de părți", cat: 90 }, dreapta: { emoji: "🌊", nume: "apă cu oxigen, din 100 de părți", cat: 10 }, text: "cam 9 din 10 găleți de apă din Marea Neagră nu au oxigen" },
          sursa: "https://www.nationalgeographic.com/culture/article/black-sea-shipwreck-archaeology-map"
        },
        {
          text: "Fără oxigen, lemnul nu se strică ușor. Jos, la peste 2 kilometri, lângă Bulgaria, cercetătorii au găsit o corabie grecească. Avea cel puțin 2.400 de ani. Era întreagă.",
          q: "De ce s-a păstrat corabia veche întreagă?",
          opts: ["Apa de jos e foarte rece, ca într-un frigider", "Nisipul a acoperit-o repede, ca o pătură", "Jos nu e oxigen, iar lemnul se strică greu"],
          ans: 2,
          dovada: "Fără oxigen, lemnul nu se strică ușor.",
          vizual: { tip: "adancime", metri: 2000 },
          sursa: "https://www.southampton.ac.uk/news/2018/10/oldest-intact-shipwreck-found.page https://www.nationalgeographic.com/culture/article/black-sea-shipwreck-archaeology-map"
        }
      ],
      foto: []
    },
    {
      id: "z6-02",
      titlu: "Pe fundul Mării Negre",
      emoji: "🐟",
      adancime: 30,
      incearca: {
        emoji: "🎨",
        titlu: "Desenează un calcan",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează un oval mare și plat, ca un pește văzut de sus.", "Desenează amândoi ochii pe partea de sus, aproape unul de altul.", "Colorează-l ca nisipul și adaugă puncte mici, ca să se ascundă."],
        ceObservi: "Calcanul adult stă pe fund cu amândoi ochii sus. Culoarea lui seamănă cu fundul pe care stă, așa că abia se vede.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Calcan sau pisica de mare?", "cutii": ["Calcanul", "Pisica de mare"], "elemente": [{"emoji": "👀", "nume": "Când e adult, are amândoi ochii pe partea de sus", "cutie": 0}, {"emoji": "🐣", "nume": "Se naște cu un ochi pe fiecare parte", "cutie": 0}, {"emoji": "🏖️", "nume": "Culoarea lui seamănă cu fundul", "cutie": 0}, {"emoji": "🍼", "nume": "Își naște puii vii", "cutie": 1}, {"emoji": "☠️", "nume": "Are pe coadă un spin cu venin", "cutie": 1}]},
      ceCrezi: {
        q: "Am ieșit din apa fără oxigen și trecem pe lângă fundul mării. Care pește crezi că stă culcat pe nisip, ca o clătită?",
        opts: ["Hamsia", "Calcanul", "Stavridul"],
        ans: 1,
        explic: "Calcanul, un pește plat de fund. Hamsia și stavridul înoată prin apă."
      },
      bucati: [
        {
          text: "Puiul de calcan are câte un ochi pe fiecare parte, ca ceilalți pești. Până ajunge la 2 sau 3 centimetri, un ochi i se mută pe partea cealaltă. La adult, amândoi ochii sunt pe partea de sus.",
          q: "Ce se schimbă la calcan, pe măsură ce crește?",
          opts: ["Ochii se apropie și se unesc într-unul mare", "Un ochi se mută, și ajung amândoi pe aceeași parte", "Ochii rămân pe părți, dar se fac mai mari"],
          ans: 1,
          dovada: "un ochi i se mută pe partea cealaltă",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.025, nume: "puiul de calcan, când ochiul s-a mutat", sub: true },
          sursa: "https://www.fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_turbot.htm"
        },
        {
          text: "Calcanul stă culcat pe nisip sau pe pietre. Culoarea lui seamănă cu fundul pe care stă, așa că abia se vede. Calcanul adult mănâncă mai ales pești.",
          q: "Ce îl ajută pe calcan să nu fie văzut pe fund?",
          opts: ["Se îngroapă adânc în nisip", "Își schimbă forma ca o piatră", "Culoarea lui seamănă cu fundul"],
          ans: 2,
          dovada: "Culoarea lui seamănă cu fundul pe care stă",
          sursa: "https://www.fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_turbot.htm"
        },
        {
          text: "Pisica de mare nu e o pisică și nici rechin. E un pește plat, din aceeași grupă mare cu rechinii. Trăiește pe nisip și pe mâl, adică noroi moale. Puii ei se nasc vii, 4 până la 7 odată.",
          q: "Cum vin pe lume puii pisicii de mare?",
          opts: ["Ies din ouă lăsate pe nisip, lângă țărm", "Se nasc vii, 4 până la 7 odată", "Mama îi ține în gură până cresc"],
          ans: 1,
          dovada: "Puii ei se nasc vii, 4 până la 7 odată.",
          sursa: "https://fishbase.se/summary/2060 https://www.marlin.ac.uk/species/detail/2326"
        },
        {
          text: "Pe coadă, pisica de mare are un spin cu venin. Spinul poate avea 35 de centimetri. Vulpea de mare, o altă rudă a ei, face altfel: își lasă ouăle în capsule tari, cu colțuri la capete.",
          q: "Care își lasă ouăle în capsule tari, cu colțuri?",
          opts: ["Pisica de mare", "Vulpea de mare", "Niciuna, amândouă nasc pui vii"],
          ans: 1,
          dovada: "Vulpea de mare, o altă rudă a ei, face altfel: își lasă ouăle în capsule tari, cu colțuri la capete.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.35, nume: "spinul cu venin al pisicii de mare, lung de până la 35 de centimetri", sub: true },
          sursa: "https://fishbase.se/summary/2060 https://ciesm.org/marine/programs/skatesandrays/raja-clavata/"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Calcan",
          adancime: 30,
          fapt: "Puiul de calcan are câte un ochi pe fiecare parte. Până să ajungă la 2 sau 3 centimetri, un ochi i se mută pe partea cealaltă.",
          sursa: "https://www.fao.org/fishery/docs/CDrom/aquaculture/I1129m/file/en/en_turbot.htm"
        },
        {
          emoji: "🦈",
          nume: "Pisica de mare",
          adancime: 30,
          fapt: "Pisica de mare e un pește plat, nu un rechin. Își naște puii vii și are pe coadă un spin cu venin, lung de până la 35 de centimetri.",
          sursa: "https://fishbase.se/summary/2060"
        },
        {
          emoji: "🐠",
          nume: "Vulpea de mare",
          adancime: 30,
          fapt: "Vulpea de mare își lasă ouăle în capsule tari, cu colțuri. O capsulă are cam între 5 și 9 centimetri.",
          sursa: "https://ciesm.org/marine/programs/skatesandrays/raja-clavata/"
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
        titlu: "Câte lucruri de plastic sunt în camera ta",
        aiNevoie: ["hârtie", "un creion"],
        pasi: ["Alege o cameră, de exemplu camera ta.", "Numără lucrurile de plastic pe care le vezi: jucării, sticle, pungi.", "Scrie pe hârtie câte sunt și încercuiește-le pe cele folosite o singură dată."],
        ceObservi: "Plasticul e peste tot în casă. Cel care ajunge pe jos poate pleca, cu ploaia și vântul, spre râuri și spre mare.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Cum ajunge un pahar de plastic în mare? Pune pașii în ordine.", "elemente": [{"emoji": "🥤", "nume": "Un pahar de plastic ajunge pe jos"}, {"emoji": "🌧️", "nume": "Ploaia și vântul îl duc în râu"}, {"emoji": "🏞️", "nume": "Râul îl duce în mare"}, {"emoji": "🧩", "nume": "În mare se sparge în bucăți tot mai mici"}], "bravo": "Gata. Ai urmărit drumul plasticului de pe jos până în mare."},
      ceCrezi: {
        q: "Am urcat aproape de suprafață și farul submarinului tău găsește o sticlă de plastic. Ce crezi că se întâmplă cu o sticlă care plutește mult timp în mare?",
        opts: ["Se topește încet în apa sărată", "Se sparge în bucăți tot mai mici", "Putrezește ca o frunză și hrănește peștii"],
        ans: 1,
        explic: "Se sparge în bucăți tot mai mici. Se numesc microplastic."
      },
      bucati: [
        {
          text: "Plasticul ajunge în ocean de pe uscat. Ploaia și vântul îl duc în râuri sau în canale. De acolo ajunge în mare. Mai ajung în mare și plase de pescuit pierdute.",
          q: "Cum ajunge în mare plasticul de pe stradă?",
          opts: ["Îl aruncă în mare doar cei de la plajă", "Ploaia și vântul îl duc în râuri, apoi în mare", "Peștii îl iau de pe țărm și îl duc în larg"],
          ans: 1,
          dovada: "Ploaia și vântul îl duc în râuri sau în canale.",
          vizual: { tip: "imagine", emoji: "🌧️🏞️", text: "ploaia și vântul duc plasticul în râuri" },
          sursa: "https://oceanservice.noaa.gov/hazards/marinedebris/plastics-in-the-ocean.html"
        },
        {
          text: "Plasticul din apă se sparge în bucăți tot mai mici. Cele mai mici de 5 milimetri se numesc microplastic. Sunt cât radiera unui creion sau chiar mai mici.",
          q: "Ce este microplasticul?",
          opts: ["Plastic care s-a topit în apa sărată", "Plastic nou, făcut mic de la început", "Bucăți de plastic cât radiera unui creion sau mai mici"],
          ans: 2,
          dovada: "Cele mai mici de 5 milimetri se numesc microplastic.",
          vizual: { tip: "imagine", emoji: "🧩🔍", text: "bucăți de plastic cât radiera unui creion sau mai mici" },
          sursa: "https://oceanservice.noaa.gov/hazards/marinedebris/plastics-in-the-ocean.html"
        },
        {
          text: "Țestoasele de mare mănâncă meduze. NOAA spune că ele pot crede că o pungă de plastic e o meduză. Păsările și peștii pot crede că plasticul e hrană. Alte animale se încurcă în plase pierdute.",
          q: "De ce înghit uneori țestoasele pungi de plastic?",
          opts: ["Cred că sunt alge, hrana lor", "Cred că sunt pești mici, pe care îi vânează", "Cred că sunt meduze, hrana lor"],
          ans: 2,
          dovada: "ele pot crede că o pungă de plastic e o meduză",
          sursa: "https://www.fisheries.noaa.gov/feature-story/what-can-you-do-help-sea-turtles https://oceanservice.noaa.gov/hazards/marinedebris/plastics-in-the-ocean.html"
        },
        {
          text: "Se crede că în ocean ajunge, în fiecare minut, cam un camion de plastic. Din gunoiul de pe mări, până la 90 de bucăți din 100 sunt de plastic.",
          q: "Din 100 de bucăți de gunoi care plutesc pe mare, câte sunt de plastic?",
          opts: ["Până la 10", "Până la 50", "Până la 90"],
          ans: 2,
          dovada: "Din gunoiul de pe mări, până la 90 de bucăți din 100 sunt de plastic.",
          vizual: { tip: "cantar", stanga: { emoji: "🧴", nume: "bucăți de plastic, din 100 de bucăți de gunoi", cat: 90 }, dreapta: { emoji: "🥫", nume: "alte feluri de gunoi, din 100", cat: 10 }, text: "până la 90 din 100 de bucăți de gunoi de pe mare sunt de plastic" },
          sursa: "https://www.nps.gov/articles/oceanplastics.htm"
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
        emoji: "🫘",
        titlu: "Numără ca un cercetător",
        aiNevoie: ["un castron", "fasole sau paste mici", "o lingură"],
        pasi: ["Pune în castron o mână mare de fasole, fără să numeri boabele.", "Ia o lingură plină de fasole și numără boabele din ea.", "Repetă de trei ori și compară cele trei numere."],
        ceObservi: "Numerele ies apropiate. Din câteva linguri poți ghici cam câtă fasole e în tot castronul. Peștii din mare sunt prea mulți ca să-i numeri pe toți.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre pești?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🌍", "nume": "Din 100 de grupuri de pești din lume, cam 65 sunt pescuite cu măsură", "cutie": 0}, {"emoji": "🌊", "nume": "În Marea Neagră și în Mediterană, toate grupurile sunt pescuite cu măsură", "cutie": 1}, {"emoji": "📈", "nume": "Din 2013, în Marea Neagră și în Mediterană s-a pescuit mai puțin", "cutie": 0}, {"emoji": "🐟", "nume": "Calcanul nu a fost niciodată pescuit prea mult", "cutie": 1}, {"emoji": "🗓️", "nume": "Pescuitul calcanului se oprește câteva luni, când își depune ouăle", "cutie": 0}]},
      ceCrezi: {
        q: "Submarinul tău galben trece pe sub niște bărci de pescuit. Într-o mare unde s-au prins prea mulți pești, ce crezi că îi ajută să se înmulțească la loc?",
        opts: ["Să se pună în mare pești noi din acvarii", "Să se prindă mai puțini pești o vreme", "Să se arunce în apă hrană pentru ei"],
        ans: 1,
        explic: "Să se prindă mai puțini pești o vreme. Așa rămân destui care să facă pui."
      },
      bucati: [
        {
          text: "Un grup de pești înseamnă pești de același fel dintr-o zonă de mare. FAO, o organizație a Națiunilor Unite, a verificat 2.570 de grupuri. Din 100 de grupuri, cam 65 sunt pescuite cu măsură. Celelalte sunt pescuite prea mult.",
          q: "Cum sunt pescuite cele mai multe grupuri de pești din lume?",
          opts: ["Cu măsură, dar nu toate", "Prea mult, aproape toate", "Nu se știe, nu au fost verificate"],
          ans: 0,
          dovada: "Din 100 de grupuri, cam 65 sunt pescuite cu măsură.",
          vizual: { tip: "cantar", stanga: { emoji: "✅", nume: "grupuri pescuite cu măsură, din 100", cat: 65 }, dreapta: { emoji: "⚠️", nume: "grupuri pescuite prea mult, din 100", cat: 35 }, text: "în lume, cam 65 din 100 de grupuri sunt pescuite cu măsură" },
          sursa: "https://www.fao.org/newsroom/detail/fao-releases-the-most-detailed-global-assessment-of-marine-fish-stocks-to-date/"
        },
        {
          text: "În Marea Neagră și în Mediterană, doar 35 din 100 sunt pescuite cu măsură. Din 2013, s-a pescuit mai puțin, iar în mare au apărut mai mulți pești.",
          q: "Cam câte din 100 de grupuri sunt pescuite cu măsură în Marea Neagră și în Mediterană?",
          opts: ["Cam 35", "Cam 65", "Cam 95"],
          ans: 0,
          dovada: "doar 35 din 100 sunt pescuite cu măsură",
          vizual: { tip: "cantar", stanga: { emoji: "✅", nume: "grupuri pescuite cu măsură, din 100", cat: 35 }, dreapta: { emoji: "⚠️", nume: "grupuri pescuite prea mult, din 100", cat: 65 }, text: "în Marea Neagră și în Mediterană, doar 35 din 100 de grupuri sunt pescuite cu măsură" },
          sursa: "https://www.fao.org/newsroom/detail/fao-releases-the-most-detailed-global-assessment-of-marine-fish-stocks-to-date/"
        },
        {
          text: "Calcanul din Marea Neagră a fost pescuit prea mult, ani la rând. Din 2017, țările de la Marea Neagră au un plan pentru el. Între aprilie și iunie, calcanul își depune ouăle. Atunci pescuitul se oprește cel puțin două luni.",
          q: "De ce se oprește pescuitul calcanului câteva luni pe an?",
          opts: ["Pentru că apa e prea rece pentru pescari", "Pentru că atunci calcanii pleacă din Marea Neagră", "Ca să-și poată depune ouăle fără să fie prinși"],
          ans: 2,
          dovada: "Atunci pescuitul se oprește cel puțin două luni.",
          vizual: { tip: "imagine", emoji: "🐟🗓️", text: "pescuitul calcanului se oprește două luni, când își depune ouăle" },
          sursa: "https://www.fao.org/gfcm/managementplan-blacksea-turbot/en"
        }
      ],
      foto: []
    },
    {
      id: "z6-05",
      titlu: "Coralii și apa caldă",
      emoji: "🪸",
      adancime: 10,
      incearca: {
        emoji: "🎨",
        titlu: "Coralul care își pierde culoarea",
        aiNevoie: ["hârtie", "creioane colorate", "o radieră"],
        pasi: ["Desenează ușor, fără să apeși, un coral cu creioane în culori vii.", "Adaugă puncte mici verzi pe el. Ele sunt algele din coral.", "Șterge cu radiera punctele verzi și o parte din culoare."],
        ceObservi: "Coralul tău a rămas aproape alb, ca un coral albit. Algele dau coralului culoarea și hrana. Fără ele, el e palid, dar poate fi încă viu.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Cum se albește un coral? Pune pașii în ordine.", "elemente": [{"emoji": "🪸", "nume": "Coralul trăiește cu alge în el și are culoare"}, {"emoji": "🌡️", "nume": "Apa se încălzește prea mult"}, {"emoji": "💨", "nume": "Coralul își dă afară algele"}, {"emoji": "🤍", "nume": "Pielea devine transparentă și se vede scheletul alb"}], "bravo": "Gata. Ai urmărit cum un coral colorat se albește."},
      ceCrezi: {
        q: "Submarinul tău galben a ajuns la un recif de corali. Vedem un coral alb ca hârtia. Crezi că e mort?",
        opts: ["Da, un coral alb e mort de tot", "Da, dar numai dacă e alb pe jumătate", "Nu, poate fi încă viu"],
        ans: 2,
        explic: "Un coral alb poate fi încă viu. Depinde cât timp a fost apa caldă."
      },
      bucati: [
        {
          text: "În corali trăiesc alge foarte mici. Ele îi dau coralului culoarea. Ele sunt și hrana lui principală.",
          q: "Ce primește coralul de la algele din el?",
          opts: ["Schelet și brațe", "Căldură și lumină", "Culoare și hrană"],
          ans: 2,
          dovada: "Ele îi dau coralului culoarea.",
          vizual: { tip: "imagine", emoji: "🪸🌿", text: "algele mici dau coralului culoarea și hrana" },
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html"
        },
        {
          text: "Când apa e prea caldă, coralul își dă afară algele. Pielea lui devine transparentă, ca sticla. Se vede scheletul alb de dedesubt. Așa se albește un coral.",
          q: "De ce e alb un coral albit?",
          opts: ["Algele din el au devenit albe", "I se vede scheletul, fără alge", "Apa îi spală culoarea de pe schelet"],
          ans: 1,
          dovada: "Se vede scheletul alb de dedesubt.",
          vizual: { tip: "imagine", emoji: "🪸🤍", text: "fără alge, coralul se vede alb" },
          sursa: "https://coralreef.noaa.gov/digital-corals/visual-media/infographics/water-temp-coral-bleaching-diagram/ https://oceanservice.noaa.gov/facts/coral_bleach.html"
        },
        {
          text: "Dacă apa se răcește repede la loc, coralul poate prinde alge noi și își revine. Unii corali devin chiar roz sau portocaliu aprins. Oamenii de știință cred că așa își fac o cremă de soare.",
          q: "De ce cred oamenii de știință că unii corali devin colorați aprins?",
          opts: ["Ca să atragă peștii care îi hrănesc", "Ca să se apere de soare, la fel ca o cremă", "Pentru că apa caldă le vopsește scheletul"],
          ans: 1,
          dovada: "Oamenii de știință cred că așa își fac o cremă de soare.",
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html https://www.southampton.ac.uk/news/2020/05/colourful-corals.page"
        },
        {
          text: "În 2005 a fost o albire mare în Caraibe. Statele Unite au pierdut jumătate din recifele lor de acolo, într-un an.",
          q: "Cât din recifele lor din Caraibe au pierdut Statele Unite în 2005?",
          opts: ["Un sfert", "Jumătate", "Aproape toate"],
          ans: 1,
          dovada: "jumătate din recifele lor de acolo, într-un an",
          vizual: { tip: "cantar", stanga: { emoji: "🪸", nume: "recife rămase, din 100", cat: 50 }, dreapta: { emoji: "🤍", nume: "recife pierdute într-un an, din 100", cat: 50 }, text: "Statele Unite au pierdut jumătate din recifele din Caraibe în 2005" },
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html"
        }
      ],
      foto: [
        {
          emoji: "🌿",
          nume: "Algele din corali",
          adancime: 10,
          fapt: "În corali trăiesc alge foarte mici. Ele dau coralului culoarea și hrana lui principală.",
          sursa: "https://oceanservice.noaa.gov/facts/coral_bleach.html"
        }
      ]
    },
    {
      id: "z6-06",
      titlu: "Locuri din mare cu reguli",
      emoji: "🛟",
      adancime: 20,
      incearca: {
        emoji: "🗺️",
        titlu: "Harta unui loc protejat",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează o bucată de mare, cu țărm și câțiva pești.", "Trage o linie punctată în jurul unui loc: aici e aria protejată.", "Scrie lângă ea două reguli, de exemplu: fără pescuit, fără ancore."],
        ceObservi: "O arie protejată e un loc cu reguli. În rezervația din Florida, pescuitul a fost oprit, iar meroul negru s-a înmulțit și a crescut mai mare.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Din ce ai citit, adevărat sau fals?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🐟", "nume": "În Florida, meroul negru a devenit mai numeros", "cutie": 0}, {"emoji": "📏", "nume": "În Florida, meroul negru a devenit mai mare", "cutie": 0}, {"emoji": "💸", "nume": "Pescarii din acea zonă din Florida au pierdut bani", "cutie": 1}, {"emoji": "🎣", "nume": "În rezervația din Florida s-a pescuit mai departe", "cutie": 1}, {"emoji": "🌺", "nume": "La Hawaii, cercetătorii au găsit semne că tonul iese din rezervație", "cutie": 0}]},
      ceCrezi: {
        q: "Submarinul tău galben se apropie de țărm. Cam câtă mare din toată lumea e trecută oficial ca loc protejat?",
        opts: ["Cam 1 parte din 100", "Cam 10 părți din 100", "Cam 50 de părți din 100"],
        ans: 1,
        explic: "Cam 10 părți din 100, spune IUCN, un grup mondial care ocrotește natura."
      },
      bucati: [
        {
          text: "Un loc din mare poate fi trecut ca arie protejată. NOAA, agenția americană care studiază oceanul, spune că ariile protejate ocrotesc locuri importante din ocean. Acolo sunt reguli, ca să fie ocrotit ce trăiește în apă.",
          q: "Ce este o arie protejată din mare?",
          opts: ["O parte de mare în care nu are voie nimeni, niciodată", "Un loc important al mării, ocrotit prin reguli", "O zonă în care apa e curățată cu filtre"],
          ans: 1,
          dovada: "NOAA, agenția americană care studiază oceanul, spune că ariile protejate ocrotesc locuri importante din ocean.",
          sursa: "https://marineprotectedareas.noaa.gov/"
        },
        {
          text: "În 2001, în Florida, o bucată de mare a fost închisă pescuitului. Meroul negru, un pește mare de recif, s-a înmulțit și a crescut mai mare. Pescarii din zonă nu au pierdut bani.",
          q: "Ce s-a întâmplat cu peștii mari din rezervația din Florida?",
          opts: ["Au plecat în alte părți ale mării", "Au rămas la fel ca înainte", "S-au înmulțit și au crescut mai mari"],
          ans: 2,
          dovada: "Meroul negru, un pește mare de recif, s-a înmulțit și a crescut mai mare.",
          vizual: { tip: "imagine", emoji: "🐟📈", text: "în rezervație, peștii mari s-au înmulțit și au crescut mai mari" },
          sursa: "https://www.noaa.gov/noaa-tortugas-marine-reserve-yields-more-larger-fish"
        },
        {
          text: "La Hawaii e o rezervație uriașă, unde pescuitul e interzis. Cercetătorii au găsit semne că tonii ies din ea, spre locurile unde se pescuiește. Așa și pescarii au de câștigat.",
          q: "Cum au de câștigat pescarii dintr-o rezervație unde nu pescuiesc?",
          opts: ["Primesc bani de la rezervație, în fiecare an", "Pescuiesc în ea o zi pe săptămână", "Peștii ies din ea și ajung unde se pescuiește"],
          ans: 2,
          dovada: "Cercetătorii au găsit semne că tonii ies din ea, spre locurile unde se pescuiește.",
          sursa: "https://repository.library.noaa.gov/view/noaa/54071"
        },
        {
          text: "România are mai multe locuri protejate în mare. Comisia Europeană numără 8 situri Natura 2000 pentru habitate și unul pentru păsări. Cea mai mare arie protejată marină e partea de mare a Deltei Dunării.",
          q: "Care e cea mai mare arie protejată marină a României?",
          opts: ["Zona Vama Veche, din sudul litoralului", "Golful din jurul Constanței", "Partea de mare a Deltei Dunării"],
          ans: 2,
          dovada: "Cea mai mare arie protejată marină e partea de mare a Deltei Dunării.",
          vizual: { tip: "numar", n: 8, emoji: "🛟" },
          sursa: "https://maritime-spatial-planning.ec.europa.eu/practices/conservation-and-protection-black-sea-through-new-mpas"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Meroul negru",
          adancime: 30,
          fapt: "Meroul negru, un pește mare de recif, s-a înmulțit și a crescut mai mare în rezervația Tortugas din Florida, după ce pescuitul a fost oprit.",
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
        pasi: ["Alege un animal sau o plantă din casă ori de la fereastră.", "Privește-l 3 minute, fără să-l atingi.", "Scrie 3 lucruri despre el și desenează-l."],
        ceObservi: "Un biolog marin studiază viața din mare. Tu ai studiat acum o mică parte din natura de lângă tine: ai privit atent, ai notat și ai desenat.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Biolog marin sau altă meserie din explorarea oceanului?", "cutii": ["Biologul marin", "Altă meserie"], "elemente": [{"emoji": "🐙", "nume": "Studiază animalele din adâncuri", "cutie": 0}, {"emoji": "🗣️", "nume": "Vorbește cu cei care hotărăsc regulile pentru mare", "cutie": 0}, {"emoji": "🗺️", "nume": "Face hărți ale fundului", "cutie": 1}, {"emoji": "💻", "nume": "Scrie programe de calculator", "cutie": 1}, {"emoji": "🚢", "nume": "Conduce nava", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben a ieșit la suprafață, lângă o barcă de cercetare. Cât crezi că știu oamenii despre ce trăiește în adâncurile oceanului?",
        opts: ["Aproape tot, pentru că au explorat tot fundul", "Încă foarte puțin, sunt multe de aflat", "Tot ce trăiește sub 1.000 de metri, dar nimic mai sus"],
        ans: 1,
        explic: "Încă foarte puțin. Biologa Diva Amon spune că nu putem ocroti ce nu cunoaștem."
      },
      bucati: [
        {
          text: "Un biolog marin studiază viața din mare. Unii studiază un singur fel de animal sau de plantă. Alții studiază un loc întreg. La Constanța, institutul „Grigore Antipa” face asta de peste 50 de ani.",
          q: "Ce poate studia un biolog marin?",
          opts: ["Animalele mari, ca balenele și rechinii", "Peștii pe care îi prind pescarii", "Un singur fel de animal sau un loc întreg"],
          ans: 2,
          dovada: "Unii studiază un singur fel de animal sau de plantă.",
          vizual: { tip: "imagine", emoji: "🔬🌊", text: "un fel de animal sau un loc întreg" },
          sursa: "https://purdue.edu/science/careers/what_can_i_do_with_a_major/Career%20Pages/marine-biologist.html https://www.nimrd.ro/"
        },
        {
          text: "Diva Amon e biolog marin. Ea studiază animalele din adâncuri și cum le schimbă oamenii locurile în care trăiesc. Cea mai adâncă scufundare a ei a fost la vreo 2.600 de metri.",
          q: "Ce studiază Diva Amon?",
          opts: ["Planctonul din apa de lângă suprafață", "Animalele din adâncurile oceanului", "Peștii din Marea Neagră"],
          ans: 1,
          dovada: "Ea studiază animalele din adâncuri",
          vizual: { tip: "adancime", metri: 2600 },
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        },
        {
          text: "Munca Divei are trei părți: cercetare, reguli și povești. Ea face cercetare în expediții. Vorbește cu cei care hotărăsc regulile pentru mare. Povestește oamenilor ce a aflat.",
          q: "Ce face un biolog ca Diva, pe lângă cercetare?",
          opts: ["Crește animale din adâncuri în acvarii", "Construiește submarinele", "Vorbește cu cei care hotărăsc regulile"],
          ans: 2,
          dovada: "Vorbește cu cei care hotărăsc regulile pentru mare.",
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        },
        {
          text: "NOAA numără 12 feluri de meserii în explorarea oceanului. Unii fac hărți ale fundului, alții sunt chimiști sau scriu programe de calculator. Alții conduc nava, desenează sau predau.",
          q: "Cine mai lucrează în explorarea oceanului, pe lângă biologi?",
          opts: ["Scafandrii care coboară în adâncuri", "Cei care fac hărți sau scriu programe", "Pescarii care ies cu bărcile"],
          ans: 1,
          dovada: "Alții conduc nava, desenează sau predau.",
          vizual: { tip: "numar", n: 12, emoji: "🧭" },
          sursa: "https://oceanexplorer.noaa.gov/explainers/careers/"
        }
      ],
      foto: []
    },
    {
      id: "z6-08",
      titlu: "Trebuie să locuiești lângă mare?",
      emoji: "🎓",
      adancime: 0,
      incearca: {
        emoji: "📓",
        titlu: "Întrebările unui explorator",
        aiNevoie: ["o foaie", "un creion"],
        pasi: ["Scrie sus pe foaie: Întrebările mele despre mare.", "Scrie 3 întrebări la care nu știi răspunsul.", "Alege una și desenează cum crezi tu că e răspunsul."],
        ceObservi: "Ai început ca un explorator: curioasă să afli despre natură. NOAA spune că a rămâne curios e un început bun. Păstrează foaia și vezi peste un an cât ai aflat.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Drumul spre meseria de biolog marin. Pune pașii în ordine.", "elemente": [{"emoji": "📚", "nume": "Înveți bine la școală și ești curioasă"}, {"emoji": "🎓", "nume": "Faci o facultate de biologie sau despre mare"}, {"emoji": "🔬", "nume": "Mai înveți câțiva ani, ca să faci cercetare"}], "bravo": "Gata. Ai urmat drumul până la cercetător."},
      ceCrezi: {
        q: "Submarinul tău galben a ajuns în port. Biologa Diva Amon a crescut lângă mare, în Trinidad și Tobago. Ce crezi că făcea ea când era de vârsta ta?",
        opts: ["Citea cărți despre submarine în bibliotecă", "Stătea mult la plajă și înota cu mască", "Ajuta oamenii de știință de pe o navă"],
        ans: 1,
        explic: "Stătea mult la plajă, înota cu mască și ieșea cu barca."
      },
      bucati: [
        {
          text: "Poți începe de oriunde. NOAA spune că un început bun e să înveți bine și să fii curioasă. Natura e și lângă casa ta, nu doar la mare.",
          q: "Ce spune NOAA că e un început bun?",
          opts: ["Să locuiești chiar lângă ocean", "Să înveți pe de rost numele tuturor peștilor", "Să înveți bine și să fii curioasă"],
          ans: 2,
          dovada: "un început bun e să înveți bine și să fii curioasă",
          sursa: "https://oceanexplorer.noaa.gov/explainers/careers/"
        },
        {
          text: "Diva Amon a crescut în Trinidad și Tobago. Când era mică, stătea mult pe plajă, înota cu mască și ieșea cu barca. Se uita la apa întunecată și își dorea să vadă ce trăiește în adânc.",
          q: "Ce își dorea Diva când se uita la mare?",
          opts: ["Să prindă cel mai mare pește din mare", "Să vadă ce trăiește în adâncuri", "Să construiască o barcă mare"],
          ans: 1,
          dovada: "își dorea să vadă ce trăiește în adânc",
          vizual: { tip: "imagine", emoji: "🏖️🤿", text: "o fetiță care își dorea să vadă ce e în adânc" },
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        },
        {
          text: "Mulți încep cu o facultate: de biologie, de chimie sau despre pământ și mare. Cei care vor să facă cercetare mai învață încă câțiva ani după facultate.",
          q: "Ce poți alege la facultate ca să ajungi biolog marin?",
          opts: ["Jurnalism, drept sau economie", "Biologie, chimie sau științele mării", "Medicină, arhitectură sau istorie"],
          ans: 1,
          dovada: "Mulți încep cu o facultate: de biologie, de chimie sau despre pământ și mare.",
          vizual: { tip: "lant", pasi: [{ emoji: "🎓", nume: "facultate" }, { emoji: "📚", nume: "încă câțiva ani de studiu" }, { emoji: "🔬", nume: "cercetare" }] },
          sursa: "https://purdue.edu/science/careers/what_can_i_do_with_a_major/Career%20Pages/marine-biologist.html"
        },
        {
          text: "Diva a aflat cât de important e adâncul oceanului. Nu a mai vrut doar să descopere adâncul, ci și să-l apere.",
          q: "Ce și-a dorit Diva, după ce a aflat cât de important e adâncul?",
          opts: ["Să se oprească din scufundări pentru totdeauna", "Să se mute într-un oraș departe de mare", "Să ocrotească adâncul, nu doar să-l vadă"],
          ans: 2,
          dovada: "Nu a mai vrut doar să descopere adâncul, ci și să-l apere.",
          sursa: "https://www.nationalgeographic.com/impact/article/diva-amon"
        }
      ],
      foto: []
    },
    {
      id: "z6-09",
      titlu: "Mici obiceiuri pentru mare",
      emoji: "🙋",
      adancime: 0,
      incearca: {
        emoji: "📝",
        titlu: "Ce folosesc eu o singură dată azi",
        aiNevoie: ["o foaie", "un creion"],
        pasi: ["Scrie sus pe foaie: Ce folosesc o singură dată azi.", "Fă o liniuță pentru fiecare lucru folosit o singură dată, de exemplu un pahar de plastic.", "Seara, numără liniuțele și scrie numărul cu cifre mari pe foaie."],
        ceObservi: "Elevii din lecție fac la fel, dar timp de o săptămână. Numărul îi ajută să vadă ce folosesc o singură dată.",
        cuAdult: false
      },
      joc: {"tip": "sortare", "cerinta": "Singură sau cu clasa?", "cutii": ["Pot face singură", "Fac împreună cu clasa"], "elemente": [{"emoji": "🍴", "nume": "Să spun „nu, mulțumesc” tacâmurilor de plastic", "cutie": 0}, {"emoji": "🚰", "nume": "Să folosesc mereu aceeași sticlă pentru apă", "cutie": 0}, {"emoji": "🍱", "nume": "Să folosesc mereu aceeași cutie pentru mâncare", "cutie": 0}, {"emoji": "🗒️", "nume": "Să notăm o săptămână tot ce aruncă clasa", "cutie": 1}, {"emoji": "🗣️", "nume": "Să-i îndemn pe colegi să spună „nu, mulțumesc”", "cutie": 1}]},
      ceCrezi: {
        q: "Submarinul tău galben a ieșit pe plajă. Cine crezi că poate ajuta marea?",
        opts: ["Oamenii mari, care lucrează pe bărci de cercetare", "Și copiii, cu mici obiceiuri de acasă și de la școală", "Cei care locuiesc chiar lângă mare"],
        ans: 1,
        explic: "Și copiii. Cei de la NOAA dau idei chiar pentru elevi."
      },
      bucati: [
        {
          text: "NOAA, agenția americană a oceanelor, are patru idei pentru acasă: refuză, refolosește, redu, reciclează. Să refuzi înseamnă să spui „nu, mulțumesc” la lucrurile folosite o singură dată. Un exemplu sunt tacâmurile de plastic de la mâncarea la pachet.",
          q: "Ce înseamnă să refuzi, după ideile NOAA?",
          opts: ["Să nu mai folosești niciun lucru de plastic", "Să spui „nu, mulțumesc” la ce folosești o singură dată", "Să strângi tot plasticul de pe plajă"],
          ans: 1,
          dovada: "Să refuzi înseamnă să spui „nu, mulțumesc” la lucrurile folosite o singură dată.",
          vizual: { tip: "numar", n: 4, emoji: "♻️" },
          sursa: "https://marinedebris.noaa.gov/how-help/home"
        },
        {
          text: "Să refolosești înseamnă să folosești același lucru iar și iar. De exemplu: aceeași sticlă pentru apă, aceeași pungă de cumpărături, aceeași cutie pentru mâncare. NOAA spune că de aici e ușor să începi.",
          q: "Cu ce e ușor să începi, spun cei de la NOAA?",
          opts: ["O sticlă de apă mai mare, ca să bei mai rar", "O pungă de hârtie nouă la fiecare cumpărătură", "O sticlă de apă folosită iar și iar"],
          ans: 2,
          dovada: "NOAA spune că de aici e ușor să începi.",
          vizual: { tip: "imagine", emoji: "🚰🛍️", text: "aceeași sticlă, aceeași pungă, aceeași cutie" },
          sursa: "https://marinedebris.noaa.gov/how-help/home"
        },
        {
          text: "La școală, elevii pot nota o săptămână tot ce aruncă clasa. Apoi numără tot ce au notat și caută idei ca să arunce mai puțin. Alții își îndeamnă colegii să spună „nu, mulțumesc” lucrurilor folosite o singură dată.",
          q: "Cum află elevii cât gunoi aruncă clasa?",
          opts: ["Notează o săptămână tot ce aruncă", "Cântăresc fiecare pungă de gunoi pe zi", "Strâng gunoiul din tot orașul"],
          ans: 0,
          dovada: "elevii pot nota o săptămână tot ce aruncă clasa",
          sursa: "https://marinedebris.noaa.gov/how-help/school"
        },
        {
          text: "Marine Debris Tracker e o aplicație în engleză. Cu ea notezi gunoiul găsit, la plajă sau pe terenul de joacă. O folosești pe telefon, doar cu un adult lângă tine.",
          q: "Unde poți nota gunoiul găsit, cu aplicația Marine Debris Tracker?",
          opts: ["Pe o barcă de cercetare, în larg", "La plajă sau pe terenul de joacă", "Într-un oraș de lângă mare"],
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
        aiNevoie: ["o foaie obișnuită", "creioane colorate"],
        pasi: ["Ține foaia în picioare. Trage 4 linii peste ea, ca să iasă 5 etaje.", "Scrie la fiecare etaj, de sus în jos: luminată, amurgului, întunecată, câmpia adâncă, gropile.", "Desenează în fiecare etaj un animal pe care îl știi."],
        ceObservi: "Ai făcut harta coborârii. Zona luminată ține până la 200 de metri, iar sub 1.000 de metri nu mai ajunge lumina soarelui.",
        cuAdult: false
      },
      joc: {"tip": "ordine", "cerinta": "Pune în ordine, de sus în jos, ce ai întâlnit în coborâre.", "elemente": [{"emoji": "🐬", "nume": "Delfinul, lângă suprafață"}, {"emoji": "🐋", "nume": "Cașalotul, în zona amurgului"}, {"emoji": "🪱", "nume": "Viermele Osedax, în zona întunecată"}, {"emoji": "🕳️", "nume": "Groapa Marianelor, în locul cel mai adânc"}], "bravo": "Gata. Ai refăcut coborârea, de la delfin până în cea mai adâncă groapă."},
      ceCrezi: {
        q: "Submarinul tău galben a urcat înapoi până sus. Cam câți kilometri ai coborât în cea mai adâncă groapă din ocean?",
        opts: ["Cam 1 kilometru", "Cam 5 kilometri", "Cam 11 kilometri"],
        ans: 2,
        explic: "Cam 11 kilometri. Cea mai adâncă groapă din ocean are aproape 11.000 de metri."
      },
      bucati: [
        {
          text: "Ai trecut prin toate etajele oceanului. Lângă suprafață ai întâlnit delfini. Zona luminată ține până la 200 de metri. Zona amurgului ține de la 200 la 1.000 de metri. Sub ea nu mai ajunge lumina soarelui.",
          q: "Care zonă vine imediat sub zona luminată?",
          opts: ["Zona întunecată", "Zona amurgului", "Câmpia adâncă"],
          ans: 1,
          dovada: "Zona amurgului ține de la 200 la 1.000 de metri.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Zona întunecată ține de la 1.000 la 4.000 de metri. Singura lumină de acolo vine de la animalele care își fac singure lumină. Pe urmă vine câmpia adâncă, până la 6.000 de metri. Mai jos sunt gropile.",
          q: "De unde vine singura lumină din zona întunecată?",
          opts: ["De la soare, o lumină foarte slabă", "De la animalele care își fac singure lumină", "De la vulcanii de pe fund"],
          ans: 1,
          dovada: "Singura lumină de acolo vine de la animalele care își fac singure lumină.",
          vizual: { tip: "adancime", metri: 4000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Cașalotul se scufundă des până pe la 600 de metri. Osedax a fost găsit la aproape 2.900 de metri, pe oasele unei balene moarte. Nu are gură. Își bagă rădăcini în oase.",
          q: "Cum își ia hrana viermele Osedax, care nu are gură?",
          opts: ["Prinde pești mici cu rădăcinile", "Își bagă rădăcini în oasele unei balene moarte", "Suge apa cu burta, ca un burete"],
          ans: 1,
          dovada: "Își bagă rădăcini în oase.",
          vizual: { tip: "adancime", metri: 2900 },
          sursa: "https://www.mbari.org/whale-carcass-yields-bone-devouring-worms/ https://www.fisheries.noaa.gov/species/sperm-whale"
        },
        {
          text: "Cea mai adâncă groapă e Groapa Marianelor, adâncă de aproape 11.000 de metri. Muntele Everest ar încăpea în ea cu totul. La întoarcere ai trecut prin Marea Neagră, unde animalele trăiesc sus, în apa cu oxigen.",
          q: "Unde trăiesc animalele din Marea Neagră, față de apa fără oxigen?",
          opts: ["Sub ea, pe fundul întunecat al mării", "Deasupra ei, în apa cu oxigen", "Peste tot, la orice adâncime"],
          ans: 1,
          dovada: "unde animalele trăiesc sus, în apa cu oxigen",
          vizual: { tip: "adancime", metri: 10994 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://www.reflexions.uliege.be/cms/c_423483/en/the-black-sea-has-lost-more-than-a-third-of-its-habitable-volume"
        }
      ],
      foto: []
    }
  ]
});
