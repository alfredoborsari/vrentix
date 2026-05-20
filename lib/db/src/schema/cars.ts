import { pgTable, text, serial, timestamp, boolean, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const carsTable = pgTable("cars", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  category: text("category").notNull(),
  pricePerMonth: real("price_per_month").notNull(),
  description: text("description").notNull(),
  features: text("features").array().notNull().default([]),
  imageUrl: text("image_url"),
  available: boolean("available").notNull().default(true),
  featured: boolean("featured").notNull().default(false),
  durationMonths: integer("duration_months"),
  kmTotal: integer("km_total"),
  anticipo: real("anticipo").notNull().default(0),
  ivaIncluded: boolean("iva_included").notNull().default(false),
  promoTag: text("promo_tag"),
  fuelType: text("fuel_type"),
  availableFrom: text("available_from"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCarSchema = createInsertSchema(carsTable).omit({ id: true, createdAt: true });
export type InsertCar = z.infer<typeof insertCarSchema>;
export type Car = typeof carsTable.$inferSelect;
