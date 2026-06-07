import React, { useEffect, useRef, useState, useMemo } from "react";
import { useGetDistrictOverview, useGetProjectsSummary, useGetRiskIndicators, useListProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowRight, MapPin, AlertTriangle, MessageSquareWarning, Landmark, Droplets, Flame, ShieldCheck, BookOpen, Info, TrendingUp, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

function useCountUp(target: number, duration = 1200, started = true) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started || target === 0) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, started]);
  return count;
}

const STATUS_COLORS: Record<string, string> = {
  "On Track": "#40916c",
  "Completed": "#1a3a2a",
  "Delayed": "#dc2626",
  "Cancelled": "#9ca3af",
};

const QUICK_LINKS = [
  { href: "/projects", icon: MapPin, label: "Development Projects", sub: "All tracked public works", accent: false },
  { href: "/scheme-analytics", icon: BarChart3, label: "Scheme Analytics", sub: "PMGSY · JJM · PMAY-G · MGNREGA", accent: false },
  { href: "/budget-analysis", icon: Landmark, label: "Budget Analysis", sub: "Dept & block-wise spend", accent: false },
  { href: "/block-stats", icon: TrendingUp, label: "Block Statistics", sub: "10-block performance view", accent: false },
  { href: "/complaints", icon: MessageSquareWarning, label: "Citizen Complaints", sub: "Submit and track issues privately", accent: true },
  { href: "/rti-guide", icon: BookOpen, label: "RTI Filing Guide", sub: "Know your right to information", accent: false },
  { href: "/economy", icon: Flame, label: "Industry & Economy", sub: "Power plants · NCL coal · minerals", accent: false },
  { href: "/ai-assistant", icon: ShieldCheck, label: "AI Assistant", sub: "District Q&A (verify from official sources)", accent: false },
];

const IDENTITY_FACTS = [
  { emoji: "🗺️", fact: "Only district in India sharing borders with 4 states", detail: "Madhya Pradesh, Chhattisgarh, Jharkhand & Bihar" },
  { emoji: "⚡", fact: "Major energy hub with UP's largest power plants", detail: "NTPC Rihand (3,000 MW), Anpara (2,630 MW), Obra, Renusagar & others" },
  { emoji: "💧", fact: "Govind Ballabh Pant Sagar — one of Asia's largest reservoirs", detail: "Rihand Dam, Chopan: ~10,600 km² catchment, 10,613 MCM capacity" },
  { emoji: "🏔️", fact: "Vindhya & Kaimur ranges; Son, Rihand, Kanhar rivers", detail: "21% tribal population — Gond, Kol, Baiga communities" },
];

export default function Home() {
  const { data: overview, isLoading: overviewLoading } = useGetDistrictOverview();
  const { data: risks, isLoading: risksLoading } = useGetRiskIndicators();
  const { data: allProjects } = useListProjects({ limit: 500 });
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const pop = useCountUp(overview?.population ?? 0, 1400, visible && !overviewLoading);
  const budget = useCountUp(Math.round(overview?.total_budget_crore ?? 0), 1200, visible && !overviewLoading);
  const projectsCount = useCountUp(overview?.total_projects ?? 0, 1000, visible && !overviewLoading);
  const delayed = useCountUp(risks?.summary.total_delayed ?? 0, 900, visible && !risksLoading);

  const statusPie = useMemo(() => {
    if (!allProjects?.projects) return [];
    const map: Record<string, number> = {};
    for (const p of allProjects.projects) map[p.status] = (map[p.status] ?? 0) + 1;
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [allProjects]);

  const utilPct = overview && overview.total_budget_crore > 0
    ? Math.round((overview.spent_budget_crore / overview.total_budget_crore) * 100)
    : 0;

  const topDelayed = risks?.delayed_projects.slice(0, 5) ?? [];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-bottom-4 duration-500">

      {/* Hero Banner */}
      <div className="rounded-xl border bg-gradient-to-br from-[#1a3a2a] via-[#2d6a4f] to-[#1a3a2a] text-white px-6 py-8 space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className="bg-white/20 text-white hover:bg-white/30 text-xs">Uttar Pradesh · Vindhyachal Division</Badge>
          <Badge className="bg-amber-500/80 text-white hover:bg-amber-500 text-xs">🗺️ 4-State Border District</Badge>
          <Badge className="bg-white/10 text-white/80 text-xs">Independent Civic Portal</Badge>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-home-title">
          Sonbhadra District Transparency Portal
        </h1>
        <p className="text-green-100 max-w-2xl text-sm md:text-base" data-testid="text-home-subtitle">
          Civic information portal tracking development projects, governance, and public data for Sonbhadra — UP's energy hub, tribal heartland, and the only district bordering four states. Data compiled from public sources; not an official government website.
        </p>
        <div className="flex flex-wrap gap-4 pt-1 text-xs text-green-200">
          <span>DM: <span className="font-semibold text-white">Charchit Gaur IAS</span> <span className="opacity-60">(verify: sonbhadra.nic.in)</span></span>
          <span>SP: <span className="font-semibold text-white">Abhishek Verma IPS</span></span>
          <span>Area: <span className="font-semibold text-white">6,788 km²</span></span>
          <span>Last Updated: <span className="font-semibold text-white">{overviewLoading ? "…" : overview?.last_updated ?? new Date().toISOString().slice(0, 10)}</span></span>
        </div>
      </div>

      {/* Animated Stat Cards */}
      <div ref={ref} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-overview-population">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Population (2026 est.)</CardTitle>
            <UsersIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">{pop.toLocaleString("en-IN")}</div>}
            <p className="text-xs text-muted-foreground">2011 Census: 18,62,559 · {overview?.blocks} blocks</p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-budget">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tracked Project Budget</CardTitle>
            <IndianRupeeIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">₹{budget.toLocaleString("en-IN")} Cr</div>}
            <div className="mt-1.5 space-y-0.5">
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${utilPct}%` }} />
              </div>
              <p className="text-xs text-muted-foreground">₹{overview?.spent_budget_crore?.toLocaleString("en-IN")} Cr spent ({utilPct}%)</p>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-projects">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tracked Projects</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">{projectsCount.toLocaleString("en-IN")}</div>}
            <p className="text-xs text-muted-foreground">Across {overview?.blocks} development blocks</p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-risk" className="border-destructive/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-destructive">Delayed Projects</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            {risksLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold text-destructive">{delayed}</div>}
            <p className="text-xs text-muted-foreground">Past expected completion date</p>
          </CardContent>
        </Card>
      </div>

      {/* Project Health + Top Delays */}
      <div className="grid md:grid-cols-5 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Project Status Distribution</CardTitle>
            <CardDescription>All {allProjects?.total ?? "—"} tracked projects</CardDescription>
          </CardHeader>
          <CardContent>
            {!allProjects ? (
              <Skeleton className="h-48 w-full" />
            ) : (
              <>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={statusPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} innerRadius={40}>
                      {statusPie.map(e => <Cell key={e.name} fill={STATUS_COLORS[e.name] ?? "#adb5bd"} />)}
                    </Pie>
                    <Tooltip formatter={(v: number) => [v, "projects"]} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-2 mt-2 justify-center">
                  {statusPie.map(e => (
                    <div key={e.name} className="flex items-center gap-1.5 text-xs">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[e.name] ?? "#adb5bd" }} />
                      <span>{e.name}: <strong>{e.value}</strong></span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-destructive" /> Top Delayed Projects</CardTitle>
              <CardDescription>Projects most past their expected date · Verify with source portals</CardDescription>
            </div>
            <Link href="/risk-dashboard">
              <div className="flex items-center gap-1 text-xs text-primary hover:underline whitespace-nowrap">All delays <ArrowRight className="h-3 w-3" /></div>
            </Link>
          </CardHeader>
          <CardContent>
            {risksLoading ? (
              <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-10 w-full" />)}</div>
            ) : topDelayed.length === 0 ? (
              <div className="py-6 text-center text-muted-foreground text-sm">No delayed projects found.</div>
            ) : (
              <div className="space-y-2">
                {topDelayed.map(p => (
                  <Link key={p.id} href={`/projects/${p.id}`}>
                    <div className="flex items-center justify-between p-2.5 rounded-lg border hover:bg-muted/40 transition-colors cursor-pointer">
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.block} · Due: {new Date(p.expected_end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                      </div>
                      <Badge variant="destructive" className="shrink-0 ml-3 text-xs">{p.days_delayed}d</Badge>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* District Identity Facts */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {IDENTITY_FACTS.map(f => (
          <div key={f.fact} className="rounded-lg border bg-muted/30 px-4 py-3 space-y-1 hover:bg-muted/50 transition-colors">
            <div className="text-2xl">{f.emoji}</div>
            <p className="text-sm font-semibold leading-tight">{f.fact}</p>
            <p className="text-xs text-muted-foreground">{f.detail}</p>
          </div>
        ))}
      </div>

      {/* Quick Access Links */}
      <Card>
        <CardHeader>
          <CardTitle>Explore the Portal</CardTitle>
          <CardDescription>Navigate to key sections</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map(l => (
            <Link key={l.href} href={l.href} className="group">
              <div className={`flex items-center justify-between rounded-lg border p-3 transition-colors hover:border-primary hover:bg-muted/50 ${l.accent ? "border-accent/50" : ""}`}>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-medium leading-none truncate group-hover:text-primary">{l.label}</p>
                  <p className="text-xs text-muted-foreground truncate">{l.sub}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 ml-2" />
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* District at a Glance + Energy */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Info className="h-4 w-4" /> District at a Glance</CardTitle>
            <CardDescription>Key facts · Census of India 2011 · NIC · Estimates marked *</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              {[
                ["Division", "Vindhyachal"],
                ["Area", "6,788 km²"],
                ["Population (2011)", "18,62,559"],
                ["Population (2026 est.)", "~23.1 lakh"],
                ["Literacy Rate (2011)", "60.6%"],
                ["Sex Ratio (2011)", "875 per 1,000 males"],
                ["ST Population", "~21% (Gond, Kol, Baiga)"],
                ["Tehsils", "4 (Robertsganj, Ghorawal, Dudhi, Obra)"],
                ["Development Blocks", "10"],
                ["Gram Panchayats", "1,265"],
                ["Villages", "1,441"],
                ["Major Reservoir", "GB Pant Sagar (Rihand Dam)"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b pb-1.5 last:border-0">
                  <dt className="text-muted-foreground shrink-0">{k}</dt>
                  <dd className="font-medium text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">⚡ Energy & Industry Snapshot</CardTitle>
            <CardDescription>Major plants in/near Sonbhadra · Source: CEA / NTPC / UPRVUNL public data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "NTPC Rihand Super TPS", loc: "Shaktinagar", mw: 3000, type: "Coal", inDist: true },
              { name: "Anpara Thermal Power Station", loc: "Anpara", mw: 2630, type: "Coal", inDist: true },
              { name: "Renusagar Power Station", loc: "Renusagar", mw: 2200, type: "Captive", inDist: true },
              { name: "Obra Thermal Power Station", loc: "Obra", mw: 1158, type: "Coal", inDist: true },
              { name: "NTPC Vindhyachal (partial)", loc: "Vindhyachal", mw: 1500, type: "Coal", inDist: false },
            ].map(p => (
              <div key={p.name} className="flex items-center justify-between border-b pb-2 last:border-0 text-sm">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.loc} · {p.type}{!p.inDist ? " · straddles boundary" : ""}</p>
                </div>
                <Badge variant="outline" className="font-mono">{p.mw.toLocaleString("en-IN")} MW</Badge>
              </div>
            ))}
            <Link href="/economy" className="block mt-2">
              <div className="flex items-center gap-2 text-sm text-primary hover:underline">
                <span>Full Economy & Industry page</span>
                <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IndianRupeeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12" /><path d="M6 8h12" /><path d="m6 13 8.5 8" /><path d="M6 13h3" /><path d="M9 13c6.667 0 6.667-10 0-10" />
    </svg>
  );
}
