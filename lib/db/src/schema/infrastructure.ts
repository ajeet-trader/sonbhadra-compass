import { pgTable, text, serial, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const infrastructureTable = pgTable("infrastructure", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  block: text("block").notNull(),
  village: text("village").notNull(),
  status: text("status").notNull(),
  capacity: text("capacity"),
  latitude: real("latitude"),
  longitude: real("longitude"),
  sourcePortal: text("source_portal").notNull(),
  sourceUrl: text("source_url"),
  lastUpdated: text("last_updated"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertInfrastructureSchema = createInsertSchema(infrastructureTable).omit({ id: true, createdAt: true });
export type InsertInfrastructure = z.infer<typeof insertInfrastructureSchema>;
export type Infrastructure = typeof infrastructureTable.$inferSelect;
