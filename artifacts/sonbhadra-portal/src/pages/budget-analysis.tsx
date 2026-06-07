import { useListProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, Legend, PieChart, Pie
} from "recharts";

const DEPT_COLORS: Record<string, string> = {
  "PMGSY": "#1a3a2a",
  "Jal Jeevan Mission": "#2d6a4f",
  "Pradhan Mantri Awas Yojana Gramin": "#40916c",
  "MGNREGA": "#52b788",
  "National Health Mission": "#74c69d",
  "Basic Shiksha Department": "#95d5b2",
  "UP Power Corporation": "#b7e4c7",
  "Public Works Department": "#d8f3dc",
  "Agriculture Department UP": "#e9c46a",
  "Swachh Bharat Mission Gramin": "#f4a261",
  "default": "#adb5bd",
};

function fmt(v: number) {
  return `₹${v.toFixed(1)} Cr`;
}

export default function BudgetAnalysis() {
  const { data, isLoading } = useListProjects({ limit: 500 });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  const projects = data?.projects ?? [];

  // --- Dept aggregation ---
  const deptMap: Record<string, { budget: number; spent: number; count: number; delayed: number }> = {};
  for (const p of projects) {
    if (!deptMap[p.department]) deptMap[p.department] = { budget: 0, spent: 0, count: 0, delayed: 0 };
    deptMap[p.department].budget += p.budget_crore;
    deptMap[p.department].spent += p.spent_crore;
    deptMap[p.department].count += 1;
    if (p.status === "Delayed") deptMap[p.department].delayed += 1;
  }

  const deptData = Object.entries(deptMap)
    .map(([dept, v]) => ({
      dept: dept.length > 28 ? dept.slice(0, 26) + "…" : dept,
      fullDept: dept,
      budget: Math.round(v.budget * 100) / 100,
      spent: Math.round(v.spent * 100) / 100,
      count: v.count,
      delayed: v.delayed,
      utilisation: v.budget > 0 ? Math.round((v.spent / v.budget) * 100) : 0,
    }))
    .sort((a, b) => b.budget - a.budget);

  // --- Block aggregation ---
  const blockMap: Record<string, { budget: number; spent: number; count: number }> = {};
  for (const p of projects) {
    if (!blockMap[p.block]) blockMap[p.block] = { budget: 0, spent: 0, count: 0 };
    blockMap[p.block].budget += p.budget_crore;
    blockMap[p.block].spent += p.spent_crore;
    blockMap[p.block].count += 1;
  }
  const blockData = Object.entries(blockMap)
    .map(([block, v]) => ({
      block,
      budget: Math.round(v.budget * 100) / 100,
      spent: Math.round(v.spent * 100) / 100,
      count: v.count,
    }))
    .sort((a, b) => b.budget - a.budget);

  // --- Status pie ---
  const statusMap: Record<string, number> = {};
  for (const p of projects) statusMap[p.status] = (statusMap[p.status] ?? 0) + 1;
  const pieData = Object.entries(statusMap).map(([name, value]) => ({ name, value }));
  const PIE_COLORS: Record<string, string> = {
    "On Track": "#40916c",
    "Completed": "#1a3a2a",
    "Delayed": "#dc2626",
    "Cancelled": "#9ca3af",
  };

  const totalBudget = projects.reduce((s, p) => s + p.budget_crore, 0);
  const totalSpent = projects.reduce((s, p) => s + p.spent_crore, 0);
  const totalDelayed = projects.filter(p => p.status === "Delayed").length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Budget Analysis</h1>
        <p className="text-muted-foreground">Department-wise and block-wise fund allocation and utilisation — based on portal-tracked development projects (PMGSY, JJM, PMAY-G, MGNREGA &amp; others). This is <strong>not</strong> the official district or state government budget statement.</p>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Projects", value: projects.length.toString() },
          { label: "Total Allocated", value: `₹${totalBudget.toFixed(1)} Cr` },
          { label: "Total Utilised", value: `₹${totalSpent.toFixed(1)} Cr` },
          { label: "Delayed Projects", value: totalDelayed.toString(), alert: true },
        ].map(s => (
          <Card key={s.label} className={s.alert ? "border-destructive" : ""}>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">{s.label}</p>
              <p className={`text-2xl font-bold ${s.alert ? "text-destructive" : "text-primary"}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Dept bar chart */}
      <Card>
        <CardHeader>
          <CardTitle>Department-wise Budget vs Expenditure</CardTitle>
          <CardDescription>All departments ranked by total allocation</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={420}>
            <BarChart data={deptData} layout="vertical" margin={{ left: 20, right: 40, top: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tickFormatter={v => `₹${v}Cr`} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="dept" width={200} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: number) => [`₹${v.toFixed(2)} Cr`]} />
              <Legend />
              <Bar dataKey="budget" name="Allocated" fill="#1a3a2a" radius={[0, 3, 3, 0]} />
              <Bar dataKey="spent" name="Spent" fill="#74c69d" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Block chart */}
        <Card>
          <CardHeader>
            <CardTitle>Block-wise Allocation</CardTitle>
            <CardDescription>Total project budget by development block</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={blockData} margin={{ left: 5, right: 20, top: 5, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="block" tick={{ fontSize: 11 }} angle={-35} textAnchor="end" />
                <YAxis tickFormatter={v => `${v}Cr`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => [`₹${v.toFixed(2)} Cr`]} />
                <Bar dataKey="budget" name="Budget" fill="#2d6a4f" radius={[3, 3, 0, 0]} />
                <Bar dataKey="spent" name="Spent" fill="#95d5b2" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Status pie */}
        <Card>
          <CardHeader>
            <CardTitle>Project Status Distribution</CardTitle>
            <CardDescription>Breakdown of {projects.length} total projects</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={PIE_COLORS[entry.name] ?? "#adb5bd"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Dept table */}
      <Card>
        <CardHeader>
          <CardTitle>Department Utilisation Table</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground text-xs uppercase tracking-wide">
                <th className="text-left py-2 pr-4">Department</th>
                <th className="text-right py-2 pr-4">Projects</th>
                <th className="text-right py-2 pr-4">Allocated</th>
                <th className="text-right py-2 pr-4">Spent</th>
                <th className="text-right py-2 pr-4">Utilisation</th>
                <th className="text-right py-2">Delayed</th>
              </tr>
            </thead>
            <tbody>
              {deptData.map(d => (
                <tr key={d.dept} className="border-b hover:bg-muted/30">
                  <td className="py-2 pr-4 font-medium max-w-xs" title={d.fullDept}>{d.dept}</td>
                  <td className="text-right py-2 pr-4">{d.count}</td>
                  <td className="text-right py-2 pr-4">₹{d.budget.toFixed(2)} Cr</td>
                  <td className="text-right py-2 pr-4">₹{d.spent.toFixed(2)} Cr</td>
                  <td className="text-right py-2 pr-4">
                    <span className={`font-semibold ${d.utilisation >= 70 ? "text-primary" : d.utilisation >= 40 ? "text-amber-600" : "text-destructive"}`}>
                      {d.utilisation}%
                    </span>
                  </td>
                  <td className="text-right py-2">
                    {d.delayed > 0 ? <Badge variant="destructive">{d.delayed}</Badge> : <span className="text-muted-foreground">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
