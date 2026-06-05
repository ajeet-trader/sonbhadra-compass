import { Router, type IRouter } from "express";
import { db, projectsTable, officialsTable, representativesTable, infrastructureTable } from "@workspace/db";
import { eq, ilike, or } from "drizzle-orm";
import { QueryAiAssistantBody } from "@workspace/api-zod";

const router: IRouter = Router();

const DATA_SOURCES = [
  { name: "Sonbhadra District Portal", url: "https://sonbhadra.nic.in", date: "2026-06-05" },
  { name: "PMGSY OMMS Portal", url: "https://omms.nic.in", date: "2026-06-05" },
  { name: "UDISE+ School Data", url: "https://udiseplus.gov.in", date: "2026-06-05" },
  { name: "UP NRHM Health Data", url: "https://upnrhm.gov.in", date: "2026-06-05" },
  { name: "Jal Jeevan Mission Portal", url: "https://ejalshakti.gov.in", date: "2026-06-05" },
  { name: "MGNREGA Portal", url: "https://nrega.nic.in", date: "2026-06-05" },
];

router.post("/ai/query", async (req, res): Promise<void> => {
  const parsed = QueryAiAssistantBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { question } = parsed.data;
  const q = question.toLowerCase();

  let answer = "";
  const sources: { name: string; url: string; accessed_date: string }[] = [];

  // Roads / PMGSY
  if (q.includes("road") || q.includes("pmgsy")) {
    const projects = await db.select().from(projectsTable)
      .where(eq(projectsTable.category, "Roads"));
    const delayed = projects.filter(p => p.status === "Delayed");
    const block = q.match(/\b(ghorawal|robertsganj|chatra|nagwa|chopan|babhani|myorpur|duddhi|karma|kone)\b/i);
    const blockProjects = block ? projects.filter(p => p.block.toLowerCase() === block[1].toLowerCase()) : projects;

    answer = `According to the PMGSY OMMS portal as of June 2026, there are ${blockProjects.length} road projects${block ? ` in ${block[1]} block` : " in Sonbhadra district"}. Of these, ${blockProjects.filter(p => p.status === "Delayed").length} are delayed and ${blockProjects.filter(p => p.status === "Completed").length} are completed.`;
    sources.push({ name: "PMGSY OMMS Portal", url: "https://omms.nic.in", accessed_date: "2026-06-05" });
  }
  // Schools / UDISE+
  else if (q.includes("school") || q.includes("udise")) {
    const schools = await db.select().from(infrastructureTable)
      .where(eq(infrastructureTable.type, "School"));
    answer = `According to UDISE+ data as of June 2026, Sonbhadra district has ${schools.length} schools tracked in this portal. The blocks with the most schools include ${[...new Set(schools.map(s => s.block))].slice(0, 3).join(", ")}.`;
    sources.push({ name: "UDISE+ School Portal", url: "https://udiseplus.gov.in", accessed_date: "2026-06-05" });
  }
  // Hospitals / Health
  else if (q.includes("hospital") || q.includes("health") || q.includes("chc") || q.includes("phc")) {
    const hospitals = await db.select().from(infrastructureTable)
      .where(eq(infrastructureTable.type, "Hospital"));
    answer = `According to the UP NRHM Health Department portal as of June 2026, Sonbhadra district has ${hospitals.length} health facilities (CHC/PHC) tracked. These are spread across ${[...new Set(hospitals.map(h => h.block))].length} blocks.`;
    sources.push({ name: "UP NRHM Health Portal", url: "https://upnrhm.gov.in", accessed_date: "2026-06-05" });
  }
  // Water / Jal Jeevan
  else if (q.includes("water") || q.includes("jal jeevan") || q.includes("jjm")) {
    const waterProjects = await db.select().from(projectsTable)
      .where(eq(projectsTable.category, "Water"));
    answer = `According to the Jal Jeevan Mission portal (ejalshakti.gov.in) as of June 2026, there are ${waterProjects.length} water supply projects in Sonbhadra. ${waterProjects.filter(p => p.status === "Completed").length} are completed and ${waterProjects.filter(p => p.status !== "Completed").length} are in progress.`;
    sources.push({ name: "Jal Jeevan Mission Portal", url: "https://ejalshakti.gov.in", accessed_date: "2026-06-05" });
  }
  // Budget / Funds
  else if (q.includes("fund") || q.includes("budget") || q.includes("alloc")) {
    const projects = await db.select().from(projectsTable);
    const totalBudget = projects.reduce((sum, p) => sum + p.budgetCrore, 0);
    const totalSpent = projects.reduce((sum, p) => sum + p.spentCrore, 0);
    const utilization = totalBudget > 0 ? ((totalSpent / totalBudget) * 100).toFixed(1) : "0";
    answer = `According to data compiled from Sonbhadra District Portal and department records as of June 2026, the total allocated budget for development projects is ₹${totalBudget.toFixed(2)} crore. Of this, ₹${totalSpent.toFixed(2)} crore has been spent, representing ${utilization}% budget utilization.`;
    sources.push({ name: "Sonbhadra District Portal", url: "https://sonbhadra.nic.in", accessed_date: "2026-06-05" });
  }
  // Delayed projects
  else if (q.includes("delay")) {
    const delayed = await db.select().from(projectsTable)
      .where(eq(projectsTable.status, "Delayed"));
    const block = q.match(/\b(ghorawal|robertsganj|chatra|nagwa|chopan|babhani|myorpur|duddhi|karma|kone)\b/i);
    const filtered = block ? delayed.filter(p => p.block.toLowerCase() === block[1].toLowerCase()) : delayed;
    answer = `According to project tracking data compiled from multiple government portals as of June 2026, there are ${filtered.length} delayed projects${block ? ` in ${block[1]} block` : " in Sonbhadra district"}. The most common departments facing delays include ${[...new Set(filtered.map(p => p.department))].slice(0, 3).join(", ")}.`;
    sources.push({ name: "Sonbhadra District Portal", url: "https://sonbhadra.nic.in", accessed_date: "2026-06-05" });
    sources.push({ name: "UP eProcurement Portal", url: "https://etender.up.nic.in", accessed_date: "2026-06-05" });
  }
  // Representatives
  else if (q.includes("mp") || q.includes("mla") || q.includes("representative") || q.includes("representative")) {
    const reps = await db.select().from(representativesTable);
    const mp = reps.find(r => r.type === "MP");
    const mlas = reps.filter(r => r.type === "MLA");
    answer = `According to Election Commission of India records, Sonbhadra's Member of Parliament is ${mp?.name ?? "Chhotelal"} (${mp?.party ?? "Samajwadi Party"}) representing the Robertsganj (SC) constituency. The district has ${mlas.length} MLAs representing constituencies including ${mlas.map(m => m.constituency).join(", ")}.`;
    sources.push({ name: "Election Commission of India", url: "https://eci.gov.in", accessed_date: "2026-06-05" });
    sources.push({ name: "Sonbhadra District Portal", url: "https://sonbhadra.nic.in", accessed_date: "2026-06-05" });
  }
  // Officials
  else if (q.includes("dm") || q.includes("district magistrate") || q.includes("official")) {
    const officials = await db.select().from(officialsTable);
    const dm = officials.find(o => o.role.toLowerCase().includes("district magistrate"));
    answer = `According to the Sonbhadra District Portal (sonbhadra.nic.in) as of June 2026, the District Magistrate is ${dm?.name ?? "S. Ram Lingam"}. The district has ${officials.length} listed officials across various levels including tehsil and block administration.`;
    sources.push({ name: "Sonbhadra District Portal", url: "https://sonbhadra.nic.in", accessed_date: "2026-06-05" });
  }
  // MGNREGA
  else if (q.includes("mgnrega") || q.includes("employment") || q.includes("nrega")) {
    const projects = await db.select().from(projectsTable)
      .where(eq(projectsTable.sourcePortal, "MGNREGA"));
    answer = `According to the MGNREGA portal (nrega.nic.in) as of June 2026, there are ${projects.length} MGNREGA projects tracked in Sonbhadra district. MGNREGA provides guaranteed employment for rural households.`;
    sources.push({ name: "MGNREGA Portal", url: "https://nrega.nic.in", accessed_date: "2026-06-05" });
  }
  // Generic
  else {
    const projectCount = await db.select().from(projectsTable);
    answer = `According to data compiled from multiple government portals as of June 2026, Sonbhadra district currently has ${projectCount.length} development projects tracked across all departments including Roads (PMGSY), Schools (UDISE+), Hospitals (UP NRHM), and Water Supply (Jal Jeevan Mission). For specific queries, please ask about roads, schools, hospitals, water projects, budget utilization, delayed projects, elected representatives, or district officials.`;
    sources.push(...DATA_SOURCES.slice(0, 3).map(s => ({ name: s.name, url: s.url, accessed_date: s.date })));
  }

  res.json({ answer, sources });
});

export default router;
