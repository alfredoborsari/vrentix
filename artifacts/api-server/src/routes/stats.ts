import { Router } from "express";
import { db, carsTable, quotesTable } from "@workspace/db";
import { eq, count, sql } from "drizzle-orm";

const router = Router();

router.get("/stats/summary", async (req, res) => {
  try {
    const [totalCarsResult] = await db.select({ count: count() }).from(carsTable);
    const [totalQuotesResult] = await db.select({ count: count() }).from(quotesTable);
    const [availableCarsResult] = await db
      .select({ count: count() })
      .from(carsTable)
      .where(eq(carsTable.available, true));
    const categoriesResult = await db
      .selectDistinct({ category: carsTable.category })
      .from(carsTable);

    res.json({
      totalCars: totalCarsResult?.count ?? 0,
      totalQuotes: totalQuotesResult?.count ?? 0,
      availableCars: availableCarsResult?.count ?? 0,
      categories: categoriesResult.length,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch stats summary");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
