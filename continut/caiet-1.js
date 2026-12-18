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
      adancime: 0,
      ceCrezi: {
        q: "Până unde ajunge lumina soarelui în ocean?",
        opts: ["Câțiva metri", "Până la 1.000 de metri", "Până pe fund"],
        ans: 1,
        explic: "Lumina ajunge până pe la 1.000 de metri, dar e tot mai slabă. Mai jos e întuneric tot timpul."
      },
      bucati: [
        {
          text: "Oceanul are cinci etaje, ca un bloc foarte înalt. Oamenii de știință le numesc zone. Le deosebești după cât de multă lumină ajunge acolo.",
          q: "Câte zone are oceanul?",
          opts: ["Trei", "Cinci", "Șapte"],
          ans: 1,
          dovada: "Oceanul are cinci etaje",
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        },
        {
          text: "Primul etaj ține de la suprafață până la 200 de metri. E zona luminată. Aici ajunge destulă lumină cât să crească plantele mici din apă. Între 200 și 1.000 de metri e zona amurgului. Acolo lumina e foarte slabă.",
          q: "Unde e lumina foarte slabă?",
          opts: ["În zona luminată", "În zona amurgului", "La suprafața apei"],
          ans: 1,
          dovada: "Între 200 și 1.000 de metri e zona amurgului. Acolo lumina e foarte slabă.",
          sursa: "https://oceanexplorer.noaa.gov/facts/light-distributed.html"
        },
        {
          text: "Sub 1.000 de metri e întuneric tot timpul. Acolo e zona întunecată. De la 4.000 de metri începe câmpia adâncă, iar de la 6.000 de metri, gropile oceanului. Cea mai adâncă groapă coboară până la aproape 11.000 de metri.",
          q: "De la ce adâncime e întuneric tot timpul?",
          opts: ["De la 10 metri în jos", "De la 1.000 de metri în jos", "De la 11.000 de metri în jos"],
          ans: 1,
          dovada: "Sub 1.000 de metri e întuneric tot timpul.",
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        }
      ],
      foto: []
    },
    {
      id: "z1-02",
      titlu: "Planctonul: viețuitoare prea mici ca să le vezi",
      emoji: "🦠",
      adancime: 0,
      ceCrezi: {
        q: "De unde vine cam jumătate din oxigenul de pe Pământ?",
        opts: ["Din păduri", "Din ocean", "Din munți"],
        ans: 1,
        explic: "Cam jumătate din oxigenul Pământului vine din ocean. Cea mai mare parte e făcută de plancton."
      },
      bucati: [
        {
          text: "Planctonul e format din viețuitoare care plutesc în apă. Curenții și mareele le duc dintr-un loc în altul. De obicei sunt microscopice, adică prea mici ca să le vezi cu ochiul liber.",
          q: "Cum sunt de obicei viețuitoarele din plancton?",
          opts: ["Uriașe, cât balenele", "Microscopice, foarte mici", "Mari, cât niște pești"],
          ans: 1,
          dovada: "De obicei sunt microscopice",
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Oamenii de știință împart planctonul în două grupe: fitoplancton și zooplancton. Fitoplanctonul e format din plante microscopice. Zooplanctonul e format din animale.",
          q: "Din ce e format zooplanctonul?",
          opts: ["Din plante mici", "Din animale", "Din nisip fin"],
          ans: 1,
          dovada: "Zooplanctonul e format din animale.",
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Fitoplanctonul are nevoie de lumina soarelui. De aceea stă aproape de suprafața apei. Cu ajutorul luminii, el produce oxigen.",
          q: "De ce stă fitoplanctonul aproape de suprafață?",
          opts: ["Are nevoie de lumină", "Îi place apa caldă", "Fuge de peștii mari"],
          ans: 0,
          dovada: "Fitoplanctonul are nevoie de lumina soarelui.",
          sursa: "https://oceanservice.noaa.gov/facts/plankton.html"
        },
        {
          text: "Cam jumătate din oxigenul Pământului vine din ocean. Cea mai mare parte e produsă de plancton. Viețuitoarele din mare consumă aproape tot atât oxigen.",
          q: "Cât din oxigenul Pământului vine din ocean?",
          opts: ["Cam jumătate", "Aproape nimic", "Aproape tot"],
          ans: 0,
          dovada: "Cam jumătate din oxigenul Pământului vine din ocean.",
          sursa: "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
        }
      ],
      foto: [
        {
          emoji: "🦠",
          nume: "Prochlorococcus",
          adancime: 0,
          fapt: "Prochlorococcus e cea mai mică viețuitoare de pe Pământ care face fotosinteză. Produce până la 20% din oxigenul planetei.",
          sursa: "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
        }
      ]
    },
    {
      id: "z1-03",
      titlu: "Cum respiră peștii",
      emoji: "🐟",
      adancime: 20,
      ceCrezi: {
        q: "Cât oxigen are apa față de aer?",
        opts: ["Mai mult", "La fel de mult", "Mult mai puțin"],
        ans: 2,
        explic: "Apa are mult mai puțin oxigen decât aerul. De aceea prin branhiile peștilor trebuie să treacă multă apă."
      },
      bucati: [
        {
          text: "La fel ca noi, și peștii au nevoie de oxigen. Ei scot din corp și dioxidul de carbon. Dar în loc de plămâni, peștii folosesc branhii.",
          q: "Ce folosesc peștii în loc de plămâni?",
          opts: ["Branhii", "Aripioare", "Solzi"],
          ans: 0,
          dovada: "în loc de plămâni, peștii folosesc branhii",
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        },
        {
          text: "Branhiile sunt organe ramificate, aflate de o parte și de alta a capului. Sunt pline de vase de sânge foarte mici. Când peștele deschide gura, apa trece peste branhii.",
          q: "Când trece apa peste branhii?",
          opts: ["Când peștele doarme", "Când peștele deschide gura", "Când peștele înghite alge"],
          ans: 1,
          dovada: "Când peștele deschide gura, apa trece peste branhii.",
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        },
        {
          text: "Vasele mici de sânge din branhii iau oxigenul dizolvat în apă. Apoi sângele duce oxigenul prin tot corpul peștelui.",
          q: "Ce iau vasele de sânge din branhii?",
          opts: ["Oxigenul din apă", "Sarea din apă", "Hrana din apă"],
          ans: 0,
          dovada: "iau oxigenul dizolvat în apă",
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        },
        {
          text: "Apa are mult mai puțin oxigen decât aerul. De aceea peste branhiile peștelui trebuie să treacă multă apă. Peștii cu schelet de os au și o placă osoasă, numită opercul, care le apără branhiile.",
          q: "La ce folosește placa osoasă numită opercul?",
          opts: ["Apără branhiile", "Ajută peștele să înoate", "Ține peștele la fund"],
          ans: 0,
          dovada: "numită opercul, care le apără branhiile",
          sursa: "https://oceanconservancy.org/blog/2020/01/17/gills/"
        }
      ],
      foto: []
    },
    {
      id: "z1-04",
      titlu: "Delfinul urcă să respire aer",
      emoji: "🐬",
      adancime: 10,
      ceCrezi: {
        q: "De ce urcă delfinul la suprafața apei?",
        opts: ["Ca să mănânce", "Ca să ia aer", "Ca să se încălzească"],
        ans: 1,
        explic: "Ca să ia aer. Delfinul e mamifer și are plămâni, nu branhii."
      },
      bucati: [
        {
          text: "Delfinii sunt mamifere, nu pești. Peștii respiră cu branhii. Delfinii respiră aer, cu plămânii.",
          q: "Cu ce respiră un delfin?",
          opts: ["Cu branhii", "Cu plămâni", "Cu piele"],
          ans: 1,
          dovada: "Delfinii respiră aer, cu plămânii.",
          sursa: "https://oceanservice.noaa.gov/facts/dolphin.html"
        },
        {
          text: "Pe capul delfinului e o deschidere numită orificiu respirator. Ea funcționează ca un nas. Delfinul urcă des la suprafață ca să respire.",
          q: "La ce folosește delfinului orificiul de pe cap?",
          opts: ["Ca să vadă", "Ca să respire", "Ca să mănânce"],
          ans: 1,
          dovada: "Ea funcționează ca un nas.",
          sursa: "https://oceanservice.noaa.gov/facts/dolphin.html"
        },
        {
          text: "În Marea Neagră trăiesc trei feluri de delfini. Unul e afalinul. Altul e delfinul comun. Al treilea e marsuinul, numit și porc de mare.",
          q: "Câte feluri de delfini trăiesc în Marea Neagră?",
          opts: ["Două", "Trei", "Cinci"],
          ans: 1,
          dovada: "În Marea Neagră trăiesc trei feluri de delfini.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        },
        {
          text: "Afalinul e cel mai mare dintre cei trei delfini din Marea Neagră. Marsuinul e cel mai mic. El are sub 1,5 metri lungime.",
          q: "Care e cel mai mic delfin din Marea Neagră?",
          opts: ["Afalinul", "Delfinul comun", "Marsuinul"],
          ans: 2,
          dovada: "Marsuinul e cel mai mic.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        }
      ],
      foto: [
        {
          emoji: "🐬",
          nume: "Afalin",
          adancime: 10,
          fapt: "Afalinul e cel mai mare dintre cele trei feluri de delfini care trăiesc în Marea Neagră.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        },
        {
          emoji: "🐬",
          nume: "Marsuin",
          adancime: 10,
          fapt: "Marsuinul, numit și porc de mare, e cel mai mic delfin din Marea Neagră și are sub 1,5 metri lungime.",
          sursa: "https://www.greenpeace.org/romania/articol/79747/ghidul-delfinilor-din-marea-neagra-cine-sunt-si-cum-ii-recunosti-pe-locuitorii-de-sub-valuri/"
        }
      ]
    },
    {
      id: "z1-05",
      titlu: "Căluțul de mare: tatăl poartă ouăle",
      emoji: "🐠",
      adancime: 10,
      ceCrezi: {
        q: "Cine poartă ouăle căluțului de mare?",
        opts: ["Mama", "Tatăl", "Niciunul, ouăle stau în nisip"],
        ans: 1,
        explic: "Tatăl. Mama își pune ouăle în punga lui, iar el le poartă până ies puii."
      },
      bucati: [
        {
          text: "Căluții de mare fac întâi un dans de curtare. Apoi, femela își mută ouăle mature în punga masculului. Ouăle sunt fecundate acolo, în pungă.",
          q: "Unde ajung ouăle căluțului de mare?",
          opts: ["În nisip", "În punga masculului", "În burta femelei"],
          ans: 1,
          dovada: "femela își mută ouăle mature în punga masculului",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        },
        {
          text: "La căluții de mare, masculul rămâne însărcinat și își naște puii. Sarcina durează de obicei între două și patru săptămâni.",
          q: "Cât durează de obicei sarcina?",
          opts: ["Două-patru zile", "Două-patru săptămâni", "Două-patru luni"],
          ans: 1,
          dovada: "Sarcina durează de obicei între două și patru săptămâni.",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        },
        {
          text: "La sfârșit, burta masculului se strânge ritmic. Din pungă ies în apă de la câteva zeci până pe la 1.000 de pui. Puii sunt deja formați.",
          q: "Câți pui poate naște un mascul?",
          opts: ["Doar unul sau doi", "Câteva zeci sau mai mulți", "Exact zece"],
          ans: 1,
          dovada: "de la câteva zeci până pe la 1.000 de pui",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        }
      ],
      foto: [
        {
          emoji: "🐠",
          nume: "Căluț de mare",
          adancime: 10,
          fapt: "Masculul căluțului de mare rămâne însărcinat și naște de la câteva zeci până pe la 1.000 de pui.",
          sursa: "https://oceanservice.noaa.gov/facts/seahorse.html"
        }
      ]
    },
    {
      id: "z1-06",
      titlu: "Caracatița: trei inimi și sânge albastru",
      emoji: "🐙",
      adancime: 50,
      ceCrezi: {
        q: "Câte inimi are o caracatiță?",
        opts: ["Una", "Trei", "Opt"],
        ans: 1,
        explic: "Trei. Două pompează sângele prin branhii, iar a treia îl trimite în tot corpul."
      },
      bucati: [
        {
          text: "Caracatița are trei inimi. Două pompează sângele prin branhii. A treia trimite sângele cu oxigen în tot corpul.",
          q: "Câte inimi pompează sângele prin branhii?",
          opts: ["Una", "Două", "Trei"],
          ans: 1,
          dovada: "Două pompează sângele prin branhii.",
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        },
        {
          text: "Sângele caracatiței e albastru. Culoarea vine de la o proteină cu cupru, numită hemocianină. Ea duce oxigenul prin corp.",
          q: "De ce e albastru sângele caracatiței?",
          opts: ["Din cauza unei proteine cu cupru", "Din cauza algelor pe care le mănâncă", "Din cauza apei în care înoată"],
          ans: 0,
          dovada: "Culoarea vine de la o proteină cu cupru",
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        },
        {
          text: "Multe caracatițe își schimbă repede înfățișarea. Folosesc niște celule cu pigment din piele, numite cromatofori. Așa se camuflează, adică se ascund.",
          q: "Cu ce își schimbă caracatița înfățișarea?",
          opts: ["Cu cerneală", "Cu celule cu pigment din piele", "Cu solzi colorați"],
          ans: 1,
          dovada: "Folosesc niște celule cu pigment din piele, numite cromatofori.",
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        }
      ],
      foto: [
        {
          emoji: "🐙",
          nume: "Caracatiță",
          adancime: 50,
          fapt: "Caracatița are trei inimi și sânge albastru, care duce oxigenul cu ajutorul unei proteine cu cupru.",
          sursa: "https://www.pbs.org/wnet/nature/group/other-species/octopus/"
        }
      ]
    },
    {
      id: "z1-07",
      titlu: "Coralii sunt animale",
      emoji: "🪸",
      adancime: 10,
      ceCrezi: {
        q: "Coralii sunt plante sau animale?",
        opts: ["Plante", "Animale", "Pietre"],
        ans: 1,
        explic: "Sunt animale. Un coral e făcut din multe animale mici, numite polipi."
      },
      bucati: [
        {
          text: "Coralii sunt animale, nu plante. Ceea ce numim de obicei un coral e format din sute sau mii de animale mici. Ele se numesc polipi.",
          q: "Din ce e format un coral?",
          opts: ["Din mulți polipi mici", "Dintr-un singur animal mare", "Dintr-o plantă cu rădăcini"],
          ans: 0,
          dovada: "e format din sute sau mii de animale mici",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        },
        {
          text: "Polipii își prind hrana cu tentaculele. Tentaculele o înțeapă, la fel ca la o meduză.",
          q: "Cu ce își prinde polipul hrana?",
          opts: ["Cu dinții", "Cu tentaculele", "Cu rădăcinile"],
          ans: 1,
          dovada: "Polipii își prind hrana cu tentaculele.",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        },
        {
          text: "Fiecare polip își face un schelet de calcar. Scheletul are forma unei căni și îl apără.",
          q: "Din ce e scheletul unui polip?",
          opts: ["Din os", "Din calcar", "Din lemn"],
          ans: 1,
          dovada: "Fiecare polip își face un schelet de calcar.",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        },
        {
          text: "Unii corali trăiesc împreună cu niște alge. Coralul primește hrană de la alge. La rândul lui, coralul le e de folos algelor.",
          q: "Ce primește coralul de la alge?",
          opts: ["Hrană", "Scheletul", "Tentaculele"],
          ans: 0,
          dovada: "Coralul primește hrană de la alge.",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        }
      ],
      foto: [
        {
          emoji: "🪸",
          nume: "Polip de coral",
          adancime: 10,
          fapt: "Un coral e o colonie de sute sau mii de animale mici, numite polipi, care își prind hrana înțepând-o cu tentaculele.",
          sursa: "https://oceanexplorer.noaa.gov/facts/coral-animal.html"
        }
      ]
    },
    {
      id: "z1-08",
      titlu: "Broasca țestoasă de mare",
      emoji: "🐢",
      adancime: 10,
      ceCrezi: {
        q: "Unde își pune broasca țestoasă de mare ouăle?",
        opts: ["În apă, pe fund", "Pe o plajă cu nisip", "Pe stânci, lângă mal"],
        ans: 1,
        explic: "Pe o plajă cu nisip. Femela iese din mare ca să-și depună ouăle pe uscat."
      },
      bucati: [
        {
          text: "Broaștele țestoase de mare sunt reptile. Nu au branhii, așa că trebuie să iasă la suprafață ca să respire aer.",
          q: "Ce trebuie să facă o broască țestoasă de mare ca să respire?",
          opts: ["Să iasă la suprafață", "Să stea pe fund", "Să deschidă branhiile"],
          ans: 0,
          dovada: "trebuie să iasă la suprafață ca să respire aer",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "Femelele adulte se întorc pe uscat ca să-și depună ouăle. Ele aleg plajele cu nisip.",
          q: "Unde își depun ouăle femelele?",
          opts: ["Pe plaje cu nisip", "În alge", "Sub apă"],
          ans: 0,
          dovada: "Ele aleg plajele cu nisip.",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "O broască țestoasă verde depune în jur de 110 ouă într-un cuib. Ea face un cuib nou la fiecare două săptămâni, timp de câteva luni.",
          q: "Cam câte ouă depune o broască țestoasă verde într-un cuib?",
          opts: ["În jur de 11", "În jur de 110", "În jur de 1.100"],
          ans: 1,
          dovada: "în jur de 110 ouă într-un cuib",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        },
        {
          text: "După ce ies din cuib, puii înoată spre ape mai îndepărtate de țărm.",
          q: "Unde înoată puii după ce ies din cuib?",
          opts: ["Spre ape îndepărtate de țărm", "Înapoi spre plajă", "Spre locul unde au fost ouăle"],
          ans: 0,
          dovada: "puii înoată spre ape mai îndepărtate de țărm",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        }
      ],
      foto: [
        {
          emoji: "🐢",
          nume: "Broasca țestoasă verde",
          adancime: 10,
          fapt: "Broasca țestoasă verde face un cuib nou la fiecare două săptămâni, timp de câteva luni, și depune în jur de 110 ouă în fiecare.",
          sursa: "https://www.fisheries.noaa.gov/species/green-turtle"
        }
      ]
    },
    {
      id: "z1-09",
      titlu: "Rechinii nu au oase",
      emoji: "🦈",
      adancime: 100,
      ceCrezi: {
        q: "Din ce e făcut scheletul unui rechin?",
        opts: ["Din os", "Din cartilaj", "Din solzi"],
        ans: 1,
        explic: "Din cartilaj, nu din os. Cartilajul e mai ușor decât osul."
      },
      bucati: [
        {
          text: "Scheletul rechinilor e făcut din cartilaj, nu din os. Un schelet de cartilaj e mai ușor decât unul de os.",
          q: "Cum e un schelet de cartilaj față de unul de os?",
          opts: ["Mai greu", "Mai ușor", "La fel de greu"],
          ans: 1,
          dovada: "e mai ușor decât unul de os",
          sursa: "https://dlnr.hawaii.gov/sharks/anatomy/skeleton-and-buoyancy/"
        },
        {
          text: "În Marea Neagră trăiește un rechin numit câinele de mare. Numele lui științific e Squalus acanthias. Câinele de mare e un prădător.",
          q: "Cum se numește rechinul din Marea Neagră?",
          opts: ["Câinele de mare", "Porcul de mare", "Calul de mare"],
          ans: 0,
          dovada: "un rechin numit câinele de mare",
          sursa: "https://openaccess.mku.edu.tr/items/b4397ee1-9e89-42a8-8bda-28f05ef9c8ca"
        },
        {
          text: "Câinele de mare se hrănește în principal cu pești mici, cum ar fi merlanul și hamsia. Ca să-i prindă, folosește dinții ascuțiți.",
          q: "Ce mănâncă în principal câinele de mare?",
          opts: ["Pești mici", "Plancton", "Corali"],
          ans: 0,
          dovada: "se hrănește în principal cu pești mici",
          sursa: "https://avesis.cu.edu.tr/yayin/a69136c8-1c5c-4647-b814-f0887226f9bd/age-growth-reproduction-and-feeding-of-the-spurdog-squalus-acanthias-linnaeus-1758-in-the-south-eastern-black-sea"
        },
        {
          text: "Câinele de mare are spini mari la cele două înotătoare de pe spate. Femelele nu depun ouă. Ele nasc pui vii.",
          q: "Cum vin pe lume puii de câine de mare?",
          opts: ["Se nasc vii", "Ies din ouă", "Cresc într-o pungă"],
          ans: 0,
          dovada: "Ele nasc pui vii.",
          sursa: "https://www.fisheries.noaa.gov/species/atlantic-spiny-dogfish"
        }
      ],
      foto: [
        {
          emoji: "🦈",
          nume: "Câinele de mare",
          adancime: 100,
          fapt: "Câinele de mare e un rechin, iar femelele lui nasc pui vii, nu depun ouă.",
          sursa: "https://www.fisheries.noaa.gov/species/atlantic-spiny-dogfish"
        }
      ]
    },
    {
      id: "z1-10",
      titlu: "Cine pe cine mănâncă",
      emoji: "🔗",
      adancime: 0,
      ceCrezi: {
        q: "Cine stă la baza unui lanț trofic?",
        opts: ["Rechinii mari", "Plantele mici", "Delfinii"],
        ans: 1,
        explic: "Plantele mici. În ocean, ele sunt fitoplanctonul. Sus stau marii prădători."
      },
      bucati: [
        {
          text: "Un lanț trofic arată cine pe cine mănâncă. El pornește de la plantele de jos și ajunge la marii prădători de sus.",
          q: "De unde pornește un lanț trofic?",
          opts: ["De la plantele de jos", "De la prădătorii de sus", "De la delfini"],
          ans: 0,
          dovada: "pornește de la plantele de jos",
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "În ocean, la baza lanțului stă fitoplanctonul. El își face singur hrana. Zooplanctonul, adică animalele minuscule din plancton, mănâncă fitoplancton.",
          q: "Cine mănâncă fitoplanctonul?",
          opts: ["Zooplanctonul", "Câinele de mare", "Delfinii"],
          ans: 0,
          dovada: "Zooplanctonul, adică animalele minuscule din plancton, mănâncă fitoplancton.",
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "Zooplanctonul e mâncat de pești mici. Peștii mici sunt apoi mâncați de prădători mai mari.",
          q: "Cine mănâncă zooplanctonul?",
          opts: ["Peștii mici", "Fitoplanctonul", "Algele"],
          ans: 0,
          dovada: "Zooplanctonul e mâncat de pești mici.",
          sursa: "https://noaa.gov/node/6419"
        },
        {
          text: "În Marea Neagră, câinele de mare mănâncă în principal pești mici, cum ar fi merlanul și hamsia. Lanțul are deci patru verigi: fitoplancton, zooplancton, pești mici, câinele de mare.",
          q: "Care e a patra verigă a lanțului din Marea Neagră?",
          opts: ["Câinele de mare", "Zooplanctonul", "Fitoplanctonul"],
          ans: 0,
          dovada: "Lanțul are deci patru verigi: fitoplancton, zooplancton, pești mici, câinele de mare.",
          sursa: "https://avesis.cu.edu.tr/yayin/a69136c8-1c5c-4647-b814-f0887226f9bd/age-growth-reproduction-and-feeding-of-the-spurdog-squalus-acanthias-linnaeus-1758-in-the-south-eastern-black-sea"
        }
      ],
      foto: []
    }
  ]
});
