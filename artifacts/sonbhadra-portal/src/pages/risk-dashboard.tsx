import { useGetRiskIndicators } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function RiskDashboard() {
  const { data, isLoading } = useGetRiskIndicators();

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
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full" />)}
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

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1">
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

        <Card className="col-span-1">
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

      <Card>
        <CardHeader>
          <CardTitle>Projects Behind Schedule</CardTitle>
          <CardDescription>Projects where current date exceeds expected end date · Source: project records in this portal</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data?.delayed_projects.slice(0, 5).map(project => (
              <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
                <div>
                  <h4 className="font-semibold">{project.name}</h4>
                  <p className="text-sm text-muted-foreground">{project.block}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-destructive">{project.days_delayed} days past expected date</div>
                  <div className="text-sm text-muted-foreground">Expected by: {new Date(project.expected_end_date).toLocaleDateString("en-IN")}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
