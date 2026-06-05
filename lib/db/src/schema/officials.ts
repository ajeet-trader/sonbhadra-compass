import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const officialsTable = pgTable("officials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  level: text("level").notNull(),
  tehsil: text("tehsil"),
  block: text("block"),
  contact: text("contact"),
  email: text("email"),
  officeAddress: text("office_address").notNull(),
  sinceDate: text("since_date"),
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertOfficialSchema = createInsertSchema(officialsTable).omit({ id: true, createdAt: true });
export type InsertOfficial = z.infer<typeof insertOfficialSchema>;
export type Official = typeof officialsTable.$inferSelect;
