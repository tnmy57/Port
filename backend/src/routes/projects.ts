import { Router } from "express";
import { eq, desc, and } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db/index.js";
import { projects } from "../db/schema.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// ─── Zod Schemas ───

const createProjectSchema = z.object({
  title: z.string().min(1).max(255),
  slug: z.string().min(1).max(255),
  description: z.string().optional(),
  content: z.string().optional(),
  techStack: z.array(z.string()).default([]),
  thumbnailUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});

const updateProjectSchema = createProjectSchema.partial();

// ─── Public Routes ───

// GET /api/projects — list published projects
router.get("/", async (req, res) => {
  try {
    const allProjects = await db
      .select()
      .from(projects)
      .where(eq(projects.status, "published"))
      .orderBy(desc(projects.sortOrder), desc(projects.createdAt));

    res.json({ projects: allProjects });
  } catch (err) {
    console.error("GET /projects error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/projects/:slug — get single published project
router.get("/:slug", async (req, res) => {
  try {
    const project = await db.query.projects.findFirst({
      where: and(
        eq(projects.slug, req.params.slug),
        eq(projects.status, "published")
      ),
    });

    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json({ project });
  } catch (err) {
    console.error("GET /projects/:slug error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ─── Admin Routes ───

// GET /api/projects/admin/all — list ALL projects (drafts too)
router.get("/admin/all", requireAuth, async (_req, res) => {
  try {
    const allProjects = await db
      .select()
      .from(projects)
      .orderBy(desc(projects.sortOrder), desc(projects.createdAt));

    res.json({ projects: allProjects });
  } catch (err) {
    console.error("GET /projects/admin/all error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/projects — create project
router.post("/", requireAuth, async (req, res) => {
  try {
    const data = createProjectSchema.parse(req.body);

    const [created] = await db
      .insert(projects)
      .values({
        ...data,
        thumbnailUrl: data.thumbnailUrl || null,
        liveUrl: data.liveUrl || null,
        githubUrl: data.githubUrl || null,
      })
      .returning();

    res.status(201).json({ project: created });
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: err.issues });
      return;
    }
    console.error("POST /projects error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// PUT /api/projects/:id — update project
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const data = updateProjectSchema.parse(req.body);
    const id = parseInt(req.params.id as string, 10);

    const [updated] = await db
      .update(projects)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json({ project: updated });
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: err.issues });
      return;
    }
    console.error("PUT /projects/:id error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /api/projects/:id — delete project
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);

    const [deleted] = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json({ message: "Project deleted", project: deleted });
  } catch (err) {
    console.error("DELETE /projects/:id error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
