// Caietul 1. Zona luminată (0 - 200 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
// Firul de poveste: ea coboară cu „submarinul tău galben”; ceasul de adâncime merge de la 0 la 200 m în cele 10 lecții.
window.CAIETE = window.CAIETE || [];
window.CAIETE.push({
  id: "z1",
  nume: "Zona luminată",
  de: 0, pana: 200,
  lectii: [
    {
      id: "z1-01",
      titlu: "Oceanul are etaje",
      emoji: "🌊",
      incearca: {
        emoji: "🏢",
        titlu: "Cât de adânc ajunge lumina",
        aiNevoie: ["hârtie și creion"],
        pasi: ["Gândește-te la cel mai înalt bloc pe care îl știi și la câte etaje are.", "Un bloc cu 10 etaje are cam 30 de metri. Desenează 7 blocuri la fel, unul peste altul.", "Numără: 7 blocuri a câte 30 de metri fac cam 200 de metri."],
        ceObservi: "Atât de adânc ajunge zona luminată, primul etaj al oceanului: 7 blocuri cu 10 etaje, puse unul peste altul.",
        cuAdult: false
      },
      adancime: 0,
      joc: {"tip": "ordine", "cerinta": "Pune etajele oceanului în ordine, de sus în jos.", "elemente": [{"emoji": "☀️", "nume": "Zona luminată"}, {"emoji": "🌆", "nume": "Zona amurgului"}, {"emoji": "🌑", "nume": "Zona întunecată"}, {"emoji": "🏜️", "nume": "Câmpia adâncă"}, {"emoji": "🕳️", "nume": "Gropile oceanului"}], "bravo": "Gata. Ai coborât tot oceanul, etaj cu etaj."},
      ceCrezi: {
        q: "Închizi trapa submarinului tău galben. Ceasul de adâncime arată 0 metri. Ce crezi că vei vedea pe geam când ajungi la 500 de metri?",
        opts: ["Apă albastră ca la mal, plină de lumină", "Apă albastră închis, cu lumină foarte slabă", "Negru complet, ca noaptea"],
        ans: 1,
        explic: "La 500 de metri lumina e foarte slabă. Întunericul complet începe mai jos."
      },
      bucati: [
        {
          text: "Oceanul are cinci etaje, ca un bloc foarte înalt. La fiecare etaj ajunge altă cantitate de lumină. Oamenii de știință le numesc zone.",
          q: "Ce se schimbă de la un etaj la altul al oceanului?",
          opts: ["Cantitatea de lumină", "Gustul apei", "Mărimea valurilor"],
          ans: 0,
          dovada: "ajunge altă cantitate de lumină",
          vizual: { tip: "imagine", emoji: "🌊🏢", text: "oceanul are cinci etaje, ca un bloc" },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Primul etaj ține de la suprafață până la 200 de metri. Atât fac 7 blocuri cu 10 etaje, puse unul peste altul. E zona luminată, unde ajunge multă lumină.",
          q: "Cât de adânc ajunge primul etaj al oceanului, cel luminat?",
          opts: ["Cam 20 de metri", "Cam 200 de metri", "Cam 2.000 de metri"],
          ans: 1,
          dovada: "Primul etaj ține de la suprafață până la 200 de metri.",
          vizual: { tip: "adancime", metri: 200 },
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Între 200 și 1.000 de metri e zona amurgului. Lumina e acolo slabă, ca seara, după ce apune soarele. În largul oceanului, sub 1.000 de metri, e zona întunecată. Soarele nu mai ajunge acolo.",
          q: "Cum e lumina în zona amurgului?",
          opts: ["Slabă, ca seara", "Puternică, ca la prânz", "Nu mai există deloc"],
          ans: 0,
          dovada: "Lumina e acolo slabă, ca seara",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "De la 4.000 de metri începe câmpia adâncă. De la 6.000 de metri încep gropile oceanului. Cea mai adâncă parte e într-o groapă, la aproape 11.000 de metri. Asta fac cam 33 de Turnuri Eiffel, puse unul peste altul.",
          q: "Unde e cea mai adâncă parte a oceanului?",
          opts: ["Într-o groapă a oceanului", "În câmpia adâncă", "În zona amurgului"],
          ans: 0,
          dovada: "Cea mai adâncă parte e într-o groapă",
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean https://oceanservice.noaa.gov/facts/oceandepth.html"
        }
      ],
      foto: []
    },
    {
      id: "z1-02",
      titlu: "Picătura în care nu vezi nimic",
      emoji: "🦠",
      incearca: {
        emoji: "🌬️",
        titlu: "Cât oxigen vine din ocean",
        aiNevoie: ["10 bucăți de hârtie ruptă", "ceva albastru: o foaie, o carte sau un tricou"],
        pasi: ["Respiră liniștit, ca de obicei, și numără 10 respirații.", "Pune pe masă câte o bucată de hârtie pentru fiecare respirație.", "Mută 5 bucăți pe ceva albastru: asta e oceanul."],
        ceObservi: "Pe albastru sunt 5 bucăți din 10. Așa e și cu oxigenul: cam jumătate vine din ocean, mai ales de la plancton.",
        cuAdult: false
      },
      adancime: 0,
      ceCrezi: {
        q: "Ceasul arată 20 de metri. Apeși butonul de lupă al submarinului și apa pare plină de puncte care se mișcă. Ce crezi că sunt?",
        opts: ["Nisip ridicat de pe fund", "Ființe vii foarte mici", "Bule de aer"],
        ans: 1,
        explic: "Sunt ființe vii foarte mici, numite plancton."
      },
      bucati: [
        {
          text: "Planctonul înseamnă ființele care plutesc în apă. Curenții le duc dintr-un loc în altul. De obicei sunt atât de mici, încât nu le poți vedea cu ochiul liber.",
          q: "Cine duce planctonul dintr-un loc în altul?",
          opts: ["Curenții din apă", "Vântul de deasupra apei", "Înotul lor puternic"],
          ans: 0,
          dovada: "Curenții le duc dintr-un loc în altul.",
          vizual: { tip: "imagine", emoji: "🦠💧", text: "prea mici ca să le vezi cu ochiul liber" },
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Planctonul are două feluri. Unele sunt ființe foarte mici care fac hrană din lumină, ca plantele. Altele sunt animale mici care plutesc.",
          q: "Ce fac din lumină ființele mici, ca plantele, din plancton?",
          opts: ["Își fac hrană", "Își fac scoică", "Își fac lumină proprie"],
          ans: 0,
          dovada: "fac hrană din lumină, ca plantele",
          vizual: { tip: "imagine", emoji: "☀️🦠", text: "ființe mici care fac hrană din lumină" },
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
        },
        {
          text: "Ființele mici, ca plantele, au nevoie de lumina soarelui. De aceea stau aproape de suprafața apei. Cu ajutorul luminii, ele fac oxigen.",
          q: "De ce stau ele aproape de suprafață?",
          opts: ["Au nevoie de lumină", "Se feresc de frigul de jos", "Caută hrană pentru ele"],
          ans: 0,
          dovada: "au nevoie de lumina soarelui",
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Cam jumătate din oxigenul Pământului vine din ocean. Cea mai mare parte e făcută de plancton. Oxigenul e partea din aer pe care o respiri.",
          q: "Cât din oxigenul Pământului vine din ocean?",
          opts: ["Cam jumătate", "Aproape nimic", "Aproape tot"],
          ans: 0,
          dovada: "Cam jumătate din oxigenul Pământului vine din ocean.",
          vizual: { tip: "cantar", stanga: { emoji: "🌊", nume: "oxigen din ocean", cat: 50 }, dreapta: { emoji: "🌍", nume: "tot restul oxigenului", cat: 50 }, text: "cam jumătate din oxigenul Pământului vine din ocean" },
          sursa: "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
        }
      ],
      foto: [
        {
          emoji: "🦠",
          nume: "Prochlorococcus",
          adancime: 0,
          fapt: "Prochlorococcus e cea mai mică ființă de pe Pământ care face oxigen din lumina soarelui. Face până la 1 din 5 părți din oxigenul planetei.",
          sursa: "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
        }
      ]
    },
    {
      id: "z1-03",
      titlu: "Cum respiră peștii",
      emoji: "🐟",
      incearca: {
        emoji: "🫁",
        titlu: "Tu ai nevoie de aer, peștele de apă",
        aiNevoie: ["tu"],
        pasi: ["Trage aer pe nas și ține-l cât numeri până la 5.", "Dă aerul afară și respiră liniștit.", "Gândește-te: peștele nu poate lua aer din jur, ca tine."],
        ceObservi: "Tu iei aerul de care ai nevoie cu plămânii. Peștele ia oxigenul din apă, cu branhiile, și peste ele trebuie să treacă multă apă.",
        cuAdult: false
      },
      adancime: 20,
      joc: {"tip": "sortare", "cerinta": "Cine face asta: tu sau peștele?", "cutii": ["Tu", "Peștele"], "elemente": [{"emoji": "💨", "nume": "Iau oxigenul din aer", "cutie": 0}, {"emoji": "💧", "nume": "Iau oxigenul din apă", "cutie": 1}, {"emoji": "🫁", "nume": "Folosesc plămânii", "cutie": 0}, {"emoji": "🪭", "nume": "Folosesc branhiile", "cutie": 1}, {"emoji": "🐟", "nume": "Am branhii de o parte și de alta a capului", "cutie": 1}]},
      ceCrezi: {
        q: "Ceasul arată 40 de metri. Pe lângă hublou trece un pește. Branhiile lui sunt delicate. Ce crezi că le apără la cei mai mulți pești?",
        opts: ["Un căpăcel tare", "Solzii de pe burtă", "Aripioarele de lângă ele"],
        ans: 0,
        explic: "Un căpăcel tare, care se deschide și se închide."
      },
      bucati: [
        {
          text: "La fel ca tine, și peștii au nevoie de oxigen. Tu îl iei din aer, cu plămânii. Peștii îl iau din apă, cu branhiile. Branhiile sunt de o parte și de alta a capului.",
          q: "Ce folosesc peștii în loc de plămâni?",
          opts: ["Branhii", "Aripioare", "Solzi"],
          ans: 0,
          dovada: "Peștii îl iau din apă, cu branhiile.",
          vizual: { tip: "imagine", emoji: "🐟💧", text: "peștele respiră cu branhii" },
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        },
        {
          text: "Fiecare branhie are multe fire mici, ca o perie. Firele sunt pline de vase de sânge foarte subțiri. Când peștele deschide gura, apa trece peste branhii.",
          q: "Pe unde intră apa care trece peste branhii?",
          opts: ["Pe gură", "Pe nas, ca la tine", "Prin solzi"],
          ans: 0,
          dovada: "Când peștele deschide gura, apa trece peste branhii.",
          vizual: { tip: "imagine", emoji: "🐟💦", text: "apa intră pe gură și trece peste branhii" },
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        },
        {
          text: "Vasele mici de sânge din branhii iau oxigenul din apă. Apoi sângele duce oxigenul în tot corpul peștelui.",
          q: "Ce iau vasele de sânge din branhii?",
          opts: ["Oxigenul din apă", "Sarea din apă", "Hrana din apă"],
          ans: 0,
          dovada: "iau oxigenul din apă",
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        },
        {
          text: "Apa are mult mai puțin oxigen decât aerul. De aceea peste branhii trebuie să treacă multă apă. Cei mai mulți pești au și un căpăcel tare care le apără branhiile.",
          q: "De ce trebuie să treacă multă apă prin branhiile peștelui?",
          opts: ["Apa are foarte puțin oxigen", "Apa e prea rece", "Apa are prea multă sare"],
          ans: 0,
          dovada: "Apa are mult mai puțin oxigen decât aerul.",
          vizual: { tip: "cantar", stanga: { emoji: "💨", nume: "oxigen într-un litru de aer", cat: 210 }, dreapta: { emoji: "💧", nume: "oxigen într-un litru de apă de la suprafață", cat: 8 }, text: "în aer e de peste douăzeci de ori mai mult oxigen decât în apă" },
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/ https://geo.libretexts.org/Bookshelves/Oceanography/Introduction_to_Oceanography_(Webb)/05%3A_Chemical_Oceanography/5.04%3A_Oxygen"
        }
      ],
      foto: []
    },
    {
      id: "z1-04",
      titlu: "Nasul de pe creștetul capului",
      emoji: "🐬",
      incearca: {
        emoji: "🐬",
        titlu: "Nasul pe creștetul capului",
        aiNevoie: ["mâinile tale"],
        pasi: ["Pune mâna pe piept și respiră adânc de 3 ori.", "Acum pune degetul pe creștetul capului, ca și cum acolo ți-ar fi nasul.", "Așa respiră delfinul: scoate capul din apă și ia aer."],
        ceObservi: "Tu respiri pe nas, delfinul respiră prin gaura de pe cap. El nu are branhii: respiră aer cu plămânii, ca tine.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "sortare", "cerinta": "Ca peștele sau ca delfinul?", "cutii": ["Ca peștele", "Ca delfinul"], "elemente": [{"emoji": "🫁", "nume": "Respiră aer cu plămânii", "cutie": 1}, {"emoji": "🪭", "nume": "Respiră cu branhii", "cutie": 0}, {"emoji": "🍼", "nume": "Își hrănește puii cu lapte", "cutie": 1}, {"emoji": "👃", "nume": "Are nasul pe creștetul capului", "cutie": 1}, {"emoji": "💧", "nume": "Ia oxigenul din apă", "cutie": 0}]},
      ceCrezi: {
        q: "Ceasul arată 60 de metri. Pe ecran apare un animal care înoată încet, cu un ochi închis și cu celălalt deschis. Ce crezi că face?",
        opts: ["Doarme, cu jumătate din creier", "Caută pești, cu un ochi", "Își odihnește ochiul obosit"],
        ans: 0,
        explic: "Doarme, dar numai cu jumătate din creier. Cealaltă jumătate rămâne trează."
      },
      bucati: [
        {
          text: "Delfinul nu e pește. E ca noi, ca pisica și câinele: respiră aer și își hrănește puii cu lapte. Nasul lui e o gaură pe creștetul capului. Prin ea ia aer cu plămânii.",
          q: "Pe unde respiră delfinul?",
          opts: ["Printr-o gaură de pe cap", "Prin branhii", "Prin două fante de pe burtă"],
          ans: 0,
          dovada: "Nasul lui e o gaură pe creștetul capului.",
          vizual: { tip: "imagine", emoji: "🐬👃", text: "nasul delfinului e pe cap" },
          sursa: "https://oceanservice.noaa.gov/facts/dolphin.html"
        },
        {
          text: "Delfinul doarme cu câte o jumătate de creier. Cealaltă jumătate rămâne trează. Oamenii de știință cred că așa poate urca să respire și când doarme.",
          q: "Ce poate face delfinul datorită creierului lui pe jumătate treaz?",
          opts: ["Să urce să respire și în somn", "Să vadă în întuneric", "Să înoate mai repede"],
          ans: 0,
          dovada: "poate urca să respire și când doarme",
          vizual: { tip: "imagine", emoji: "🐬💤", text: "doarme cu jumătate din creier" },
          sursa: "https://www.smithsonianmag.com/smart-news/dolphins-sleep-with-only-half-their-brain-at-a-time-81426439/"
        },
        {
          text: "În Marea Neagră trăiesc doi delfini adevărați: afalinul și delfinul comun. Mai e o rudă mică a lor, marsuinul, numit și porc de mare.",
          q: "Câți delfini adevărați trăiesc în Marea Neagră?",
          opts: ["Doi", "Trei", "Cinci"],
          ans: 0,
          dovada: "doi delfini adevărați: afalinul și delfinul comun",
          vizual: { tip: "numar", n: 2, emoji: "🐬" },
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        },
        {
          text: "Afalinul e cel mai mare dintre cei trei și poate ajunge la 2,5 metri. Marsuinul e cel mai mic. El are sub 1,5 metri lungime. Tu ai cam 1,30 metri.",
          q: "Care e cel mai mic dintre cei trei din Marea Neagră?",
          opts: ["Afalinul", "Delfinul comun", "Marsuinul"],
          ans: 2,
          dovada: "Marsuinul e cel mai mic.",
          vizual: { tip: "marime", emoji: "🐬", metri: 1.5, nume: "marsuinul", sub: true },
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        }
      ],
      foto: [
        {
          emoji: "🐬",
          nume: "Afalin",
          adancime: 10,
          fapt: "Afalinul e cel mai mare dintre cele trei feluri de delfini care trăiesc în Marea Neagră. Poate ajunge la 2,5 metri.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        },
        {
          emoji: "🐬",
          nume: "Marsuin",
          adancime: 10,
          fapt: "Marsuinul, numit și porc de mare, e o rudă mică a delfinilor din Marea Neagră. Are sub 1,5 metri lungime.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        }
      ]
    },
    {
      id: "z1-05",
      titlu: "Căluțul de mare, un tată neobișnuit",
      emoji: "🐠",
      incearca: {
        emoji: "📅",
        titlu: "Cât poartă tatăl ouăle",
        aiNevoie: ["hârtie și creioane colorate"],
        pasi: ["Desenează pe o foaie 4 rânduri, fiecare cu 7 pătrățele. Un rând înseamnă o săptămână.", "Colorează cu albastru primele 2 rânduri: două săptămâni.", "Colorează cu galben și celelalte 2 rânduri: patru săptămâni."],
        ceObservi: "Atât poartă de obicei tatăl căluț de mare ouăle în pungă, între două și patru săptămâni, până ies puii. E cam cât o lună.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "ordine", "cerinta": "Cum se nasc puii de căluț de mare? Pune pașii în ordine.", "elemente": [{"emoji": "💃", "nume": "Mama și tatăl dansează"}, {"emoji": "🥚", "nume": "Mama pune ouăle în punga tatălui"}, {"emoji": "🐠", "nume": "Tatăl poartă ouăle în pungă"}, {"emoji": "🐣", "nume": "Tatăl împinge puii afară din pungă"}], "bravo": "Gata. Din pungă au ieșit puii, ca la un căluț de mare adevărat."},
      ceCrezi: {
        q: "Ceasul arată 80 de metri. Ecranul submarinului arată un film filmat mai sus, la lumină: un pește mic, cu coada încolăcită în jurul unei plante. Ce crezi că poate face cu ochii?",
        opts: ["Îi mișcă fiecare separat, ca un cameleon", "Îi închide pe rând, ca să doarmă", "Îi ține mereu doar înainte"],
        ans: 0,
        explic: "Își mișcă ochii fiecare separat, ca un cameleon."
      },
      bucati: [
        {
          text: "Căluțul de mare se ține de plante cu coada, ca să nu-l ducă apa. Ochii lui se mișcă fiecare separat, ca la cameleon.",
          q: "De ce se ține căluțul de plante cu coada?",
          opts: ["Ca să nu-l ducă apa", "Ca să doarmă mai bine", "Ca să se ascundă de lumină"],
          ans: 0,
          dovada: "ca să nu-l ducă apa",
          vizual: { tip: "imagine", emoji: "🐠🌿", text: "se ține de plante cu coada" },
          sursa: "https://www.nationalgeographic.com/animals/fish/facts/seahorses"
        },
        {
          text: "Căluții de mare fac întâi un dans împreună. Apoi mama își pune ouăle în punga tatălui. Acolo, în pungă, ouăle încep să se facă pui.",
          q: "Unde ajung ouăle căluțului de mare?",
          opts: ["În nisip", "În punga tatălui", "Într-un cuib de alge"],
          ans: 1,
          dovada: "își pune ouăle în punga tatălui",
          vizual: { tip: "imagine", emoji: "🐠🥚", text: "mama pune ouăle în punga tatălui" },
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        },
        {
          text: "La căluții de mare, tatăl rămâne însărcinat și își naște puii. Asta durează de obicei între două și patru săptămâni, cam cât o lună.",
          q: "Cât durează de obicei până se nasc puii?",
          opts: ["Două-patru zile", "Două-patru săptămâni", "Două-patru luni"],
          ans: 1,
          dovada: "Asta durează de obicei între două și patru săptămâni",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        },
        {
          text: "La sfârșit, burta tatălui se strânge și împinge puii afară. Din pungă ies de la câteva zeci până la 1.000 de pui. Sunt cam câți copii învață într-o școală mare. Din 1.000 de pui, doar cam 5 ajung mari.",
          q: "Câți dintre puii unui căluț de mare ajung mari?",
          opts: ["Aproape toți", "Cam jumătate", "Foarte puțini"],
          ans: 2,
          dovada: "doar cam 5 ajung mari",
          vizual: { tip: "cantar", stanga: { emoji: "🐠", nume: "pui născuți de un tată, cel mult", cat: 1000 }, dreapta: { emoji: "🐠", nume: "dintre ei ajung mari, cam", cat: 5 }, text: "doar cam 5 din 1.000 de pui ajung mari" },
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        }
      ],
      foto: [
        {
          emoji: "🐠",
          nume: "Căluț de mare",
          adancime: 10,
          fapt: "Tatăl căluțului de mare rămâne însărcinat. El naște de la câteva zeci până la 1.000 de pui.",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        }
      ]
    },
    {
      id: "z1-06",
      titlu: "Caracatița, artista deghizărilor",
      emoji: "🐙",
      incearca: {
        emoji: "❤️",
        titlu: "Una, două, trei inimi",
        aiNevoie: ["mâinile tale"],
        pasi: ["Pune mâna pe piept, în partea stângă, și simte cum bate inima ta.", "Nu o simți? Sari de 10 ori pe loc și pune mâna din nou.", "Ridică un deget pentru inima ta, apoi trei degete: atâtea inimi are caracatița."],
        ceObservi: "Caracatița are trei inimi. Două trimit sângele la branhii, a treia în tot corpul. Sângele ei e albastru, pentru că are cupru.",
        cuAdult: false
      },
      adancime: 50,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre caracatiță?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "❤️", "nume": "Două inimi trimit sângele la branhii", "cutie": 0}, {"emoji": "🩸", "nume": "Sângele ei e roșu, ca al nostru", "cutie": 1}, {"emoji": "🎨", "nume": "Își schimbă culoarea cu punguțe cu vopsea din piele", "cutie": 0}, {"emoji": "🔩", "nume": "Sângele ei are cupru în el", "cutie": 0}, {"emoji": "🫀", "nume": "Toate trei inimile trimit sângele la branhii", "cutie": 1}]},
      ceCrezi: {
        q: "Ceasul arată 100 de metri. O caracatiță stă lipită de o stâncă, apoi pielea ei devine la fel ca stânca. Cum crezi că face asta?",
        opts: ["Se rostogolește prin nisip", "Are în piele punguțe cu vopsea", "Mănâncă alge de culoarea stâncii"],
        ans: 1,
        explic: "Are în piele punguțe mici cu vopsea și își schimbă culoarea."
      },
      bucati: [
        {
          text: "Caracatița are trei inimi. Două trimit sângele la branhii, cu care respiră sub apă. A treia trimite sângele cu oxigen în tot corpul.",
          q: "Câte inimi trimit sângele la branhii?",
          opts: ["Una", "Două", "Trei"],
          ans: 1,
          dovada: "Două trimit sângele la branhii",
          vizual: { tip: "numar", n: 3, emoji: "❤️" },
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        },
        {
          text: "Sângele nostru e roșu. Sângele caracatiței e albastru. Sângele ei are cupru, metalul din firele electrice, și de aceea e albastru. Sângele duce oxigenul prin corp.",
          q: "De ce e albastru sângele caracatiței?",
          opts: ["Are cupru în el", "Are multă sare din mare", "Se învinețește de frig"],
          ans: 0,
          dovada: "Sângele ei are cupru, metalul din firele electrice",
          vizual: { tip: "imagine", emoji: "🐙💙", text: "sânge albastru, pentru că are cupru" },
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        },
        {
          text: "Multe caracatițe își schimbă repede culoarea. Ele au în piele punguțe mici cu vopsea. Așa se ascund.",
          q: "De ce își schimbă caracatița culoarea?",
          opts: ["Ca să se ascundă", "Ca să se încălzească", "Ca să-și cheme prietenii"],
          ans: 0,
          dovada: "Așa se ascund.",
          vizual: { tip: "imagine", emoji: "🐙🎨", text: "punguțe mici cu vopsea în piele" },
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        }
      ],
      foto: [
        {
          emoji: "🐙",
          nume: "Caracatiță",
          adancime: 50,
          fapt: "Caracatița are trei inimi și sânge albastru, pentru că sângele ei are cupru, metalul din firele electrice.",
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        }
      ]
    },
    {
      id: "z1-07",
      titlu: "Orașul de sub apă, făcut de mii de locuitori",
      emoji: "🪸",
      incearca: {
        emoji: "🪸",
        titlu: "Desenează un coral",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează pe hârtie o cană mică. Așa e scheletul unui polip.", "Adaugă 6 brațe subțiri care ies din cană.", "Desenează lângă ea încă 10 căni la fel, ca să ai un coral."],
        ceObservi: "Un coral adevărat e făcut din sute sau mii de polipi mici, ca cei desenați de tine. Cu brațele își înțeapă hrana, ca o meduză.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "sortare", "cerinta": "Un polip sau un coral întreg?", "cutii": ["Un polip", "Un coral sau un recif"], "elemente": [{"emoji": "🫳", "nume": "Își prinde hrana cu brațele", "cutie": 0}, {"emoji": "🥤", "nume": "Își face o cană tare, ca de piatră", "cutie": 0}, {"emoji": "🔬", "nume": "E un singur animal mic", "cutie": 0}, {"emoji": "🪸", "nume": "E făcut din sute sau mii de animale", "cutie": 1}, {"emoji": "🛰️", "nume": "Marele Recif se vede din spațiu", "cutie": 1}]},
      ceCrezi: {
        q: "Ceasul arată 120 de metri. Ecranul arată un film filmat mai sus, la lumină. Un recif din Australia e atât de mare, încât ce crezi că se poate face cu el?",
        opts: ["Se vede din spațiu", "Se vede doar din avion", "Se vede doar de pe vapor"],
        ans: 0,
        explic: "Marele Recif de Corali e atât de mare, încât se vede din spațiu."
      },
      bucati: [
        {
          text: "Coralii sunt animale, nu plante. Ce numim de obicei un coral e făcut din sute sau mii de animale mici. Ele se numesc polipi.",
          q: "Din ce e făcut un coral?",
          opts: ["Din mulți polipi mici", "Dintr-un singur animal mare", "Dintr-o plantă cu rădăcini"],
          ans: 0,
          dovada: "e făcut din sute sau mii de animale mici",
          vizual: { tip: "imagine", emoji: "🪸", text: "un coral are sute sau mii de animale mici" },
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        },
        {
          text: "Polipii își prind hrana cu brațe subțiri. Brațele o înțeapă, la fel ca o meduză. La coralii de recif, numărul brațelor se împarte exact la 6: de pildă 6, 12 sau 18.",
          q: "Cu ce își prinde polipul hrana?",
          opts: ["Cu dinții", "Cu brațele lui subțiri", "Cu rădăcinile"],
          ans: 1,
          dovada: "Polipii își prind hrana cu brațe subțiri.",
          vizual: { tip: "numar", n: 6, emoji: "〰️" },
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html https://flowergarden.noaa.gov/education/coralbasics.html"
        },
        {
          text: "Mulți corali își fac un schelet tare, ca de piatră, în formă de cană. Cana îi apără pe polipi. Multe căni la un loc fac un recif.",
          q: "Cum e scheletul unui polip de recif?",
          opts: ["Tare, ca de piatră", "Moale, ca jeleul", "Subțire, ca hârtia"],
          ans: 0,
          dovada: "își fac un schelet tare, ca de piatră",
          sursa: "https://flowergarden.noaa.gov/education/coralbasics.html"
        },
        {
          text: "Marele Recif de Corali, din Australia, e făcut din aproape 3.000 de recife mici. E atât de mare, încât se vede din spațiu.",
          q: "Din câte recife mici e făcut Marele Recif de Corali?",
          opts: ["Din aproape 3.000", "Din vreo 30", "Din peste 300.000"],
          ans: 0,
          dovada: "aproape 3.000 de recife mici",
          sursa: "https://oceanservice.noaa.gov/facts/gbrlargeststructure.html"
        }
      ],
      foto: [
        {
          emoji: "🪸",
          nume: "Polip de coral",
          adancime: 10,
          fapt: "Un coral e făcut din sute sau mii de animale mici, numite polipi. Ei își prind hrana înțepând-o cu brațele.",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        }
      ]
    },
    {
      id: "z1-08",
      titlu: "Broasca țestoasă de mare",
      emoji: "🐢",
      incearca: {
        emoji: "🥚",
        titlu: "Cât de multe sunt 110 ouă",
        aiNevoie: ["hârtie", "creion"],
        pasi: ["Desenează pe o foaie un rând de 10 cerculețe mici. Fiecare cerculeț e un ou.", "Desenează sub el încă 10 rânduri la fel, ca să ai 11 rânduri.", "Numără pe zeci: 11 rânduri a câte 10 fac 110."],
        ceObservi: "Sunt 110 ouă, cam câte pune o broască țestoasă verde într-un cuib. Fiecare ou e cât o minge de ping-pong, deci toate ar umple cam o găleată mică.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "ordine", "cerinta": "Ce se întâmplă cu ouăle broaștei țestoase? Pune pașii în ordine.", "elemente": [{"emoji": "🐢", "nume": "Mama iese din mare pe plajă"}, {"emoji": "🥚", "nume": "Pune ouăle în nisip"}, {"emoji": "🐣", "nume": "Puii ies din cuib"}, {"emoji": "🌊", "nume": "Puii înoată departe de țărm"}], "bravo": "Gata. Ouăle din nisip au ajuns pui care înoată în mare."},
      ceCrezi: {
        q: "Ceasul arată 140 de metri. Ecranul arată un film filmat mai sus: o țestoasă iese din mare, după mulți ani. Pe ce plajă crezi că își face cuibul?",
        opts: ["Pe o plajă aleasă la întâmplare", "Pe plaja din zona unde s-a născut", "Pe cea mai apropiată plajă"],
        ans: 1,
        explic: "Pe o plajă din zona în care a ieșit ea din ou, chiar și după zeci de ani."
      },
      bucati: [
        {
          text: "Broaștele țestoase de mare nu sunt pești. Ele nu au branhii. De aceea trebuie să urce la suprafață ca să respire aer, ca tine.",
          q: "Ce trebuie să facă o broască țestoasă de mare ca să respire?",
          opts: ["Să urce la suprafață", "Să stea pe fund", "Să iasă pe plajă"],
          ans: 0,
          dovada: "trebuie să urce la suprafață ca să respire aer",
          vizual: { tip: "imagine", emoji: "🐢💨", text: "urcă la suprafață ca să respire aer" },
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "Mamele țestoase se întorc pe uscat ca să-și pună ouăle. Ele aleg plajele cu nisip. Se întorc în zona în care au ieșit ele din ou, după zeci de ani.",
          q: "Unde își pun ouăle mamele țestoase?",
          opts: ["Pe plaje cu nisip", "Pe stânci lângă mal", "În apa puțin adâncă"],
          ans: 0,
          dovada: "Ele aleg plajele cu nisip.",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "O broască țestoasă verde pune în jur de 110 ouă într-un cuib. Fiecare ou e cam cât o minge de ping-pong. Toate la un loc ar umple cam o găleată mică.",
          q: "Cam câte ouă pune o broască țestoasă verde într-un cuib?",
          opts: ["În jur de 11", "În jur de 110", "În jur de 1.100"],
          ans: 1,
          dovada: "în jur de 110 ouă într-un cuib",
          vizual: { tip: "numar", n: 110, emoji: "🥚" },
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle https://nsuocean.nova.edu/institutes/sea-turtles/faq.html https://www.ktb.gov.tr/EN-99955/the-green-turtle-nesting.html"
        },
        {
          text: "Ea face un cuib nou la fiecare două săptămâni, timp de câteva luni. După ce ies din cuib, puii înoată departe de țărm.",
          q: "Ce fac puii după ce ies din cuib?",
          opts: ["Înoată departe de țărm", "Rămân pe plajă", "Se ascund în nisip"],
          ans: 0,
          dovada: "puii înoată departe de țărm",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        }
      ],
      foto: [
        {
          emoji: "🐢",
          nume: "Broasca țestoasă verde",
          adancime: 10,
          fapt: "Broasca țestoasă verde depune într-un cuib în jur de 110 ouă, fiecare cât o minge de ping-pong. Face un cuib nou la fiecare două săptămâni.",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        }
      ]
    },
    {
      id: "z1-09",
      titlu: "Rechinul din Marea Neagră",
      emoji: "🦈",
      incearca: {
        emoji: "👃",
        titlu: "Cartilajul din nasul tău",
        aiNevoie: ["mâinile tale"],
        pasi: ["Apasă ușor pe vârful nasului, apoi pe ureche.", "Apoi apasă pe osul de la încheietura mâinii.", "Care se îndoaie și care nu?"],
        ceObservi: "Vârful nasului și urechea se îndoaie, pentru că sunt din cartilaj. Osul de la încheietură nu se îndoaie. Rechinul are tot scheletul ca vârful nasului tău.",
        cuAdult: false
      },
      adancime: 100,
      joc: {"tip": "sortare", "cerinta": "Os sau cartilaj?", "cutii": ["Os", "Cartilaj"], "elemente": [{"emoji": "🦈", "nume": "Scheletul rechinului", "cutie": 1}, {"emoji": "👃", "nume": "Vârful nasului tău", "cutie": 1}, {"emoji": "👂", "nume": "Urechea ta", "cutie": 1}, {"emoji": "🦴", "nume": "Osul de la încheietura mâinii", "cutie": 0}, {"emoji": "🏋️", "nume": "Scheletul mai greu, care nu se îndoaie", "cutie": 0}]},
      ceCrezi: {
        q: "Ceasul arată 170 de metri. Pe lângă hublou trece un rechin mic. Din ce crezi că e făcut scheletul lui?",
        opts: ["Din os", "Din cartilaj", "Din piele întărită"],
        ans: 1,
        explic: "Din cartilaj, nu din os. Cartilajul e mai ușor decât osul. Îl ai și tu în vârful nasului."
      },
      bucati: [
        {
          text: "Scheletul rechinilor e făcut din cartilaj, nu din os. Cartilajul e ce simți în vârful nasului sau în ureche: se îndoaie. Osul, ca cel de la încheietura mâinii, nu se îndoaie. Un schelet de cartilaj e mai ușor decât unul de os.",
          q: "Cum e un schelet de cartilaj față de unul de os?",
          opts: ["Mai greu", "Mai ușor", "La fel de greu"],
          ans: 1,
          dovada: "e mai ușor decât unul de os",
          vizual: { tip: "imagine", emoji: "🦈🦴", text: "schelet de cartilaj, mai ușor decât osul" },
          sursa: "https://dlnr.hawaii.gov/sharks/anatomy/skeleton-and-buoyancy/"
        },
        {
          text: "În Marea Neagră trăiește un rechin numit câinele de mare. E un vânător. Mănâncă mai ales pești mici de mare, cum e merlanul.",
          q: "Ce mănâncă mai ales câinele de mare?",
          opts: ["Pești mici", "Plancton", "Broaște țestoase"],
          ans: 0,
          dovada: "Mănâncă mai ales pești mici de mare",
          vizual: { tip: "lant", pasi: [{ emoji: "🐟", nume: "pești mici" }, { emoji: "🦈", nume: "câinele de mare" }] },
          sursa: "https://openaccess.mku.edu.tr/items/b4397ee1-9e89-42a8-8bda-28f05ef9c8ca https://avesis.cu.edu.tr/yayin/a69136c8-1c5c-4647-b814-f0887226f9bd/age-growth-reproduction-and-feeding-of-the-spurdog-squalus-acanthias-linnaeus-1758-in-the-south-eastern-black-sea"
        },
        {
          text: "Rechinii își schimbă dinții toată viața. În spatele dinților din față așteaptă alte rânduri, care îi înlocuiesc când cad.",
          q: "Ce se întâmplă când un rechin își pierde un dinte din față?",
          opts: ["Îl înlocuiește unul din spate", "Rămâne fără dinte", "Dintele crește la loc într-un an"],
          ans: 0,
          dovada: "În spatele dinților din față așteaptă alte rânduri",
          sursa: "https://dlnr.hawaii.gov/sharks/?p=324"
        },
        {
          text: "Câinele de mare are spini mari la cele două înotătoare de pe spate. Femelele nu pun ouă, ci nasc pui vii. Femela poate crește până la 1,2 metri, cam cât tine de înaltă.",
          q: "Cum vin pe lume puii de câine de mare?",
          opts: ["Se nasc vii", "Ies din ouă", "Cresc într-o pungă"],
          ans: 0,
          dovada: "nasc pui vii",
          vizual: { tip: "marime", emoji: "🦈", metri: 1.2, nume: "femela câinelui de mare" },
          sursa: "https://www.fisheries.noaa.gov/species/atlantic-spiny-dogfish"
        }
      ],
      foto: [
        {
          emoji: "🦈",
          nume: "Câinele de mare",
          adancime: 100,
          fapt: "Câinele de mare e un rechin, iar femelele lui nasc pui vii, nu pun ouă.",
          sursa: "https://www.fisheries.noaa.gov/species/atlantic-spiny-dogfish"
        }
      ]
    },
    {
      id: "z1-10",
      titlu: "Cine pe cine mănâncă",
      emoji: "🔗",
      incearca: {
        emoji: "🔗",
        titlu: "Șirul tău de jucării",
        aiNevoie: ["4 jucării sau 4 desene mici"],
        pasi: ["Alege 4 jucării sau desenează 4 cercuri pe hârtie.", "Pune-le în rând: ființe mici ca plantele, animale mici, pești mici, câinele de mare.", "Treci cu degetul de la fiecare la cel care îl mănâncă."],
        ceObservi: "Șirul pornește din stânga, de la ființele mici ca plantele. Fiecare e mâncat de cel de după el, iar la capăt e câinele de mare.",
        cuAdult: false
      },
      adancime: 0,
      joc: {"tip": "lant", "cerinta": "Construiește șirul cine pe cine mănâncă. Începe cu cel care e mâncat primul.", "elemente": [{"emoji": "🌱", "nume": "ființe mici ca plantele"}, {"emoji": "🦐", "nume": "animale mici"}, {"emoji": "🐟", "nume": "pești mici"}, {"emoji": "🦈", "nume": "câinele de mare"}], "bravo": "Gata. Ființele mici ca plantele sunt mâncate de animale mici, iar la capăt e câinele de mare."},
      ceCrezi: {
        q: "Ceasul de adâncime arată 200 de metri. Se aprind farurile submarinului tău galben. Ce crezi că mănâncă balena albastră, cel mai mare animal de pe Pământ?",
        opts: ["Pești mari", "Delfini mici", "Animale mici, ca niște creveți"],
        ans: 2,
        explic: "Balena albastră mănâncă aproape numai animale mici, ca niște creveți."
      },
      bucati: [
        {
          text: "Cine pe cine mănâncă formează un șir, ca vagoanele unui tren. Primul vagon e mâncat de al doilea. Al doilea e mâncat de al treilea.",
          q: "Cum e primul din șir față de al doilea?",
          opts: ["E mâncat de al doilea", "Îl mănâncă pe al doilea", "Nu are legătură cu el"],
          ans: 0,
          dovada: "Primul vagon e mâncat de al doilea.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "primul vagon" }, { emoji: "🐟", nume: "al doilea" }, { emoji: "🦈", nume: "al treilea" }] },
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "La începutul șirului din ocean sunt ființele foarte mici care plutesc. Ele fac hrană din lumină. Animalele foarte mici din plancton le mănâncă.",
          q: "Cine mănâncă ființele mici care fac hrană din lumină?",
          opts: ["Animalele mici din plancton", "Delfinii", "Marsuinii"],
          ans: 0,
          dovada: "Animalele foarte mici din plancton le mănâncă.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "ființe mici ca plantele" }, { emoji: "🦐", nume: "animale mici" }] },
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "Animalele foarte mici sunt mâncate de pești mici. Peștii mici sunt apoi mâncați de vânători mai mari. Balena albastră, cel mai mare animal, mănâncă aproape numai animale mici, ca niște creveți.",
          q: "Cine mănâncă animalele foarte mici din șir?",
          opts: ["Peștii mici", "Câinele de mare", "Afalinii"],
          ans: 0,
          dovada: "Animalele foarte mici sunt mâncate de pești mici.",
          sursa: "https://noaa.gov/node/6419 https://www.fisheries.noaa.gov/species/blue-whale"
        },
        {
          text: "În Marea Neagră, câinele de mare mănâncă mai ales pești mici. Așa ajungem la un șir cu patru trepte. Primele sunt ființele mici ca plantele, animalele mici și peștii mici. Ultimul e câinele de mare.",
          q: "Cine e ultimul din șirul din Marea Neagră?",
          opts: ["Câinele de mare", "Animalele mici", "Peștii mici"],
          ans: 0,
          dovada: "Ultimul e câinele de mare.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "ființe mici ca plantele" }, { emoji: "🦐", nume: "animale mici" }, { emoji: "🐟", nume: "pești mici" }, { emoji: "🦈", nume: "câinele de mare" }] },
          sursa: "https://avesis.cu.edu.tr/yayin/a69136c8-1c5c-4647-b814-f0887226f9bd/age-growth-reproduction-and-feeding-of-the-spurdog-squalus-acanthias-linnaeus-1758-in-the-south-eastern-black-sea"
        }
      ],
      foto: []
    }
  ]
});
