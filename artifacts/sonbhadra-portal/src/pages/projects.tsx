import { useState, useCallback, useMemo } from "react";
import { useListProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Search, Download, FileText, Filter, List, GanttChart, ChevronLeft, ChevronRight } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const BLOCKS = ["All Blocks","Robertsganj","Koni","Dudhi","Babhani","Obra","Myorpur","Anpara","Shaktinagar","Chopan","Ghorawal"];
const DEPARTMENTS = [
  "All Departments",
  "PMGSY",
  "Jal Jeevan Mission",
  "Pradhan Mantri Awas Yojana Gramin",
  "MGNREGA",
  "National Health Mission",
  "Basic Shiksha Department",
  "UP Power Corporation",
  "Public Works Department",
  "Agriculture Department UP",
  "Swachh Bharat Mission Gramin",
];

const STATUS_BAR: Record<string, { bg: string; text: string; border: string }> = {
  "Completed":  { bg: "#22c55e", text: "#fff", border: "#16a34a" },
  "On Track":   { bg: "#1a3a2a", text: "#fff", border: "#2d6a4f" },
  "Delayed":    { bg: "#fca5a5", text: "#7f1d1d", border: "#ef4444" },
  "Cancelled":  { bg: "#e5e7eb", text: "#6b7280", border: "#d1d5db" },
};
const OVERRUN_COLOR = "#ef4444";

function downloadCSV(rows: any[], filename: string) {
  const headers = ["ID","Name","Department","Category","Block","Village","Budget (Cr)","Spent (Cr)","Utilisation %","Status","Start Date","Expected End","Contractor","Source Portal"];
  const csv = [headers, ...rows.map(p => [
    p.id, p.name, p.department, p.category, p.block, p.village,
    p.budget_crore.toFixed(2), p.spent_crore.toFixed(2),
    p.budget_crore > 0 ? Math.round((p.spent_crore / p.budget_crore) * 100) : 0,
    p.status, p.start_date, p.expected_end_date, p.contractor, p.source_portal,
  ])].map(r => r.map((v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv, { type: "text/csv;charset=utf-8;" }] as any);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

const statusVariant: Record<string, "default" | "destructive" | "secondary" | "outline"> = {
  completed: "default",
  delayed: "destructive",
  "on track": "secondary",
};

function UtilBar({ budget, spent }: { budget: number; spent: number }) {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const color = pct >= 80 ? "bg-amber-500" : pct >= 50 ? "bg-primary" : "bg-emerald-400";
  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-medium tabular-nums w-9 text-right">{pct}%</span>
    </div>
  );
}

/* ---- Gantt Timeline ---- */
const GANTT_ROWS_PER_PAGE = 35;
const ROW_H = 32;
const LEFT_W = 260;
const LABEL_H = 36;

function fmtMon(d: Date) {
  return d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
}

function monthsInRange(start: Date, end: Date): Date[] {
  const months: Date[] = [];
  const cur = new Date(start.getFullYear(), start.getMonth(), 1);
  while (cur <= end) {
    months.push(new Date(cur));
    cur.setMonth(cur.getMonth() + 1);
  }
  return months;
}

function GanttTimeline({ projects }: { projects: any[] }) {
  const [ganttPage, setGanttPage] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const today = useMemo(() => new Date(), []);

  const sorted = useMemo(() => {
    return [...projects].sort((a, b) => {
      const order = { Delayed: 0, "On Track": 1, Completed: 2, Cancelled: 3 };
      const oa = order[a.status as keyof typeof order] ?? 4;
      const ob = order[b.status as keyof typeof order] ?? 4;
      if (oa !== ob) return oa - ob;
      return new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
    });
  }, [projects]);

  const totalPages = Math.ceil(sorted.length / GANTT_ROWS_PER_PAGE);
  const pageRows = sorted.slice(ganttPage * GANTT_ROWS_PER_PAGE, (ganttPage + 1) * GANTT_ROWS_PER_PAGE);

  const { tStart, tEnd } = useMemo(() => {
    const allStart = pageRows.map(p => new Date(p.start_date).getTime());
    const allEnd = pageRows.map(p => new Date(p.expected_end_date).getTime());
    const minT = Math.min(...allStart, today.getTime() - 180 * 86400000);
    const maxT = Math.max(...allEnd, today.getTime() + 90 * 86400000);
    const tStart = new Date(new Date(minT).getFullYear(), new Date(minT).getMonth(), 1);
    const tEnd = new Date(new Date(maxT).getFullYear(), new Date(maxT).getMonth() + 1, 0);
    return { tStart, tEnd };
  }, [pageRows, today]);

  const totalMs = tEnd.getTime() - tStart.getTime();
  const toX = (d: Date) => Math.max(0, Math.min(100, (d.getTime() - tStart.getTime()) / totalMs * 100));

  const months = monthsInRange(tStart, tEnd);
  const svgH = LABEL_H + pageRows.length * ROW_H + 8;

  const todayX = toX(today);

  const hoveredProject = hovered !== null ? pageRows[hovered] : null;

  return (
    <div className="space-y-3">
      {/* sort/page info */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="text-xs text-muted-foreground">
          Showing {ganttPage * GANTT_ROWS_PER_PAGE + 1}–{Math.min((ganttPage + 1) * GANTT_ROWS_PER_PAGE, sorted.length)} of {sorted.length} projects · sorted by status (Delayed first) then start date
        </p>
        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setGanttPage(p => Math.max(0, p - 1))} disabled={ganttPage === 0}><ChevronLeft className="h-4 w-4" /></Button>
            <span className="text-sm text-muted-foreground">Page {ganttPage + 1} / {totalPages}</span>
            <Button variant="outline" size="sm" onClick={() => setGanttPage(p => Math.min(totalPages - 1, p + 1))} disabled={ganttPage === totalPages - 1}><ChevronRight className="h-4 w-4" /></Button>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {Object.entries(STATUS_BAR).map(([s, c]) => (
          <span key={s} className="flex items-center gap-1.5">
            <span style={{ background: c.bg, border: `1.5px solid ${c.border}`, display: "inline-block", width: 14, height: 10, borderRadius: 2 }} />
            {s}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span style={{ background: OVERRUN_COLOR, display: "inline-block", width: 14, height: 10, borderRadius: 2, opacity: 0.55 }} />
          Delay overrun (to today)
        </span>
        <span className="flex items-center gap-1.5">
          <span style={{ background: "#3b82f6", display: "inline-block", width: 2, height: 12 }} />
          Today
        </span>
      </div>

      {/* Tooltip */}
      {hoveredProject && (
        <div className="bg-card border rounded-lg p-3 text-sm shadow-md space-y-1 max-w-sm">
          <div className="font-semibold leading-snug">{hoveredProject.name}</div>
          <div className="text-xs text-muted-foreground">{hoveredProject.department} · {hoveredProject.block}</div>
          <div className="flex gap-4 text-xs pt-1">
            <span>Start: <b>{hoveredProject.start_date}</b></span>
            <span>Due: <b>{hoveredProject.expected_end_date}</b></span>
          </div>
          <div className="flex gap-4 text-xs">
            <span>Budget: <b>₹{hoveredProject.budget_crore.toFixed(1)} Cr</b></span>
            <span>Spent: <b>₹{hoveredProject.spent_crore.toFixed(1)} Cr</b></span>
          </div>
          <Badge variant={statusVariant[hoveredProject.status.toLowerCase()] ?? "outline"} className="text-xs">{hoveredProject.status}</Badge>
        </div>
      )}

      {/* Chart */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <div className="overflow-x-auto">
          <div style={{ display: "flex", minWidth: 900 }}>
            {/* Left label column */}
            <div style={{ width: LEFT_W, flexShrink: 0 }}>
              <div style={{ height: LABEL_H, borderBottom: "1px solid #e5e7eb", padding: "0 10px", display: "flex", alignItems: "center" }}>
                <span className="text-xs font-medium text-muted-foreground">Project · Block</span>
              </div>
              {pageRows.map((p, i) => {
                const isHov = hovered === i;
                return (
                  <div
                    key={p.id}
                    style={{ height: ROW_H, borderBottom: "1px solid #f3f4f6", padding: "0 10px", display: "flex", alignItems: "center", cursor: "pointer", background: isHov ? "#f9fafb" : i % 2 === 1 ? "#fafafa" : "#fff" }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <div style={{ overflow: "hidden" }}>
                      <div style={{ fontSize: 11, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: LEFT_W - 20 }}>{p.name}</div>
                      <div style={{ fontSize: 10, color: "#9ca3af", whiteSpace: "nowrap" }}>{p.block}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right bar area */}
            <div style={{ flex: 1, minWidth: 0, position: "relative" }}>
              {/* Month header */}
              <div style={{ height: LABEL_H, borderBottom: "1px solid #e5e7eb", position: "relative", background: "#f9fafb" }}>
                {months.map((m, i) => {
                  const x = toX(m);
                  return (
                    <div key={i} style={{ position: "absolute", left: `${x}%`, top: 0, height: "100%", display: "flex", alignItems: "center" }}>
                      <span style={{ fontSize: 10, color: "#6b7280", paddingLeft: 4, whiteSpace: "nowrap" }}>{fmtMon(m)}</span>
                      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "#e5e7eb" }} />
                    </div>
                  );
                })}
              </div>

              {/* Rows */}
              {pageRows.map((p, i) => {
                const sDate = new Date(p.start_date);
                const eDate = new Date(p.expected_end_date);
                const isDelayed = p.status === "Delayed";
                const barStart = toX(sDate);
                const barEnd = toX(eDate);
                const barW = Math.max(0.3, barEnd - barStart);
                const overrunEnd = isDelayed ? toX(today) : null;
                const overrunW = overrunEnd !== null ? Math.max(0, overrunEnd - barEnd) : 0;
                const colors = STATUS_BAR[p.status] ?? STATUS_BAR["Cancelled"];
                const isHov = hovered === i;

                return (
                  <div
                    key={p.id}
                    style={{ height: ROW_H, borderBottom: "1px solid #f3f4f6", position: "relative", background: isHov ? "#f9fafb" : i % 2 === 1 ? "#fafafa" : "#fff", cursor: "pointer" }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Month grid lines */}
                    {months.map((m, mi) => (
                      <div key={mi} style={{ position: "absolute", left: `${toX(m)}%`, top: 0, bottom: 0, width: 1, background: "#f3f4f6" }} />
                    ))}

                    {/* Main bar */}
                    <div style={{
                      position: "absolute",
                      left: `${barStart}%`,
                      width: `${barW}%`,
                      top: "25%",
                      height: "50%",
                      background: colors.bg,
                      border: `1.5px solid ${colors.border}`,
                      borderRadius: 3,
                      transition: "opacity 0.15s",
                      opacity: isHov ? 1 : 0.88,
                    }} />

                    {/* Overrun bar (delayed projects only) */}
                    {isDelayed && overrunW > 0 && (
                      <div style={{
                        position: "absolute",
                        left: `${barEnd}%`,
                        width: `${overrunW}%`,
                        top: "30%",
                        height: "40%",
                        background: OVERRUN_COLOR,
                        opacity: 0.4,
                        borderRadius: "0 3px 3px 0",
                      }} />
                    )}

                    {/* Completion fill */}
                    {p.completion_percent > 0 && p.status !== "Completed" && (
                      <div style={{
                        position: "absolute",
                        left: `${barStart}%`,
                        width: `${barW * p.completion_percent / 100}%`,
                        top: "35%",
                        height: "30%",
                        background: "#16a34a",
                        opacity: 0.55,
                        borderRadius: "3px 0 0 3px",
                      }} />
                    )}
                  </div>
                );
              })}

              {/* Today line */}
              <div style={{
                position: "absolute",
                left: `${todayX}%`,
                top: 0,
                bottom: 0,
                width: 2,
                background: "#3b82f6",
                zIndex: 10,
                pointerEvents: "none",
              }}>
                <div style={{ position: "absolute", top: 2, left: 3, fontSize: 9, color: "#3b82f6", fontWeight: 700, whiteSpace: "nowrap" }}>TODAY</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Bar spans project start → expected end date. Dark green fill = % completed. Red extension = delay overrun to today. Data sourced from public portals — verify at individual source links.
      </p>
    </div>
  );
}

/* ---- Main page ---- */
export default function Projects() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [block, setBlock] = useState("All Blocks");
  const [dept, setDept] = useState("All Departments");
  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);
  const [view, setView] = useState<"table" | "timeline">("table");

  const { data, isLoading } = useListProjects({
    search: search || undefined,
    status: status === "all" ? undefined : status,
    block: block === "All Blocks" ? undefined : block,
    department: dept === "All Departments" ? undefined : dept,
    page,
    limit: 20,
  });

  const { data: allData } = useListProjects({ limit: 500 });

  const handleExport = useCallback(() => {
    setExporting(true);
    try {
      const filtered = (allData?.projects ?? []).filter(p => {
        const matchStatus = status === "all" || p.status === status;
        const matchBlock = block === "All Blocks" || p.block === block;
        const matchDept = dept === "All Departments" || p.department === dept;
        const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchBlock && matchDept && matchSearch;
      });
      const today = new Date().toISOString().slice(0, 10);
      downloadCSV(filtered, `sonbhadra-projects-${today}.csv`);
    } finally {
      setExporting(false);
    }
  }, [allData, status, block, dept, search]);

  const timelineProjects = useMemo(() => {
    return (allData?.projects ?? []).filter(p => {
      if (p.status === "Cancelled") return false;
      const matchStatus = status === "all" || p.status === status;
      const matchBlock = block === "All Blocks" || p.block === block;
      const matchDept = dept === "All Departments" || p.department === dept;
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
      return matchStatus && matchBlock && matchDept && matchSearch;
    });
  }, [allData, status, block, dept, search]);

  const totalPages = data ? Math.ceil(data.total / data.limit) : 1;
  const startRow = (page - 1) * 20 + 1;
  const endRow = Math.min(page * 20, data?.total ?? 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-primary" data-testid="title-projects">Development Projects</h1>
          <p className="text-muted-foreground">Track status, budget, and completion of all public works tracked in this portal</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {/* View toggle */}
          <div className="flex items-center border rounded-md overflow-hidden">
            <button
              onClick={() => setView("table")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors ${view === "table" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"}`}
            >
              <List className="h-3.5 w-3.5" /> Table
            </button>
            <button
              onClick={() => setView("timeline")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium transition-colors border-l ${view === "timeline" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"}`}
            >
              <GanttChart className="h-3.5 w-3.5" /> Timeline
            </button>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2" onClick={handleExport} disabled={exporting}>
                <Download className="h-4 w-4" />
                {exporting ? "Exporting…" : "Export CSV"}
              </Button>
            </TooltipTrigger>
            <TooltipContent>Download all projects as a CSV file</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base"><Filter className="h-4 w-4" /> Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects…"
                className="pl-8"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                data-testid="input-search-projects"
              />
            </div>
            <Select value={status} onValueChange={v => { setStatus(v); setPage(1); }}>
              <SelectTrigger className="w-[160px]" data-testid="select-status-filter">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="On Track">On Track</SelectItem>
                <SelectItem value="Delayed">Delayed</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={block} onValueChange={v => { setBlock(v); setPage(1); }}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Block" />
              </SelectTrigger>
              <SelectContent>
                {BLOCKS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={dept} onValueChange={v => { setDept(v); setPage(1); }}>
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
              </SelectContent>
            </Select>
            {(status !== "all" || block !== "All Blocks" || dept !== "All Departments" || search) && (
              <Button variant="ghost" size="sm" onClick={() => { setStatus("all"); setBlock("All Blocks"); setDept("All Departments"); setSearch(""); setPage(1); }}>
                Clear filters
              </Button>
            )}
          </div>
          {view === "timeline" && (
            <p className="text-xs text-muted-foreground mt-2">
              Timeline shows {timelineProjects.length} matching projects (Cancelled excluded). Delayed projects shown first.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Table view */}
      {view === "table" && (
        <Card>
          <CardContent className="pt-4">
            {isLoading ? (
              <div className="space-y-2">
                {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-12 w-full" />)}
              </div>
            ) : (
              <>
                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[220px]">Project Name</TableHead>
                        <TableHead>Scheme / Dept</TableHead>
                        <TableHead>Block</TableHead>
                        <TableHead className="text-right">Budget</TableHead>
                        <TableHead className="min-w-[120px]">Utilisation</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data?.projects.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                            No projects match the current filters.
                          </TableCell>
                        </TableRow>
                      ) : (
                        data?.projects.map((project) => (
                          <TableRow key={project.id} data-testid={`row-project-${project.id}`}>
                            <TableCell className="font-medium leading-tight">
                              <div className="flex flex-col gap-0.5">
                                <span>{project.name}</span>
                                <span className="text-xs text-muted-foreground">{project.village}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground max-w-[160px] truncate" title={project.department}>{project.department}</TableCell>
                            <TableCell className="text-sm">{project.block}</TableCell>
                            <TableCell className="text-right font-mono text-sm">₹{project.budget_crore.toFixed(2)} Cr</TableCell>
                            <TableCell>
                              <UtilBar budget={project.budget_crore} spent={project.spent_crore} />
                            </TableCell>
                            <TableCell>
                              <Badge variant={statusVariant[project.status.toLowerCase()] ?? "outline"}>
                                {project.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-1">
                                <Link href={`/projects/${project.id}`}>
                                  <Button variant="ghost" size="sm" data-testid={`button-view-project-${project.id}`}>View</Button>
                                </Link>
                                <Link href={`/projects/${project.id}/report`}>
                                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                                    <FileText className="h-3.5 w-3.5" />
                                  </Button>
                                </Link>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center justify-between pt-4 flex-wrap gap-2">
                  <div className="text-sm text-muted-foreground">
                    {data?.total ? `Showing ${startRow}–${endRow} of ${data.total} projects` : "No results"}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setPage(1)} disabled={page === 1}>First</Button>
                    <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} data-testid="button-prev-page">← Prev</Button>
                    <span className="text-sm px-2">Page {page} of {totalPages}</span>
                    <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={!data || data.projects.length < data.limit} data-testid="button-next-page">Next →</Button>
                    <Button variant="outline" size="sm" onClick={() => setPage(totalPages)} disabled={page === totalPages}>Last</Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Timeline view */}
      {view === "timeline" && (
        <Card>
          <CardContent className="pt-4">
            {!allData ? (
              <div className="space-y-2">
                {[1,2,3,4,5,6,7,8].map(i => <Skeleton key={i} className="h-8 w-full" />)}
              </div>
            ) : timelineProjects.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">No projects match the current filters.</p>
            ) : (
              <GanttTimeline projects={timelineProjects} />
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
