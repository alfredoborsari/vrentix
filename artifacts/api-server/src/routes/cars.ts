import { Router } from "express";
import { db, carsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { ListCarsQueryParams, GetCarParams } from "@workspace/api-zod";

const router = Router();

router.get("/cars/featured", async (req, res) => {
  try {
    const cars = await db
      .select()
      .from(carsTable)
      .where(eq(carsTable.featured, true));
    res.json(cars);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch featured cars");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/cars", async (req, res) => {
  try {
    const parsed = ListCarsQueryParams.safeParse(req.query);
    const category = parsed.success ? parsed.data.category : undefined;
    const promoTag = parsed.success ? (parsed.data as Record<string, unknown>).promoTag as string | undefined : undefined;

    const conditions = [];
    if (category) conditions.push(eq(carsTable.category, category));
    if (promoTag) conditions.push(eq(carsTable.promoTag, promoTag));

    const cars = conditions.length > 0
      ? await db.select().from(carsTable).where(conditions.length === 1 ? conditions[0] : and(...conditions))
      : await db.select().from(carsTable);

    res.json(cars);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch cars");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/cars/:id", async (req, res) => {
  try {
    const parsed = GetCarParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid car ID" });
      return;
    }

    const [car] = await db
      .select()
      .from(carsTable)
      .where(eq(carsTable.id, parsed.data.id));

    if (!car) {
      res.status(404).json({ error: "Car not found" });
      return;
    }

    res.json(car);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch car");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
