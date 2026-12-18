// Caietul 1. Zona luminată (0 - 200 m)
// Format: vezi _teste/verifica.py și BRIEF-AJUTOR.md. Fiecare bucată are `sursa` și `dovada` copiată exact din `text`.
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
        aiNevoie: ["o fereastră", "hârtie și creion"],
        pasi: ["Uită-te pe fereastră la cel mai înalt bloc pe care îl vezi.", "Numără-i etajele. Un bloc cu 10 etaje are cam 30 de metri.", "Ghicește: câte blocuri cu 10 etaje, puse unul peste altul, ajung la 200 de metri?"],
        ceObservi: "Un bloc de 10 etaje încape cam de 7 ori în 200 de metri. Atât de adânc ajunge zona luminată, primul etaj al oceanului.",
        cuAdult: false
      },
      adancime: 0,
      joc: {"tip": "ordine", "cerinta": "Pune etajele oceanului în ordine, de sus în jos.", "elemente": [{"emoji": "☀️", "nume": "Zona luminată"}, {"emoji": "🌆", "nume": "Zona amurgului"}, {"emoji": "🌑", "nume": "Zona întunecată"}, {"emoji": "🏜️", "nume": "Câmpia adâncă"}, {"emoji": "🕳️", "nume": "Gropile oceanului"}], "bravo": "Gata. Ai coborât tot oceanul, etaj cu etaj."},
      ceCrezi: {
        q: "Până unde ajunge lumina soarelui în ocean?",
        opts: ["Doar câțiva metri", "Până la 1.000 de metri", "Până pe fundul oceanului"],
        ans: 1,
        explic: "Lumina ajunge până pe la 1.000 de metri, dar e tot mai slabă. Mai jos e întuneric tot timpul."
      },
      bucati: [
        {
          text: "Oceanul are cinci etaje, ca un bloc foarte înalt. La fiecare etaj ajunge mai multă sau mai puțină lumină. Oamenii de știință le numesc zone.",
          q: "Câte etaje are oceanul?",
          opts: ["Trei etaje", "Cinci etaje", "Șapte etaje"],
          ans: 1,
          dovada: "Oceanul are cinci etaje",
          vizual: { tip: "imagine", emoji: "🌊🏢", text: "oceanul are cinci etaje, ca un bloc" },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Primul etaj ține de la suprafață până la 200 de metri. Asta e cât un bloc de 70 de etaje. E zona luminată. Aici cresc plante mici. Între 200 și 1.000 de metri e zona amurgului. Acolo lumina e foarte slabă.",
          q: "Cât de adânc ajunge primul etaj al oceanului, cel luminat?",
          opts: ["Cam 20 de metri", "Cam 200 de metri", "Cam 2.000 de metri"],
          ans: 1,
          dovada: "Primul etaj ține de la suprafață până la 200 de metri.",
          vizual: { tip: "adancime", metri: 200 },
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Sub 1.000 de metri e întuneric tot timpul. De la 4.000 de metri începe câmpia adâncă. De la 6.000 de metri încep gropile oceanului. Cea mai adâncă groapă ajunge la aproape 11.000 de metri.",
          q: "De la ce adâncime e întuneric tot timpul?",
          opts: ["De la 10 metri în jos", "De la 1.000 de metri în jos", "De la 11.000 de metri în jos"],
          ans: 1,
          dovada: "Sub 1.000 de metri e întuneric tot timpul.",
          vizual: { tip: "adancime", metri: 1000 },
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z1-02",
      titlu: "Planctonul: animale și plante prea mici ca să le vezi",
      emoji: "🦠",
      incearca: {
        emoji: "🌬️",
        titlu: "Câte respirații vin din ocean",
        aiNevoie: ["10 bucăți de hârtie ruptă", "o foaie albastră"],
        pasi: ["Respiră liniștit, ca de obicei, și numără 10 respirații.", "Pune pe masă câte o bucată de hârtie pentru fiecare respirație.", "Mută jumătate dintre bucăți pe o foaie albastră: asta e oceanul."],
        ceObservi: "Pe foaia albastră sunt 5 bucăți. Cam jumătate din oxigenul Pământului vine din ocean și e făcut mai ales de plantele foarte mici care plutesc.",
        cuAdult: false
      },
      adancime: 0,
      ceCrezi: {
        q: "De unde vine cam jumătate din oxigenul de pe Pământ?",
        opts: ["Din păduri", "Din ocean", "Din munții înalți"],
        ans: 1,
        explic: "Cam jumătate din oxigenul Pământului vine din ocean. Oxigenul e partea din aer pe care o respiri. Cea mai mare parte e făcută de plancton."
      },
      bucati: [
        {
          text: "Planctonul e format din animale și plante care plutesc în apă. Curenții le duc dintr-un loc în altul. De obicei sunt atât de mici, încât nu le poți vedea cu ochiul liber.",
          q: "Cum sunt de obicei plantele și animalele din plancton?",
          opts: ["Uriașe, cât balenele", "Atât de mici că nu le vezi", "Mari, cât niște pești"],
          ans: 1,
          dovada: "De obicei sunt atât de mici, încât nu le poți vedea cu ochiul liber.",
          vizual: { tip: "imagine", emoji: "🦠💧", text: "prea mici ca să le vezi cu ochiul liber" },
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Sunt două feluri de plancton: plante foarte mici care plutesc și animale foarte mici. Stau împreună în apă, la lumină.",
          q: "Ce fel de animale sunt în plancton?",
          opts: ["Pești mari care înoată departe", "Animale foarte mici care plutesc", "Animale care stau lipite de fund"],
          ans: 1,
          dovada: "plante foarte mici care plutesc și animale foarte mici",
          vizual: { tip: "imagine", emoji: "🌱🦐", text: "plante mici și animale mici" },
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Plantele mici au nevoie de lumina soarelui, ca plantele din grădină. De aceea stau aproape de suprafața apei. Cu ajutorul luminii, ele fac oxigen.",
          q: "De ce stau plantele mici aproape de suprafață?",
          opts: ["Au nevoie de lumină", "Le place apa caldă", "Fug de peștii mari"],
          ans: 0,
          dovada: "Plantele mici au nevoie de lumina soarelui",
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Cam jumătate din oxigenul Pământului vine din ocean. Cea mai mare parte e făcută de plancton. Oxigenul e partea din aer pe care o respiri. Animalele și plantele din mare folosesc și ele aproape tot atât oxigen.",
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
          fapt: "Prochlorococcus e cea mai mică ființă vie care face oxigen din lumina soarelui. Face până la o cincime din oxigenul planetei.",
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
      joc: {"tip": "sortare", "cerinta": "Cu ce respiră?", "cutii": ["Cu plămânii", "Cu branhiile"], "elemente": [{"emoji": "🧒", "nume": "Tu", "cutie": 0}, {"emoji": "🐟", "nume": "Peștele", "cutie": 1}, {"emoji": "🐱", "nume": "Pisica", "cutie": 0}, {"emoji": "🦈", "nume": "Rechinul", "cutie": 1}, {"emoji": "🐶", "nume": "Câinele", "cutie": 0}]},
      ceCrezi: {
        q: "Cât oxigen are apa față de aer?",
        opts: ["Mai mult decât aerul", "La fel de mult ca aerul", "Mult mai puțin"],
        ans: 2,
        explic: "Apa are mult mai puțin oxigen decât aerul. De aceea prin branhiile peștilor trebuie să treacă multă apă."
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
          q: "Când trece apa peste branhii?",
          opts: ["Când peștele doarme", "Când peștele deschide gura", "Când peștele mănâncă alge"],
          ans: 1,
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
          text: "Apa are mult mai puțin oxigen decât aerul. De aceea peste branhii trebuie să treacă multă apă. Peștii cu oase au și o placă tare care le apără branhiile.",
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
      titlu: "Delfinul urcă să respire aer",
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
      joc: {"tip": "sortare", "cerinta": "Pește sau ca noi?", "cutii": ["E pește", "Respiră aer, ca noi"], "elemente": [{"emoji": "🐬", "nume": "Delfinul", "cutie": 1}, {"emoji": "🐟", "nume": "Peștele", "cutie": 0}, {"emoji": "🐬", "nume": "Marsuinul", "cutie": 1}, {"emoji": "🦈", "nume": "Rechinul", "cutie": 0}, {"emoji": "🐱", "nume": "Pisica", "cutie": 1}]},
      ceCrezi: {
        q: "De ce urcă delfinul la suprafața apei?",
        opts: ["Ca să mănânce", "Ca să ia aer", "Ca să se încălzească la soare"],
        ans: 1,
        explic: "Ca să ia aer. Delfinul respiră aer, cu plămânii, ca tine. Nu are branhii."
      },
      bucati: [
        {
          text: "Delfinul nu e pește. E ca noi, ca pisica și câinele: respiră aer și își hrănește puii cu lapte. Peștii respiră cu branhii. Delfinul respiră aer, cu plămânii.",
          q: "Cu ce respiră un delfin?",
          opts: ["Cu branhiile", "Cu plămânii", "Cu pielea"],
          ans: 1,
          dovada: "Delfinul respiră aer, cu plămânii.",
          vizual: { tip: "imagine", emoji: "🐬💨", text: "delfinul respiră aer, ca tine" },
          sursa: "https://oceanservice.noaa.gov/facts/dolphin.html"
        },
        {
          text: "Pe capul delfinului e o gaură mică. Gaura asta e ca un nas. Tu respiri pe nas, el respiră prin gaura de pe cap. Delfinul urcă des la suprafață ca să respire.",
          q: "La ce îi folosește delfinului gaura de pe cap?",
          opts: ["Ca să vadă", "Ca să respire", "Ca să mănânce"],
          ans: 1,
          dovada: "Gaura asta e ca un nas.",
          vizual: { tip: "imagine", emoji: "🐬👃", text: "nasul delfinului e pe cap" },
          sursa: "https://oceanservice.noaa.gov/facts/dolphin.html"
        },
        {
          text: "În Marea Neagră trăiesc trei feluri de delfini. Unul e afalinul. Altul e delfinul comun. Al treilea e marsuinul, numit și porc de mare.",
          q: "Câte feluri de delfini trăiesc în Marea Neagră?",
          opts: ["Două", "Trei", "Cinci"],
          ans: 1,
          dovada: "În Marea Neagră trăiesc trei feluri de delfini.",
          vizual: { tip: "numar", n: 3, emoji: "🐬" },
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        },
        {
          text: "Afalinul e cel mai mare dintre cei trei. Marsuinul e cel mai mic. El are sub 1,5 metri lungime, adică mai puțin decât mama ta.",
          q: "Care e cel mai mic delfin din Marea Neagră?",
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
          fapt: "Afalinul e cel mai mare dintre cei trei delfini care trăiesc în Marea Neagră.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        },
        {
          emoji: "🐬",
          nume: "Marsuin",
          adancime: 10,
          fapt: "Marsuinul, numit și porc de mare, e cel mai mic delfin din Marea Neagră. Are sub 1,5 metri lungime.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        }
      ]
    },
    {
      id: "z1-05",
      titlu: "Căluțul de mare: tatăl poartă ouăle",
      emoji: "🐠",
      incearca: {
        emoji: "📅",
        titlu: "Cât poartă tatăl ouăle",
        aiNevoie: ["un calendar"],
        pasi: ["Ia un calendar și pune degetul pe ziua de azi.", "Numără două săptămâni înainte și pune un semn.", "Numără patru săptămâni înainte și pune alt semn."],
        ceObservi: "Între cele două semne e cam cât poartă de obicei tatăl căluț de mare ouăle în pungă, până se nasc puii. E cam o lună.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "ordine", "cerinta": "Cum se nasc puii de căluț de mare? Pune pașii în ordine.", "elemente": [{"emoji": "💃", "nume": "Mama și tatăl dansează"}, {"emoji": "🥚", "nume": "Mama pune ouăle în punga tatălui"}, {"emoji": "🐠", "nume": "Tatăl poartă ouăle în pungă"}, {"emoji": "🐣", "nume": "Din pungă ies puii"}]},
      ceCrezi: {
        q: "Cine poartă ouăle căluțului de mare?",
        opts: ["Mama", "Tatăl", "Nimeni, ouăle stau în nisip"],
        ans: 1,
        explic: "Tatăl. Mama își pune ouăle în punga lui, iar el le poartă până ies puii."
      },
      bucati: [
        {
          text: "Căluții de mare fac întâi un dans împreună. Apoi mama își pune ouăle în punga tatălui. Acolo, în pungă, ouăle încep să se facă pui.",
          q: "Unde ajung ouăle căluțului de mare?",
          opts: ["În nisip", "În punga tatălui", "În burta mamei"],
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
          q: "Câți pui poate naște cel mult un căluț de mare tată?",
          opts: ["Până la 10", "Până la 100", "Până la 1.000"],
          ans: 2,
          dovada: "de la câteva zeci până la 1.000 de pui",
          vizual: { tip: "cantar", stanga: { emoji: "🐠", nume: "pui născuți de un tată, cel mult", cat: 1000 }, dreapta: { emoji: "🐠", nume: "dintre ei ajung mari, cam", cat: 5 }, text: "doar cam 5 din 1.000 de pui ajung mari" },
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        }
      ],
      foto: [
        {
          emoji: "🐠",
          nume: "Căluț de mare",
          adancime: 10,
          fapt: "Tatăl căluțului de mare rămâne însărcinat și naște de la câteva zeci până la 1.000 de pui.",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        }
      ]
    },
    {
      id: "z1-06",
      titlu: "Caracatița: trei inimi și sânge albastru",
      emoji: "🐙",
      incearca: {
        emoji: "❤️",
        titlu: "Una, două, trei inimi",
        aiNevoie: ["mâinile tale"],
        pasi: ["Pune mâna pe piept, în partea stângă, și simte cum bate inima ta.", "Ridică un deget: tu ai o inimă.", "Ridică acum trei degete: atâtea inimi are caracatița."],
        ceObservi: "Caracatița are trei inimi. Două trimit sângele la branhii, a treia în tot corpul. Sângele ei e albastru, pentru că are cupru.",
        cuAdult: false
      },
      adancime: 50,
      joc: {"tip": "sortare", "cerinta": "Adevărat sau fals, despre caracatiță?", "cutii": ["Adevărat", "Fals"], "elemente": [{"emoji": "❤️", "nume": "Are trei inimi", "cutie": 0}, {"emoji": "🩸", "nume": "Are sângele roșu, ca noi", "cutie": 1}, {"emoji": "🎨", "nume": "Își poate schimba culoarea", "cutie": 0}, {"emoji": "💙", "nume": "Are sângele albastru", "cutie": 0}, {"emoji": "1️⃣", "nume": "Are o singură inimă", "cutie": 1}]},
      ceCrezi: {
        q: "Câte inimi are o caracatiță?",
        opts: ["Una singură", "Trei", "Opt, câte una pentru fiecare braț"],
        ans: 1,
        explic: "Trei. Două trimit sângele la branhii, iar a treia îl trimite în tot corpul."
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
          opts: ["Are cupru în el", "Mănâncă alge albastre", "Apa îl face albastru"],
          ans: 0,
          dovada: "Sângele ei are cupru, metalul din firele electrice",
          vizual: { tip: "imagine", emoji: "🐙💙", text: "sânge albastru, pentru că are cupru" },
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        },
        {
          text: "Multe caracatițe își schimbă repede culoarea. Ele au în piele punguțe mici cu vopsea. Așa se ascund.",
          q: "Cu ce își schimbă caracatița culoarea?",
          opts: ["Cu cerneală", "Cu punguțe cu vopsea din piele", "Cu solzi colorați"],
          ans: 1,
          dovada: "Ele au în piele punguțe mici cu vopsea.",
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
      titlu: "Coralii sunt animale",
      emoji: "🪸",
      incearca: {
        emoji: "🪸",
        titlu: "Desenează un coral",
        aiNevoie: ["hârtie", "creioane colorate"],
        pasi: ["Desenează pe hârtie o cană mică. Așa e scheletul unui polip.", "Adaugă opt brațe subțiri care ies din cană.", "Desenează lângă ea încă 10 căni la fel, ca să ai un coral."],
        ceObservi: "Un coral adevărat e făcut din sute sau mii de polipi mici, ca cei desenați de tine. Cu brațele subțiri își prind hrana.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "sortare", "cerinta": "Animal sau plantă?", "cutii": ["Animal", "Plantă"], "elemente": [{"emoji": "🪸", "nume": "Coralul", "cutie": 0}, {"emoji": "🪼", "nume": "Meduza", "cutie": 0}, {"emoji": "🌿", "nume": "Iarba de mare", "cutie": 1}, {"emoji": "🐠", "nume": "Căluțul de mare", "cutie": 0}, {"emoji": "🌱", "nume": "Plantele mici din plancton", "cutie": 1}]},
      ceCrezi: {
        q: "Coralii sunt plante sau animale?",
        opts: ["Plante", "Animale", "Pietre"],
        ans: 1,
        explic: "Sunt animale. Un coral e făcut din multe animale mici, numite polipi."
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
          text: "Polipii își prind hrana cu niște brațe subțiri. Brațele o înțeapă, la fel ca o meduză. Polipii de la coralul de bambus au câte opt brațe.",
          q: "Cu ce își prinde polipul hrana?",
          opts: ["Cu dinții", "Cu brațele lui subțiri", "Cu rădăcinile"],
          ans: 1,
          dovada: "Polipii își prind hrana cu niște brațe subțiri.",
          vizual: { tip: "numar", n: 8, emoji: "〰️" },
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        },
        {
          text: "Fiecare polip își face un schelet tare, ca de piatră. Scheletul are forma unei căni și îl apără.",
          q: "Cum e scheletul unui polip?",
          opts: ["Tare, ca de piatră", "Moale, ca jeleul", "Din lemn"],
          ans: 0,
          dovada: "Fiecare polip își face un schelet tare, ca de piatră.",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        },
        {
          text: "Unii corali trăiesc împreună cu niște alge mici. Coralul primește hrană de la alge și le ajută și el la rândul lui.",
          q: "Ce primește coralul de la alge?",
          opts: ["Hrană", "Scheletul", "Brațele"],
          ans: 0,
          dovada: "Coralul primește hrană de la alge",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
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
        aiNevoie: ["orez sau fasole", "un castron"],
        pasi: ["Pune boabe de orez sau de fasole într-un castron. Nu le băga în gură.", "Numără 110 boabe, în grămezi de câte 10.", "Pune toate grămezile într-un castron și uită-te în el."],
        ceObservi: "Atâtea ouă pune o broască țestoasă verde într-un cuib. Ea face un cuib nou la fiecare două săptămâni, timp de câteva luni.",
        cuAdult: false
      },
      adancime: 10,
      joc: {"tip": "ordine", "cerinta": "Ce se întâmplă cu ouăle broaștei țestoase? Pune pașii în ordine.", "elemente": [{"emoji": "🐢", "nume": "Mama iese din mare pe plajă"}, {"emoji": "🥚", "nume": "Pune ouăle în nisip"}, {"emoji": "🐣", "nume": "Puii ies din cuib"}, {"emoji": "🌊", "nume": "Puii înoată departe de țărm"}]},
      ceCrezi: {
        q: "Unde își pune broasca țestoasă de mare ouăle?",
        opts: ["În apă, pe fund", "Pe o plajă cu nisip", "Pe stânci, lângă mal"],
        ans: 1,
        explic: "Pe o plajă cu nisip. Mama iese din mare ca să-și pună ouăle pe uscat."
      },
      bucati: [
        {
          text: "Broaștele țestoase de mare nu sunt pești. Ele nu au branhii. De aceea trebuie să urce la suprafață ca să respire aer, ca tine.",
          q: "Ce trebuie să facă o broască țestoasă de mare ca să respire?",
          opts: ["Să urce la suprafață", "Să stea pe fund", "Să deschidă branhiile"],
          ans: 0,
          dovada: "trebuie să urce la suprafață ca să respire aer",
          vizual: { tip: "imagine", emoji: "🐢💨", text: "urcă la suprafață ca să respire aer" },
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "Mamele țestoase se întorc pe uscat ca să-și pună ouăle. Ele aleg plajele cu nisip.",
          q: "Unde își pun ouăle mamele țestoase?",
          opts: ["Pe plaje cu nisip", "În alge", "Sub apă"],
          ans: 0,
          dovada: "Ele aleg plajele cu nisip.",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "O broască țestoasă verde pune în jur de 110 ouă într-un cuib. Asta e cam cât o cutie mare de bomboane mici. Ea face un cuib nou la fiecare două săptămâni, timp de câteva luni.",
          q: "Cam câte ouă pune o broască țestoasă verde într-un cuib?",
          opts: ["În jur de 11", "În jur de 110", "În jur de 1.100"],
          ans: 1,
          dovada: "în jur de 110 ouă într-un cuib",
          vizual: { tip: "numar", n: 110, emoji: "🥚" },
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "După ce ies din cuib, puii înoată departe de țărm.",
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
          fapt: "Broasca țestoasă verde face un cuib nou la fiecare două săptămâni, timp de câteva luni. În fiecare cuib pune în jur de 110 ouă.",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        }
      ]
    },
    {
      id: "z1-09",
      titlu: "Rechinii nu au oase",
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
      joc: {"tip": "sortare", "cerinta": "Os sau cartilaj?", "cutii": ["Os", "Cartilaj"], "elemente": [{"emoji": "🦈", "nume": "Scheletul rechinului", "cutie": 1}, {"emoji": "👃", "nume": "Vârful nasului tău", "cutie": 1}, {"emoji": "👂", "nume": "Urechea ta", "cutie": 1}, {"emoji": "🦵", "nume": "Piciorul tău, pe dinăuntru", "cutie": 0}]},
      ceCrezi: {
        q: "Din ce e făcut scheletul unui rechin?",
        opts: ["Din os", "Din cartilaj", "Din solzi tari"],
        ans: 1,
        explic: "Din cartilaj, nu din os. Cartilajul e mai ușor decât osul. Îl ai și tu în vârful nasului."
      },
      bucati: [
        {
          text: "Scheletul rechinilor e făcut din cartilaj, nu din os. Cartilajul e ce simți în vârful nasului sau în ureche: se îndoaie. Un schelet de cartilaj e mai ușor decât unul de os.",
          q: "Cum e un schelet de cartilaj față de unul de os?",
          opts: ["Mai greu", "Mai ușor", "La fel de greu"],
          ans: 1,
          dovada: "e mai ușor decât unul de os",
          vizual: { tip: "imagine", emoji: "🦈🦴", text: "schelet de cartilaj, mai ușor decât osul" },
          sursa: "https://dlnr.hawaii.gov/sharks/anatomy/skeleton-and-buoyancy/"
        },
        {
          text: "În Marea Neagră trăiește un rechin numit câinele de mare. E un vânător: prinde alte animale ca să le mănânce.",
          q: "Cum se numește rechinul din Marea Neagră?",
          opts: ["Câinele de mare", "Porcul de mare", "Calul de mare"],
          ans: 0,
          dovada: "un rechin numit câinele de mare",
          vizual: { tip: "imagine", emoji: "🦈🌊", text: "câinele de mare trăiește în Marea Neagră" },
          sursa: "https://openaccess.mku.edu.tr/items/b4397ee1-9e89-42a8-8bda-28f05ef9c8ca"
        },
        {
          text: "Câinele de mare mănâncă mai ales pești mici, cum ar fi merlanul și hamsia. Ca să-i prindă, folosește dinții ascuțiți.",
          q: "Ce mănâncă mai ales câinele de mare?",
          opts: ["Pești mici", "Plancton", "Corali"],
          ans: 0,
          dovada: "mănâncă mai ales pești mici",
          vizual: { tip: "lant", pasi: [{ emoji: "🐟", nume: "pești mici" }, { emoji: "🦈", nume: "câinele de mare" }] },
          sursa: "https://avesis.cu.edu.tr/yayin/a69136c8-1c5c-4647-b814-f0887226f9bd/age-growth-reproduction-and-feeding-of-the-spurdog-squalus-acanthias-linnaeus-1758-in-the-south-eastern-black-sea"
        },
        {
          text: "Câinele de mare are spini mari la cele două înotătoare de pe spate. Femelele nu pun ouă. Ele nasc pui vii. Femela crește până la 1,2 metri, ceva mai puțin decât tine.",
          q: "Cum vin pe lume puii de câine de mare?",
          opts: ["Se nasc vii", "Ies din ouă", "Cresc într-o pungă"],
          ans: 0,
          dovada: "Ele nasc pui vii.",
          vizual: { tip: "marime", emoji: "🦈", metri: 1.2, nume: "femela câinelui de mare", sub: true },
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
        pasi: ["Alege 4 jucării sau desenează 4 cercuri pe hârtie.", "Pune-le în rând: plante mici, animale mici, pești mici, câinele de mare.", "Treci cu degetul de la fiecare la cel care îl mănâncă."],
        ceObservi: "Totul pornește de la plantele mici, din stânga. Fiecare e mâncat de cel de după el, iar la capăt e câinele de mare.",
        cuAdult: false
      },
      adancime: 0,
      joc: {"tip": "lant", "cerinta": "Construiește șirul cine pe cine mănâncă. Începe cu cel care e mâncat primul.", "elemente": [{"emoji": "🌱", "nume": "plante mici"}, {"emoji": "🦐", "nume": "animale mici"}, {"emoji": "🐟", "nume": "pești mici"}, {"emoji": "🦈", "nume": "câinele de mare"}], "bravo": "Gata. Plantele mici sunt mâncate de animale mici, iar la capăt e câinele de mare."},
      ceCrezi: {
        q: "Cine e primul în șirul „cine pe cine mănâncă”?",
        opts: ["Rechinii mari", "Plantele mici", "Delfinii"],
        ans: 1,
        explic: "Plantele mici. În ocean sunt plantele foarte mici care plutesc. Sus stau animalele mari care vânează."
      },
      bucati: [
        {
          text: "Șirul „cine pe cine mănâncă” e ca o scară. Totul pornește de la plantele de jos. Sus stau animalele mari care vânează.",
          q: "De unde pornește șirul?",
          opts: ["De la plantele de jos", "De la vânătorii de sus", "De la delfini"],
          ans: 0,
          dovada: "Totul pornește de la plantele de jos.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "plante" }, { emoji: "🐟", nume: "animale" }, { emoji: "🦈", nume: "vânători mari" }] },
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "În ocean, la început sunt plantele foarte mici care plutesc. Ele își fac singure hrana din lumina soarelui. Animalele foarte mici din plancton le mănâncă.",
          q: "Cine mănâncă plantele mici care plutesc?",
          opts: ["Animalele mici din plancton", "Câinele de mare", "Delfinii"],
          ans: 0,
          dovada: "Animalele foarte mici din plancton le mănâncă.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "plante mici" }, { emoji: "🦐", nume: "animale mici" }] },
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "Animalele foarte mici sunt mâncate de pești mici. Peștii mici sunt apoi mâncați de vânători mai mari.",
          q: "Cine mănâncă animalele foarte mici?",
          opts: ["Peștii mici", "Plantele mici", "Algele"],
          ans: 0,
          dovada: "Animalele foarte mici sunt mâncate de pești mici.",
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "În Marea Neagră, câinele de mare mănâncă mai ales pești mici. De exemplu, merlanul și hamsia. Deci șirul are patru trepte: plante mici, animale mici, pești mici, câinele de mare.",
          q: "Care e a patra treaptă a șirului din Marea Neagră?",
          opts: ["Câinele de mare", "Animalele mici", "Plantele mici"],
          ans: 0,
          dovada: "Deci șirul are patru trepte: plante mici, animale mici, pești mici, câinele de mare.",
          vizual: { tip: "lant", pasi: [{ emoji: "🌱", nume: "plante mici" }, { emoji: "🦐", nume: "animale mici" }, { emoji: "🐟", nume: "pești mici" }, { emoji: "🦈", nume: "câinele de mare" }] },
          sursa: "https://avesis.cu.edu.tr/yayin/a69136c8-1c5c-4647-b814-f0887226f9bd/age-growth-reproduction-and-feeding-of-the-spurdog-squalus-acanthias-linnaeus-1758-in-the-south-eastern-black-sea"
        }
      ],
      foto: []
    }
  ]
});
