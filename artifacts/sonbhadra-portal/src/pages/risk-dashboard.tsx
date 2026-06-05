import { useGetRiskIndicators } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

export default function RiskDashboard() {
  const { data, isLoading } = useGetRiskIndicators();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-risk">Risk Dashboard</h1>
        <p className="text-muted-foreground">Analytical models detecting anomalies in project execution</p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-destructive">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-destructive">Delayed Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.summary.total_delayed}</div>
              <p className="text-xs text-muted-foreground">Critical delays &gt; 3 months</p>
            </CardContent>
          </Card>
          <Card className="border-accent">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-accent">High BUR Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.summary.total_high_bur}</div>
              <p className="text-xs text-muted-foreground">Budget Utilisation Risk &gt; 80</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Top Contractor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold truncate" title={data?.summary.top_contractor}>{data?.summary.top_contractor}</div>
              <p className="text-xs text-muted-foreground">Highest concentration risk</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Avg Transparency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{data?.summary.avg_dts}/100</div>
              <p className="text-xs text-muted-foreground">District-wide DTS score</p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Contractor Concentration Risk (CCR)</CardTitle>
            <CardDescription>Value of contracts held by top firms</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {isLoading ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.ccr_by_contractor.slice(0, 5)} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="contractor" type="category" width={100} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(value: number) => `₹${value.toFixed(2)} Cr`} />
                  <Bar dataKey="total_value_crore" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Department Transparency Score (DTS)</CardTitle>
            <CardDescription>Data availability by department</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {isLoading ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.dts_by_department} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="dts_score" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Top Delayed Projects Watchlist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data?.delayed_projects.slice(0, 5).map(project => (
              <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg bg-destructive/5">
                <div>
                  <h4 className="font-semibold">{project.name}</h4>
                  <p className="text-sm text-muted-foreground">{project.block}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-destructive">{project.days_delayed} days late</div>
                  <div className="text-sm text-muted-foreground">Expected: {new Date(project.expected_end_date).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
