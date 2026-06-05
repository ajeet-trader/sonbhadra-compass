import { Router, type IRouter } from "express";
import { db, officialsTable } from "@workspace/db";
import { eq, and, type SQL } from "drizzle-orm";
import {
  ListOfficialsQueryParams,
  CreateOfficialBody,
  GetOfficialParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/officials", async (req, res): Promise<void> => {
  const query = ListOfficialsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { role, tehsil, block } = query.data;
  const conditions: SQL[] = [];
  if (role) conditions.push(eq(officialsTable.role, role));
  if (tehsil) conditions.push(eq(officialsTable.tehsil, tehsil));
  if (block) conditions.push(eq(officialsTable.block, block));

  const officials = conditions.length > 0
    ? await db.select().from(officialsTable).where(and(...conditions))
    : await db.select().from(officialsTable);

  res.json(officials.map(o => ({
    id: o.id,
    name: o.name,
    role: o.role,
    level: o.level,
    tehsil: o.tehsil ?? null,
    block: o.block ?? null,
    contact: o.contact ?? null,
    email: o.email ?? null,
    office_address: o.officeAddress,
    since_date: o.sinceDate ?? null,
    photo_url: o.photoUrl ?? null,
  })));
});

router.post("/officials", async (req, res): Promise<void> => {
  const parsed = CreateOfficialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { office_address, since_date, photo_url, ...rest } = parsed.data as any;
  const [official] = await db.insert(officialsTable).values({
    ...rest,
    officeAddress: office_address,
    sinceDate: since_date ?? null,
    photoUrl: photo_url ?? null,
  }).returning();

  res.status(201).json({
    id: official.id,
    name: official.name,
    role: official.role,
    level: official.level,
    tehsil: official.tehsil ?? null,
    block: official.block ?? null,
    contact: official.contact ?? null,
    email: official.email ?? null,
    office_address: official.officeAddress,
    since_date: official.sinceDate ?? null,
    photo_url: official.photoUrl ?? null,
  });
});

router.get("/officials/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetOfficialParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [official] = await db.select().from(officialsTable).where(eq(officialsTable.id, params.data.id));
  if (!official) {
    res.status(404).json({ error: "Official not found" });
    return;
  }

  res.json({
    id: official.id,
    name: official.name,
    role: official.role,
    level: official.level,
    tehsil: official.tehsil ?? null,
    block: official.block ?? null,
    contact: official.contact ?? null,
    email: official.email ?? null,
    office_address: official.officeAddress,
    since_date: official.sinceDate ?? null,
    photo_url: official.photoUrl ?? null,
  });
});

export default router;
