import { Router, type IRouter } from "express";
import { db, representativesTable } from "@workspace/db";
import { eq, type SQL } from "drizzle-orm";
import {
  ListRepresentativesQueryParams,
  CreateRepresentativeBody,
  GetRepresentativeParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

function mapRep(r: any) {
  return {
    id: r.id,
    name: r.name,
    type: r.type,
    party: r.party,
    constituency: r.constituency,
    since_year: r.sinceYear ?? null,
    contact: r.contact ?? null,
    email: r.email ?? null,
    website: r.website ?? null,
    photo_url: r.photoUrl ?? null,
    mplads_budget_crore: r.mplads_budget_crore ?? null,
    mplads_spent_crore: r.mplads_spent_crore ?? null,
  };
}

router.get("/representatives", async (req, res): Promise<void> => {
  const query = ListRepresentativesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { type } = query.data;
  const reps = type
    ? await db.select().from(representativesTable).where(eq(representativesTable.type, type))
    : await db.select().from(representativesTable);

  res.json(reps.map(mapRep));
});

router.post("/representatives", async (req, res): Promise<void> => {
  const parsed = CreateRepresentativeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { since_year, photo_url, ...rest } = parsed.data as any;
  const [rep] = await db.insert(representativesTable).values({
    ...rest,
    sinceYear: since_year ?? null,
    photoUrl: photo_url ?? null,
  }).returning();

  res.status(201).json(mapRep(rep));
});

router.get("/representatives/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetRepresentativeParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [rep] = await db.select().from(representativesTable).where(eq(representativesTable.id, params.data.id));
  if (!rep) {
    res.status(404).json({ error: "Representative not found" });
    return;
  }

  res.json(mapRep(rep));
});

export default router;
