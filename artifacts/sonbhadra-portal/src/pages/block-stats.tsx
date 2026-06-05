import { useListProjects, useListInfrastructure } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const BLOCK_INFO: Record<string, { area: string; population: string; gps: number; note: string }> = {
  Robertsganj: { area: "~400 km²", population: "~3.2 lakh", gps: 112, note: "District HQ, urban commercial centre" },
  Chopan:      { area: "~680 km²", population: "~2.1 lakh", gps: 156, note: "Tribal block, Churk cement industry" },
  Obra:        { area: "~520 km²", population: "~2.8 lakh", gps: 134, note: "NTPC Vindhyachal & Obra power plants" },
  Dudhi:       { area: "~890 km²", population: "~1.9 lakh", gps: 178, note: "Forested tribal area, border UP-JH-CG" },
  Babhani:     { area: "~440 km²", population: "~1.7 lakh", gps: 143, note: "Watershed area, MGNREGA intensive" },
  Ghorawal:    { area: "~380 km²", population: "~2.0 lakh", gps: 121, note: "Agricultural, Son river belt" },
  Myorpur:     { area: "~460 km²", population: "~1.8 lakh", gps: 138, note: "Tribal, forest produce dependent" },
  Koni:        { area: "~350 km²", population: "~1.6 lakh", gps: 98, note: "North Sonbhadra, Mirzapur border" },
  Anpara:      { area: "~310 km²", population: "~2.2 lakh", gps: 89, note: "Anpara thermal plant, industrial" },
  Shaktinagar: { area: "~290 km²", population: "~1.5 lakh", gps: 76, note: "Waidhan/Renukoot, HINDALCO/NCL" },
};

export default function BlockStats() {
  const { data: projectsData, isLoading: projLoading } = useListProjects({ limit: 500 });
  const { data: infraData, isLoading: infraLoading } = useListInfrastructure({});

  const isLoading = projLoading || infraLoading;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/2" />
        {[1,2,3].map(i => <Skeleton key={i} className="h-48 w-full" />)}
      </div>
    );
  }

  const projects = projectsData?.projects ?? [];
  const infra = infraData ?? [];

  const blockMap: Record<string, {
    budget: number; spent: number; count: number;
    delayed: number; completed: number; onTrack: number;
    infraCount: number;
  }> = {};

  for (const p of projects) {
    const b = p.block;
    if (!blockMap[b]) blockMap[b] = { budget: 0, spent: 0, count: 0, delayed: 0, completed: 0, onTrack: 0, infraCount: 0 };
    blockMap[b].budget += p.budget_crore;
    blockMap[b].spent += p.spent_crore;
    blockMap[b].count += 1;
    if (p.status === "Delayed") blockMap[b].delayed += 1;
    if (p.status === "Completed") blockMap[b].completed += 1;
    if (p.status === "On Track") blockMap[b].onTrack += 1;
  }
  for (const i of infra) {
    if (blockMap[i.block]) blockMap[i.block].infraCount += 1;
  }

  const blocks = Object.entries(blockMap).sort((a, b) => b[1].budget - a[1].budget);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Block-wise Statistics</h1>
        <p className="text-muted-foreground">Development overview for all 10 blocks of Sonbhadra district</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Blocks</p>
            <p className="text-3xl font-bold text-primary">{blocks.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Projects Mapped</p>
            <p className="text-3xl font-bold text-primary">{projects.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Infrastructure Assets</p>
            <p className="text-3xl font-bold text-primary">{infra.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {blocks.map(([block, stats]) => {
          const info = BLOCK_INFO[block];
          const utilPct = stats.budget > 0 ? Math.round((stats.spent / stats.budget) * 100) : 0;
          const delayPct = stats.count > 0 ? Math.round((stats.delayed / stats.count) * 100) : 0;
          return (
            <Card key={block} className="overflow-hidden">
              <div style={{ backgroundColor: "#1a3a2a" }} className="px-4 py-3 flex justify-between items-start">
                <div>
                  <h2 className="text-white font-bold text-lg">{block} Block</h2>
                  {info && <p className="text-green-200 text-xs mt-0.5">{info.note}</p>}
                </div>
                {stats.delayed > 0 && (
                  <Badge variant="destructive" className="shrink-0">{stats.delayed} Delayed</Badge>
                )}
              </div>
              <CardContent className="pt-4 space-y-4">
                {info && (
                  <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground pb-2 border-b">
                    <div><span className="font-medium text-foreground">Area:</span> {info.area}</div>
                    <div><span className="font-medium text-foreground">Population:</span> {info.population}</div>
                    <div><span className="font-medium text-foreground">GPs:</span> {info.gps}</div>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Total Projects</p>
                    <p className="font-bold text-xl">{stats.count}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Infrastructure</p>
                    <p className="font-bold text-xl">{stats.infraCount}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Budget Allocated</p>
                    <p className="font-semibold">₹{stats.budget.toFixed(1)} Cr</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Amount Spent</p>
                    <p className="font-semibold text-primary">₹{stats.spent.toFixed(1)} Cr</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Budget Utilisation</span>
                    <span className={utilPct >= 60 ? "text-primary font-semibold" : "text-amber-600 font-semibold"}>{utilPct}%</span>
                  </div>
                  <Progress value={utilPct} className="h-2" />
                </div>
                <div className="flex gap-2 flex-wrap text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 font-medium">✓ {stats.completed} Completed</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-medium">→ {stats.onTrack} On Track</span>
                  {stats.delayed > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-medium">⚠ {stats.delayed} Delayed ({delayPct}%)</span>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
