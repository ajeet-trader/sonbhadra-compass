import { useListRepresentatives } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ExternalLink, RefreshCw, Info } from "lucide-react";

const CONSTITUENCY_INFO: Record<string, { number: string; reserved: string; assembly?: string }> = {
  "Duddhi (ST) - 277":     { number: "277", reserved: "ST Reserved",      assembly: "UP Vidhan Sabha 2022" },
  "Robertsganj (SC) - 278": { number: "278", reserved: "SC Reserved",      assembly: "UP Vidhan Sabha 2022" },
  "Obra - 279":             { number: "279", reserved: "General",           assembly: "UP Vidhan Sabha 2022" },
  "Chopan (ST) - 280":      { number: "280", reserved: "ST Reserved",      assembly: "UP Vidhan Sabha 2022" },
  "Robert Ganj (SC) Lok Sabha": { number: "54 (approx)", reserved: "SC Reserved", assembly: "Lok Sabha 2024" },
};

const OFFICIAL_SOURCES = [
  { name: "Election Commission of India", url: "https://results.eci.gov.in" },
  { name: "Sansad.in (Parliament)", url: "https://sansad.in/ls/members" },
  { name: "UP Vidhan Sabha", url: "https://upvidhansabha.nic.in" },
];

export default function Representatives() {
  const { data: reps, isLoading } = useListRepresentatives();

  const mp = reps?.filter(r => r.type === "MP") ?? [];
  const mlas = reps?.filter(r => r.type === "MLA") ?? [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary" data-testid="title-representatives">Elected Representatives</h1>
        <p className="text-muted-foreground">MPs and MLAs for Sonbhadra — Lok Sabha 2024 &amp; UP Vidhan Sabha 2022</p>
      </div>

      {/* Data Disclaimer */}
      <Alert className="border-amber-200 bg-amber-50">
        <Info className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-xs leading-relaxed space-y-1.5">
          <p><strong>Data Note:</strong> Representative data is sourced from publicly available election records. Sonbhadra has <strong>4 Vidhan Sabha seats</strong> (two ST reserved, one SC reserved, one general) and falls under the <strong>Robert Ganj Lok Sabha constituency</strong> (SC reserved).</p>
          <p>For authoritative information verify with:</p>
          <div className="flex flex-wrap gap-3 mt-1">
            {OFFICIAL_SOURCES.map(s => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-medium underline text-amber-900 hover:text-amber-700 text-xs">
                <ExternalLink className="h-3 w-3" /> {s.name}
              </a>
            ))}
          </div>
        </AlertDescription>
      </Alert>

      {/* Constituency Overview */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { seat: "Duddhi — 277", type: "MLA", reserved: "ST Reserved", block: "Chopan/Dudhi area" },
          { seat: "Robertsganj — 278", type: "MLA", reserved: "SC Reserved", block: "Robertsganj/Koni area" },
          { seat: "Obra — 279", type: "MLA", reserved: "General", block: "Obra/Anpara/Myorpur area" },
          { seat: "Chopan — 280", type: "MLA", reserved: "ST Reserved", block: "Chopan/Babhani area" },
        ].map(c => (
          <div key={c.seat} className="p-3 border rounded-lg bg-muted/20 space-y-1">
            <div className="font-semibold text-sm">{c.seat}</div>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs">{c.type}</Badge>
              <Badge variant="secondary" className="text-xs">{c.reserved}</Badge>
            </div>
            <p className="text-xs text-muted-foreground">{c.block}</p>
          </div>
        ))}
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
        <>
          {mp.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                Member of Parliament
                <Badge variant="outline">Lok Sabha 2024</Badge>
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mp.map((rep) => (
                  <RepCard key={rep.id} rep={rep} electionLabel="Lok Sabha 2024" />
                ))}
              </div>
            </section>
          )}

          {mlas.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                Members of Legislative Assembly
                <Badge variant="outline">UP Vidhan Sabha 2022</Badge>
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mlas.map((rep) => (
                  <RepCard key={rep.id} rep={rep} electionLabel="UP Vidhan Sabha 2022" />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <Card className="border border-blue-100 bg-blue-50/40">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2"><Info className="h-4 w-4 text-blue-600" /> About This Data</CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground space-y-1">
          <p><strong>MPs:</strong> Elected in General Election 2024. Term: June 2024 – June 2029 (expected). Source: Election Commission of India.</p>
          <p><strong>MLAs:</strong> Elected in UP Vidhan Sabha Election 2022. Term: March 2022 – March 2027 (expected). Source: ECI and UP Vidhan Sabha records.</p>
          <p><strong>MPLADS / MLALADS funds:</strong> Budget figures are indicative based on government norms (MP: ₹5 Cr/year; MLA: ₹3 Cr/year). Actual utilisation data should be verified from District Planning Committee records.</p>
          <p>Constituency numbers per Delimitation Commission of India. Reservation categories verified with ECI notification.</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {OFFICIAL_SOURCES.map(s => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 underline hover:text-primary text-blue-700">
                <ExternalLink className="h-3 w-3" /> {s.name}
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RepCard({ rep, electionLabel }: { rep: any; electionLabel: string }) {
  const spent = rep.mplads_spent_crore || 0;
  const total = rep.mplads_budget_crore || 0;
  const percent = total > 0 ? (spent / total) * 100 : 0;
  const fundLabel = rep.type === "MP" ? "MPLADS Funds" : "MLA LAD Funds";

  return (
    <Card className="flex flex-col" data-testid={`card-rep-${rep.id}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{rep.name}</CardTitle>
            <CardDescription>{rep.type} — {rep.constituency}</CardDescription>
          </div>
          <Badge>{rep.party}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div className="text-sm space-y-1">
          <p className="font-medium text-xs text-muted-foreground uppercase tracking-wide">Contact</p>
          <p className="text-muted-foreground">{rep.contact || "Official contact — see sansad.in or upvidhansabha.nic.in"}</p>
          {rep.email && <p className="text-muted-foreground text-xs">{rep.email}</p>}
          {rep.website && (
            <a href={rep.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-primary underline hover:opacity-80">
              <ExternalLink className="h-3 w-3" /> Official profile
            </a>
          )}
        </div>

        {total > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium text-xs">{fundLabel}</span>
              <span className="text-muted-foreground text-xs">{Math.round(percent)}% utilised</span>
            </div>
            <Progress value={percent} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>₹{spent.toFixed(2)} Cr spent</span>
              <span>Total: ₹{total.toFixed(2)} Cr</span>
            </div>
            <p className="text-xs text-muted-foreground italic">Indicative figure · Verify at District Planning Committee</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground border-t bg-muted/20 py-3 flex flex-col gap-1 items-start">
        <div className="flex items-center gap-1.5">
          <RefreshCw className="h-3 w-3" />
          <span>Elected: {rep.since_year || "N/A"} · {electionLabel}</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <a href="https://results.eci.gov.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-0.5 text-primary underline hover:opacity-80">
            <ExternalLink className="h-2.5 w-2.5" /> ECI
          </a>
          {rep.type === "MP" ? (
            <a href="https://sansad.in/ls/members" target="_blank" rel="noopener noreferrer" className="flex items-center gap-0.5 text-primary underline hover:opacity-80">
              <ExternalLink className="h-2.5 w-2.5" /> Sansad.in
            </a>
          ) : (
            <a href="https://upvidhansabha.nic.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-0.5 text-primary underline hover:opacity-80">
              <ExternalLink className="h-2.5 w-2.5" /> UP Vidhan Sabha
            </a>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
