import { pgTable, text, serial, timestamp, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const representativesTable = pgTable("representatives", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  party: text("party").notNull(),
  constituency: text("constituency").notNull(),
  sinceYear: integer("since_year"),
  contact: text("contact"),
  email: text("email"),
  website: text("website"),
  photoUrl: text("photo_url"),
  mplads_budget_crore: real("mplads_budget_crore"),
  mplads_spent_crore: real("mplads_spent_crore"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertRepresentativeSchema = createInsertSchema(representativesTable).omit({ id: true, createdAt: true });
export type InsertRepresentative = z.infer<typeof insertRepresentativeSchema>;
export type Representative = typeof representativesTable.$inferSelect;
