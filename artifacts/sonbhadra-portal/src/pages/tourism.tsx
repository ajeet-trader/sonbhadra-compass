import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Navigation, ExternalLink } from "lucide-react";

const SPOTS = [
  {
    name: "Govind Ballabh Pant Sagar (Rihand Dam Lake)",
    type: "Reservoir / Dam",
    block: "Chopan",
    lat: 24.1823, lng: 83.0134,
    highlight: true,
    desc: "One of Asia's largest reservoirs by volume, created by Rihand Dam (1962) at Pipri, Chopan. Sprawling backwaters stretching across Sonbhadra, Singrauli and into MP. Boating, bird watching, and dramatic sunsets over the water.",
    best_time: "October – March",
    distance_varanasi: "~110 km",
    tags: ["Boating", "Photography", "Bird Watching"],
  },
  {
    name: "Vijaygarh Fort (Agori Fort)",
    type: "Historical Fort",
    block: "Robertsganj",
    lat: 24.7234, lng: 82.9512,
    highlight: false,
    desc: "Ancient fort of the Agori Rajas located on a rocky hilltop near Son River. The fort offers panoramic views of the Son valley and the surrounding Vindhya hills. Historical stone construction dating to medieval period.",
    best_time: "October – February",
    distance_varanasi: "~105 km",
    tags: ["History", "Trekking", "Photography"],
  },
  {
    name: "Muktinath Dham (Shakteshgarh Temple)",
    type: "Religious / Spiritual",
    block: "Obra",
    lat: 24.4301, lng: 83.2501,
    highlight: false,
    desc: "An important Shaivite pilgrimage site in the Vindhya hills. The temple is set in natural surroundings with a sacred tank and ancient rock carvings. Attracts devotees especially during Mahashivratri and Sawan months.",
    best_time: "November – March; Sawan (July–Aug)",
    distance_varanasi: "~120 km",
    tags: ["Pilgrimage", "Culture", "Festivals"],
  },
  {
    name: "Lodha Falls",
    type: "Waterfall",
    block: "Dudhi",
    lat: 24.1890, lng: 83.2210,
    highlight: false,
    desc: "A scenic seasonal waterfall in the forested tribal belt of Dudhi block, near the Jharkhand border. Best visited after the monsoon when water flow is at its peak. Set in dense Sal forest.",
    best_time: "August – November (post-monsoon)",
    distance_varanasi: "~150 km",
    tags: ["Nature", "Waterfall", "Trek"],
  },
  {
    name: "Mukha Falls (Belhatta Falls)",
    type: "Waterfall",
    block: "Chopan",
    lat: 24.5100, lng: 83.6800,
    highlight: false,
    desc: "A beautiful waterfall on the Kanhar River near Chopan. Surrounded by forests and rocky gorges. Popular weekend getaway for residents of Renukoot, Singrauli, and nearby areas.",
    best_time: "September – December",
    distance_varanasi: "~155 km",
    tags: ["Picnic", "Nature", "Waterfall"],
  },
  {
    name: "Churk – Cement Factory Heritage Area",
    type: "Industrial Heritage",
    block: "Chopan",
    lat: 24.5901, lng: 83.7456,
    highlight: false,
    desc: "Churk houses one of UP's oldest cement plants (1920s British era). The colonial-era infrastructure, chimneys and Son riverfront make this a unique industrial heritage stop. Son River boat rides available seasonally.",
    best_time: "October – March",
    distance_varanasi: "~160 km",
    tags: ["Heritage", "History", "River"],
  },
  {
    name: "Kaimur Wildlife Sanctuary (Buffer Zone)",
    type: "Wildlife / Nature",
    block: "Dudhi",
    lat: 24.3890, lng: 83.4123,
    highlight: false,
    desc: "The southern buffer zone of Kaimur WLS extends into Sonbhadra's Dudhi and Myorpur blocks. Leopard, sloth bear, sambar deer, wolf, and a rich bird population. Forest trails accessible through the Forest Department.",
    best_time: "November – April (dry season)",
    distance_varanasi: "~120 km",
    tags: ["Wildlife", "Safari", "Birding"],
  },
  {
    name: "Son River Ghats (Robertsganj)",
    type: "River / Ghat",
    block: "Robertsganj",
    lat: 24.6890, lng: 83.0890,
    highlight: false,
    desc: "The ghats on the Son River at Robertsganj are popular for evening walks and religious activities. The Ganges river dolphin (Platanista gangetica, an endangered species) is native to the Ganges–Son basin; presence in the Son River has been reported by wildlife observers. Peaceful riverside setting.",
    best_time: "October – March",
    distance_varanasi: "~100 km",
    tags: ["River", "Sunrise", "Pilgrimage"],
  },
  {
    name: "Singrauli–Renukoot Industrial Landscape",
    type: "Industrial / Unique",
    block: "Shaktinagar",
    lat: 24.2345, lng: 82.7234,
    highlight: false,
    desc: "The Renukoot–Waidhan industrial zone is India's most concentrated power-generation landscape. NTPC cooling towers, HINDALCO smelter, NCL coal mines, and Rihand dam backwaters create a dramatic industrial vista unlike anywhere else.",
    best_time: "Winter (October – February)",
    distance_varanasi: "~180 km",
    tags: ["Industrial", "Unique", "Photography"],
  },
  {
    name: "Sarlanagar Bird Sanctuary",
    type: "Bird Sanctuary",
    block: "Obra",
    lat: 24.4101, lng: 83.3456,
    highlight: false,
    desc: "A lesser-known bird watching destination in the Obra block with marshy areas and reservoir fringes attracting migratory water birds during winter. Particularly good for waders, painted storks, and kingfishers.",
    best_time: "November – February",
    distance_varanasi: "~135 km",
    tags: ["Birding", "Nature", "Photography"],
  },
  {
    name: "Vindhyachal Range Viewpoints",
    type: "Scenic / Nature",
    block: "Ghorawal",
    lat: 24.5890, lng: 83.1234,
    highlight: false,
    desc: "The Vindhya hills offer dramatic viewpoints over the Son River valley and the Sonbhadra plateau. Several viewpoints accessible via the Obra-Ghorawal road. Spectacular sunrises.",
    best_time: "October – March",
    distance_varanasi: "~95 km",
    tags: ["Scenic", "Sunrise", "Drive"],
  },
  {
    name: "Tribal Craft Village Trail (Dudhi–Babhani)",
    type: "Cultural / Tribal",
    block: "Dudhi",
    lat: 24.2178, lng: 83.2744,
    highlight: false,
    desc: "Village trails in Dudhi and Babhani blocks pass through Gond and Kol tribal villages known for bamboo crafts, traditional jewellery, and folk art. The Van Dhan Vikas Kendras (TRIFED) sell authentic tribal products.",
    best_time: "October – March",
    distance_varanasi: "~145 km",
    tags: ["Culture", "Tribal", "Craft"],
  },
  {
    name: "Anpara Dam & Reservoir",
    type: "Dam / Reservoir",
    block: "Anpara",
    lat: 24.1989, lng: 83.0712,
    highlight: false,
    desc: "The Anpara Thermal Power Station's cooling reservoir and canal system create scenic water bodies around the industrial township. The green belt around UPRVUNL is open for evening walks.",
    best_time: "October – February",
    distance_varanasi: "~135 km",
    tags: ["Nature", "Walk", "Water"],
  },
  {
    name: "Rihand Nagar Heritage Walk",
    type: "Heritage Walk",
    block: "Shaktinagar",
    lat: 24.3178, lng: 82.7456,
    highlight: false,
    desc: "Rihand Nagar (Waidhan) was a planned industrial township of the 1950s–60s era. The tree-lined avenues, NTPC colony architecture, and the Rihand reservoir shoreline make for a unique heritage walk.",
    best_time: "Year-round",
    distance_varanasi: "~185 km",
    tags: ["Heritage", "Walk", "History"],
  },
  {
    name: "Kanhar River Confluence (Tri-State Point)",
    type: "Geographic Wonder",
    block: "Dudhi",
    lat: 24.0890, lng: 83.4123,
    highlight: false,
    desc: "The Kanhar River forms the boundary between UP, Chhattisgarh, and Jharkhand. Near Dudhi, you can stand at a point closest to all three state borders, a unique geography enthusiast destination.",
    best_time: "October – March",
    distance_varanasi: "~165 km",
    tags: ["Unique", "Geography", "River"],
  },
];

const TYPE_COLORS: Record<string, string> = {
  "Reservoir / Dam": "bg-blue-100 text-blue-800",
  "Historical Fort": "bg-amber-100 text-amber-800",
  "Religious / Spiritual": "bg-purple-100 text-purple-800",
  "Waterfall": "bg-cyan-100 text-cyan-800",
  "Wildlife / Nature": "bg-green-100 text-green-800",
  "Bird Sanctuary": "bg-emerald-100 text-emerald-800",
  "Industrial Heritage": "bg-gray-100 text-gray-800",
  "River / Ghat": "bg-sky-100 text-sky-800",
  "Industrial / Unique": "bg-orange-100 text-orange-800",
  "Scenic / Nature": "bg-lime-100 text-lime-800",
  "Cultural / Tribal": "bg-rose-100 text-rose-800",
  "Dam / Reservoir": "bg-blue-100 text-blue-800",
  "Heritage Walk": "bg-stone-100 text-stone-800",
  "Geographic Wonder": "bg-violet-100 text-violet-800",
};

export default function Tourism() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Tourism & Heritage</h1>
        <p className="text-muted-foreground">Natural wonders, forts, waterfalls, tribal culture and India's energy heartland</p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Tourist Spots Listed", value: `${SPOTS.length}` },
          { label: "Distance from Varanasi", value: "~95–185 km" },
          { label: "Best Season", value: "Oct – March" },
          { label: "Nearest Rail Head", value: "Robertsganj / Chopan" },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
              <p className="text-xl font-bold text-primary">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Travel info */}
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-4 space-y-2 text-sm text-amber-900">
          <p className="font-semibold">🚆 How to Reach Sonbhadra</p>
          <div className="grid md:grid-cols-3 gap-3">
            <div><strong>By Train:</strong> Nearest stations — Robertsganj (Varanasi–Chopan line), Chopan (Mughal Sarai–Chopan). Direct trains from Varanasi (Mughal Sarai), Lucknow, Delhi.</div>
            <div><strong>By Road:</strong> NH 39 from Varanasi (~100 km, 2–3 hrs). NH 75E for Renukoot/Shaktinagar (~185 km). State highways connect all blocks.</div>
            <div><strong>Nearest Airport:</strong> Varanasi Airport (Lal Bahadur Shastri International) — ~100 km from Robertsganj. Prayagraj Airport ~185 km.</div>
          </div>
        </CardContent>
      </Card>

      {/* Featured spot */}
      {SPOTS.filter(s => s.highlight).map(s => (
        <Card key={s.name} className="border-primary overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-[#1a3a2a] to-[#40916c]" />
          <CardHeader>
            <div className="flex flex-wrap gap-2 items-center">
              <Badge className="bg-[#1a3a2a] text-white">Featured</Badge>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[s.type] ?? "bg-gray-100 text-gray-800"}`}>{s.type}</span>
            </div>
            <CardTitle className="text-xl">{s.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground">{s.desc}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">Best: {s.best_time}</span></div>
              <div className="flex items-center gap-1.5"><Navigation className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">{s.distance_varanasi} from Varanasi</span></div>
              <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">{s.block} Block</span></div>
              <a href={`https://maps.google.com/?q=${s.lat},${s.lng}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-primary hover:underline">
                <ExternalLink className="h-3.5 w-3.5" /><span>Open in Maps</span>
              </a>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {s.tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* All spots grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {SPOTS.filter(s => !s.highlight).map(s => (
          <Card key={s.name} className="flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start gap-2">
                <CardTitle className="text-base leading-tight">{s.name}</CardTitle>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${TYPE_COLORS[s.type] ?? "bg-gray-100 text-gray-800"}`}>{s.type}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-2">
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{s.block} Block</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{s.best_time}</span>
                <span className="flex items-center gap-1"><Navigation className="h-3 w-3" />{s.distance_varanasi} from Varanasi</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {s.tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}
                <a href={`https://maps.google.com/?q=${s.lat},${s.lng}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-primary hover:underline ml-auto">
                  <ExternalLink className="h-3 w-3" /> Maps
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-xs text-muted-foreground border-t pt-3">
        Tourist spot information compiled from UP Tourism, district records, and publicly available sources. Always verify current access conditions, especially for seasonal waterfalls and wildlife areas. Contact UP Tourism at uptourism.gov.in or call the District Tourism Office (Robertsganj) before planning a visit.
      </p>
    </div>
  );
}
