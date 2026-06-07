import { useState, useCallback } from "react";
import { useListProjects } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Search, Download, FileText, Filter } from "lucide-react";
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

export default function Projects() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [block, setBlock] = useState("All Blocks");
  const [dept, setDept] = useState("All Departments");
  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);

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
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 shrink-0" onClick={handleExport} disabled={exporting}>
              <Download className="h-4 w-4" />
              {exporting ? "Exporting…" : "Export CSV"}
            </Button>
          </TooltipTrigger>
          <TooltipContent>Download all projects as a CSV file</TooltipContent>
        </Tooltip>
      </div>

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
        </CardContent>
      </Card>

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
    </div>
  );
}
