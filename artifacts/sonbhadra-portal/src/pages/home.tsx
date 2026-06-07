import React, { useEffect, useRef, useState } from "react";
import { useGetDistrictOverview, useGetProjectsSummary, useGetRiskIndicators } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowRight, MapPin, AlertTriangle, MessageSquareWarning, Landmark, Droplets, Flame, ShieldCheck, BookOpen, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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

const QUICK_LINKS = [
  { href: "/projects", icon: MapPin, label: "Development Projects", sub: "Public works tracked in this portal", color: "hover:border-primary hover:bg-muted/50" },
  { href: "/budget-analysis", icon: Landmark, label: "Budget Analysis", sub: "Budget data from public project records", color: "hover:border-primary hover:bg-muted/50" },
  { href: "/block-stats", icon: MapPin, label: "Block Statistics", sub: "Block-level data at a glance", color: "hover:border-primary hover:bg-muted/50" },
  { href: "/complaints", icon: MessageSquareWarning, label: "Citizen Complaints", sub: "Submit and track issues", color: "hover:border-accent hover:bg-accent/10" },
  { href: "/rti-guide", icon: BookOpen, label: "RTI Filing Guide", sub: "Know your right to information", color: "hover:border-primary hover:bg-muted/50" },
  { href: "/tourism", icon: Droplets, label: "Tourism & Heritage", sub: "GB Pant Sagar, forts, falls", color: "hover:border-primary hover:bg-muted/50" },
  { href: "/economy", icon: Flame, label: "Industry & Economy", sub: "Power plants · NCL coal mines · minerals", color: "hover:border-primary hover:bg-muted/50" },
  { href: "/ai-assistant", icon: ShieldCheck, label: "AI Assistant", sub: "District info Q&A (verify from official sources)", color: "hover:border-primary hover:bg-muted/50" },
];

const IDENTITY_FACTS = [
  { emoji: "🗺️", fact: "Only district in India sharing borders with 4 states", detail: "Madhya Pradesh, Chhattisgarh, Jharkhand & Bihar" },
  { emoji: "⚡", fact: "Major energy hub — hosts some of UP's largest power plants", detail: "NTPC Rihand (3,000 MW), Anpara (2,630 MW), Renusagar, Obra & others" },
  { emoji: "💧", fact: "Govind Ballabh Pant Sagar — one of Asia's largest reservoirs", detail: "Rihand Dam, Chopan: ~10,600 km² catchment" },
  { emoji: "🏔️", fact: "Land of Son, Rihand, Kanhar & Belandur rivers", detail: "Vindhya & Kaimur ranges define this hilly district" },
];

export default function Home() {
  const { data: overview, isLoading: overviewLoading } = useGetDistrictOverview();
  const { data: risks, isLoading: risksLoading } = useGetRiskIndicators();
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const pop = useCountUp(overview?.population ?? 0, 1400, visible && !overviewLoading);
  const budget = useCountUp(Math.round(overview?.total_budget_crore ?? 0), 1200, visible && !overviewLoading);
  const projects = useCountUp(overview?.total_projects ?? 0, 1000, visible && !overviewLoading);
  const delayed = useCountUp(risks?.summary.total_delayed ?? 0, 900, visible && !risksLoading);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-bottom-4 duration-500">

      {/* Hero Banner */}
      <div className="rounded-xl border bg-gradient-to-r from-[#1a3a2a] to-[#2d6a4f] text-white px-6 py-8 space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className="bg-white/20 text-white hover:bg-white/30 text-xs">Uttar Pradesh · Vindhyachal Division</Badge>
          <Badge className="bg-amber-500/80 text-white hover:bg-amber-500 text-xs">🗺️ 4-State Border District</Badge>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-home-title">
          Sonbhadra District Transparency Portal
        </h1>
        <p className="text-green-100 max-w-2xl text-sm md:text-base" data-testid="text-home-subtitle">
          Civic information portal for Sonbhadra — UP's energy capital, tribal heartland, and the only district in India bordering four states. Not an official government website.
        </p>
        <div className="flex flex-wrap gap-4 pt-1 text-xs text-green-200">
          <span>District Magistrate: <span className="font-semibold text-white">{overviewLoading ? "…" : overview?.district_magistrate ?? "Charchit Gaur IAS"}</span> <span className="opacity-70">(as of June 2026 — verify at sonbhadra.nic.in)</span></span>
          <span>Last Updated: <span className="font-semibold text-white">{overviewLoading ? "…" : overview?.last_updated ?? new Date().toISOString().slice(0, 10)}</span></span>
          <span>Area: <span className="font-semibold text-white">{overview?.area_km2?.toLocaleString("en-IN") ?? "6,788"} km²</span></span>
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
            {overviewLoading ? <Skeleton className="h-8 w-24" /> : (
              <div className="text-2xl font-bold">{pop.toLocaleString("en-IN")}</div>
            )}
            <p className="text-xs text-muted-foreground">2011 Census: 18,62,559 | {overview?.blocks} blocks</p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-budget">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tracked Project Budget</CardTitle>
            <IndianRupeeIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? <Skeleton className="h-8 w-24" /> : (
              <div className="text-2xl font-bold">₹{budget.toLocaleString("en-IN")} Cr</div>
            )}
            <p className="text-xs text-muted-foreground">
              ₹{overview?.spent_budget_crore?.toLocaleString("en-IN")} Cr spent ({overview ? Math.round((overview.spent_budget_crore / overview.total_budget_crore) * 100) : 0}%) · As tracked in this portal
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-projects">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {overviewLoading ? <Skeleton className="h-8 w-24" /> : (
              <div className="text-2xl font-bold">{projects.toLocaleString("en-IN")}</div>
            )}
            <p className="text-xs text-muted-foreground">Out of {overview?.total_projects} total tracked</p>
          </CardContent>
        </Card>

        <Card data-testid="card-overview-risk" className="border-destructive/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-destructive">Delayed Projects</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            {risksLoading ? <Skeleton className="h-8 w-24" /> : (
              <div className="text-2xl font-bold text-destructive">{delayed}</div>
            )}
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>
      </div>

      {/* District Identity Facts */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {IDENTITY_FACTS.map(f => (
          <div key={f.fact} className="rounded-lg border bg-muted/30 px-4 py-3 space-y-1">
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
              <div className={`flex items-center justify-between rounded-lg border p-3 transition-colors ${l.color}`}>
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

      {/* District at a Glance */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Info className="h-4 w-4" /> District at a Glance</CardTitle>
            <CardDescription>Key administrative and demographic facts · Sources: Census of India 2011, NIC · Estimates marked *</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              {[
                ["Division", "Vindhyachal"],
                ["Area", "6,788 km²"],
                ["Population (2011)", "18,62,559"],
                ["Population (2026 est.)", "~23.1 lakh"],
                ["Literacy Rate (2011)", "60.6%"],
                ["Literacy Rate (2026 est.)", "~68%"],
                ["Sex Ratio (2011)", "875 per 1000 males"],
                ["ST Population", "~21% (Gond, Kol, Baiga)"],
                ["Tehsils", "4 (Robertsganj, Ghorawal, Dudhi, Obra)"],
                ["Development Blocks", "10"],
                ["Gram Panchayats", "1,265"],
                ["Total Villages", "1,441"],
                ["Urban Bodies", "5 (1 Nagar Palika, 4 Nagar Panchayats)"],
                ["Rivers", "Son, Rihand, Kanhar, Belandur"],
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
            <CardDescription>Major power plants in Sonbhadra and adjoining area · Source: CEA / UPPCL / NTPC public data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "NTPC Rihand STPS", loc: "Shaktinagar", mw: 3000, type: "Coal" },
              { name: "Anpara Thermal Power Station", loc: "Anpara", mw: 2630, type: "Coal" },
              { name: "Renusagar Power Station", loc: "Renusagar", mw: 2200, type: "Captive" },
              { name: "Obra Thermal Power Station", loc: "Obra", mw: 1158, type: "Coal" },
              { name: "NTPC Vindhyachal (partial)", loc: "Vindhyachal", mw: 1500, type: "Coal" },
            ].map(p => (
              <div key={p.name} className="flex items-center justify-between border-b pb-2 last:border-0 text-sm">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.loc} · {p.type}</p>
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
