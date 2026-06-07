import { useMemo } from "react";
import { useListProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, Legend, PieChart, Pie,
} from "recharts";
import { ArrowRight, TrendingUp, IndianRupee, AlertTriangle, CheckCircle } from "lucide-react";

const SCHEME_COLORS: Record<string, string> = {
  "PMGSY": "#1a3a2a",
  "Jal Jeevan Mission": "#2d6a4f",
  "Pradhan Mantri Awas Yojana Gramin": "#40916c",
  "MGNREGA": "#52b788",
  "National Health Mission": "#74c69d",
  "Basic Shiksha Department": "#95d5b2",
  "UP Power Corporation": "#e9c46a",
  "Public Works Department": "#f4a261",
  "Agriculture Department UP": "#e76f51",
  "Swachh Bharat Mission Gramin": "#264653",
};
const DEFAULT_COLOR = "#adb5bd";

interface SchemeStats {
  dept: string;
  shortName: string;
  count: number;
  budget: number;
  spent: number;
  utilisation: number;
  delayed: number;
  completed: number;
  color: string;
}

const SHORT_NAME: Record<string, string> = {
  "PMGSY": "PMGSY",
  "Jal Jeevan Mission": "JJM",
  "Pradhan Mantri Awas Yojana Gramin": "PMAY-G",
  "MGNREGA": "MGNREGA",
  "National Health Mission": "NHM",
  "Basic Shiksha Department": "Shiksha",
  "UP Power Corporation": "UPPCL",
  "Public Works Department": "PWD",
  "Agriculture Department UP": "Agri UP",
  "Swachh Bharat Mission Gramin": "SBM-G",
};

function fmt(v: number) { return `₹${v.toFixed(1)} Cr`; }

export default function SchemeAnalytics() {
  const { data, isLoading } = useListProjects({ limit: 500 });

  const schemes: SchemeStats[] = useMemo(() => {
    if (!data?.projects) return [];
    const map: Record<string, SchemeStats> = {};
    for (const p of data.projects) {
      if (!map[p.department]) {
        map[p.department] = {
          dept: p.department,
          shortName: SHORT_NAME[p.department] ?? p.department.split(" ").slice(0, 2).join(" "),
          count: 0, budget: 0, spent: 0, utilisation: 0,
          delayed: 0, completed: 0,
          color: SCHEME_COLORS[p.department] ?? DEFAULT_COLOR,
        };
      }
      map[p.department].count += 1;
      map[p.department].budget += p.budget_crore;
      map[p.department].spent += p.spent_crore;
      if (p.status === "Delayed") map[p.department].delayed += 1;
      if (p.status === "Completed") map[p.department].completed += 1;
    }
    return Object.values(map)
      .map(s => ({ ...s, budget: +s.budget.toFixed(2), spent: +s.spent.toFixed(2), utilisation: s.budget > 0 ? Math.round((s.spent / s.budget) * 100) : 0 }))
      .sort((a, b) => b.budget - a.budget);
  }, [data]);

  const totalBudget = schemes.reduce((s, d) => s + d.budget, 0);
  const totalSpent = schemes.reduce((s, d) => s + d.spent, 0);
  const totalDelayed = schemes.reduce((s, d) => s + d.delayed, 0);
  const totalCompleted = schemes.reduce((s, d) => s + d.completed, 0);
  const overallUtil = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  const pieData = schemes.map(s => ({ name: s.shortName, value: +s.budget.toFixed(1), color: s.color }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Scheme Analytics</h1>
        <p className="text-muted-foreground">
          Scheme-wise and department-wise breakdown of all portal-tracked projects · Data from public project records; not official government budget
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-28 w-full" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: IndianRupee, label: "Total Tracked Budget", value: fmt(totalBudget), sub: `${fmt(totalSpent)} spent (${overallUtil}%)`, color: "text-primary" },
            { icon: TrendingUp, label: "Active Schemes", value: schemes.length.toString(), sub: `${data?.total} total projects`, color: "text-primary" },
            { icon: CheckCircle, label: "Completed Projects", value: totalCompleted.toString(), sub: `Out of ${data?.total} total`, color: "text-emerald-700" },
            { icon: AlertTriangle, label: "Delayed Projects", value: totalDelayed.toString(), sub: "Across all schemes", color: "text-destructive" },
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

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Budget Allocation by Scheme</CardTitle>
            <CardDescription>Allocated vs spent (₹ Cr) per department</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-72 w-full" /> : (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={schemes} layout="vertical" margin={{ left: 10, right: 50, top: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tickFormatter={v => `₹${v}Cr`} tick={{ fontSize: 10 }} />
                  <YAxis type="category" dataKey="shortName" width={75} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => [`₹${v.toFixed(2)} Cr`]} />
                  <Legend />
                  <Bar dataKey="budget" name="Allocated" fill="#1a3a2a" radius={[0, 3, 3, 0]} />
                  <Bar dataKey="spent" name="Spent" fill="#74c69d" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Budget Share by Scheme</CardTitle>
            <CardDescription>How the ₹{totalBudget.toFixed(0)} Cr total is distributed</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            {isLoading ? <Skeleton className="h-72 w-full" /> : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {pieData.map((e) => <Cell key={e.name} fill={e.color} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) => [`₹${v.toFixed(1)} Cr`]} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scheme-wise Summary Table</CardTitle>
          <CardDescription>All schemes ranked by allocated budget</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {isLoading ? (
            <div className="space-y-2">{[1,2,3,4,5].map(i => <Skeleton key={i} className="h-10 w-full" />)}</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                  <th className="text-left py-2 pr-4">Scheme / Department</th>
                  <th className="text-right py-2 pr-4">Projects</th>
                  <th className="text-right py-2 pr-4">Allocated</th>
                  <th className="text-right py-2 pr-4">Spent</th>
                  <th className="text-right py-2 pr-4">Utilisation</th>
                  <th className="text-right py-2 pr-3">Delayed</th>
                  <th className="text-right py-2">Completed</th>
                </tr>
              </thead>
              <tbody>
                {schemes.map(s => {
                  const utilColor = s.utilisation >= 70 ? "text-primary" : s.utilisation >= 40 ? "text-amber-600" : "text-destructive";
                  return (
                    <tr key={s.dept} className="border-b hover:bg-muted/30">
                      <td className="py-2 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                          <div>
                            <p className="font-medium">{s.shortName}</p>
                            <p className="text-xs text-muted-foreground">{s.dept}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-right py-2 pr-4 font-mono">{s.count}</td>
                      <td className="text-right py-2 pr-4 font-mono">{fmt(s.budget)}</td>
                      <td className="text-right py-2 pr-4 font-mono">{fmt(s.spent)}</td>
                      <td className="text-right py-2 pr-4">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${s.utilisation}%` }} />
                          </div>
                          <span className={`font-semibold tabular-nums ${utilColor}`}>{s.utilisation}%</span>
                        </div>
                      </td>
                      <td className="text-right py-2 pr-3">
                        {s.delayed > 0 ? <Badge variant="destructive">{s.delayed}</Badge> : <span className="text-muted-foreground">—</span>}
                      </td>
                      <td className="text-right py-2">
                        {s.completed > 0 ? <Badge variant="default">{s.completed}</Badge> : <span className="text-muted-foreground">—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 font-semibold bg-muted/20">
                  <td className="py-2 pr-4">Totals</td>
                  <td className="text-right py-2 pr-4 font-mono">{data?.total}</td>
                  <td className="text-right py-2 pr-4 font-mono">{fmt(totalBudget)}</td>
                  <td className="text-right py-2 pr-4 font-mono">{fmt(totalSpent)}</td>
                  <td className="text-right py-2 pr-4 font-semibold">{overallUtil}%</td>
                  <td className="text-right py-2 pr-3">{totalDelayed}</td>
                  <td className="text-right py-2">{totalCompleted}</td>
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
