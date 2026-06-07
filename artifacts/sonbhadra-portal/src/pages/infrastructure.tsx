import { useState, useMemo } from "react";
import { useListInfrastructure, useGetInfrastructureSummary } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  School,
  Hospital,
  Waypoints,
  Droplets,
  Landmark,
  Zap,
  Building2,
  MapPin,
  ExternalLink,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";

const BLOCKS = [
  "Robertsganj", "Ghorawal", "Koni", "Dudhi", "Babhani",
  "Myorpur", "Obra", "Anpara", "Shaktinagar", "Chopan",
];

const TABS = [
  { value: "all",            label: "All",            Icon: Building2 },
  { value: "School",         label: "Schools",        Icon: School },
  { value: "Hospital",       label: "Hospitals",      Icon: Hospital },
  { value: "Road",           label: "Roads",          Icon: Waypoints },
  { value: "Water",          label: "Water",          Icon: Droplets },
  { value: "Administrative", label: "Administrative", Icon: Landmark },
  { value: "Power Plant",    label: "Power Plants",   Icon: Zap },
];

function typeIcon(type: string) {
  switch (type) {
    case "School":         return <School className="h-4 w-4" />;
    case "Hospital":       return <Hospital className="h-4 w-4" />;
    case "Road":           return <Waypoints className="h-4 w-4" />;
    case "Water":          return <Droplets className="h-4 w-4" />;
    case "Power Plant":    return <Zap className="h-4 w-4" />;
    case "Administrative": return <Landmark className="h-4 w-4" />;
    default:               return <Building2 className="h-4 w-4" />;
  }
}

function typeBadgeClass(type: string): string {
  switch (type) {
    case "School":         return "bg-blue-100 text-blue-800 border-blue-200";
    case "Hospital":       return "bg-red-100 text-red-800 border-red-200";
    case "Road":           return "bg-orange-100 text-orange-800 border-orange-200";
    case "Water":          return "bg-cyan-100 text-cyan-800 border-cyan-200";
    case "Power Plant":    return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Administrative": return "bg-purple-100 text-purple-800 border-purple-200";
    default:               return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Functional" || status === "Operational") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5">
        <CheckCircle2 className="h-3 w-3" /> {status}
      </span>
    );
  }
  if (status === "Under Construction") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5">
        <Clock className="h-3 w-3" /> Under Construction
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-full px-2 py-0.5">
      <AlertCircle className="h-3 w-3" /> {status}
    </span>
  );
}

function SummaryCardSkeleton() {
  return <Skeleton className="h-24 w-full rounded-xl" />;
}

export default function Infrastructure() {
  const [activeTab, setActiveTab]   = useState("all");
  const [block, setBlock]           = useState("all");
  const [search, setSearch]         = useState("");

  const { data: summary, isLoading: summaryLoading } = useGetInfrastructureSummary();
  const { data: infraRaw, isLoading: infraLoading }  = useListInfrastructure(
    {
      ...(activeTab !== "all" ? { type: activeTab }   : {}),
      ...(block      !== "all" ? { block }             : {}),
    }
  );

  const infra = useMemo(() => {
    if (!infraRaw) return [];
    const q = search.trim().toLowerCase();
    if (!q) return infraRaw;
    return infraRaw.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.block.toLowerCase().includes(q) ||
        i.village.toLowerCase().includes(q) ||
        (i.capacity ?? "").toLowerCase().includes(q)
    );
  }, [infraRaw, search]);

  const countFor = (type: string) =>
    summary?.by_type.find((t) => t.label === type)?.count ?? 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-primary">Public Infrastructure</h1>
        <p className="text-muted-foreground mt-1">
          Schools, hospitals, roads, water supply, power plants, and administrative facilities
          across all 10 development blocks of Sonbhadra · Data from government portals
        </p>
      </div>

      {/* Summary stat cards */}
      {summaryLoading ? (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {Array.from({ length: 7 }).map((_, i) => <SummaryCardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          <Card className="col-span-1 bg-primary text-primary-foreground">
            <CardHeader className="pb-2 pt-4 px-4">
              <CardTitle className="text-xs font-medium opacity-80 uppercase tracking-wide">Total Assets</CardTitle>
            </CardHeader>
            <CardContent className="pb-4 px-4">
              <div className="text-3xl font-bold">{summary?.total ?? 0}</div>
              <div className="text-xs opacity-70 mt-1">across 10 blocks</div>
            </CardContent>
          </Card>
          {[
            { type: "School",         label: "Schools",        Icon: School,    color: "text-blue-600" },
            { type: "Hospital",       label: "Hospitals",      Icon: Hospital,  color: "text-red-600" },
            { type: "Road",           label: "Roads",          Icon: Waypoints, color: "text-orange-600" },
            { type: "Water",          label: "Water",          Icon: Droplets,  color: "text-cyan-600" },
            { type: "Administrative", label: "Admin",          Icon: Landmark,  color: "text-purple-600" },
            { type: "Power Plant",    label: "Power Plants",   Icon: Zap,       color: "text-yellow-600" },
          ].map(({ type, label, Icon, color }) => (
            <Card
              key={type}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setActiveTab(type)}
            >
              <CardHeader className="pb-2 pt-4 px-4">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                  <Icon className={`h-3.5 w-3.5 ${color}`} />
                  {label}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4 px-4">
                <div className="text-2xl font-bold">{countFor(type)}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Main panel */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle>Infrastructure Directory</CardTitle>
          <CardDescription>
            Detailed list of {summary?.total ?? "all"} public facilities · Click a stat card above to filter by type
          </CardDescription>

          {/* Type tabs */}
          <div className="flex flex-wrap gap-2 pt-2">
            {TABS.map(({ value, label, Icon }) => (
              <button
                key={value}
                onClick={() => setActiveTab(value)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border
                  ${activeTab === value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:bg-muted"}`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
                {value !== "all" && (
                  <span className={`text-xs rounded-full px-1.5 py-0.5 ${activeTab === value ? "bg-white/20" : "bg-muted"}`}>
                    {countFor(value)}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search + block filter */}
          <div className="flex flex-col sm:flex-row gap-3 pt-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search name, block, village, or capacity…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={block} onValueChange={setBlock}>
              <SelectTrigger className="sm:w-48">
                <SelectValue placeholder="All Blocks" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Blocks</SelectItem>
                {BLOCKS.map((b) => (
                  <SelectItem key={b} value={b}>{b}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(search || block !== "all" || activeTab !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => { setSearch(""); setBlock("all"); setActiveTab("all"); }}
                className="shrink-0"
              >
                Clear filters
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {/* Result count */}
          {!infraLoading && (
            <p className="text-sm text-muted-foreground mb-4">
              Showing <span className="font-semibold text-foreground">{infra.length}</span>{" "}
              {infra.length !== (infraRaw?.length ?? 0) && `of ${infraRaw?.length} `}
              {activeTab !== "all" ? activeTab.toLowerCase() : "infrastructure"} asset{infra.length !== 1 ? "s" : ""}
              {block !== "all" ? ` in ${block} block` : ""}
            </p>
          )}

          {infraLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <Skeleton key={i} className="h-40 w-full rounded-xl" />
              ))}
            </div>
          ) : infra.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Building2 className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No results found</p>
              <p className="text-sm mt-1">Try adjusting the filters above</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {infra.map((item) => (
                <Card
                  key={item.id}
                  className="hover:shadow-md transition-shadow border"
                  data-testid={`card-infra-${item.id}`}
                >
                  <CardHeader className="pb-2 flex flex-row items-start justify-between gap-2">
                    <div className="min-w-0">
                      <CardTitle className="text-base leading-snug">{item.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {item.block} · {item.village}
                      </CardDescription>
                    </div>
                    <span className={`inline-flex items-center gap-1 shrink-0 text-xs font-medium border rounded-full px-2 py-0.5 ${typeBadgeClass(item.type)}`}>
                      {typeIcon(item.type)}
                      {item.type}
                    </span>
                  </CardHeader>

                  <CardContent className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <StatusBadge status={item.status} />
                    </div>
                    {item.capacity && (
                      <div className="flex flex-col gap-0.5">
                        <span className="text-muted-foreground text-xs">Capacity / Coverage</span>
                        <span className="text-xs leading-relaxed">{item.capacity}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 mt-1 border-t">
                      <span>Source: {item.source_portal}</span>
                      {item.source_url && (
                        <a
                          href={item.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-primary transition-colors"
                        >
                          Verify <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
