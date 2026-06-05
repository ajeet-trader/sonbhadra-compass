import { useListDataSources } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, Database, ShieldCheck } from "lucide-react";

export default function DataSources() {
  const { data: sources, isLoading } = useListDataSources();

  const getReliabilityColor = (r: string) => {
    switch(r.toLowerCase()) {
      case "high": return "default";
      case "medium": return "secondary";
      case "low": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-datasources">Data Sources & Transparency</h1>
        <p className="text-muted-foreground">Information regarding the origin and reliability of portal data</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Database className="h-5 w-5 text-primary" /> Open Data Commitment</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-4">
            <p>This portal operates on the principle of maximum transparency. All data presented here is aggregated from publicly available government portals, RTI responses, and official district publications.</p>
            <p>We do not generate new raw data; we index, correlate, and analyze existing public data to make it accessible to citizens.</p>
          </CardContent>
        </Card>
        
        <Card className="bg-muted/50 border-muted">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-muted-foreground" /> Disclaimer</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-4">
            <p>While we strive for accuracy, the timeliness and correctness of data depend entirely on the upstream source systems. Delays in government departmental updates will reflect here.</p>
            <p>This is an independent civic initiative and not an official government website. Always verify critical information against original sources linked below.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Source Registry</CardTitle>
          <CardDescription>Comprehensive list of all integrated data sources</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Source Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Update Freq.</TableHead>
                    <TableHead>Reliability</TableHead>
                    <TableHead>Last Checked</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sources?.map(source => (
                    <TableRow key={source.id} data-testid={`row-source-${source.id}`}>
                      <TableCell className="font-medium">
                        <div className="flex flex-col gap-1">
                          <a href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                            {source.name} <ExternalLink className="h-3 w-3" />
                          </a>
                          <span className="text-xs text-muted-foreground">{source.legal_notes}</span>
                        </div>
                      </TableCell>
                      <TableCell>{source.category}</TableCell>
                      <TableCell>{source.update_frequency}</TableCell>
                      <TableCell>
                        <Badge variant={getReliabilityColor(source.reliability) as any}>
                          {source.reliability}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(source.last_checked).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
