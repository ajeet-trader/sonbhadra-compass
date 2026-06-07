import { useState } from "react";
import { useGetRiskIndicators } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Info, ArrowUpDown, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type SortKey = "days_delayed" | "name" | "budget_crore";
type SortDir = "asc" | "desc";

function delayBadge(days: number) {
  if (days > 365) return <Badge variant="destructive">Critical ({Math.round(days / 30)}m)</Badge>;
  if (days > 180) return <Badge className="bg-orange-500 text-white">{Math.round(days / 30)}m delay</Badge>;
  if (days > 90)  return <Badge className="bg-amber-500 text-white">{Math.round(days / 30)}m delay</Badge>;
  return <Badge variant="outline" className="text-amber-700 border-amber-400">{days}d</Badge>;
}

export default function RiskDashboard() {
  const { data, isLoading } = useGetRiskIndicators();
  const [sortKey, setSortKey] = useState<SortKey>("days_delayed");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [showAll, setShowAll] = useState(false);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const sortedDelayed = [...(data?.delayed_projects ?? [])].sort((a, b) => {
    const av = (a as any)[sortKey] ?? 0;
    const bv = (b as any)[sortKey] ?? 0;
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return sortDir === "asc" ? cmp : -cmp;
  });

  const displayed = showAll ? sortedDelayed : sortedDelayed.slice(0, 8);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-risk">Project Monitoring Dashboard</h1>
        <p className="text-muted-foreground">Budget utilisation and schedule tracking indicators based on public project data</p>
      </div>

      <Alert className="border-blue-200 bg-blue-50 text-blue-900">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-xs leading-relaxed">
          <strong>Disclaimer:</strong> All indicators on this page are algorithmic estimates calculated from publicly available project data. They are <strong>not official government assessments</strong>, audit findings, or legal determinations. Figures should be verified against source portals (UPRIAMSIS, PMGSY, NIC) before use. This portal does not allege fraud, misconduct, or irregularity in any project.
        </AlertDescription>
      </Alert>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-destructive/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-destructive">Behind-Schedule Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.summary.total_delayed}</div>
              <p className="text-xs text-muted-foreground">Delays &gt; 3 months past expected date</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">High Utilisation Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.summary.total_high_bur}</div>
              <p className="text-xs text-muted-foreground">Budget utilisation rate &gt; 80%</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Firms with Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.ccr_by_contractor?.length ?? "—"}</div>
              <p className="text-xs text-muted-foreground">Unique contractors in tracked projects</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Avg Data Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.summary.avg_dts}/100</div>
              <p className="text-xs text-muted-foreground">Portal data completeness score</p>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Projects Behind Schedule</CardTitle>
          <CardDescription>
            {data?.delayed_projects.length ?? 0} projects have passed their expected end date · Click column headers to sort
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : sortedDelayed.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">No projects currently flagged as behind schedule.</div>
          ) : (
            <>
              <div className="rounded-md border overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/30 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="text-left py-2.5 px-4">
                        <button className="flex items-center gap-1 hover:text-foreground" onClick={() => toggleSort("name")}>
                          Project <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="text-left py-2.5 px-3">Block</th>
                      <th className="text-right py-2.5 px-3">Budget</th>
                      <th className="text-right py-2.5 px-3">Expected End</th>
                      <th className="text-right py-2.5 px-3">
                        <button className="flex items-center gap-1 ml-auto hover:text-foreground" onClick={() => toggleSort("days_delayed")}>
                          Overdue <ArrowUpDown className="h-3 w-3" />
                        </button>
                      </th>
                      <th className="text-right py-2.5 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayed.map(p => (
                      <tr key={p.id} className="border-b hover:bg-muted/20 transition-colors">
                        <td className="py-3 px-4 font-medium max-w-[240px]">
                          <div className="leading-tight">
                            <div className="truncate">{p.name}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{p.department?.split(" ").slice(0,3).join(" ")}</div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-muted-foreground">{p.block}</td>
                        <td className="py-3 px-3 text-right font-mono">
                          ₹{(p as any).budget_crore?.toFixed(2) ?? "—"} Cr
                        </td>
                        <td className="py-3 px-3 text-right text-muted-foreground">
                          {new Date(p.expected_end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className="py-3 px-3 text-right">
                          {delayBadge(p.days_delayed)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Link href={`/projects/${p.id}`}>
                              <Button variant="ghost" size="sm">View</Button>
                            </Link>
                            <Link href={`/projects/${p.id}/report`}>
                              <Button variant="ghost" size="sm" className="text-muted-foreground">
                                <FileText className="h-3.5 w-3.5" />
                              </Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {sortedDelayed.length > 8 && (
                <div className="pt-3 text-center">
                  <Button variant="outline" size="sm" onClick={() => setShowAll(v => !v)}>
                    {showAll ? `Show less` : `Show all ${sortedDelayed.length} delayed projects`}
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Contract Distribution by Firm</CardTitle>
            <CardDescription>Total project value (₹ Cr) per firm — top 5 by value · Source: public project records</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {isLoading ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.ccr_by_contractor.slice(0, 5)} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tickFormatter={(v) => `₹${v}Cr`} />
                  <YAxis dataKey="contractor" type="category" width={100} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value: number) => [`₹${value.toFixed(2)} Cr`, "Project Value"]} />
                  <Bar dataKey="total_value_crore" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Availability by Department</CardTitle>
            <CardDescription>How completely each department's project data is publicly documented</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {isLoading ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.dts_by_department} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(v: number) => [`${v}/100`, "Data Score"]} />
                  <Bar dataKey="dts_score" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
