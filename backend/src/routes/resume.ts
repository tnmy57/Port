import { Router } from "express";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db/index.js";
import { resume } from "../db/schema.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const resumeSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  location: z.string().optional(),
  website: z.string().url().or(z.literal("")).optional(),
  summary: z.string().min(1),
  links: z.array(
    z.object({
      label: z.string(),
      url: z.string().url(),
    })
  ),
  experience: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      startDate: z.string(),
      endDate: z.string().optional(),
      current: z.boolean().optional(),
      description: z.string(),
      highlights: z.array(z.string()),
    })
  ),
  education: z.array(
    z.object({
      institution: z.string(),
      degree: z.string(),
      field: z.string(),
      startDate: z.string(),
      endDate: z.string().optional(),
      description: z.string().optional(),
    })
  ),
  skills: z.array(
    z.object({
      category: z.string(),
      items: z.array(z.string()),
    })
  ),
  certifications: z
    .array(
      z.object({
        name: z.string(),
        issuer: z.string(),
        date: z.string(),
        url: z.string().url().or(z.literal("")).optional(),
      })
    )
    .optional(),
});

// ─── Public ───

// GET /api/resume — returns the resume as pure JSON
router.get("/", async (_req, res) => {
  try {
    const record = await db.query.resume.findFirst();

    if (!record) {
      res.status(404).json({
        error: "Resume not configured yet",
        hint: "Use the Cabin admin panel to set up your resume data.",
      });
      return;
    }

    // Return just the data — clean JSON resume
    res.json(record.data);
  } catch (err) {
    console.error("GET /resume error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ─── Admin ───

// PUT /api/resume — create or update the resume (singleton)
router.put("/", requireAuth, async (req, res) => {
  try {
    const data = resumeSchema.parse(req.body);

    // Check if a resume row exists
    const existing = await db.query.resume.findFirst();

    if (existing) {
      const [updated] = await db
        .update(resume)
        .set({ data, updatedAt: new Date() })
        .where(eq(resume.id, existing.id))
        .returning();

      res.json({ resume: updated });
    } else {
      const [created] = await db
        .insert(resume)
        .values({ data })
        .returning();

      res.status(201).json({ resume: created });
    }
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: err.issues });
      return;
    }
    console.error("PUT /resume error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
