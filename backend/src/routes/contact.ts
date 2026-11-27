import { Router } from "express";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db/index.js";
import { contactMessages } from "../db/schema.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const messageSchema = z.object({
  name: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(255).optional(),
  message: z.string().trim().min(1).max(10000),
});

router.post("/", async (req, res) => {
  try {
    const data = messageSchema.parse(req.body);
    const [created] = await db.insert(contactMessages).values(data).returning();
    res.status(201).json({ message: created });
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: err.issues });
      return;
    }
    console.error("POST /contact error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", requireAuth, async (_req, res) => {
  try {
    const messages = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
    res.json({ messages });
  } catch (err) {
    console.error("GET /contact error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id/read", requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "Invalid message id" });
    return;
  }
  try {
    const [message] = await db.update(contactMessages).set({ read: true }).where(eq(contactMessages.id, id)).returning();
    if (!message) {
      res.status(404).json({ error: "Message not found" });
      return;
    }
    res.json({ message });
  } catch (err) {
    console.error("PATCH /contact/:id/read error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
