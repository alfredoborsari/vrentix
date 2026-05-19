import { Router } from "express";
import { db, quotesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { CreateQuoteBody } from "@workspace/api-zod";

const router = Router();

router.get("/quotes", async (req, res) => {
  try {
    const quotes = await db
      .select()
      .from(quotesTable)
      .orderBy(desc(quotesTable.createdAt));
    res.json(quotes);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch quotes");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/quotes", async (req, res) => {
  try {
    const parsed = CreateQuoteBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
      return;
    }

    const { firstName, lastName, email, phone, carCategory, carId, message } = parsed.data;

    const [quote] = await db
      .insert(quotesTable)
      .values({
        firstName,
        lastName,
        email,
        phone,
        carCategory,
        carId: carId ?? null,
        message,
        status: "pending",
      })
      .returning();

    res.status(201).json(quote);
  } catch (err) {
    req.log.error({ err }, "Failed to create quote");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
