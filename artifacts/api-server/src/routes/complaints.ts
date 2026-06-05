import { Router, type IRouter } from "express";
import { db, complaintsTable } from "@workspace/db";
import { eq, and, type SQL } from "drizzle-orm";
import {
  ListComplaintsQueryParams,
  CreateComplaintBody,
  GetComplaintParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

function mapComplaint(c: any) {
  return {
    id: c.id,
    title: c.title,
    description: c.description,
    complainant_name: c.complainantName,
    contact: c.contact,
    department: c.department,
    block: c.block,
    village: c.village ?? null,
    related_project_id: c.relatedProjectId ?? null,
    status: c.status,
    resolution_notes: c.resolutionNotes ?? null,
    created_at: c.createdAt instanceof Date ? c.createdAt.toISOString() : String(c.createdAt),
    updated_at: c.updatedAt ? (c.updatedAt instanceof Date ? c.updatedAt.toISOString() : String(c.updatedAt)) : null,
  };
}

router.get("/complaints/summary", async (_req, res): Promise<void> => {
  const all = await db.select().from(complaintsTable);
  const byStatus: Record<string, number> = {};
  const byDept: Record<string, number> = {};

  for (const c of all) {
    byStatus[c.status] = (byStatus[c.status] || 0) + 1;
    byDept[c.department] = (byDept[c.department] || 0) + 1;
  }

  res.json({
    total: all.length,
    by_status: Object.entries(byStatus).map(([label, count]) => ({ label, count, value: null })),
    by_department: Object.entries(byDept).map(([label, count]) => ({ label, count, value: null })),
  });
});

router.get("/complaints", async (req, res): Promise<void> => {
  const query = ListComplaintsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { status, department } = query.data;
  const conditions: SQL[] = [];
  if (status) conditions.push(eq(complaintsTable.status, status));
  if (department) conditions.push(eq(complaintsTable.department, department));

  const complaints = conditions.length > 0
    ? await db.select().from(complaintsTable).where(and(...conditions))
    : await db.select().from(complaintsTable);

  res.json(complaints.map(mapComplaint));
});

router.post("/complaints", async (req, res): Promise<void> => {
  const parsed = CreateComplaintBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data as any;
  const [complaint] = await db.insert(complaintsTable).values({
    title: data.title,
    description: data.description,
    complainantName: data.complainant_name,
    contact: data.contact,
    department: data.department,
    block: data.block,
    village: data.village ?? null,
    relatedProjectId: data.related_project_id ?? null,
    status: "Submitted",
  }).returning();

  res.status(201).json(mapComplaint(complaint));
});

router.get("/complaints/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetComplaintParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [complaint] = await db.select().from(complaintsTable).where(eq(complaintsTable.id, params.data.id));
  if (!complaint) {
    res.status(404).json({ error: "Complaint not found" });
    return;
  }

  res.json(mapComplaint(complaint));
});

export default router;
