import { Router, type IRouter } from "express";
import { db, projectsTable } from "@workspace/db";
import { eq, and, ilike, sql, type SQL } from "drizzle-orm";
import {
  ListProjectsQueryParams,
  CreateProjectBody,
  GetProjectParams,
  UpdateProjectParams,
  UpdateProjectBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function computeDpr(project: any): number | null {
  if (project.status === "Completed") return 0;
  const now = new Date();
  const end = new Date(project.expectedEndDate);
  const start = new Date(project.startDate);
  if (now <= end) return 0;
  const totalDays = (end.getTime() - start.getTime()) / 86400000;
  if (totalDays <= 0) return null;
  const delayedDays = (now.getTime() - end.getTime()) / 86400000;
  return Math.round((delayedDays / totalDays) * 100 * 10) / 10;
}

function computeBur(project: any): number | null {
  if (!project.budgetCrore || project.budgetCrore === 0) return null;
  return Math.round(((project.budgetCrore - project.spentCrore) / project.budgetCrore) * 100 * 10) / 10;
}

function mapProject(p: any) {
  const dpr = computeDpr(p);
  const bur = computeBur(p);
  return {
    id: p.id,
    name: p.name,
    department: p.department,
    category: p.category,
    block: p.block,
    village: p.village,
    contractor: p.contractor,
    status: p.status,
    budget_crore: p.budgetCrore,
    spent_crore: p.spentCrore,
    start_date: p.startDate,
    expected_end_date: p.expectedEndDate,
    actual_end_date: p.actualEndDate ?? null,
    completion_percent: p.completionPercent,
    latitude: p.latitude ?? null,
    longitude: p.longitude ?? null,
    source_portal: p.sourcePortal,
    source_url: p.sourceUrl ?? null,
    dpr_score: dpr,
    bur_score: bur,
    created_at: p.createdAt instanceof Date ? p.createdAt.toISOString() : String(p.createdAt),
    updated_at: p.updatedAt ? (p.updatedAt instanceof Date ? p.updatedAt.toISOString() : String(p.updatedAt)) : null,
  };
}

router.get("/projects/summary", async (_req, res): Promise<void> => {
  const projects = await db.select().from(projectsTable);
  const byStatus: Record<string, number> = {};
  const byDept: Record<string, number> = {};
  const byCategory: Record<string, number> = {};
  let totalBudget = 0, totalSpent = 0, totalCompletion = 0;

  for (const p of projects) {
    byStatus[p.status] = (byStatus[p.status] || 0) + 1;
    byDept[p.department] = (byDept[p.department] || 0) + 1;
    byCategory[p.category] = (byCategory[p.category] || 0) + 1;
    totalBudget += p.budgetCrore;
    totalSpent += p.spentCrore;
    totalCompletion += p.completionPercent;
  }

  res.json({
    total: projects.length,
    by_status: Object.entries(byStatus).map(([label, count]) => ({ label, count, value: null })),
    by_department: Object.entries(byDept).map(([label, count]) => ({ label, count, value: null })),
    by_category: Object.entries(byCategory).map(([label, count]) => ({ label, count, value: null })),
    total_budget_crore: Math.round(totalBudget * 100) / 100,
    total_spent_crore: Math.round(totalSpent * 100) / 100,
    avg_completion: projects.length > 0 ? Math.round((totalCompletion / projects.length) * 10) / 10 : 0,
  });
});

router.get("/projects/risk-indicators", async (_req, res): Promise<void> => {
  const projects = await db.select().from(projectsTable);
  const now = new Date();

  const delayedProjects = projects
    .filter(p => p.status !== "Completed" && new Date(p.expectedEndDate) < now)
    .map(p => {
      const dpr = computeDpr(p);
      const delayedDays = Math.round((now.getTime() - new Date(p.expectedEndDate).getTime()) / 86400000);
      return { id: p.id, name: p.name, block: p.block, dpr_score: dpr ?? 0, expected_end_date: p.expectedEndDate, days_delayed: delayedDays };
    })
    .sort((a, b) => b.dpr_score - a.dpr_score)
    .slice(0, 10);

  const highBurProjects = projects
    .filter(p => {
      const bur = computeBur(p);
      return bur !== null && bur > 50;
    })
    .map(p => ({ id: p.id, name: p.name, department: p.department, bur_score: computeBur(p) ?? 0, budget_crore: p.budgetCrore, spent_crore: p.spentCrore }))
    .sort((a, b) => b.bur_score - a.bur_score)
    .slice(0, 10);

  const contractorMap: Record<string, { count: number; value: number }> = {};
  for (const p of projects) {
    if (!contractorMap[p.contractor]) contractorMap[p.contractor] = { count: 0, value: 0 };
    contractorMap[p.contractor].count += 1;
    contractorMap[p.contractor].value += p.budgetCrore;
  }
  const totalProjects = projects.length || 1;
  const ccrByContractor = Object.entries(contractorMap)
    .map(([contractor, { count, value }]) => ({
      contractor,
      project_count: count,
      ccr_score: Math.round((count / totalProjects) * 100 * 10) / 10,
      total_value_crore: Math.round(value * 100) / 100,
    }))
    .sort((a, b) => b.ccr_score - a.ccr_score)
    .slice(0, 10);

  const deptMap: Record<string, { available: number; total: number }> = {};
  for (const p of projects) {
    if (!deptMap[p.department]) deptMap[p.department] = { available: 0, total: 0 };
    deptMap[p.department].total += 5;
    if (p.name) deptMap[p.department].available += 1;
    if (p.contractor) deptMap[p.department].available += 1;
    if (p.budgetCrore > 0) deptMap[p.department].available += 1;
    if (p.startDate) deptMap[p.department].available += 1;
    if (p.sourcePortal) deptMap[p.department].available += 1;
  }
  const dtsByDepartment = Object.entries(deptMap).map(([department, { available, total }]) => ({
    department,
    dts_score: Math.round((available / total) * 100 * 10) / 10,
    available_data_points: available,
    required_data_points: total,
  }));

  res.json({
    delayed_projects: delayedProjects,
    high_bur_projects: highBurProjects,
    ccr_by_contractor: ccrByContractor,
    dts_by_department: dtsByDepartment,
    summary: {
      total_delayed: delayedProjects.length,
      total_high_bur: highBurProjects.length,
      top_contractor: ccrByContractor[0]?.contractor ?? "N/A",
      avg_dts: dtsByDepartment.length > 0
        ? Math.round(dtsByDepartment.reduce((acc, d) => acc + d.dts_score, 0) / dtsByDepartment.length * 10) / 10
        : 0,
    },
  });
});

router.get("/projects", async (req, res): Promise<void> => {
  const query = ListProjectsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { status, department, block, category, page = 1, limit = 20 } = query.data;
  const conditions: SQL[] = [];
  if (status) conditions.push(eq(projectsTable.status, status));
  if (department) conditions.push(eq(projectsTable.department, department));
  if (block) conditions.push(eq(projectsTable.block, block));
  if (category) conditions.push(eq(projectsTable.category, category));

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  const pageNum = Math.max(1, page ?? 1);
  const limitNum = Math.min(100, Math.max(1, limit ?? 20));
  const offset = (pageNum - 1) * limitNum;

  const [allProjects, countResult] = await Promise.all([
    db.select().from(projectsTable).where(whereClause).limit(limitNum).offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(projectsTable).where(whereClause),
  ]);

  res.json({
    projects: allProjects.map(mapProject),
    total: countResult[0]?.count ?? 0,
    page: pageNum,
    limit: limitNum,
  });
});

router.post("/projects", async (req, res): Promise<void> => {
  const parsed = CreateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data as any;
  const [project] = await db.insert(projectsTable).values({
    name: data.name,
    department: data.department,
    category: data.category,
    block: data.block,
    village: data.village,
    contractor: data.contractor,
    status: data.status,
    budgetCrore: data.budget_crore,
    spentCrore: data.spent_crore,
    startDate: data.start_date,
    expectedEndDate: data.expected_end_date,
    actualEndDate: data.actual_end_date ?? null,
    completionPercent: data.completion_percent ?? 0,
    latitude: data.latitude ?? null,
    longitude: data.longitude ?? null,
    sourcePortal: data.source_portal,
    sourceUrl: data.source_url ?? null,
  }).returning();

  res.status(201).json(mapProject(project));
});

router.get("/projects/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetProjectParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, params.data.id));
  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  res.json(mapProject(project));
});

router.patch("/projects/:id", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateProjectParams.safeParse({ id: parseInt(rawId, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data as any;
  const updateData: any = {};
  if (data.status != null) updateData.status = data.status;
  if (data.spent_crore != null) updateData.spentCrore = data.spent_crore;
  if (data.completion_percent != null) updateData.completionPercent = data.completion_percent;
  if (data.actual_end_date != null) updateData.actualEndDate = data.actual_end_date;

  const [project] = await db.update(projectsTable).set(updateData).where(eq(projectsTable.id, params.data.id)).returning();
  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  res.json(mapProject(project));
});

export default router;
