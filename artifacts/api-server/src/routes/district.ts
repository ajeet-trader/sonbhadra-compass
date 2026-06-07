import { Router, type IRouter } from "express";
import { db, projectsTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/district/overview", async (_req, res): Promise<void> => {
  const allProjects = await db.select().from(projectsTable);
  const activeProjects = allProjects.filter(p => !["Completed", "Cancelled"].includes(p.status));
  const totalBudget = allProjects.reduce((sum, p) => sum + p.budgetCrore, 0);
  const totalSpent = allProjects.reduce((sum, p) => sum + p.spentCrore, 0);

  res.json({
    name: "Sonbhadra",
    division: "Vindhyachal",
    state: "Uttar Pradesh",
    area_km2: 6788,
    // 2011 Census: 18,62,559. 2026 projected ~23L (avg growth ~1.4%/yr)
    population: 2310000,
    population_year: 2026,
    population_2011: 1862559,
    population_2001: 1362792,
    literacy_rate: 68.2,
    literacy_2011: 60.6,
    sex_ratio: 901,
    sex_ratio_2011: 875,
    tehsils: 4,
    blocks: 10,
    gram_panchayats: 1265,
    villages: 1441,
    urban_bodies: 5,
    // Geography
    coordinates: "23.52°N–25.32°N, 82.17°E–83.33°E",
    borders_states: ["Madhya Pradesh", "Chhattisgarh", "Jharkhand", "Bihar"],
    unique_fact: "Only district in India sharing borders with 4 states",
    rivers: ["Son", "Rihand", "Kanhar", "Belandur"],
    major_reservoir: "Govind Ballabh Pant Sagar (Rihand Dam) — one of Asia's largest reservoirs",
    // Administration
    district_magistrate: "Charchit Gaur IAS",
    // Projects
    total_projects: allProjects.length,
    active_projects: activeProjects.length,
    total_budget_crore: Math.round(totalBudget * 100) / 100,
    spent_budget_crore: Math.round(totalSpent * 100) / 100,
    last_updated: new Date().toISOString().slice(0, 10),
  });
});

router.get("/district/governance", async (_req, res): Promise<void> => {
  res.json({
    tehsils: [
      { id: 1, name: "Robertsganj", headquarters: "Robertsganj", sdm_name: "SDM Robertsganj (rotating — see sonbhadra.nic.in)", blocks: ["Robertsganj", "Koni"] },
      { id: 2, name: "Ghorawal",    headquarters: "Ghorawal",    sdm_name: "SDM Ghorawal (rotating — see sonbhadra.nic.in)",    blocks: ["Ghorawal"] },
      { id: 3, name: "Dudhi",       headquarters: "Dudhi",       sdm_name: "SDM Dudhi (rotating — see sonbhadra.nic.in)",       blocks: ["Dudhi", "Babhani", "Chopan"] },
      { id: 4, name: "Obra",        headquarters: "Obra",        sdm_name: "SDM Obra (rotating — see sonbhadra.nic.in)",        blocks: ["Obra", "Myorpur", "Anpara", "Shaktinagar"] },
    ],
    blocks: [
      { id: 1, name: "Robertsganj", tehsil: "Robertsganj", bdo_name: "BDO Robertsganj", gram_panchayats: 126, area_km2: 400 },
      { id: 2, name: "Ghorawal",    tehsil: "Ghorawal",    bdo_name: "BDO Ghorawal",    gram_panchayats: 132, area_km2: 380 },
      { id: 3, name: "Chopan",      tehsil: "Chopan",      bdo_name: "BDO Chopan",      gram_panchayats: 156, area_km2: 680 },
      { id: 4, name: "Babhani",     tehsil: "Dudhi",       bdo_name: "BDO Babhani",     gram_panchayats: 143, area_km2: 440 },
      { id: 5, name: "Myorpur",     tehsil: "Obra",        bdo_name: "BDO Myorpur",     gram_panchayats: 138, area_km2: 460 },
      { id: 6, name: "Dudhi",       tehsil: "Dudhi",       bdo_name: "BDO Dudhi",       gram_panchayats: 178, area_km2: 890 },
      { id: 7, name: "Koni",        tehsil: "Robertsganj", bdo_name: "BDO Koni",        gram_panchayats: 98,  area_km2: 350 },
      { id: 8, name: "Anpara",      tehsil: "Obra",        bdo_name: "BDO Anpara",      gram_panchayats: 89,  area_km2: 310 },
      { id: 9, name: "Obra",        tehsil: "Obra",        bdo_name: "BDO Obra",        gram_panchayats: 134, area_km2: 520 },
      { id: 10, name: "Shaktinagar", tehsil: "Obra",       bdo_name: "BDO Shaktinagar", gram_panchayats: 76,  area_km2: 290 },
    ],
    urban_bodies: [
      { id: 1, name: "Robertsganj Nagar Palika Parishad", type: "Nagar Palika Parishad", chairperson: "Elected Chairperson" },
      { id: 2, name: "Ghorawal Nagar Panchayat",          type: "Nagar Panchayat",        chairperson: "Elected Chairperson" },
      { id: 3, name: "Obra Nagar Panchayat",              type: "Nagar Panchayat",        chairperson: "Elected Chairperson" },
      { id: 4, name: "Dudhi Nagar Panchayat",             type: "Nagar Panchayat",        chairperson: "Elected Chairperson" },
      { id: 5, name: "Chopan Nagar Panchayat",            type: "Nagar Panchayat",        chairperson: "Elected Chairperson" },
    ],
  });
});

router.get("/district/block-heatmap", async (_req, res): Promise<void> => {
  const rows = await db
    .select({
      block: projectsTable.block,
      status: projectsTable.status,
      budget: sql<number>`sum(${projectsTable.budgetCrore})`,
      spent: sql<number>`sum(${projectsTable.spentCrore})`,
      count: sql<number>`count(*)::int`,
      avg_completion: sql<number>`round(avg(${projectsTable.completionPercent})::numeric, 1)`,
    })
    .from(projectsTable)
    .groupBy(projectsTable.block, projectsTable.status);

  const blockMap: Record<string, {
    total: number; completed: number; delayed: number; onTrack: number; cancelled: number;
    budget: number; spent: number; avg_completion: number;
  }> = {};

  for (const row of rows) {
    const b = row.block;
    if (!blockMap[b]) blockMap[b] = { total: 0, completed: 0, delayed: 0, onTrack: 0, cancelled: 0, budget: 0, spent: 0, avg_completion: 0 };
    blockMap[b].total += row.count;
    blockMap[b].budget += Number(row.budget);
    blockMap[b].spent += Number(row.spent);
    if (row.status === "Completed")  blockMap[b].completed  += row.count;
    if (row.status === "Delayed")    blockMap[b].delayed    += row.count;
    if (row.status === "On Track")   blockMap[b].onTrack    += row.count;
    if (row.status === "Cancelled")  blockMap[b].cancelled  += row.count;
  }

  // compute avg_completion properly with a separate query
  const compRows = await db
    .select({
      block: projectsTable.block,
      avg_completion: sql<number>`round(avg(${projectsTable.completionPercent})::numeric, 1)`,
    })
    .from(projectsTable)
    .groupBy(projectsTable.block);

  for (const r of compRows) {
    if (blockMap[r.block]) blockMap[r.block].avg_completion = Number(r.avg_completion);
  }

  const result = Object.entries(blockMap).map(([block, s]) => {
    const active = s.total - s.completed - s.cancelled;
    const delay_rate = active > 0 ? Math.round((s.delayed / active) * 100 * 10) / 10 : 0;
    const spend_rate = s.budget > 0 ? Math.round((s.spent / s.budget) * 100 * 10) / 10 : 0;
    return {
      block,
      total: s.total,
      completed: s.completed,
      delayed: s.delayed,
      on_track: s.onTrack,
      cancelled: s.cancelled,
      active,
      delay_rate,
      budget_crore: Math.round(s.budget * 100) / 100,
      spent_crore: Math.round(s.spent * 100) / 100,
      spend_rate,
      avg_completion: s.avg_completion,
    };
  });

  res.json({ blocks: result });
});

export default router;
