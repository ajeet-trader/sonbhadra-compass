import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

const POP_TREND = [
  { year: "2001", population: 13.63, literacy: 45.3, sex_ratio: 887 },
  { year: "2011", population: 18.63, literacy: 60.6, sex_ratio: 875 },
  { year: "2021*", population: 21.2,  literacy: 65.1, sex_ratio: 892 },
  { year: "2026*", population: 23.1,  literacy: 68.2, sex_ratio: 901 },
];

const DISTRICT_VS_UP = [
  { metric: "Literacy (%)", Sonbhadra: 60.6, UP: 67.7 },
  { metric: "Sex Ratio", Sonbhadra: 875, UP: 912 },
  { metric: "Urban Pop (%)", Sonbhadra: 14.2, UP: 22.3 },
  { metric: "ST Pop (%)", Sonbhadra: 21.0, UP: 0.6 },
];

const RIVERS = [
  { name: "Son River", length: "785 km (total)", origin: "Amarkantak, MP", note: "Main river of Sonbhadra, flows N-E through the district" },
  { name: "Rihand River", length: "145 km (district)", origin: "Matiranga hills, CG", note: "Tributory of Son; Rihand Dam creates GB Pant Sagar" },
  { name: "Kanhar River", length: "177 km (total)", origin: "Chhattisgarh plateau", note: "Forms UP-CG-JH tri-junction boundary" },
  { name: "Belandur River", length: "62 km (district)", origin: "Kaimur hills, UP", note: "Seasonal river in southern Sonbhadra" },
];

const TEHSILS = [
  { name: "Robertsganj", area: "~1,350 km²", villages: 312, blocks: "Robertsganj, Koni", note: "District HQ" },
  { name: "Ghorawal",    area: "~858 km²",   villages: 279, blocks: "Ghorawal",                            note: "Son river belt; agriculture zone" },
  { name: "Dudhi",       area: "~3,000 km²", villages: 563, blocks: "Dudhi, Babhani, Chopan",              note: "Largest tehsil by area; forested tribal zone; includes Chopan sub-division" },
  { name: "Obra",        area: "~1,580 km²", villages: 287, blocks: "Obra, Myorpur, Anpara, Shaktinagar",  note: "Industrial tehsil — power plants" },
];

export default function About() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">About Sonbhadra District</h1>
        <p className="text-muted-foreground">Geography, demography, history and administrative structure</p>
      </div>

      {/* Unique identity */}
      <Card className="border-[#1a3a2a] bg-gradient-to-r from-[#1a3a2a]/5 to-transparent">
        <CardContent className="pt-5">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="space-y-3 flex-1">
              <Badge className="bg-[#1a3a2a] text-white text-xs">Geographic Distinction</Badge>
              <h2 className="text-xl font-bold">Only district in India sharing borders with 4 states</h2>
              <p className="text-muted-foreground text-sm">
                Sonbhadra uniquely touches <strong>Madhya Pradesh</strong> (south-west), <strong>Chhattisgarh</strong> (south),
                <strong> Jharkhand</strong> (east), and <strong>Bihar</strong> (north-east) — making it a crossroads of culture, language, and ecology.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm shrink-0">
              {["↙ Madhya Pradesh", "↘ Chhattisgarh", "→ Jharkhand", "↗ Bihar"].map(s => (
                <div key={s} className="border rounded px-3 py-2 font-medium text-center text-xs">{s}</div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key facts grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Area", value: "6,788 km²", sub: "Vindhya & Kaimur ranges" },
          { label: "Coordinates", value: "23–25°N, 82–83°E", sub: "Eastern UP" },
          { label: "Population 2026*", value: "~23.1 lakh", sub: "18.6L in 2011 Census" },
          { label: "Literacy 2026*", value: "~68%", sub: "60.6% in 2011" },
          { label: "ST Population", value: "~21%", sub: "Gond, Kol, Baiga tribes" },
          { label: "Tehsils", value: "4", sub: "Robertsganj, Ghorawal, Dudhi, Obra" },
          { label: "Dev. Blocks", value: "10", sub: "All blocks below" },
          { label: "Villages", value: "1,441", sub: "1,265 Gram Panchayats" },
        ].map(f => (
          <Card key={f.label}>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{f.label}</p>
              <p className="text-lg font-bold text-primary">{f.value}</p>
              <p className="text-xs text-muted-foreground">{f.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Population & Literacy trend */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Population Trend</CardTitle>
            <CardDescription>2001–2026 (in lakh) · * = projected</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={POP_TREND} margin={{ left: 5, right: 15, top: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis domain={[10, 26]} tickFormatter={v => `${v}L`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => [`${v} lakh`]} />
                <Line type="monotone" dataKey="population" name="Population" stroke="#1a3a2a" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Literacy Rate Trend</CardTitle>
            <CardDescription>2001–2026 (%) · * = projected</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={POP_TREND} margin={{ left: 5, right: 15, top: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis domain={[30, 80]} tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => [`${v}%`]} />
                <Line type="monotone" dataKey="literacy" name="Literacy" stroke="#40916c" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Vs UP Average */}
      <Card>
        <CardHeader>
          <CardTitle>Sonbhadra vs. UP Average (2011 Census)</CardTitle>
          <CardDescription>Key development indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DISTRICT_VS_UP} margin={{ left: 5, right: 20, top: 5, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Sonbhadra" fill="#1a3a2a" radius={[3,3,0,0]} />
              <Bar dataKey="UP" fill="#95d5b2" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Rivers */}
      <Card>
        <CardHeader>
          <CardTitle>💧 River Systems</CardTitle>
          <CardDescription>Major rivers and water bodies defining Sonbhadra's landscape</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {RIVERS.map(r => (
            <div key={r.name} className="flex gap-4 border-b pb-3 last:border-0">
              <div className="shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-bold">
                {r.name[0]}
              </div>
              <div>
                <p className="font-semibold">{r.name}</p>
                <p className="text-xs text-muted-foreground">Length: {r.length} · Origin: {r.origin}</p>
                <p className="text-sm text-muted-foreground">{r.note}</p>
              </div>
            </div>
          ))}
          <div className="rounded-md bg-blue-50 border border-blue-100 p-3 text-sm text-blue-900">
            <strong>Govind Ballabh Pant Sagar (Rihand Reservoir):</strong> Created by Rihand Dam (1962) at Pipri, Chopan. With ~10,600 km² catchment and 10,613 MCM capacity — one of Asia's largest reservoirs. Supplies water to NTPC Rihand and multiple industries.
          </div>
        </CardContent>
      </Card>

      {/* Tehsils table */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Structure — 4 Tehsils · Source: sonbhadra.nic.in (Jun 2026)</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                <th className="text-left py-2 pr-4">Tehsil</th>
                <th className="text-right py-2 pr-4">Area (approx.)</th>
                <th className="text-right py-2 pr-4">Villages</th>
                <th className="text-left py-2 pr-4">Dev. Blocks</th>
                <th className="text-left py-2">Note</th>
              </tr>
            </thead>
            <tbody>
              {TEHSILS.map(t => (
                <tr key={t.name} className="border-b hover:bg-muted/30">
                  <td className="py-2 pr-4 font-semibold">{t.name}</td>
                  <td className="text-right py-2 pr-4">{t.area}</td>
                  <td className="text-right py-2 pr-4">{t.villages}</td>
                  <td className="py-2 pr-4 text-muted-foreground text-xs">{t.blocks}</td>
                  <td className="py-2 text-muted-foreground text-xs">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Tribes */}
      <Card>
        <CardHeader>
          <CardTitle>🌿 Tribal Communities</CardTitle>
          <CardDescription>Sonbhadra has one of UP's largest tribal populations (~21%)</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          {[
            { name: "Gond", note: "Largest tribal group; forest-based livelihoods; predominantly in Chopan, Dudhi, Myorpur blocks" },
            { name: "Kol (Kolam)", note: "Second largest; skilled weavers and farmers; spread across all blocks" },
            { name: "Baiga", note: "PVTG (Particularly Vulnerable Tribal Group); shifting cultivation traditions; Dudhi and Babhani" },
          ].map(t => (
            <div key={t.name} className="border rounded-lg p-3 space-y-1">
              <p className="font-semibold">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.note}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground border-t pt-3">
        * 2021 and 2026 figures are projections based on Census 2011 growth rates. 2021 Census data is yet to be officially released (delayed due to COVID-19). Sources: Census of India 2011, NIC Sonbhadra district page, UP State Planning Commission.
      </p>
    </div>
  );
}
