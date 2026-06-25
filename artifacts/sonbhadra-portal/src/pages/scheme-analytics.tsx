import React, { useMemo, useState } from "react";
import { useListProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, PieChart, Pie, Legend,
} from "recharts";
import { ArrowRight, TrendingUp, IndianRupee, AlertTriangle, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

/* ---- Department → short label ---- */
const SHORT_NAME: Record<string, string> = {
  "National Health Mission": "NHM",
  "Basic Shiksha Department": "Shiksha",
  "MGNREGA": "MGNREGA",
  "Jal Jeevan Mission": "JJM",
  "PMGSY": "PMGSY",
  "Agriculture Department UP": "Agri UP",
  "Pradhan Mantri Awas Yojana Gramin": "PMAY-G",
  "Urban Development UP": "Urban Dev",
  "UP Power Corporation": "UPPCL",
  "NTPC Limited (CSR)": "NTPC CSR",
  "Tribal Affairs Ministry": "Tribal Min",
  "NCL (CSR)": "NCL CSR",
  "Forest Department UP": "Forest UP",
  "Swachh Bharat Mission Gramin": "SBM-G",
  "National Rural Livelihood Mission": "NRLM",
  "UP Tourism": "Tourism",
  "Public Works Department": "PWD",
  "Water Resources Department": "Water Res",
  "Panchayati Raj UP": "PR UP",
  "Irrigation Department UP": "Irrigation",
  "NTPC Limited": "NTPC",
  "Hindalco Industries Ltd (CSR)": "Hindalco CSR",
  "Hindalco Industries Ltd": "Hindalco",
  "National Highways Authority of India": "NHAI",
  "Ministry of Railways": "Railways",
  "Ministry of Jal Shakti": "Jal Shakti",
  "Ministry of Housing & Urban Affairs": "MoHUA",
  "Ministry of New and Renewable Energy": "MNRE",
  "Ministry of Fisheries": "Fisheries",
  "Ministry of Commerce": "Commerce",
  "Ministry of Statistics (MPLADS)": "MPLADS",
  "MeitY": "MeitY",
  "MeitY (CSC SPV)": "CSC SPV",
  "MeitY / CSC SPV": "MeitY CSC",
  "Mining Department UP": "Mining UP",
  "UPRVUNL": "UPRVUNL",
  "UP New Energy Development Agency": "UPNEDA",
  "Northern Coalfields Limited": "NCL",
  "NTPC Renewable Energy Ltd": "NTPC RE",
  "Adani Foundation": "Adani Fdn",
  "Social Welfare Department UP": "Social UP",
  "Women & Child Development UP": "WCD UP",
  "ICDS Department UP": "ICDS",
  "Tribal Cooperative Marketing Federation": "TRIFED",
  "Animal Husbandry UP": "Animal Hsb",
  "Higher Education UP": "Higher Edu",
  "Technical Education UP": "Tech Edu",
  "UP Agriculture Department": "UP Agri",
  "UP Industrial Development": "UP Indus",
  "UP Skill Development Mission": "Skill Dev",
  "UP Pollution Control Board": "UPCB",
  "Swachh Bharat Mission Urban": "SBM-U",
  "Environment Ministry": "Environment",
  "Department of Telecom": "DoT",
  "Department of Telecom (USO Fund)": "USO Fund",
  "Department of Financial Services": "DFS",
  "District Planning Committee": "DPC",
  "Director General Mine Safety": "DGMS",
  "Robertsganj Nagar Palika": "Nagar Palika",
};

/* ---- Category grouping ---- */
const DEPT_CATEGORY: Record<string, string> = {
  "National Health Mission": "Health",
  "Basic Shiksha Department": "Education",
  "Higher Education UP": "Education",
  "Technical Education UP": "Education",
  "MGNREGA": "Rural Dev",
  "National Rural Livelihood Mission": "Rural Dev",
  "Panchayati Raj UP": "Rural Dev",
  "Jal Jeevan Mission": "Water",
  "Ministry of Jal Shakti": "Water",
  "Water Resources Department": "Water",
  "Irrigation Department UP": "Water",
  "PMGSY": "Roads",
  "Public Works Department": "Roads",
  "National Highways Authority of India": "Roads",
  "Ministry of Railways": "Roads",
  "Pradhan Mantri Awas Yojana Gramin": "Housing",
  "Ministry of Housing & Urban Affairs": "Housing",
  "Urban Development UP": "Housing",
  "Swachh Bharat Mission Gramin": "Sanitation",
  "Swachh Bharat Mission Urban": "Sanitation",
  "UP Power Corporation": "Energy",
  "NTPC Limited": "Energy",
  "NTPC Limited (CSR)": "Energy",
  "NTPC Renewable Energy Ltd": "Energy",
  "UPRVUNL": "Energy",
  "UP New Energy Development Agency": "Energy",
  "Ministry of New and Renewable Energy": "Energy",
  "Agriculture Department UP": "Agriculture",
  "UP Agriculture Department": "Agriculture",
  "Ministry of Fisheries": "Agriculture",
  "Animal Husbandry UP": "Agriculture",
  "Forest Department UP": "Environment",
  "Environment Ministry": "Environment",
  "UP Pollution Control Board": "Environment",
  "Tribal Affairs Ministry": "Tribal",
  "Tribal Cooperative Marketing Federation": "Tribal",
  "Social Welfare Department UP": "Social",
  "Women & Child Development UP": "Social",
  "ICDS Department UP": "Social",
  "Hindalco Industries Ltd": "Industry/CSR",
  "Hindalco Industries Ltd (CSR)": "Industry/CSR",
  "NCL (CSR)": "Industry/CSR",
  "Northern Coalfields Limited": "Industry/CSR",
  "Adani Foundation": "Industry/CSR",
  "Mining Department UP": "Industry/CSR",
  "Director General Mine Safety": "Industry/CSR",
  "MeitY": "Digital",
  "MeitY (CSC SPV)": "Digital",
  "MeitY / CSC SPV": "Digital",
  "Department of Telecom": "Digital",
  "Department of Telecom (USO Fund)": "Digital",
  "UP Skill Development Mission": "Digital",
};

const CATEGORY_COLORS: Record<string, string> = {
  "Health": "#c77dff",
  "Education": "#4cc9f0",
  "Rural Dev": "#52b788",
  "Water": "#48cae4",
  "Roads": "#f4a261",
  "Housing": "#e9c46a",
  "Sanitation": "#95d5b2",
  "Energy": "#ff6b35",
  "Agriculture": "#74c69d",
  "Environment": "#40916c",
  "Tribal": "#a8dadc",
  "Social": "#e76f51",
  "Industry/CSR": "#264653",
  "Digital": "#7b2d8b",
  "Other": "#adb5bd",
};

const BLOCKS = ["Robertsganj", "Ghorawal", "Chopan", "Babhani", "Myorpur", "Dudhi", "Koni", "Anpara", "Obra", "Shaktinagar"];

interface SchemeStats {
  dept: string; shortName: string; category: string; color: string;
  count: number; budget: number; spent: number;
  utilisation: number; delayed: number; completed: number;
  completionRate: number; avgCompletion: number;
  blocks: Record<string, { count: number; budget: number; delayed: number }>;
}

function fmt(v: number) { return `₹${v.toFixed(1)} Cr`; }

function BlockTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const filtered = payload.filter((p: any) => p.value > 0);
  return (
    <div className="bg-background border rounded-lg shadow-lg p-3 text-xs space-y-1 max-w-[220px]">
      <p className="font-semibold">{payload[0]?.payload?.block}</p>
      {filtered.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.fill }} />
          <span className="truncate">{p.name}: <strong>{p.value}</strong></span>
        </div>
      ))}
    </div>
  );
}

export default function SchemeAnalytics() {
  const { data, isLoading } = useListProjects({ limit: 500 });
  const [selectedScheme, setSelectedScheme] = useState<string | null>(null);
  const [sortCol, setSortCol] = useState<"budget" | "count" | "utilisation" | "delayed" | "completionRate">("budget");
  const [sortAsc, setSortAsc] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  /* ---- Compute scheme stats ---- */
  const schemes: SchemeStats[] = useMemo(() => {
    if (!data?.projects) return [];
    const map: Record<string, SchemeStats> = {};
    for (const p of data.projects) {
      if (!map[p.department]) {
        const cat = DEPT_CATEGORY[p.department] ?? "Other";
        map[p.department] = {
          dept: p.department,
          shortName: SHORT_NAME[p.department] ?? p.department.slice(0, 14),
          category: cat,
          color: CATEGORY_COLORS[cat] ?? "#adb5bd",
          count: 0, budget: 0, spent: 0, utilisation: 0,
          delayed: 0, completed: 0, completionRate: 0, avgCompletion: 0,
          blocks: {},
        };
      }
      const s = map[p.department];
      s.count += 1;
      s.budget += p.budget_crore;
      s.spent += p.spent_crore;
      s.avgCompletion += p.completion_percent;
      if (p.status === "Delayed") s.delayed += 1;
      if (p.status === "Completed") s.completed += 1;
      if (!s.blocks[p.block]) s.blocks[p.block] = { count: 0, budget: 0, delayed: 0 };
      s.blocks[p.block].count += 1;
      s.blocks[p.block].budget += p.budget_crore;
      if (p.status === "Delayed") s.blocks[p.block].delayed += 1;
    }
    return Object.values(map).map(s => ({
      ...s,
      budget: +s.budget.toFixed(2),
      spent: +s.spent.toFixed(2),
      utilisation: s.budget > 0 ? Math.round((s.spent / s.budget) * 100) : 0,
      completionRate: s.count > 0 ? Math.round((s.completed / s.count) * 100) : 0,
      avgCompletion: s.count > 0 ? Math.round(s.avgCompletion / s.count) : 0,
    }));
  }, [data]);

  /* ---- Category rollup ---- */
  const categoryStats = useMemo(() => {
    const map: Record<string, { count: number; budget: number; delayed: number; completed: number; color: string }> = {};
    for (const s of schemes) {
      if (!map[s.category]) map[s.category] = { count: 0, budget: 0, delayed: 0, completed: 0, color: s.color };
      map[s.category].count += s.count;
      map[s.category].budget += s.budget;
      map[s.category].delayed += s.delayed;
      map[s.category].completed += s.completed;
    }
    return Object.entries(map)
      .map(([name, v]) => ({ name, ...v, budget: +v.budget.toFixed(1) }))
      .sort((a, b) => b.budget - a.budget);
  }, [schemes]);

  const categories = ["All", ...categoryStats.map(c => c.name)];

  const filtered = useMemo(() =>
    categoryFilter === "All" ? schemes : schemes.filter(s => s.category === categoryFilter),
    [schemes, categoryFilter]);

  const sorted = useMemo(() =>
    [...filtered].sort((a, b) => {
      const diff = (a[sortCol] as number) - (b[sortCol] as number);
      return sortAsc ? diff : -diff;
    }),
    [filtered, sortCol, sortAsc]);

  const totalBudget = schemes.reduce((s, d) => s + d.budget, 0);
  const totalSpent = schemes.reduce((s, d) => s + d.spent, 0);
  const totalDelayed = schemes.reduce((s, d) => s + d.delayed, 0);
  const totalCompleted = schemes.reduce((s, d) => s + d.completed, 0);
  const overallUtil = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  /* ---- Block × Category heatmap ---- */
  const blockData = useMemo(() => {
    if (!data?.projects) return [];
    const map: Record<string, Record<string, number>> = {};
    for (const p of data.projects) {
      if (!map[p.block]) map[p.block] = {};
      const cat = DEPT_CATEGORY[p.department] ?? "Other";
      map[p.block][cat] = (map[p.block][cat] ?? 0) + 1;
    }
    return BLOCKS.map(block => ({ block, ...(map[block] ?? {}) }));
  }, [data]);

  /* ---- Selected scheme block breakdown ---- */
  const activeScheme = selectedScheme ? schemes.find(s => s.dept === selectedScheme) : null;
  const blockBreakdown = useMemo(() => {
    if (!activeScheme) return [];
    return BLOCKS.map(block => ({
      block,
      count: activeScheme.blocks[block]?.count ?? 0,
      budget: +(activeScheme.blocks[block]?.budget ?? 0).toFixed(1),
      delayed: activeScheme.blocks[block]?.delayed ?? 0,
    })).filter(b => b.count > 0).sort((a, b) => b.count - a.count);
  }, [activeScheme]);

  /* ---- Top 15 by budget for bar chart ---- */
  const top15 = useMemo(() =>
    [...schemes].sort((a, b) => b.budget - a.budget).slice(0, 15),
    [schemes]);

  function toggleSort(col: typeof sortCol) {
    if (sortCol === col) setSortAsc(a => !a);
    else { setSortCol(col); setSortAsc(false); }
  }
  function SortIcon({ col }: { col: typeof sortCol }) {
    if (sortCol !== col) return <span className="opacity-20 text-xs">↕</span>;
    return sortAsc ? <ChevronUp className="h-3 w-3 inline" /> : <ChevronDown className="h-3 w-3 inline" />;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Scheme Analytics</h1>
        <p className="text-muted-foreground">
          Scheme-wise and block-wise breakdown of all 300 tracked projects across {schemes.length} departments · Data compiled from public records; not official government budget
        </p>
      </div>

      {/* Summary stats */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-4">{[1,2,3,4].map(i => <Skeleton key={i} className="h-28 w-full" />)}</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: IndianRupee,   label: "Total Tracked Budget",  value: fmt(totalBudget),         sub: `${fmt(totalSpent)} spent (${overallUtil}%)`,                        color: "text-primary" },
            { icon: TrendingUp,    label: "Departments / Schemes",  value: schemes.length.toString(), sub: `${categoryStats.length} categories · ${data?.total} projects`,      color: "text-primary" },
            { icon: CheckCircle,   label: "Completed Projects",     value: totalCompleted.toString(), sub: `${Math.round(totalCompleted / (data?.total || 1) * 100)}% completion rate`, color: "text-emerald-700" },
            { icon: AlertTriangle, label: "Delayed Projects",       value: totalDelayed.toString(),   sub: "Across all schemes",                                               color: "text-destructive" },
          ].map(s => (
            <Card key={s.label} className={s.label === "Delayed Projects" ? "border-destructive/30" : ""}>
              <CardContent className="pt-4 flex items-center gap-3">
                <s.icon className={`h-8 w-8 shrink-0 ${s.color}`} />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
                  <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.sub}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Category budget bar + Block × Category stacked bar */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Budget by Category</CardTitle>
            <CardDescription>Sector-level allocation across all {schemes.length} departments</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-72 w-full" /> : (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={categoryStats} layout="vertical" margin={{ left: 10, right: 50, top: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tickFormatter={v => `₹${v}Cr`} tick={{ fontSize: 10 }} />
                  <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => [`₹${v.toFixed(1)} Cr`]} />
                  <Bar dataKey="budget" name="Budget (₹ Cr)" radius={[0, 3, 3, 0]}>
                    {categoryStats.map(c => <Cell key={c.name} fill={c.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Projects per Block by Sector</CardTitle>
            <CardDescription>Stacked project count across 10 development blocks</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-72 w-full" /> : (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={blockData} margin={{ top: 5, right: 10, left: 0, bottom: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="block" tick={{ fontSize: 9 }} angle={-40} textAnchor="end" interval={0} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip content={<BlockTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 10, paddingTop: 4 }} />
                  {categoryStats.map(c => (
                    <Bar key={c.name} dataKey={c.name} name={c.name} stackId="a" fill={c.color} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top 15 departments by budget */}
      <Card>
        <CardHeader>
          <CardTitle>Top 15 Departments by Budget</CardTitle>
          <CardDescription>Allocated vs spent (₹ Cr) — hover for values</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? <Skeleton className="h-64 w-full" /> : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={top15} layout="vertical" margin={{ left: 10, right: 60, top: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickFormatter={v => `₹${v}Cr`} tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="shortName" width={80} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v: number) => [`₹${v.toFixed(2)} Cr`]} />
                <Legend />
                <Bar dataKey="budget" name="Allocated" fill="#1a3a2a" radius={[0, 3, 3, 0]} />
                <Bar dataKey="spent"  name="Spent"     fill="#74c69d" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Sortable scheme table with category filter */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <CardTitle>All Departments — Summary Table</CardTitle>
              <CardDescription>Click column header to sort · Click a row to see block breakdown</CardDescription>
            </div>
            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setCategoryFilter(cat); setSelectedScheme(null); }}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                    categoryFilter === cat
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:border-primary hover:text-foreground"
                  }`}
                  style={categoryFilter === cat || cat === "All" ? {} : { borderLeftColor: CATEGORY_COLORS[cat] ?? "#adb5bd", borderLeftWidth: 3 }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {isLoading ? (
            <div className="space-y-2">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-10 w-full" />)}</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                  <th className="text-left py-2 pr-3">Department</th>
                  <th className="text-left py-2 pr-3">Category</th>
                  <th className="text-right py-2 pr-3 cursor-pointer select-none hover:text-foreground" onClick={() => toggleSort("count")}>Projects <SortIcon col="count" /></th>
                  <th className="text-right py-2 pr-3 cursor-pointer select-none hover:text-foreground" onClick={() => toggleSort("budget")}>Budget <SortIcon col="budget" /></th>
                  <th className="text-right py-2 pr-3 cursor-pointer select-none hover:text-foreground" onClick={() => toggleSort("utilisation")}>Utilisation <SortIcon col="utilisation" /></th>
                  <th className="text-right py-2 pr-3 cursor-pointer select-none hover:text-foreground" onClick={() => toggleSort("completionRate")}>Done% <SortIcon col="completionRate" /></th>
                  <th className="text-right py-2 cursor-pointer select-none hover:text-foreground" onClick={() => toggleSort("delayed")}>Delayed <SortIcon col="delayed" /></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map(s => {
                  const utilColor = s.utilisation >= 70 ? "text-primary" : s.utilisation >= 40 ? "text-amber-600" : "text-destructive";
                  const isSelected = selectedScheme === s.dept;
                  return (
                    <React.Fragment key={s.dept}>
                      <tr
                        className={`border-b cursor-pointer transition-colors ${isSelected ? "bg-muted/50 border-primary/30" : "hover:bg-muted/30"}`}
                        onClick={() => setSelectedScheme(isSelected ? null : s.dept)}
                      >
                        <td className="py-2 pr-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                            <div>
                              <p className="font-medium text-xs">{s.shortName}</p>
                              <p className="text-xs text-muted-foreground truncate max-w-[150px]">{s.dept}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 pr-3">
                          <Badge variant="outline" className="text-xs" style={{ borderColor: s.color, color: s.color }}>{s.category}</Badge>
                        </td>
                        <td className="text-right py-2 pr-3 font-mono tabular-nums">{s.count}</td>
                        <td className="text-right py-2 pr-3 font-mono tabular-nums text-xs">{fmt(s.budget)}</td>
                        <td className="text-right py-2 pr-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <div className="w-12 h-1.5 rounded-full bg-muted overflow-hidden">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${s.utilisation}%` }} />
                            </div>
                            <span className={`font-semibold tabular-nums text-xs w-8 text-right ${utilColor}`}>{s.utilisation}%</span>
                          </div>
                        </td>
                        <td className="text-right py-2 pr-3">
                          <span className="font-semibold text-xs text-emerald-700">{s.completionRate}%</span>
                        </td>
                        <td className="text-right py-2">
                          {s.delayed > 0
                            ? <Badge variant="destructive" className="text-xs">{s.delayed}</Badge>
                            : <span className="text-muted-foreground text-xs">—</span>}
                        </td>
                      </tr>
                      {isSelected && (
                        <tr>
                          <td colSpan={7} className="bg-muted/20 px-4 py-4 border-b border-primary/20">
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                              {s.shortName} — Block-level breakdown ({blockBreakdown.length} block{blockBreakdown.length !== 1 ? "s" : ""} active)
                            </p>
                            {blockBreakdown.length === 0 ? (
                              <p className="text-sm text-muted-foreground">No block data available.</p>
                            ) : (
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                                {blockBreakdown.map(b => (
                                  <div key={b.block} className="rounded-md border bg-background px-3 py-2 text-xs">
                                    <p className="font-semibold truncate">{b.block}</p>
                                    <p className="text-muted-foreground">{b.count} project{b.count !== 1 ? "s" : ""}</p>
                                    <p className="text-muted-foreground">{fmt(b.budget)}</p>
                                    {b.delayed > 0 && <p className="text-destructive font-medium">{b.delayed} delayed</p>}
                                  </div>
                                ))}
                              </div>
                            )}
                            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                              <span>Avg work completion: <strong className="text-foreground">{s.avgCompletion}%</strong></span>
                              <span>·</span>
                              <span>Completed: <strong className="text-emerald-700">{s.completed}</strong></span>
                              <span>·</span>
                              <span>On Track: <strong className="text-primary">{s.count - s.completed - s.delayed}</strong></span>
                              <span>·</span>
                              <span>Delayed: <strong className="text-destructive">{s.delayed}</strong></span>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 font-semibold bg-muted/20 text-xs">
                  <td className="py-2 pr-3" colSpan={2}>{categoryFilter === "All" ? "All departments" : categoryFilter} — {sorted.length} depts</td>
                  <td className="text-right py-2 pr-3 font-mono">{sorted.reduce((s, d) => s + d.count, 0)}</td>
                  <td className="text-right py-2 pr-3 font-mono">{fmt(sorted.reduce((s, d) => s + d.budget, 0))}</td>
                  <td className="text-right py-2 pr-3">{overallUtil}%</td>
                  <td className="text-right py-2 pr-3 text-emerald-700">{Math.round(totalCompleted / (data?.total || 1) * 100)}%</td>
                  <td className="text-right py-2">{sorted.reduce((s, d) => s + d.delayed, 0)}</td>
                </tr>
              </tfoot>
            </table>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Link href="/projects">
          <Button variant="outline" className="gap-2">
            <ArrowRight className="h-4 w-4" /> View All Projects
          </Button>
        </Link>
      </div>
    </div>
  );
}
