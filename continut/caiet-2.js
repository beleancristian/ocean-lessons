// Caietul 2. Zona amurgului (200 - 1.000 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
// Firul poveștii: ea coboară cu un submarin mic, cu far. Fiecare lecție începe cu un rând de scufundare, în ceCrezi.q.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z2",
  nume: "Zona amurgului",
  de: 200, pana: 1000,
  lectii: [
    {
      id: "z2-01",
      titlu: "Cum se stinge lumina pe drumul în jos",
      emoji: "🌆",
      incearca: {
        emoji: "🏢",
        titlu: "Cât înseamnă 200 de metri în jos",
        aiNevoie: ["o fereastră sau o terasă cu vedere afară"],
        pasi: ["Uită-te afară la cel mai înalt bloc pe care îl vezi.", "Numără câte etaje are. Fiecare etaj are cam 3 metri.", "Socotește de câte ori ar încăpea blocul într-unul de 70 de etaje."],
        ceObservi: "Zona amurgului începe la 200 de metri, cam cât un bloc de 70 de etaje. De acolo în jos ajunge foarte puțină lumină.",
        cuAdult: false
      },
      adancime: 200,
      joc: {"tip": "sortare", "cerinta": "Lumina mai ajunge sau nu mai ajunge jos?", "cutii": ["Ajunge", "Nu mai ajunge"], "elemente": [{"emoji": "🔵", "nume": "Lumina albastră, în zona amurgului", "cutie": 0}, {"emoji": "🔴", "nume": "Lumina roșie, la 100 de metri", "cutie": 1}, {"emoji": "🌑", "nume": "Lumina soarelui, sub 1.000 de metri", "cutie": 1}, {"emoji": "🌆", "nume": "Puțină lumină, în zona amurgului", "cutie": 0}], "bravo": "Gata. Roșul se stinge primul, iar albastrul coboară cel mai departe."},
      ceCrezi: {
        q: "Am pornit submarinul și coborâm. La 40 de metri stingem farul. Ce culori ai vedea pe geam?",
        opts: ["Doar nuanțe de albastru", "Toate culorile, dar mai întunecate", "Doar roșu și portocaliu"],
        ans: 0,
        explic: "Doar nuanțe de albastru. Apa a oprit deja aproape toată lumina roșie."
      },
      bucati: [
        {
          text: "Am trecut de 200 de metri, cam cât un bloc de 70 de etaje. De aici până la 1.000 de metri e zona amurgului. Ajunge foarte puțină lumină. Mai jos e întuneric tot timpul.",
          q: "Ce se întâmplă cu lumina în zona amurgului?",
          opts: ["Ajunge foarte puțină", "Ajunge cât la suprafață", "Nu ajunge deloc"],
          ans: 0,
          dovada: "Ajunge foarte puțină lumină.",
          vizual: { tip: "adancime", metri: 200 },
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Lumina soarelui are mai multe culori. Apa le oprește una câte una, iar roșul dispare primul. La 20 de metri, un pește roșu arată aproape negru. La 100 de metri, lumina roșie nu mai ajunge deloc. Albastrul coboară cel mai adânc.",
          q: "Ce se întâmplă cu lumina roșie pe drumul în jos?",
          opts: ["Dispare prima dintre culori", "Dispare ultima dintre culori", "Rămâne la fel pe tot drumul"],
          ans: 0,
          dovada: "iar roșul dispare primul.",
          vizual: { tip: "adancime", metri: 100 },
          sursa: "https://manoa.hawaii.edu/exploringourfluidearth/physical/ocean-depths/light-ocean https://oceanexplorer.noaa.gov/facts/red-color.html"
        },
        {
          text: "Un animal roșu trimite înapoi spre ochii tăi lumina roșie, ca o oglindă. De aceea îl vezi roșu. Jos nu mai e lumină roșie. Animalul nu are ce să trimită înapoi și pare negru.",
          q: "De ce pare negru un animal roșu din zona amurgului?",
          opts: ["Nu are lumină roșie de trimis înapoi", "Apa îi face pielea neagră", "Își schimbă singur culoarea, să se ascundă"],
          ans: 0,
          dovada: "Animalul nu are ce să trimită înapoi și pare negru.",
          vizual: { tip: "imagine", emoji: "🦀⬛", text: "roșu fără lumină roșie pare negru" },
          sursa: "https://oceanexplorer.noaa.gov/facts/red-color.html"
        },
        {
          text: "Multe animale din zona amurgului sunt roșii. Un crab roșu pare negru și se pierde în întuneric. Așa e greu de văzut, și pentru vânători, și pentru hrana lui.",
          q: "De ce le ajută roșul pe animalele din zona amurgului?",
          opts: ["Se ascund bine în întuneric", "Strălucesc roșu și atrag hrana", "Se văd mai bine între ele"],
          ans: 0,
          dovada: "se pierde în întuneric",
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone https://oceanexplorer.noaa.gov/facts/red-color.html"
        }
      ],
      foto: [
        {
          emoji: "🦀",
          nume: "Crab roșu",
          adancime: 400,
          fapt: "Crabul roșu pare negru în zona amurgului, pentru că acolo nu mai ajunge lumină roșie.",
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        }
      ]
    },
    {
      id: "z2-02",
      titlu: "Cum vezi când aproape nu e lumină",
      emoji: "👁️",
      incearca: {
        emoji: "🍽️",
        titlu: "Ochiul cât o farfurie",
        aiNevoie: ["o farfurie", "o riglă", "o oglindă"],
        pasi: ["Pune o farfurie pe masă și măsoară-i lățimea cu rigla.", "Farfuria are cam 25 de centimetri, cât ochiul unui calmar uriaș.", "Uită-te în oglindă la ochiul tău: e cam cât o cireașă."],
        ceObservi: "Ochiul tău are cam 2 centimetri. Ochiul calmarului uriaș e cât o farfurie. Ochii mari văd bine în lumina slabă din zona amurgului.",
        cuAdult: false
      },
      adancime: 400,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre ochii din zona amurgului?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "👁️", "nume": "Ochii mari văd bine în lumina slabă", "cutie": 0}, {"emoji": "🔍", "nume": "Lentila peștelui ochi-verde adună lumina", "cutie": 0}, {"emoji": "🐟", "nume": "Peștele cu cap transparent își rotește ochii", "cutie": 0}, {"emoji": "🍒", "nume": "Ochiul calmarului uriaș e cât o cireașă", "cutie": 1}, {"emoji": "🧱", "nume": "Peștele cu cap transparent are capul din piele groasă", "cutie": 1}]},
      ceCrezi: {
        q: "Am coborât la 300 de metri. Din lumina de sus a rămas foarte puțin. Ce altă lumină ar putea vedea un pește de aici?",
        opts: ["Lumina făcută de alte animale", "Lumina lunii, prin apă", "Lumina de la fundul oceanului"],
        ans: 0,
        explic: "Lumina făcută de alte animale. Unele animale din adânc își fac singure lumină."
      },
      bucati: [
        {
          text: "Aici ajunge puțină lumină. Mulți pești de aici au ochi mari față de corpul lor. Ochii mari văd bine în lumina slabă.",
          q: "Ce avantaj au ochii mari în zona amurgului?",
          opts: ["Văd bine în lumina slabă", "Văd bine în lumina tare", "Fac peștele mai ușor de văzut"],
          ans: 0,
          dovada: "Ochii mari văd bine în lumina slabă.",
          vizual: { tip: "imagine", emoji: "🐟👀", text: "ochi mari, pentru puțină lumină" },
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        },
        {
          text: "Ochii peștelui ochi-verde au o lentilă mare, ca sticla unei lupe. Ea adună puțina lumină care ajunge jos. În lumină albastră, ochii lui chiar strălucesc.",
          q: "Ce face lentila mare din ochiul peștelui ochi-verde?",
          opts: ["Adună puțina lumină", "Îl ferește de lumina prea tare", "Îl ajută să vadă foarte departe"],
          ans: 0,
          dovada: "Ea adună puțina lumină care ajunge jos.",
          vizual: { tip: "imagine", emoji: "🔍👁️", text: "lentila adună lumina, ca o lupă" },
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        },
        {
          text: "Peștele cu cap transparent are ochii ca două tuburi, în capul lui ca de sticlă. Ei se rotesc: întâi privesc în sus, apoi înainte. Unele animale din adânc își fac singure lumină. Lentilele verzi îl ajută, cred cercetătorii, să o deosebească de soare.",
          q: "Ce poate face peștele cu cap transparent cu ochii?",
          opts: ["Îi rotește, ca să urmărească hrana", "Îi ține mereu îndreptați în sus", "Îi ascunde în piele când se sperie"],
          ans: 0,
          dovada: "Ei se rotesc: întâi privesc în sus, apoi înainte.",
          sursa: "https://www.mbari.org/animal/barreleye-fish"
        },
        {
          text: "Un ochi de calmar uriaș are cam 25 de centimetri, cât o farfurie. Ochiul tău are cam 2 centimetri, cât o cireașă. Calmarul uriaș vede bine în lumina slabă din adânc.",
          q: "Cam cât de mare e ochiul unui calmar uriaș?",
          opts: ["Cam 7 centimetri, cât o minge de tenis", "Cam 25 de centimetri, cât o farfurie", "Cam 60 de centimetri, cât o roată de bicicletă"],
          ans: 1,
          dovada: "Un ochi de calmar uriaș are cam 25 de centimetri, cât o farfurie.",
          vizual: { tip: "marime", emoji: "👁️", metri: 0.25, nume: "ochiul calmarului uriaș" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/giant-squid https://pmc.ncbi.nlm.nih.gov/articles/PMC4238270/"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Ochi-verde",
          adancime: 400,
          fapt: "Peștele ochi-verde are lentile mari în ochi, care adună puțina lumină. În lumină albastră, ochii lui strălucesc.",
          sursa: "https://www.fisheries.noaa.gov/science-blog/critters-twilight-zone"
        },
        {
          emoji: "🪟",
          nume: "Peștele cu cap transparent",
          adancime: 600,
          fapt: "Peștele cu cap transparent are ochii ca două tuburi, în capul lui ca de sticlă. Ochii se rotesc, întâi în sus, apoi înainte.",
          sursa: "https://www.mbari.org/animal/barreleye-fish"
        },
        {
          emoji: "🦑",
          nume: "Calmar uriaș",
          adancime: 700,
          fapt: "Calmarul uriaș are ochi cam de 25 de centimetri, cât o farfurie. Unul a fost filmat viu în adânc, cam la 700 de metri.",
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/giant-squid https://www.scientificamerican.com/article/live-giant-squid-filmed-in-deep-ocean/"
        }
      ]
    },
    {
      id: "z2-03",
      titlu: "Cât de tare apasă oceanul pe tine",
      emoji: "🧱",
      incearca: {
        emoji: "📚",
        titlu: "Cărți pe palmă",
        aiNevoie: ["3 cărți subțiri"],
        pasi: ["Așază-te la masă și întinde o palmă.", "Pune pe palmă o carte, apoi încă una, apoi încă una.", "Simte cum apasă tot mai mult pe mână."],
        ceObservi: "Cu fiecare carte apasă mai mult. Sub apă e la fel: la fiecare 10 metri apasă încă o atmosferă.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "sortare", "cerinta": "Se strânge sau nu se strânge sub apăsarea apei?", "cutii": ["Se strânge", "Nu se strânge"], "elemente": [{"emoji": "🥤", "nume": "Un pahar de polistiren, plin de aer", "cutie": 0}, {"emoji": "🫁", "nume": "Plămânii noștri, plini de aer", "cutie": 0}, {"emoji": "🐟", "nume": "Un pește din adânc, făcut mai ales din apă", "cutie": 1}, {"emoji": "💧", "nume": "Apa", "cutie": 1}], "bravo": "Gata. Lucrurile cu goluri de aer se strâng, iar apa nu se lasă strivită."},
      ceCrezi: {
        q: "Am trecut de 500 de metri. Lăsăm afară, în apă, un pahar de polistiren, plin cu aer. Ce crezi că se întâmplă cu el?",
        opts: ["Se strânge și se face mic", "Plutește la fel ca sus", "Crapă în bucăți mici"],
        ans: 0,
        explic: "Se strânge și se face mic. Apa scoate aerul din el și îl strânge."
      },
      bucati: [
        {
          text: "Aerul de deasupra ta apasă pe tine tot timpul. E toată coloana de aer de deasupra ta, până sus la cer. Apăsarea asta se numește o atmosferă. Nu o simți, pentru că ești obișnuită cu ea.",
          q: "Ce se numește o atmosferă?",
          opts: ["Cât apasă tot aerul de deasupra ta", "Cât de cald e aerul de afară", "Cât de adâncă e apa într-un loc"],
          ans: 0,
          dovada: "Apăsarea asta se numește o atmosferă.",
          vizual: { tip: "imagine", emoji: "🌬️🧒", text: "aerul de deasupra ta apasă pe tine" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-pressure-different-in-the-ocean/"
        },
        {
          text: "Și apa apasă, pentru că e grea. La fiecare 10 metri în jos apasă încă o atmosferă. La 10 metri sunt 2 atmosfere: una de la aer și una de la apă.",
          q: "Câte atmosfere apasă pe tine la 10 metri sub apă?",
          opts: ["Două, aerul plus apa", "Una, ca la suprafață", "Zece, câte una pe metru"],
          ans: 0,
          dovada: "La fiecare 10 metri în jos apasă încă o atmosferă.",
          vizual: { tip: "adancime", metri: 10 },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-pressure-different-in-the-ocean/ https://oceanexplorer.noaa.gov/facts/animal-pressure.html"
        },
        {
          text: "La 100 de metri sunt 11 atmosfere: una de la aer, zece de la apă. La 1.000 de metri sunt 101. Apasă de aproape 10 ori mai mult.",
          q: "Cum e apăsarea la 1.000 de metri față de cea de la 100 de metri?",
          opts: ["De aproape 10 ori mai mare", "De 2 ori mai mare", "Cam la fel"],
          ans: 0,
          dovada: "La 1.000 de metri sunt 101.",
          vizual: { tip: "cantar", stanga: { emoji: "🐟", nume: "atmosfere la 100 de metri", cat: 11 }, dreapta: { emoji: "🦑", nume: "atmosfere la 1.000 de metri", cat: 101 }, text: "la 1.000 de metri apasă de aproape 10 ori mai mult decât la 100" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/why-is-pressure-different-in-the-ocean/"
        },
        {
          text: "Animalele din adânc sunt făcute mai ales din apă, iar apa nu se lasă strivită. Ele nu au goluri cu aer, ca plămânii noștri. Un pahar de polistiren, plin de aer, se strânge și se face mic.",
          q: "De ce nu le strivește apăsarea pe animalele din adânc?",
          opts: ["Sunt făcute mai ales din apă și nu au goluri cu aer", "Au o carapace foarte groasă", "Stau mereu lipite de fundul mării"],
          ans: 0,
          dovada: "Animalele din adânc sunt făcute mai ales din apă",
          vizual: { tip: "imagine", emoji: "🐟💧", text: "un corp făcut mai ales din apă nu se strivește" },
          sursa: "https://oceanexplorer.noaa.gov/facts/animal-pressure.html https://sites.rutgers.edu/pufins-at-sea/styrofoam-and-pressure-shrunkencupoff/"
        }
      ],
      foto: []
    },
    {
      id: "z2-04",
      titlu: "Cea mai mare călătorie din lume",
      emoji: "🌙",
      incearca: {
        emoji: "📖",
        titlu: "Cartea care devine umbră",
        aiNevoie: ["o carte", "o fereastră luminoasă"],
        pasi: ["Ține o carte în fața unei ferestre luminoase. Nu te uita la soare.", "Stai în cameră și uită-te la ea, cu lumina în spatele cărții.", "Mută cartea lângă un perete luminat și vezi diferența."],
        ceObservi: "În fața luminii, cartea arată doar ca o umbră întunecată. Așa văd vânătorii din adânc animalele, de jos, în fața luminii slabe de sus.",
        cuAdult: false
      },
      adancime: 450,
      joc: {"tip": "ordine", "cerinta": "O zi din viața unui animal din zona amurgului. Începe de dimineață, când răsare soarele.", "elemente": [{"emoji": "🌅", "nume": "Dimineața coboară în zona amurgului"}, {"emoji": "🌆", "nume": "Ziua stă jos, în zona amurgului"}, {"emoji": "🌇", "nume": "Seara urcă spre suprafață"}, {"emoji": "🌙", "nume": "Noaptea mănâncă aproape de suprafață"}], "bravo": "Gata. Ai făcut drumul pe care îl fac animalele în fiecare zi."},
      ceCrezi: {
        q: "Am trecut de 600 de metri. Când se face seară, animalele mici urcă spre suprafață. Ce crezi că fac peștii vânători, ca peștele-sabie?",
        opts: ["Urcă după ele", "Rămân jos și dorm", "Se ascund pe fundul mării"],
        ans: 0,
        explic: "Urcă după ele. Peștele-sabie face drumul ăsta în fiecare zi, ca un ceas."
      },
      bucati: [
        {
          text: "Ziua, multe animale stau jos, în zona amurgului. Când apune soarele, ele urcă spre suprafață să mănânce. Când răsare soarele, coboară din nou.",
          q: "Când coboară animalele înapoi în zona amurgului?",
          opts: ["Când răsare soarele", "Când apune soarele", "La prânz, când soarele e sus"],
          ans: 0,
          dovada: "Când răsare soarele, coboară din nou.",
          vizual: { tip: "imagine", emoji: "🌅⬇️🐟", text: "dimineața coboară înapoi" },
          sursa: "https://twilightzone.whoi.edu/explore-the-otz/migration"
        },
        {
          text: "Unele animale urcă și coboară cam 1.000 de metri pe zi. Asta e cam cât trei Turnuri Eiffel puse unul peste altul. E cea mai mare călătorie făcută de animale din lume. Peștele-sabie urcă și el, după hrană.",
          q: "Cam cât urcă și coboară unele animale într-o zi?",
          opts: ["Cam 1.000 de metri", "Cam 100 de metri", "Cam 300 de metri"],
          ans: 0,
          dovada: "Unele animale urcă și coboară cam 1.000 de metri pe zi.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://oceanexplorer.noaa.gov/facts/animal-pressure.html https://twilightzone.whoi.edu/explore-the-otz/migration https://www.whoi.edu/press-room/news-release/new-study-sheds-light-on-why-some-animals-dive-to-the-dark-deep-sea"
        },
        {
          text: "Oamenii de știință nu știu sigur de ce fac asta. Cred că așa scapă de vânători, care caută prada după umbra ei. Se poate și să mănânce noaptea în apă mai caldă. Ziua se odihnesc în apă mai rece.",
          q: "Ce cred oamenii de știință că ar putea fi motivul drumului?",
          opts: ["Să scape de vânători", "Să fugă de valurile de sus", "Să caute apă mai puțin sărată"],
          ans: 0,
          dovada: "Cred că așa scapă de vânători",
          sursa: "https://twilightzone.whoi.edu/explore-the-otz/migration"
        },
        {
          text: "Sonarul unei nave măsoară adâncimea cu sunete. În 1942, a arătat un fund al mării fals, la sute de metri. Era un strat gros de animale, care urca și cobora zilnic.",
          q: "Ce era, de fapt, „fundul mării” arătat de sonar?",
          opts: ["Un strat gros de animale", "Un munte ascuns sub apă", "Un nor de nisip ridicat de curenți"],
          ans: 0,
          dovada: "Era un strat gros de animale, care urca și cobora zilnic.",
          vizual: { tip: "imagine", emoji: "📡🐟", text: "sonarul a „văzut” un fund fals: erau animale" },
          sursa: "https://twilightzone.whoi.edu/the-mysterious-false-bottom-of-the-twilight-zone/ https://oceanexplorer.noaa.gov/facts/dsl.html"
        }
      ],
      foto: [
        {
          emoji: "🐟",
          nume: "Pește-sabie",
          adancime: 450,
          fapt: "Peștele-sabie urmează drumul zilnic al hranei lui, ca un ceas: urcă noaptea și coboară ziua, de obicei până pe la 450 de metri.",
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
        q: "Am trecut de 700 de metri. Pe lângă geam trec sute de pești mici. Din 10 pești din adâncul oceanului, câți crezi că sunt pești-lanternă?",
        opts: ["Cam 6", "Cam 2", "Cam 9"],
        ans: 0,
        explic: "Cam 6 din 10. Peștii-lanternă sunt printre cei mai des întâlniți pești din adânc."
      },
      bucati: [
        {
          text: "Peștele-lanternă e un pește mic din zona amurgului. Cei mai mulți au sub 15 centimetri. Din 10 pești de adânc, cam 6 sunt pești-lanternă.",
          q: "Cât de mari sunt cei mai mulți pești-lanternă?",
          opts: ["Sub 15 centimetri", "Între 40 și 50 de centimetri", "Cam un metru lungime"],
          ans: 0,
          dovada: "Cei mai mulți au sub 15 centimetri.",
          vizual: { tip: "marime", emoji: "🐟", metri: 0.15, nume: "peștele-lanternă", sub: true },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Pe burta peștelui-lanternă sunt rânduri de luminițe. Fiecare fel de pește-lanternă are alt desen de luminițe. Oamenii de știință cred că așa se recunosc între ei.",
          q: "De ce poate fi diferit desenul de luminițe la fiecare fel de pește-lanternă?",
          opts: ["Ca să se recunoască între ei", "Ca să sperie vânătorii", "Ca să vadă mai bine în jur"],
          ans: 0,
          dovada: "Oamenii de știință cred că așa se recunosc între ei.",
          vizual: { tip: "imagine", emoji: "🐟✨", text: "luminițe pe burtă, un desen pentru fiecare fel" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Luminițele de pe burtă seamănă cu lumina slabă care vine de sus. Un vânător care stă dedesubt nu mai vede umbra peștelui. Așa se ascunde peștele-lanternă.",
          q: "De ce nu-l vede vânătorul de jos pe peștele-lanternă?",
          opts: ["Luminițele seamănă cu lumina de sus", "Peștele e transparent ca un geam curat", "Peștele stă ascuns lipit de fundul mării"],
          ans: 0,
          dovada: "seamănă cu lumina slabă care vine de sus.",
          vizual: { tip: "imagine", emoji: "🔦⬆️", text: "lumina de pe burtă se potrivește cu lumina de sus" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/"
        },
        {
          text: "Noaptea, cei mai mulți pești-lanternă urcă spre suprafață. Ei mănâncă animale foarte mici, ca cele din planctonul din caietul 1. Pe ei îi mănâncă tonii, rechinii, delfinii și pinguinii.",
          q: "Cine mănâncă pești-lanternă?",
          opts: ["Tonii, rechinii și delfinii", "Doar peștii mai mici decât ei", "Doar animalele de pe fundul mării"],
          ans: 0,
          dovada: "Pe ei îi mănâncă tonii, rechinii, delfinii și pinguinii.",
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
      titlu: "Calmarul și trucurile lui de fugă",
      emoji: "🦑",
      incearca: {
        emoji: "🖍️",
        titlu: "Calmarul și pata de cerneală",
        aiNevoie: ["hârtie", "creioane"],
        pasi: ["Desenează un calmar mic în mijlocul foii.", "Desenează în spatele lui o pată neagră, cu forma lui.", "Desenează săgeți care arată încotro fuge calmarul."],
        ceObservi: "Vânătorul se uită la pată, iar calmarul fuge. Unii calmari lasă o pată de cerneală chiar în forma lor.",
        cuAdult: false
      },
      adancime: 600,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre calmar?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "☁️", "nume": "Lasă cerneală când se sperie", "cutie": 0}, {"emoji": "❤️", "nume": "Are trei inimi", "cutie": 0}, {"emoji": "💨", "nume": "Înoată împingând apa afară", "cutie": 0}, {"emoji": "🌑", "nume": "Lasă cerneală doar la lumină, nu și în întuneric", "cutie": 1}, {"emoji": "🧊", "nume": "Stă mereu pe loc, nu înoată", "cutie": 1}]},
      ceCrezi: {
        q: "Am trecut de 800 de metri. Un calmar înoată pe lângă geam. Câte inimi crezi că are?",
        opts: ["Trei", "Una", "Două"],
        ans: 0,
        explic: "Trei, ca la caracatiță. Două trimit sângele la branhii, a treia în tot corpul."
      },
      bucati: [
        {
          text: "Ca și caracatița, calmarul are trei inimi. Două trimit sângele la branhii. A treia îl trimite în tot corpul.",
          q: "Ce face a treia inimă a calmarului?",
          opts: ["Trimite sângele în tot corpul", "Trimite sângele la branhii", "Pompează apa prin pâlnie"],
          ans: 0,
          dovada: "A treia îl trimite în tot corpul.",
          vizual: { tip: "numar", n: 3, emoji: "❤️" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/squid"
        },
        {
          text: "Calmarul înoată ca o rachetă mică. Trage apă înăuntru și o împinge afară, cu putere, printr-o pâlnie. Așa poate fugi repede.",
          q: "Cum înoată repede calmarul?",
          opts: ["Împinge apa afară, cu putere", "Bate din coadă, ca peștii", "Își mișcă brațele ca niște vâsle"],
          ans: 0,
          dovada: "Trage apă înăuntru și o împinge afară, cu putere, printr-o pâlnie.",
          vizual: { tip: "imagine", emoji: "🦑💨", text: "apa împinsă afară îl aruncă înainte" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/squid"
        },
        {
          text: "Când calmarul se sperie, lasă în apă cerneală. Unele pete de cerneală au chiar forma și mărimea calmarului. Vânătorul se uită la pată, iar calmarul fuge.",
          q: "La ce folosește pata de cerneală?",
          opts: ["Vânătorul se uită la ea, nu la calmar", "O folosește ca să prindă hrana", "O folosește ca să înoate mai repede"],
          ans: 0,
          dovada: "Vânătorul se uită la pată, iar calmarul fuge.",
          vizual: { tip: "imagine", emoji: "🦑☁️", text: "pata de cerneală îl încurcă pe vânător" },
          sursa: "https://www.nationalgeographic.com/animals/invertebrates/facts/squid https://ucmp.berkeley.edu/science/profiles/bush_0704.php"
        },
        {
          text: "Și în adânc, în întuneric, calmarii lasă cerneală. O cercetătoare a coborât cu un robot. A văzut asta la multe feluri de calmari. Încă nu știe sigur de ce.",
          q: "Ce nu știu încă oamenii de știință despre calmarii de adânc?",
          opts: ["De ce lasă cerneală în întuneric", "Cum se numesc calmarii ăștia", "Cum înoată prin apă"],
          ans: 0,
          dovada: "Încă nu știe sigur de ce.",
          sursa: "https://ucmp.berkeley.edu/science/profiles/bush_0704.php"
        }
      ],
      foto: []
    },
    {
      id: "z2-07",
      titlu: "Meduza-cască, roșie și luminoasă",
      emoji: "🪼",
      incearca: {
        emoji: "📏",
        titlu: "Cât de lată e meduza-cască",
        aiNevoie: ["două foi de hârtie", "o riglă", "un creion"],
        pasi: ["Pune două foi una lângă alta, pe lung, pe masă.", "Cu rigla, desenează o linie de 35 de centimetri.", "Pune palma ta lângă linie și compară."],
        ceObservi: "Linia ta e cât lățimea celei mai mari meduze-cască. Corpul ei e aproape numai apă, iar luminițele de pe clopot îi avertizează pe pești.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "sortare", "cerinta": "Meduza-cască are sau nu are?", "cutii": ["Are", "Nu are"], "elemente": [{"emoji": "🧠", "nume": "Creier", "cutie": 1}, {"emoji": "👁️", "nume": "Ochi", "cutie": 1}, {"emoji": "❤️", "nume": "Inimă", "cutie": 1}, {"emoji": "✨", "nume": "Luminițe verzi-albăstrui pe clopot", "cutie": 0}, {"emoji": "🕸️", "nume": "O rețea fină de nervi", "cutie": 0}]},
      ceCrezi: {
        q: "Am trecut de 850 de metri. O meduză roșie a mâncat un animal care lucește. Ce crezi că se vede din afară?",
        opts: ["Nimic, roșul ascunde luminița", "Lumina lui, prin corpul meduzei", "Meduza lucește și mai tare"],
        ans: 0,
        explic: "Nimic. Roșul meduzei ascunde luminița hranei din stomacul ei."
      },
      bucati: [
        {
          text: "Meduza-cască nu are creier, nici ochi, nici inimă. Are doar o rețea fină de nervi. Cu ajutorul ei simte lumina.",
          q: "Cu ce simte meduza-cască lumina?",
          opts: ["Cu o rețea fină de nervi", "Cu un creier foarte mic", "Cu doi ochi mici, pe margine"],
          ans: 0,
          dovada: "Are doar o rețea fină de nervi.",
          vizual: { tip: "imagine", emoji: "🪼", text: "fără creier, fără ochi, fără inimă" },
          sursa: "https://oceanservice.noaa.gov/facts/jellyfish.html https://www.whoi.edu/ocean-learning-hub/ocean-facts/helmet-jellyfish"
        },
        {
          text: "O meduză e făcută aproape toată din apă. Din 100 de părți, 95 sunt apă. Doar 5 sunt restul corpului.",
          q: "Cât din corpul meduzei e apă?",
          opts: ["Aproape tot corpul", "Cam 3 din 4 părți", "Cam jumătate"],
          ans: 0,
          dovada: "Din 100 de părți, 95 sunt apă.",
          vizual: { tip: "cantar", stanga: { emoji: "💧", nume: "apă, din 100 de părți", cat: 95 }, dreapta: { emoji: "🪼", nume: "restul corpului", cat: 5 }, text: "o meduză e 95 din 100 apă" },
          sursa: "https://oceanservice.noaa.gov/facts/jellyfish.html"
        },
        {
          text: "Meduza-cască trăiește mai ales în zona amurgului și e roșie. Cea mai mare are 35 de centimetri lățime, mai mult decât o riglă de 30. Roșul ascunde luminița hranei mâncate.",
          q: "Cât de lată e cea mai mare meduză-cască?",
          opts: ["Cam 12 centimetri", "Cam 35 de centimetri", "Cam 80 de centimetri"],
          ans: 1,
          dovada: "Cea mai mare are 35 de centimetri lățime",
          vizual: { tip: "marime", emoji: "🪼", metri: 0.35, nume: "meduza-cască, cea mai mare" },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/helmet-jellyfish"
        },
        {
          text: "Pe clopotul meduzei-cască lucesc luminițe verzi-albăstrui. Ele îi avertizează pe pești și pe broaștele țestoase să stea departe. Meduza mănâncă creveți și pești mici.",
          q: "La ce folosesc luminițele de pe clopotul meduzei-cască?",
          opts: ["Îi avertizează pe alții să stea departe", "Atrag peștii mici, ca hrană", "Cheamă alte meduze"],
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
          fapt: "Meduza-cască e roșie și trăiește mai ales în zona amurgului. Nu are creier, iar luminițele de pe clopotul ei îi avertizează pe pești.",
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
        titlu: "Folia care aproape dispare",
        aiNevoie: ["o folie transparentă de dosar sau o pungă curată", "o carte"],
        pasi: ["Pune folia peste o carte. Se vede cartea prin ea?", "Ține folia în fața ferestrei și uită-te prin ea. Nu o pune pe față.", "Înclin-o încet: se schimbă ceva când lumina vine din lateral?"],
        ceObservi: "Folia lasă lumina să treacă, dar nu cu totul: lucește puțin când o înclini. Și animalele transparente lucesc puțin în lumina vânătorilor.",
        cuAdult: false
      },
      adancime: 600,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre animalele transparente?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "🪟", "nume": "Un animal transparent face foarte puțină umbră", "cutie": 0}, {"emoji": "👀", "nume": "Ochii calmarului-sticlă se văd", "cutie": 0}, {"emoji": "💡", "nume": "Luminițele de sub ochi ascund umbra ochilor", "cutie": 0}, {"emoji": "🔴", "nume": "Roșul lucește de două ori mai mult decât corpul transparent", "cutie": 1}, {"emoji": "🌑", "nume": "Calmarul-sticlă trăiește sub 1.000 de metri", "cutie": 1}]},
      ceCrezi: {
        q: "Am trecut de 900 de metri. Un vânător îndreaptă o lumină albastră spre un calmar transparent. Ce crezi că face calmarul?",
        opts: ["Devine roșu", "Se face și mai transparent", "Pornește o lumină roșie"],
        ans: 0,
        explic: "Unii calmari devin roșii. Roșul lucește mai puțin în lumina vânătorului."
      },
      bucati: [
        {
          text: "Un vânător de dedesubt vede animalele ca pe niște umbre, în lumina slabă de sus. Un animal transparent face foarte puțină umbră, pentru că lumina trece aproape toată prin el.",
          q: "De ce nu e văzut de jos un animal transparent?",
          opts: ["Lumina trece aproape toată prin el", "E prea mic ca să fie văzut", "Are culoarea apei din jur"],
          ans: 0,
          dovada: "lumina trece aproape toată prin el.",
          vizual: { tip: "imagine", emoji: "🪟🦑", text: "lumina trece prin corp, deci face puțină umbră" },
          sursa: "https://www.nationalgeographic.com/science/article/octopuses-and-squids-can-switch-camouflage-mode-to-stay-invisible-in-the-twilight-zone"
        },
        {
          text: "Calmarul-sticlă trăiește între 200 și 1.000 de metri. Corpul lui e aproape complet transparent. Ochii lui se văd cel mai bine.",
          q: "Ce se vede cel mai bine la calmarul-sticlă?",
          opts: ["Ochii lui", "Brațele lui", "Burta lui"],
          ans: 0,
          dovada: "Ochii lui se văd cel mai bine.",
          vizual: { tip: "imagine", emoji: "🦑👀", text: "corp transparent, ochii se văd" },
          sursa: "https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        },
        {
          text: "Ochii se văd, așa că sub ochi calmarul-sticlă are luminițe. Ele lucesc slab, ca lumina de sus. Umbra ochilor dispare, ca la peștele-lanternă.",
          q: "Ce fac luminițele de sub ochii calmarului-sticlă?",
          opts: ["Ascund umbra ochilor", "Atrag hrana din jurul lui", "Sperie toți vânătorii"],
          ans: 0,
          dovada: "Umbra ochilor dispare",
          sursa: "https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        },
        {
          text: "Un animal transparent tot lucește puțin în lumina albastră a unui vânător. Unii calmari devin roșii atunci. Roșul lucește de două ori mai puțin decât corpul transparent.",
          q: "De ce îl ajută roșul pe un calmar luminat de un vânător?",
          opts: ["Lucește de două ori mai puțin", "Îl face să arate mai mare", "Îl face să se vadă de departe"],
          ans: 0,
          dovada: "Roșul lucește de două ori mai puțin decât corpul transparent.",
          vizual: { tip: "cantar", stanga: { emoji: "🪟", nume: "lumina trimisă înapoi de corpul transparent", cat: 2 }, dreapta: { emoji: "🔴", nume: "lumina trimisă înapoi de corpul roșu", cat: 1 }, text: "roșul lucește de două ori mai puțin" },
          sursa: "https://www.nationalgeographic.com/science/article/octopuses-and-squids-can-switch-camouflage-mode-to-stay-invisible-in-the-twilight-zone"
        }
      ],
      foto: [
        {
          emoji: "🫧",
          nume: "Calmar-sticlă",
          adancime: 600,
          fapt: "Calmarul-sticlă e aproape complet transparent. Ochii lui se văd, dar luminițele de sub ei le ascund umbra.",
          sursa: "https://www.nationalgeographic.com/science/article/this-squid-has-glowing-eyeshadow-that-acts-like-an-invisibility-cloak"
        }
      ]
    },
    {
      id: "z2-09",
      titlu: "Vânătorul care coboară după calmari",
      emoji: "🐋",
      incearca: {
        emoji: "⏱️",
        titlu: "Cât îți ții tu aerul",
        aiNevoie: ["tu"],
        pasi: ["Stai jos, liniștită. Ia aer și ține-l cât numeri încet până la 5.", "Nu ține aerul mai mult de 5 secunde. Dă-l afară și respiră normal.", "Gândește-te: cașalotul stă sub apă cam 45 de minute."],
        ceObservi: "Tu ai ținut aerul doar câteva secunde. Cașalotul rămâne sub apă cam 45 de minute, cam cât o oră de școală.",
        cuAdult: false
      },
      adancime: 600,
      joc: {"tip": "ordine", "cerinta": "O scufundare de cașalot. Începe cu prima respirație, dinainte de scufundare.", "elemente": [{"emoji": "💨", "nume": "Ia aer la suprafață"}, {"emoji": "⬇️", "nume": "Coboară în zona amurgului"}, {"emoji": "🔊", "nume": "Își caută prada cu pocnete"}, {"emoji": "⬆️", "nume": "Urcă după cam 45 de minute"}, {"emoji": "😮‍💨", "nume": "Respiră din nou la suprafață"}], "bravo": "Gata. Cașalotul a făcut o scufundare întreagă pe o singură respirație."},
      ceCrezi: {
        q: "Am trecut de 950 de metri. Din întuneric se aude un sunet. Care animal face cel mai puternic sunet dintre toate?",
        opts: ["Cașalotul", "Balena albastră", "Elefantul"],
        ans: 0,
        explic: "Cașalotul. Pocnetele lui sunt cele mai puternice sunete făcute de un animal."
      },
      bucati: [
        {
          text: "Cașalotul coboară de obicei cam 600 de metri, după calmari, rechini și pești. Acolo e zona amurgului. O scufundare ține de obicei cam 45 de minute. Uneori ține mai mult de o oră.",
          q: "Cât de adânc coboară de obicei cașalotul?",
          opts: ["Cam 600 de metri", "Cam 60 de metri", "Cam 6.000 de metri"],
          ans: 0,
          dovada: "Cașalotul coboară de obicei cam 600 de metri",
          vizual: { tip: "adancime", metri: 600 },
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale https://www.fisheries.noaa.gov/feature-story/sperm-whales-revealing-mysteries-deep"
        },
        {
          text: "Cașalotul nu are branhii. Respiră aer, ca delfinul. După o scufundare lungă, urcă la suprafață și respiră din nou.",
          q: "De ce urcă cașalotul la suprafață după o scufundare?",
          opts: ["Ca să respire aer", "Ca să bea apă dulce", "Ca să se încălzească la soare"],
          ans: 0,
          dovada: "După o scufundare lungă, urcă la suprafață și respiră din nou.",
          vizual: { tip: "imagine", emoji: "🐋💨", text: "respiră aer la suprafață, ca delfinul" },
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale"
        },
        {
          text: "Cașalotul scoate pocnete, cele mai puternice sunete făcute de un animal. Ele lovesc prada și se întorc, ca un ecou. Cu cât ecoul vine mai târziu, cu atât prada e mai departe.",
          q: "Cum află cașalotul cât de departe e prada?",
          opts: ["După cât de târziu se întoarce ecoul", "După mirosul apei din jur", "După lumina pe care o face prada"],
          ans: 0,
          dovada: "Cu cât ecoul vine mai târziu, cu atât prada e mai departe.",
          vizual: { tip: "imagine", emoji: "🐋🔊🦑", text: "pocnetele lovesc prada și se întorc ca un ecou" },
          sursa: "https://www.fisheries.noaa.gov/science-blog/diving-deep-sperm-whale-clicks"
        },
        {
          text: "Un mascul de cașalot are cam 16 metri. Asta e cât 12 copii cât tine, culcați unul după altul.",
          q: "Cu ce poți compara lungimea unui mascul de cașalot?",
          opts: ["Cu 12 copii culcați în șir", "Cu un singur autobuz", "Cu o mașină mică"],
          ans: 0,
          dovada: "Un mascul de cașalot are cam 16 metri.",
          vizual: { tip: "marime", emoji: "🐋", metri: 16, nume: "masculul de cașalot" },
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale"
        }
      ],
      foto: [
        {
          emoji: "🐋",
          nume: "Cașalot",
          adancime: 600,
          fapt: "Cașalotul coboară de obicei cam 600 de metri și scoate pocnete, cele mai puternice sunete făcute de un animal.",
          sursa: "https://www.fisheries.noaa.gov/species/sperm-whale https://www.fisheries.noaa.gov/science-blog/diving-deep-sperm-whale-clicks"
        }
      ]
    },
    {
      id: "z2-10",
      titlu: "Cine pe cine mănâncă, când jos nu cresc plante",
      emoji: "🔗",
      incearca: {
        emoji: "🥛",
        titlu: "Ninsoarea din pahar",
        aiNevoie: ["un pahar transparent de plastic", "apă de la robinet", "o foaie de hârtie"],
        pasi: ["Umple paharul cu apă de la robinet, la chiuvetă.", "Rupe hârtia în bucăți mici, cam cât unghia.", "Pune bucățile în apă și privește-le cum coboară încet."],
        ceObservi: "Bucățile coboară încet, ca zăpada marină. Sunt ca resturile de plante și animale moarte care coboară de sus, spre zona amurgului.",
        cuAdult: false
      },
      adancime: 500,
      joc: {"tip": "lant", "cerinta": "Construiește șirul „cine pe cine mănâncă”. Începe cu cel care e mâncat primul.", "elemente": [{"emoji": "🌱", "nume": "plante mici"}, {"emoji": "🦐", "nume": "animale mici"}, {"emoji": "🔦", "nume": "peștele-lanternă"}, {"emoji": "🦑", "nume": "calmarul"}, {"emoji": "🐋", "nume": "cașalotul"}], "bravo": "Gata. De la plantele mici de sus până la cașalot, hrana trece din unul în altul."},
      ceCrezi: {
        q: "Ne apropiem de 1.000 de metri. Pe geam se vede cum ninge, dar nu cu gheață. Ce crezi că sunt fulgii?",
        opts: ["Bucăți de plante și animale moarte", "Gheață din apa de la suprafață", "Nisip ridicat de curenți"],
        ans: 0,
        explic: "Bucăți de plante și animale moarte, care coboară de sus. Se numesc zăpada marină."
      },
      bucati: [
        {
          text: "Plantele mici care plutesc au nevoie de lumina soarelui, așa că trăiesc doar sus. Când mor, bucăți din ele coboară încet, ca o ninsoare. Se numește zăpada marină. E hrană pentru cei de jos.",
          q: "De ce trăiesc plantele mici doar sus?",
          opts: ["Au nevoie de lumina soarelui", "Au nevoie de apă mai caldă", "Nu pot trăi sub valuri"],
          ans: 0,
          dovada: "Plantele mici care plutesc au nevoie de lumina soarelui",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "plante mici, sus" }, { emoji: "❄️", nume: "zăpada marină, care coboară" }, { emoji: "🦐", nume: "animale din zona amurgului" }] },
          sursa: "https://whoi.edu/know-your-ocean/ocean-topics/how-the-ocean-works/ocean-zones/twilight-zone https://www.whoi.edu/know-your-ocean/ocean-topics/ocean-life/ocean-twilight-zone/"
        },
        {
          text: "Mulți pești mici urcă noaptea și mănâncă sus. Dimineața coboară cu burta plină. Așa duc hrana din apa de sus în zona amurgului.",
          q: "Cum duc hrană animalele care urcă noaptea?",
          opts: ["Coboară dimineața cu burta plină", "Își lasă ouăle în zona amurgului", "Mănâncă doar zăpada marină"],
          ans: 0,
          dovada: "Dimineața coboară cu burta plină.",
          vizual: { tip: "imagine", emoji: "🌙⬆️🐟⬇️", text: "urcă să mănânce, coboară cu hrană" },
          sursa: "https://www.whoi.edu/know-your-ocean/ocean-topics/ocean-life/ocean-twilight-zone/ https://www.nationalgeographic.com/animals/article/deep-sea-creatures-twilight-zone"
        },
        {
          text: "Oamenii de știință cred că aici sunt mai mulți pești decât în tot restul oceanului. Mulți dintre ei sunt pești mici, ca peștele-lanternă.",
          q: "Ce cred oamenii de știință despre peștii din zona amurgului?",
          opts: ["Sunt mai mulți decât în tot restul oceanului", "Sunt mai puțini decât în zona luminată", "Se văd doar noaptea, când urcă"],
          ans: 0,
          dovada: "Oamenii de știință cred că aici sunt mai mulți pești decât în tot restul oceanului.",
          sursa: "https://www.whoi.edu/know-your-ocean/ocean-topics/ocean-life/ocean-twilight-zone/"
        },
        {
          text: "Animalele mici mănâncă hrana de sus. Peștele-lanternă mănâncă animale mici. Un calmar mare mănâncă peștele-lanternă. Cașalotul mănâncă calmari. Așa trece hrana din unul în altul.",
          q: "Cine mănâncă calmarul, în șirul acesta?",
          opts: ["Cașalotul", "Peștele-lanternă", "Animalele mici"],
          ans: 0,
          dovada: "Cașalotul mănâncă calmari.",
          vizual: { tip: "lant", pasi: [{ emoji: "🦐", nume: "animale mici" }, { emoji: "🔦", nume: "peștele-lanternă" }, { emoji: "🦑", nume: "calmarul" }, { emoji: "🐋", nume: "cașalotul" }] },
          sursa: "https://www.whoi.edu/ocean-learning-hub/ocean-facts/lanternfishes/ https://www.fisheries.noaa.gov/species/sperm-whale"
        }
      ],
      foto: []
    }
  ]
});
