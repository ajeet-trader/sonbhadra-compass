import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { ExternalLink } from "lucide-react";

const POWER_PLANTS = [
  { name: "NTPC Rihand Super Thermal Power Station",  owner: "NTPC Ltd.",  location: "Shaktinagar",   mw: 3000,  fuel: "Coal",    since: 1988, note: "3 stages × 1000 MW; serves UP, Bihar, Delhi, HP grids" },
  { name: "Anpara Thermal Power Station (A+B+C+D)",   owner: "UPRVUNL",   location: "Anpara",        mw: 2630,  fuel: "Coal",    since: 1986, note: "Largest UPRVUNL station; 2630 MW total installed" },
  { name: "Renusagar Power Station",                  owner: "Hindalco",  location: "Renusagar",     mw: 2200,  fuel: "Captive", since: 1967, note: "Captive power for Hindalco aluminium smelter; oldest plant" },
  { name: "NTPC Vindhyachal (partial in dist.)",      owner: "NTPC Ltd.",  location: "Vindhyachal",  mw: 1500,  fuel: "Coal",    since: 1987, note: "Part of Madhya Pradesh plant; some operations in district" },
  { name: "Obra Thermal Power Station",               owner: "UPRVUNL",   location: "Obra",          mw: 1158,  fuel: "Coal",    since: 1967, note: "Historic station; major renovation 2018–22" },
  { name: "Singrauli Super Thermal Power Station",    owner: "NTPC Ltd.",  location: "Shaktinagar",   mw: 2000,  fuel: "Coal",    since: 1984, note: "Operated from Singrauli side; shared infrastructure" },
];

const POWER_CHART = POWER_PLANTS.map(p => ({ name: p.name.split("(")[0].trim().split(" ").slice(0,4).join(" "), mw: p.mw, owner: p.owner }));

const INDUSTRIES = [
  { name: "Northern Coalfields Limited (NCL)", sector: "Coal Mining", type: "PSU", hq: "Singrauli", desc: "CIL subsidiary operating 10+ open-cast mines in Singrauli–Sonbhadra coal belt. Among India's largest coal producers.", mines: ["Jayant", "Amlohri", "Dudhichua", "Nigahi", "Khadia"] },
  { name: "Hindalco Industries Ltd.", sector: "Aluminium", type: "Private", hq: "Renukoot", desc: "One of world's largest aluminium producers. Renukoot smelter (1958) processes Odisha bauxite using Rihand electricity.", mines: [] },
  { name: "Churk Cement Works", sector: "Cement", type: "Private", hq: "Churk, Chopan", desc: "UP's oldest cement plant (1920s). Churk's limestone reserves have supported cement manufacturing for 100+ years.", mines: [] },
  { name: "Dalmia Cement (Bharat) Ltd.", sector: "Cement", type: "Private", hq: "Obra", desc: "Major cement plant using local limestone and Rihand reservoir water. Supplies to central and eastern UP.", mines: [] },
  { name: "SECL / CIL Mines (partial)", sector: "Coal Mining", type: "PSU", hq: "Bilaspur (CG)", desc: "Some coal seams extend across the Chhattisgarh border; joint operations in southern Sonbhadra blocks.", mines: [] },
  { name: "Rihand Dam & Power (UPJVNL)", sector: "Hydropower", type: "PSU", hq: "Chopan", desc: "50 MW hydropower station at Rihand Dam (Pipri). One of UP's early power infrastructure projects (1962).", mines: [] },
];

const MINERALS = [
  { mineral: "Coal", reserves: "Part of Singrauli coalfield; ~5 billion tonne (est.)", use: "Power generation, domestic" },
  { mineral: "Limestone", reserves: "Abundant; Churk area rich deposits", use: "Cement manufacturing" },
  { mineral: "Corundum", reserves: "Found in Obra & Babhani blocks", use: "Abrasives, industrial" },
  { mineral: "Pyrophyllite", reserves: "Myorpur block; minor deposits", use: "Ceramics, paint fillers" },
  { mineral: "Bauxite", reserves: "Minor deposits in south Sonbhadra", use: "Aluminium (minor)" },
  { mineral: "Silica Sand", reserves: "Son riverbed; commercial extraction", use: "Glass, construction" },
];

const AGRI = [
  { crop: "Paddy (Rice)", area: "~1.8 lakh ha", season: "Kharif", yield: "~28 lakh quintal" },
  { crop: "Wheat", area: "~0.9 lakh ha", season: "Rabi", yield: "~18 lakh quintal" },
  { crop: "Arhar (Tur Dal)", area: "~0.4 lakh ha", season: "Kharif", yield: "~2.8 lakh quintal" },
  { crop: "Maize", area: "~0.35 lakh ha", season: "Kharif", yield: "~3.5 lakh quintal" },
  { crop: "Minor Forest Produce", area: "Entire forest belt", season: "Year-round", yield: "Mahua, tendu, bamboo, honey" },
];

export default function Economy() {
  const totalMW = POWER_PLANTS.reduce((s, p) => s + p.mw, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Economy & Industry</h1>
        <p className="text-muted-foreground">Sonbhadra — UP's major industrial hub, significant energy-generating district, and mineral-rich region · Data: CEA / NTPC / NCL public records</p>
      </div>

      {/* Key facts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Installed Capacity", value: `${totalMW.toLocaleString("en-IN")} MW`, sub: "Thermal + hydro (in/near district)", alert: false },
          { label: "Share of UP Power Output", value: "Significant", sub: "Hosts multiple major thermal plants (est. — verify CEA)", alert: false },
          { label: "Coal Reserves", value: "~5 billion T", sub: "Singrauli–Sonbhadra coalfield", alert: false },
          { label: "Major PSUs / MNCs", value: "NTPC, NCL, Hindalco, UPRVUNL", sub: "Primary employers", alert: false },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Power chart */}
      <Card>
        <CardHeader>
          <CardTitle>⚡ Power Plant Installed Capacity (MW)</CardTitle>
          <CardDescription>Combined installed capacity of plants in or operationally associated with the Sonbhadra–Singrauli region: ~{totalMW.toLocaleString("en-IN")} MW (note: some plants like Vindhyachal and Singrauli STPS straddle district/state boundaries — see table). Source: NTPC / UPRVUNL public disclosures; CEA installed capacity report.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={POWER_CHART} layout="vertical" margin={{ left: 20, right: 60, top: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tickFormatter={v => `${v}MW`} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" width={200} tick={{ fontSize: 10 }} />
              <Tooltip formatter={(v: number) => [`${v.toLocaleString("en-IN")} MW`]} />
              <Bar dataKey="mw" name="Installed Capacity (MW)" radius={[0, 4, 4, 0]}>
                {POWER_CHART.map((entry, i) => (
                  <Cell key={entry.name} fill={["#1a3a2a","#2d6a4f","#40916c","#52b788","#74c69d","#95d5b2"][i % 6]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Power plants table */}
      <Card>
        <CardHeader>
          <CardTitle>Major Power Plants</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                <th className="text-left py-2 pr-4">Plant</th>
                <th className="text-left py-2 pr-4">Owner</th>
                <th className="text-left py-2 pr-4">Location</th>
                <th className="text-right py-2 pr-4">MW</th>
                <th className="text-left py-2 pr-4">Since</th>
                <th className="text-left py-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {POWER_PLANTS.map(p => (
                <tr key={p.name} className="border-b hover:bg-muted/30">
                  <td className="py-2 pr-4 font-medium text-xs max-w-xs leading-tight">{p.name}</td>
                  <td className="py-2 pr-4 text-muted-foreground text-xs">{p.owner}</td>
                  <td className="py-2 pr-4 text-muted-foreground text-xs">{p.location}</td>
                  <td className="text-right py-2 pr-4 font-mono font-semibold text-primary">{p.mw.toLocaleString("en-IN")}</td>
                  <td className="py-2 pr-4 text-muted-foreground text-xs">{p.since}</td>
                  <td className="py-2 text-muted-foreground text-xs max-w-xs">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Industries */}
      <Card>
        <CardHeader>
          <CardTitle>Major Industries</CardTitle>
          <CardDescription>PSUs, private sector, and anchor employers in Sonbhadra</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          {INDUSTRIES.map(ind => (
            <div key={ind.name} className="border rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-start gap-2">
                <p className="font-semibold text-sm leading-tight">{ind.name}</p>
                <Badge variant={ind.type === "PSU" ? "default" : "outline"} className="text-xs shrink-0">{ind.type}</Badge>
              </div>
              <div className="flex gap-2 text-xs text-muted-foreground">
                <span className="px-2 py-0.5 bg-muted rounded">{ind.sector}</span>
                <span>HQ: {ind.hq}</span>
              </div>
              <p className="text-sm text-muted-foreground">{ind.desc}</p>
              {ind.mines.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {ind.mines.map(m => <span key={m} className="text-xs px-2 py-0.5 bg-amber-50 text-amber-800 rounded">{m} Mine</span>)}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Minerals */}
      <Card>
        <CardHeader>
          <CardTitle>🪨 Mineral Resources</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                <th className="text-left py-2 pr-4">Mineral</th>
                <th className="text-left py-2 pr-4">Reserves / Occurrence</th>
                <th className="text-left py-2">Primary Use</th>
              </tr>
            </thead>
            <tbody>
              {MINERALS.map(m => (
                <tr key={m.mineral} className="border-b hover:bg-muted/30">
                  <td className="py-2 pr-4 font-medium">{m.mineral}</td>
                  <td className="py-2 pr-4 text-muted-foreground text-xs">{m.reserves}</td>
                  <td className="py-2 text-muted-foreground text-xs">{m.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Agriculture */}
      <Card>
        <CardHeader>
          <CardTitle>🌾 Agriculture</CardTitle>
          <CardDescription>Despite industrial character, ~60% of population depends on agriculture and forest produce</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                <th className="text-left py-2 pr-4">Crop</th>
                <th className="text-right py-2 pr-4">Cultivated Area</th>
                <th className="text-left py-2 pr-4">Season</th>
                <th className="text-left py-2">Annual Output (est.)</th>
              </tr>
            </thead>
            <tbody>
              {AGRI.map(a => (
                <tr key={a.crop} className="border-b hover:bg-muted/30">
                  <td className="py-2 pr-4 font-medium">{a.crop}</td>
                  <td className="text-right py-2 pr-4 text-muted-foreground">{a.area}</td>
                  <td className="py-2 pr-4 text-muted-foreground">{a.season}</td>
                  <td className="py-2 text-muted-foreground">{a.yield}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Investor info */}
      <Card className="border-[#1a3a2a]/20 bg-[#1a3a2a]/5">
        <CardContent className="pt-4 space-y-3">
          <p className="font-semibold text-[#1a3a2a]">🏭 Investment Ecosystem</p>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div><strong>Industrial Zones:</strong> Renukoot, Waidhan, Anpara Colony, Churk Industrial Area, Pipri</div>
            <div><strong>Power Availability:</strong> Exceptional — district generates surplus; priority industry connection available</div>
            <div><strong>Connectivity:</strong> NH 39, NH 75E; Robertsganj and Chopan rail stations; Varanasi Airport 100 km</div>
          </div>
          <div className="flex gap-3 text-xs flex-wrap">
            <a href="https://niveshmitra.up.nic.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
              <ExternalLink className="h-3 w-3" /> Invest UP Portal
            </a>
            <a href="https://upsidc.co.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
              <ExternalLink className="h-3 w-3" /> UPSIDC
            </a>
            <a href="https://www.ntpc.co.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
              <ExternalLink className="h-3 w-3" /> NTPC Official
            </a>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground border-t pt-3">
        Data sourced from NTPC Annual Reports, UPRVUNL, NCL Annual Report 2023–24, Census of India 2011, and UP Agriculture Department statistics. MW figures represent installed/commissioned capacity; actual generation varies with plant availability. * Estimates for 2021–26.
      </p>
    </div>
  );
}
