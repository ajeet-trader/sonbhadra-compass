import { Router, type IRouter } from "express";
import { db, infrastructureTable } from "@workspace/db";
import { eq, and, type SQL } from "drizzle-orm";
import {
  ListInfrastructureQueryParams,
  CreateInfrastructureBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function mapInfra(i: any) {
  return {
    id: i.id,
    name: i.name,
    type: i.type,
    block: i.block,
    village: i.village,
    status: i.status,
    capacity: i.capacity ?? null,
    latitude: i.latitude ?? null,
    longitude: i.longitude ?? null,
    source_portal: i.sourcePortal,
    source_url: i.sourceUrl ?? null,
    last_updated: i.lastUpdated ?? null,
  };
}

router.get("/infrastructure/summary", async (_req, res): Promise<void> => {
  const all = await db.select().from(infrastructureTable);
  const byType: Record<string, number> = {};
  const byBlock: Record<string, number> = {};

  for (const i of all) {
    byType[i.type] = (byType[i.type] || 0) + 1;
    byBlock[i.block] = (byBlock[i.block] || 0) + 1;
  }

  res.json({
    total: all.length,
    by_type: Object.entries(byType).map(([label, count]) => ({ label, count, value: null })),
    by_block: Object.entries(byBlock).map(([label, count]) => ({ label, count, value: null })),
  });
});

router.get("/infrastructure", async (req, res): Promise<void> => {
  const query = ListInfrastructureQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { type, block } = query.data;
  const conditions: SQL[] = [];
  if (type) conditions.push(eq(infrastructureTable.type, type));
  if (block) conditions.push(eq(infrastructureTable.block, block));

  const items = conditions.length > 0
    ? await db.select().from(infrastructureTable).where(and(...conditions))
    : await db.select().from(infrastructureTable);

  res.json(items.map(mapInfra));
});

router.post("/infrastructure", async (req, res): Promise<void> => {
  const parsed = CreateInfrastructureBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data as any;
  const [item] = await db.insert(infrastructureTable).values({
    name: data.name,
    type: data.type,
    block: data.block,
    village: data.village,
    status: data.status,
    capacity: data.capacity ?? null,
    latitude: data.latitude ?? null,
    longitude: data.longitude ?? null,
    sourcePortal: data.source_portal,
    sourceUrl: data.source_url ?? null,
  }).returning();

  res.status(201).json(mapInfra(item));
});

export default router;
