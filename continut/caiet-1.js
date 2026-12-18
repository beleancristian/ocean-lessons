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
        explic: "Lumina ajunge tot mai slabă până pe la 1.000 de metri. Mai jos e întuneric tot timpul."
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
          text: "Sub 1.000 de metri e întuneric tot timpul. Acolo e zona întunecată. De la 4.000 de metri începe câmpia adâncă, iar de la 6.000 de metri, gropile oceanului. Cea mai adâncă groapă coboară aproape 11.000 de metri.",
          q: "De unde e întuneric tot timpul?",
          opts: ["De sub 10 metri", "De sub 1.000 de metri", "De sub 11.000 de metri"],
          ans: 1,
          dovada: "Sub 1.000 de metri e întuneric tot timpul.",
          sursa: "https://noaa.gov/jetstream/ocean/layers-of-ocean"
        }
      ],
      foto: []
    }
  ]
});
