import { useParams, Link } from "wouter";
import { useGetProject } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer } from "lucide-react";

function RiskBar({ score, label }: { score: number; label: string }) {
  const capped = Math.min(score, 100);
  const color =
    score >= 75 ? "#dc2626" : score >= 50 ? "#d97706" : "#16a34a";
  const display = score > 100 ? `${score} (critical)` : `${score}/100`;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold" style={{ color }}>{display}</span>
      </div>
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${capped}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-2 pr-6 text-sm text-gray-500 font-medium w-1/3">{label}</td>
      <td className="py-2 text-sm font-semibold text-gray-900">{value}</td>
    </tr>
  );
}

export default function ProjectReport() {
  const { id } = useParams<{ id: string }>();
  const projectId = parseInt(id || "0", 10);
  const { data: project, isLoading } = useGetProject(projectId, {
    query: { enabled: !!projectId },
  });

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (isLoading) {
    return (
      <div className="space-y-4 max-w-3xl mx-auto">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!project) return <div>Project not found.</div>;

  const spentPct =
    project.budget_crore > 0
      ? Math.round((project.spent_crore / project.budget_crore) * 100)
      : 0;

  const isDelayed = project.status.toLowerCase() === "delayed";
  const startDate = new Date(project.start_date).toLocaleDateString("en-IN");
  const endDate = new Date(project.expected_end_date).toLocaleDateString("en-IN");

  const dprScore = project.dpr_score ?? 0;
  const burScore = project.bur_score ?? 0;
  const overallRisk = Math.round((dprScore + burScore) / 2);

  const riskLabel =
    overallRisk >= 75 ? "High Delay Score" : overallRisk >= 50 ? "Moderate Delay Score" : "On Track";
  const riskColor =
    overallRisk >= 75 ? "#dc2626" : overallRisk >= 50 ? "#d97706" : "#16a34a";

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #report-card, #report-card * { visibility: visible; }
          #report-card { position: fixed; top: 0; left: 0; width: 100%; }
          #report-actions { display: none !important; }
        }
      `}</style>

      <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
        <div id="report-actions" className="flex items-center justify-between print:hidden">
          <Link href={`/projects/${project.id}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Project
            </Button>
          </Link>
          <Button onClick={() => window.print()} className="gap-2">
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </Button>
        </div>

        <div id="report-card" className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div style={{ backgroundColor: "#1a3a2a", color: "white" }} className="px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs uppercase tracking-widest opacity-70 mb-1">
                  Sonbhadra Transparency Portal — Project Report Card
                </p>
                <h1 className="text-2xl font-bold leading-tight">{project.name}</h1>
                <p className="opacity-80 mt-1 text-sm">
                  {project.department} · {project.block}, {project.village}
                </p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <div
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{ backgroundColor: riskColor, color: "white" }}
                >
                  {riskLabel}
                </div>
                <p className="text-xs opacity-60 mt-2">Generated: {today}</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 space-y-8">
            <div className="grid grid-cols-3 gap-6 pb-6 border-b border-gray-100">
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Total Budget</p>
                <p className="text-2xl font-bold text-gray-900">₹{project.budget_crore.toFixed(2)} Cr</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Amount Spent</p>
                <p className="text-2xl font-bold" style={{ color: "#1a3a2a" }}>
                  ₹{project.spent_crore.toFixed(2)} Cr
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Completion</p>
                <p className="text-2xl font-bold text-gray-900">
                  {project.completion_percent ?? spentPct}%
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Budget Utilisation</p>
              <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${spentPct}%`, backgroundColor: "#1a3a2a" }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>₹0</span>
                <span>{spentPct}% utilised</span>
                <span>₹{project.budget_crore.toFixed(2)} Cr</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Project Details</p>
                <table className="w-full">
                  <tbody>
                    <Row label="Status" value={project.status} />
                    <Row label="Category" value={project.category} />
                    <Row label="Contractor" value={project.contractor} />
                    <Row label="Start Date" value={startDate} />
                    <Row label="Expected End" value={endDate} />
                  </tbody>
                </table>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Performance Indicators (Portal Estimate)</p>
                <RiskBar score={dprScore} label="Delay Progress Score (DPS)" />
                <RiskBar score={burScore} label="Budget Utilisation Score (BUS)" />
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Combined Score</span>
                    <span className="font-bold" style={{ color: riskColor }}>
                      {overallRisk}/100
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {isDelayed && (
              <div
                className="rounded-md border px-4 py-3 text-sm"
                style={{ borderColor: "#dc2626", backgroundColor: "#fef2f2", color: "#991b1b" }}
              >
                <strong>⚠ Delay Alert:</strong> This project has missed its expected completion date of{" "}
                {endDate}. Verify with the executing agency for revised timelines.
              </div>
            )}

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">RTI &amp; Accountability Reference</p>
              <p className="text-xs text-gray-500">
                This report is generated from publicly available government data. Citizens may file
                RTI applications under the <strong>Right to Information Act, 2005</strong> to obtain
                further details. The Public Information Officer (PIO) for Sonbhadra District is
                reachable through the District Collectorate, Robertsganj.
              </p>
              <p className="text-xs text-gray-400">
                Data source:{" "}
                <a
                  href={project.source_url || "#"}
                  className="underline"
                  style={{ color: "#1a3a2a" }}
                >
                  {project.source_portal}
                </a>{" "}
                · Portal: sonbhadra-transparency.replit.app
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
