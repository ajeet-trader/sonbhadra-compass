import { Router, type IRouter } from "express";
import { db, dataSourcesTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/datasources", async (_req, res): Promise<void> => {
  const sources = await db.select().from(dataSourcesTable);
  res.json(sources.map(s => ({
    id: s.id,
    name: s.name,
    url: s.url,
    category: s.category,
    update_frequency: s.updateFrequency,
    reliability: s.reliability,
    legal_notes: s.legalNotes,
    last_checked: s.lastChecked,
  })));
});

export default router;
