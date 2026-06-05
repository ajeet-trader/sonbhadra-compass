import { useListRepresentatives } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function Representatives() {
  const { data: reps, isLoading } = useListRepresentatives();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-representatives">Elected Representatives</h1>
        <p className="text-muted-foreground">MPs and MLAs for Sonbhadra district — Lok Sabha 2024 &amp; UP Vidhan Sabha 2022</p>
      </div>

      <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <strong>⚠ Data Note:</strong> Representative names and party affiliations are sourced from publicly available records. For authoritative data, verify with the <a href="https://results.eci.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-medium">Election Commission of India (results.eci.gov.in)</a> and <a href="https://sansad.in" target="_blank" rel="noopener noreferrer" className="underline font-medium">Sansad.in</a>. Sonbhadra has 4 Vidhan Sabha seats: Duddhi (ST-277), Robertsganj (SC-278), Obra (279), Chopan (ST-280).
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="flex flex-col">
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent className="flex-1">
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reps?.map((rep) => {
            const spent = rep.mplads_spent_crore || 0;
            const total = rep.mplads_budget_crore || 0;
            const percent = total > 0 ? (spent / total) * 100 : 0;

            return (
              <Card key={rep.id} className="flex flex-col" data-testid={`card-rep-${rep.id}`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{rep.name}</CardTitle>
                      <CardDescription>{rep.type} - {rep.constituency}</CardDescription>
                    </div>
                    <Badge>{rep.party}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="text-sm">
                    <p className="font-medium">Contact Details</p>
                    <p className="text-muted-foreground">{rep.contact || "Not available"}</p>
                    {rep.email && <p className="text-muted-foreground">{rep.email}</p>}
                  </div>

                  {total > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">Local Area Development Funds</span>
                        <span className="text-muted-foreground">{Math.round(percent)}% Spent</span>
                      </div>
                      <Progress value={percent} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>₹{spent.toFixed(2)} Cr</span>
                        <span>Total: ₹{total.toFixed(2)} Cr</span>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground border-t bg-muted/20 py-3">
                  Elected: {rep.since_year || "N/A"}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
