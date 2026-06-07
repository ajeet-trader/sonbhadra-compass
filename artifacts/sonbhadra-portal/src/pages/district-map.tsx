import { useEffect, useRef, useState } from "react";
import { useListProjects } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap, LayerGroup } from "leaflet";

/* ---- Static data ---- */
const BLOCK_HQS = [
  { name: "Robertsganj",  lat: 24.6877, lng: 83.0674, pop: "~3.2 lakh", gps: 112 },
  { name: "Chopan",       lat: 24.5214, lng: 83.7753, pop: "~2.1 lakh", gps: 156 },
  { name: "Obra",         lat: 24.4501, lng: 83.2987, pop: "~2.8 lakh", gps: 134 },
  { name: "Dudhi",        lat: 24.2178, lng: 83.2744, pop: "~1.9 lakh", gps: 178 },
  { name: "Babhani",      lat: 24.3156, lng: 82.9234, pop: "~1.7 lakh", gps: 143 },
  { name: "Ghorawal",     lat: 24.5789, lng: 83.1456, pop: "~2.0 lakh", gps: 121 },
  { name: "Myorpur",      lat: 24.4892, lng: 83.3128, pop: "~1.8 lakh", gps: 138 },
  { name: "Koni",         lat: 24.7021, lng: 82.9811, pop: "~1.6 lakh", gps: 98  },
  { name: "Anpara",       lat: 24.4178, lng: 83.3456, pop: "~2.2 lakh", gps: 89  },
  { name: "Shaktinagar",  lat: 24.3567, lng: 82.7890, pop: "~1.5 lakh", gps: 76  },
];

const POWER_PLANTS = [
  { name: "NTPC Rihand STPS",          lat: 24.2345, lng: 82.7234, mw: 3000, owner: "NTPC" },
  { name: "Anpara TPS (A+B+C+D)",      lat: 24.4178, lng: 83.3456, mw: 2630, owner: "UPRVUNL" },
  { name: "Renusagar Power Station",   lat: 24.2198, lng: 82.8234, mw: 2200, owner: "Hindalco" },
  { name: "Obra TPS",                  lat: 24.4501, lng: 83.2987, mw: 1158, owner: "UPRVUNL" },
  { name: "Singrauli STPS",            lat: 24.1980, lng: 82.6590, mw: 2000, owner: "NTPC" },
  { name: "Rihand Hydro Dam",          lat: 24.1823, lng: 83.0134, mw: 50,   owner: "UPJVNL" },
];

const TOURIST_SPOTS = [
  { name: "GB Pant Sagar (Rihand Dam)", lat: 24.1823, lng: 83.0134, type: "Reservoir" },
  { name: "Vijaygarh (Agori) Fort",     lat: 24.7234, lng: 82.9512, type: "Historical" },
  { name: "Churk Heritage Area",        lat: 24.5901, lng: 83.7456, type: "Industrial Heritage" },
  { name: "Lodha Falls",                lat: 24.1890, lng: 83.2210, type: "Waterfall" },
  { name: "Mukha Falls",                lat: 24.5100, lng: 83.6800, type: "Waterfall" },
  { name: "Kaimur WLS Buffer",          lat: 24.3890, lng: 83.4123, type: "Wildlife" },
  { name: "Son River Ghats",            lat: 24.6890, lng: 83.0890, type: "River Ghat" },
  { name: "Sarlanagar Birds",           lat: 24.4101, lng: 83.3456, type: "Bird Sanctuary" },
  { name: "Tribal Craft Trail (Dudhi)", lat: 24.2178, lng: 83.2744, type: "Cultural" },
];

const STATUS_COLOR: Record<string, string> = {
  "On Track": "#2d6a4f",
  "Completed": "#1a3a2a",
  "Delayed":   "#dc2626",
  "Cancelled": "#9ca3af",
};

type LayerKey = "blocks" | "power" | "tourism" | "projects" | "heatmap";

const LAYER_META: { key: LayerKey; label: string; emoji: string; color: string }[] = [
  { key: "blocks",   label: "Block HQs",      emoji: "🏛️", color: "#1a3a2a" },
  { key: "power",    label: "Power Plants",   emoji: "⚡", color: "#f59e0b" },
  { key: "tourism",  label: "Tourist Spots",  emoji: "🌿", color: "#0891b2" },
  { key: "projects", label: "Projects",       emoji: "🏗️", color: "#7c3aed" },
  { key: "heatmap",  label: "Delay Heatmap",  emoji: "🔥", color: "#dc2626" },
];

interface BlockStat {
  block: string;
  total: number;
  completed: number;
  delayed: number;
  on_track: number;
  cancelled: number;
  active: number;
  delay_rate: number;
  budget_crore: number;
  spent_crore: number;
  spend_rate: number;
  avg_completion: number;
}

function heatmapColor(delayRate: number): { fill: string; stroke: string; label: string } {
  if (delayRate === 0)    return { fill: "#22c55e", stroke: "#16a34a", label: "No delays" };
  if (delayRate < 15)     return { fill: "#86efac", stroke: "#22c55e", label: "Low" };
  if (delayRate < 30)     return { fill: "#fbbf24", stroke: "#d97706", label: "Moderate" };
  if (delayRate < 50)     return { fill: "#f97316", stroke: "#ea580c", label: "Elevated" };
  return                         { fill: "#dc2626", stroke: "#b91c1c", label: "High" };
}

export default function DistrictMap() {
  const mapRef = useRef<LeafletMap | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Partial<Record<LayerKey, LayerGroup>>>({});
  const [activeLayers, setActiveLayers] = useState<Set<LayerKey>>(new Set(["blocks", "power", "tourism"]));
  const [projectsLoaded, setProjectsLoaded] = useState(false);
  const [heatmapLoaded, setHeatmapLoaded] = useState(false);
  const [blockStats, setBlockStats] = useState<BlockStat[]>([]);
  const [selectedBlock, setSelectedBlock] = useState<BlockStat | null>(null);

  const { data: projectData } = useListProjects({ limit: 500 });

  /* ---- Fetch block heatmap data ---- */
  useEffect(() => {
    fetch("/api/district/block-heatmap")
      .then(r => r.json())
      .then((d: { blocks: BlockStat[] }) => {
        const sorted = [...d.blocks].sort((a, b) => b.delay_rate - a.delay_rate);
        setBlockStats(sorted);
      })
      .catch(() => {});
  }, []);

  /* ---- init map ---- */
  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;

    import("leaflet").then((L) => {
      if (!containerRef.current || mapRef.current) return;

      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(containerRef.current, { zoomControl: true, attributionControl: true })
        .setView([24.45, 83.05], 9);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(map);

      mapRef.current = map;

      /* ---- Block HQ layer ---- */
      const blockLayer = L.layerGroup();
      BLOCK_HQS.forEach(b => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="background:#1a3a2a;color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.4)">${b.name[0]}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        L.marker([b.lat, b.lng], { icon })
          .bindPopup(`<div style="min-width:160px"><b style="font-size:14px">${b.name} Block</b><br><span style="color:#555">Population: ${b.pop}</span><br><span style="color:#555">Gram Panchayats: ${b.gps}</span></div>`)
          .addTo(blockLayer);
        L.circle([b.lat, b.lng], { radius: 12000, color: "#1a3a2a", fillColor: "#40916c", fillOpacity: 0.06, weight: 1, dashArray: "4" }).addTo(blockLayer);
      });
      layerRefs.current.blocks = blockLayer;
      blockLayer.addTo(map);

      /* ---- Power Plants layer ---- */
      const powerLayer = L.layerGroup();
      POWER_PLANTS.forEach(p => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="background:#f59e0b;color:white;border-radius:4px;padding:2px 5px;font-size:10px;font-weight:bold;white-space:nowrap;border:1px solid #b45309;box-shadow:0 1px 4px rgba(0,0,0,.3)">⚡${p.mw}MW</div>`,
          iconSize: [null as any, null as any],
          iconAnchor: [30, 10],
        });
        L.marker([p.lat, p.lng], { icon })
          .bindPopup(`<div style="min-width:180px"><b>${p.name}</b><br><span style="color:#555">Owner: ${p.owner}</span><br><span style="color:#b45309;font-weight:bold">⚡ ${p.mw.toLocaleString("en-IN")} MW</span></div>`)
          .addTo(powerLayer);
      });
      layerRefs.current.power = powerLayer;
      powerLayer.addTo(map);

      /* ---- Tourist Spots layer ---- */
      const tourismLayer = L.layerGroup();
      TOURIST_SPOTS.forEach(t => {
        const icon = L.divIcon({
          className: "",
          html: `<div style="background:#0891b2;color:white;border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.3)">🌿</div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });
        L.marker([t.lat, t.lng], { icon })
          .bindPopup(`<div style="min-width:160px"><b>${t.name}</b><br><span style="color:#0891b2">${t.type}</span></div>`)
          .addTo(tourismLayer);
      });
      layerRefs.current.tourism = tourismLayer;
      tourismLayer.addTo(map);

      /* ---- Projects layer (added when data loads) ---- */
      layerRefs.current.projects = L.layerGroup();

      /* ---- Heatmap layer (added when data loads) ---- */
      layerRefs.current.heatmap = L.layerGroup();
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  /* ---- Add projects when API data arrives ---- */
  useEffect(() => {
    if (!projectData || projectsLoaded || !mapRef.current) return;
    import("leaflet").then((L) => {
      const projectLayer = layerRefs.current.projects!;
      (projectData.projects ?? []).forEach(p => {
        if (!p.latitude || !p.longitude) return;
        const color = STATUS_COLOR[p.status] ?? "#9ca3af";
        const icon = L.divIcon({
          className: "",
          html: `<div style="background:${color};border-radius:50%;width:10px;height:10px;border:1.5px solid white;box-shadow:0 1px 3px rgba(0,0,0,.4)"></div>`,
          iconSize: [10, 10],
          iconAnchor: [5, 5],
        });
        L.marker([p.latitude, p.longitude], { icon })
          .bindPopup(
            `<div style="min-width:200px;max-width:260px">` +
            `<b style="font-size:12px;line-height:1.4">${p.name}</b><br>` +
            `<span style="color:#555;font-size:11px">${p.department} · ${p.block}</span><br>` +
            `<span style="color:${color};font-weight:bold">${p.status}</span>` +
            ` &nbsp;|&nbsp; ₹${p.budget_crore} Cr` +
            `</div>`
          )
          .addTo(projectLayer);
      });
      if (activeLayers.has("projects")) projectLayer.addTo(mapRef.current!);
      setProjectsLoaded(true);
    });
  }, [projectData, projectsLoaded]);

  /* ---- Add heatmap when block stats arrive ---- */
  useEffect(() => {
    if (!blockStats.length || heatmapLoaded || !mapRef.current) return;
    import("leaflet").then((L) => {
      const heatLayer = layerRefs.current.heatmap!;
      const blockCoords: Record<string, [number, number]> = Object.fromEntries(
        BLOCK_HQS.map(b => [b.name, [b.lat, b.lng]])
      );

      blockStats.forEach(stat => {
        const coords = blockCoords[stat.block];
        if (!coords) return;
        const { fill, stroke } = heatmapColor(stat.delay_rate);

        L.circle(coords, {
          radius: 14000,
          color: stroke,
          fillColor: fill,
          fillOpacity: 0.45,
          weight: 2,
        })
          .bindPopup(buildHeatmapPopup(stat))
          .addTo(heatLayer);

        const icon = L.divIcon({
          className: "",
          html: `<div style="background:${fill};border:2px solid ${stroke};border-radius:50%;width:36px;height:36px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:pointer">
            <span style="font-size:9px;font-weight:700;color:#111;line-height:1">${stat.delay_rate}%</span>
            <span style="font-size:7px;color:#333;line-height:1">delay</span>
          </div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });

        L.marker(coords, { icon })
          .bindPopup(buildHeatmapPopup(stat))
          .addTo(heatLayer);
      });

      if (activeLayers.has("heatmap")) heatLayer.addTo(mapRef.current!);
      setHeatmapLoaded(true);
    });
  }, [blockStats, heatmapLoaded]);

  /* ---- Toggle layers ---- */
  const toggleLayer = (key: LayerKey) => {
    if (!mapRef.current) return;
    import("leaflet").then(() => {
      const layer = layerRefs.current[key];
      if (!layer) return;
      setActiveLayers(prev => {
        const next = new Set(prev);
        if (next.has(key)) {
          mapRef.current!.removeLayer(layer);
          next.delete(key);
        } else {
          layer.addTo(mapRef.current!);
          next.add(key);
        }
        return next;
      });
    });
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Interactive District Map</h1>
        <p className="text-muted-foreground">Sonbhadra — blocks, power plants, tourist spots, development projects and block delay heatmap</p>
      </div>

      {/* Layer toggles */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm text-muted-foreground font-medium">Layers:</span>
        {LAYER_META.map(l => (
          <button
            key={l.key}
            onClick={() => toggleLayer(l.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
              activeLayers.has(l.key)
                ? "text-white border-transparent shadow-sm"
                : "bg-background border-border text-muted-foreground hover:border-primary"
            }`}
            style={activeLayers.has(l.key) ? { backgroundColor: l.color, borderColor: l.color } : {}}
          >
            <span>{l.emoji}</span>
            {l.label}
            {l.key === "projects" && !projectsLoaded && activeLayers.has(l.key) && (
              <span className="text-xs opacity-70">loading…</span>
            )}
            {l.key === "heatmap" && !heatmapLoaded && activeLayers.has(l.key) && (
              <span className="text-xs opacity-70">loading…</span>
            )}
          </button>
        ))}
      </div>

      {/* Legends row */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium">Project status:</span>
          {Object.entries(STATUS_COLOR).map(([s, c]) => (
            <span key={s} className="flex items-center gap-1">
              <span style={{ background: c, borderRadius: "50%", display: "inline-block", width: 10, height: 10, border: "1.5px solid white", boxShadow: "0 1px 3px rgba(0,0,0,.3)" }} />
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium">Delay heatmap:</span>
          {[
            { label: "No delays (0%)",  fill: "#22c55e" },
            { label: "Low (<15%)",      fill: "#86efac" },
            { label: "Moderate (<30%)", fill: "#fbbf24" },
            { label: "Elevated (<50%)", fill: "#f97316" },
            { label: "High (≥50%)",     fill: "#dc2626" },
          ].map(({ label, fill }) => (
            <span key={label} className="flex items-center gap-1">
              <span style={{ background: fill, display: "inline-block", width: 12, height: 12, borderRadius: "3px", border: "1px solid rgba(0,0,0,.15)" }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Map container */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div ref={containerRef} style={{ height: "580px", width: "100%" }} />
        </CardContent>
      </Card>

      {/* Block Delay Heatmap table */}
      {blockStats.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <div className="px-4 pt-4 pb-2">
              <h2 className="font-semibold text-base">Block-wise Project Completion Status</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Delay rate = delayed ÷ active projects. Click a row to highlight on map.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/40 text-left">
                    <th className="px-4 py-2 font-medium text-muted-foreground">Block</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Total</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Done</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Active</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Delayed</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Delay rate</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Budget</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Spent %</th>
                    <th className="px-3 py-2 font-medium text-muted-foreground text-right">Avg completion</th>
                  </tr>
                </thead>
                <tbody>
                  {blockStats.map((s, i) => {
                    const { fill, label } = heatmapColor(s.delay_rate);
                    const isSelected = selectedBlock?.block === s.block;
                    return (
                      <tr
                        key={s.block}
                        onClick={() => setSelectedBlock(isSelected ? null : s)}
                        className={`border-b cursor-pointer transition-colors hover:bg-muted/30 ${isSelected ? "bg-muted/50" : i % 2 === 1 ? "bg-muted/10" : ""}`}
                      >
                        <td className="px-4 py-2 font-medium">{s.block}</td>
                        <td className="px-3 py-2 text-right">{s.total}</td>
                        <td className="px-3 py-2 text-right text-green-700">{s.completed}</td>
                        <td className="px-3 py-2 text-right">{s.active}</td>
                        <td className="px-3 py-2 text-right text-red-600">{s.delayed}</td>
                        <td className="px-3 py-2 text-right">
                          <span className="inline-flex items-center gap-1.5">
                            <span style={{ background: fill, display: "inline-block", width: 10, height: 10, borderRadius: "2px" }} />
                            <span className="font-medium">{s.delay_rate}%</span>
                            <span className="text-muted-foreground text-xs">({label})</span>
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right">₹{s.budget_crore.toFixed(0)} Cr</td>
                        <td className="px-3 py-2 text-right">{s.spend_rate}%</td>
                        <td className="px-3 py-2 text-right">{s.avg_completion}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {selectedBlock && (
              <div className="px-4 py-3 border-t bg-muted/20 text-sm space-y-1">
                <span className="font-semibold">{selectedBlock.block} Block details — </span>
                <span>{selectedBlock.total} projects tracked · ₹{selectedBlock.budget_crore.toFixed(1)} Cr total budget · ₹{selectedBlock.spent_crore.toFixed(1)} Cr spent · {selectedBlock.avg_completion}% avg completion · {selectedBlock.delayed} delayed out of {selectedBlock.active} active</span>
              </div>
            )}
            <p className="px-4 py-2 text-xs text-muted-foreground border-t">
              Source: Project data compiled from public portals. Verify individual project status at respective source portal links. Data updated {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Data note */}
      <p className="text-xs text-muted-foreground">
        Map data © <a href="https://openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap</a> contributors. Block boundaries are approximate circles for illustration only. Power plant and tourist spot coordinates are approximate. Project markers show only projects with recorded coordinates.
      </p>
    </div>
  );
}

function buildHeatmapPopup(stat: BlockStat): string {
  const { fill, label } = heatmapColor(stat.delay_rate);
  return `<div style="min-width:220px;font-family:sans-serif">
    <b style="font-size:14px">${stat.block} Block</b>
    <div style="margin:6px 0 4px;display:flex;align-items:center;gap:6px">
      <span style="background:${fill};display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid rgba(0,0,0,.15)"></span>
      <span style="font-weight:600">${stat.delay_rate}% delay rate</span>
      <span style="color:#777;font-size:11px">(${label})</span>
    </div>
    <table style="width:100%;font-size:12px;border-collapse:collapse">
      <tr><td style="color:#555;padding:2px 0">Total projects</td><td style="text-align:right;font-weight:600">${stat.total}</td></tr>
      <tr><td style="color:#555;padding:2px 0">Completed</td><td style="text-align:right;color:#15803d;font-weight:600">${stat.completed}</td></tr>
      <tr><td style="color:#555;padding:2px 0">Active</td><td style="text-align:right">${stat.active}</td></tr>
      <tr><td style="color:#555;padding:2px 0">Delayed</td><td style="text-align:right;color:#dc2626;font-weight:600">${stat.delayed}</td></tr>
      <tr><td style="color:#555;padding:2px 0">Budget</td><td style="text-align:right">₹${stat.budget_crore.toFixed(0)} Cr</td></tr>
      <tr><td style="color:#555;padding:2px 0">Spent</td><td style="text-align:right">₹${stat.spent_crore.toFixed(0)} Cr (${stat.spend_rate}%)</td></tr>
      <tr><td style="color:#555;padding:2px 0">Avg completion</td><td style="text-align:right">${stat.avg_completion}%</td></tr>
    </table>
  </div>`;
}
