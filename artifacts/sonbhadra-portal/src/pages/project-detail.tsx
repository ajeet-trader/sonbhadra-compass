import { useParams, Link } from "wouter";
import { useGetProject } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Info, FileText } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const projectId = parseInt(id || "0", 10);
  
  const { data: project, isLoading } = useGetProject(projectId, { 
    query: { enabled: !!projectId } 
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!project) return <div>Project not found</div>;

  const isDelayed = project.status.toLowerCase() === "delayed";

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Badge variant={isDelayed ? "destructive" : "secondary"} className="text-sm">
              {project.status}
            </Badge>
            <span className="text-sm text-muted-foreground">{project.department}</span>
          </div>
          <Link href={`/projects/${project.id}/report`}>
            <Button variant="outline" size="sm" className="gap-2">
              <FileText className="h-4 w-4" />
              Download Report
            </Button>
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-project-detail">
          {project.name}
        </h1>
        <p className="text-muted-foreground">
          {project.block}, {project.village}
        </p>
      </div>

      {isDelayed && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Project Delayed</AlertTitle>
          <AlertDescription>
            This project has missed its expected completion date of {new Date(project.expected_end_date).toLocaleDateString()}.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Budget</p>
                <p className="text-2xl font-bold">₹{project.budget_crore.toFixed(2)} Cr</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Amount Spent</p>
                <p className="text-2xl font-bold text-primary">₹{project.spent_crore.toFixed(2)} Cr</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Completion Progress</span>
                <span className="text-muted-foreground">{project.completion_percent || 0}%</span>
              </div>
              <Progress value={project.completion_percent || 0} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Execution Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Contractor</p>
                <p className="font-medium">{project.contractor}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Category</p>
                <p className="font-medium">{project.category}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Start Date</p>
                <p className="font-medium">{new Date(project.start_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Expected End Date</p>
                <p className="font-medium">{new Date(project.expected_end_date).toLocaleDateString()}</p>
              </div>
            </div>

            {(project.dpr_score || project.bur_score) && (
              <div className="pt-4 mt-4 border-t space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Progress Indicators</p>
                  <span className="text-xs text-muted-foreground italic">Algorithmic estimates only</span>
                </div>
                {project.dpr_score !== null && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      Delay Progress Rate
                      <Info className="h-3 w-3 text-muted-foreground" />
                    </span>
                    <Badge variant="outline">
                      {project.dpr_score}/100
                    </Badge>
                  </div>
                )}
                {project.bur_score !== null && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      Budget Utilisation Rate
                      <Info className="h-3 w-3 text-muted-foreground" />
                    </span>
                    <Badge variant="outline">
                      {project.bur_score}/100
                    </Badge>
                  </div>
                )}
                <p className="text-xs text-muted-foreground italic">These are calculated estimates based on public data, not official government assessments.</p>
              </div>
            )}
            
            <div className="pt-4 mt-4 border-t text-xs text-muted-foreground">
              Source: <a href={project.source_url || "#"} target="_blank" rel="noopener noreferrer" className="underline text-primary">{project.source_portal}</a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
