import { pgTable, text, serial, timestamp, real, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const projectsTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  department: text("department").notNull(),
  category: text("category").notNull(),
  block: text("block").notNull(),
  village: text("village").notNull(),
  contractor: text("contractor").notNull(),
  status: text("status").notNull(),
  budgetCrore: real("budget_crore").notNull(),
  spentCrore: real("spent_crore").notNull().default(0),
  startDate: date("start_date", { mode: "string" }).notNull(),
  expectedEndDate: date("expected_end_date", { mode: "string" }).notNull(),
  actualEndDate: date("actual_end_date", { mode: "string" }),
  completionPercent: real("completion_percent").notNull().default(0),
  latitude: real("latitude"),
  longitude: real("longitude"),
  sourcePortal: text("source_portal").notNull(),
  sourceUrl: text("source_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertProjectSchema = createInsertSchema(projectsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projectsTable.$inferSelect;
