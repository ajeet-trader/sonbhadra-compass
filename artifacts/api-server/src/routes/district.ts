import { Router, type IRouter } from "express";
import { db, projectsTable } from "@workspace/db";
import { notInArray } from "drizzle-orm";

const router: IRouter = Router();

router.get("/district/overview", async (_req, res): Promise<void> => {
  const allProjects = await db.select().from(projectsTable);
  const activeProjects = allProjects.filter(p => !["Completed", "Cancelled"].includes(p.status));
  const totalBudget = allProjects.reduce((sum, p) => sum + p.budgetCrore, 0);
  const totalSpent = allProjects.reduce((sum, p) => sum + p.spentCrore, 0);

  res.json({
    name: "Sonbhadra",
    division: "Vindhyachal",
    area_km2: 6788,
    population: 1862559,
    tehsils: 4,
    blocks: 10,
    gram_panchayats: 1265,
    urban_bodies: 5,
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
      { id: 1, name: "Robertsganj", headquarters: "Robertsganj", sdm_name: "SDM Robertsganj" },
      { id: 2, name: "Ghorawal", headquarters: "Ghorawal", sdm_name: "SDM Ghorawal" },
      { id: 3, name: "Duddhi", headquarters: "Duddhi", sdm_name: "SDM Duddhi" },
      { id: 4, name: "Obra", headquarters: "Obra", sdm_name: "SDM Obra" },
    ],
    blocks: [
      { id: 1, name: "Robertsganj", tehsil: "Robertsganj", bdo_name: "BDO Robertsganj", gram_panchayats: 126 },
      { id: 2, name: "Ghorawal", tehsil: "Ghorawal", bdo_name: "BDO Ghorawal", gram_panchayats: 132 },
      { id: 3, name: "Chatra", tehsil: "Ghorawal", bdo_name: "BDO Chatra", gram_panchayats: 118 },
      { id: 4, name: "Nagwa", tehsil: "Robertsganj", bdo_name: "BDO Nagwa", gram_panchayats: 122 },
      { id: 5, name: "Chopan", tehsil: "Duddhi", bdo_name: "BDO Chopan", gram_panchayats: 129 },
      { id: 6, name: "Babhani", tehsil: "Duddhi", bdo_name: "BDO Babhani", gram_panchayats: 115 },
      { id: 7, name: "Myorpur", tehsil: "Obra", bdo_name: "BDO Myorpur", gram_panchayats: 134 },
      { id: 8, name: "Duddhi", tehsil: "Duddhi", bdo_name: "BDO Duddhi", gram_panchayats: 128 },
      { id: 9, name: "Karma", tehsil: "Obra", bdo_name: "BDO Karma", gram_panchayats: 120 },
      { id: 10, name: "Kone", tehsil: "Robertsganj", bdo_name: "BDO Kone", gram_panchayats: 121 },
    ],
    urban_bodies: [
      { id: 1, name: "Robertsganj Nagar Palika Parishad", type: "Nagar Palika Parishad", chairperson: "Chairperson Robertsganj" },
      { id: 2, name: "Ghorawal Nagar Panchayat", type: "Nagar Panchayat", chairperson: "Chairperson Ghorawal" },
      { id: 3, name: "Obra Nagar Panchayat", type: "Nagar Panchayat", chairperson: "Chairperson Obra" },
      { id: 4, name: "Duddhi Nagar Panchayat", type: "Nagar Panchayat", chairperson: "Chairperson Duddhi" },
      { id: 5, name: "Chopan Nagar Panchayat", type: "Nagar Panchayat", chairperson: "Chairperson Chopan" },
    ],
  });
});

export default router;
