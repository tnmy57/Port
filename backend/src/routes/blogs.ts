import { Router } from "express";
import { eq, desc, and } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db/index.js";
import { blogs } from "../db/schema.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// ─── Zod Schemas ───

const createBlogSchema = z.object({
  title: z.string().min(1).max(255),
  slug: z.string().min(1).max(255),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  coverImageUrl: z.string().url().optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
  status: z.enum(["draft", "published"]).default("draft"),
  publishedAt: z.string().datetime().optional(),
});

const updateBlogSchema = createBlogSchema.partial();

// ─── Public Routes ───

// GET /api/blogs — list published blogs
router.get("/", async (req, res) => {
  try {
    const allBlogs = await db
      .select({
        id: blogs.id,
        title: blogs.title,
        slug: blogs.slug,
        excerpt: blogs.excerpt,
        coverImageUrl: blogs.coverImageUrl,
        tags: blogs.tags,
        publishedAt: blogs.publishedAt,
        createdAt: blogs.createdAt,
      })
      .from(blogs)
      .where(eq(blogs.status, "published"))
      .orderBy(desc(blogs.publishedAt), desc(blogs.createdAt));

    res.json({ blogs: allBlogs });
  } catch (err) {
    console.error("GET /blogs error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/blogs/:slug — get single published blog (full content)
router.get("/:slug", async (req, res) => {
  try {
    const blog = await db.query.blogs.findFirst({
      where: and(
        eq(blogs.slug, req.params.slug),
        eq(blogs.status, "published")
      ),
    });

    if (!blog) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }

    res.json({ blog });
  } catch (err) {
    console.error("GET /blogs/:slug error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ─── Admin Routes ───

// GET /api/blogs/admin/all — list ALL blogs (drafts too)
router.get("/admin/all", requireAuth, async (_req, res) => {
  try {
    const allBlogs = await db
      .select()
      .from(blogs)
      .orderBy(desc(blogs.createdAt));

    res.json({ blogs: allBlogs });
  } catch (err) {
    console.error("GET /blogs/admin/all error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/blogs — create blog
router.post("/", requireAuth, async (req, res) => {
  try {
    const data = createBlogSchema.parse(req.body);

    const [created] = await db
      .insert(blogs)
      .values({
        ...data,
        coverImageUrl: data.coverImageUrl || null,
        publishedAt: data.publishedAt ? new Date(data.publishedAt) : null,
      })
      .returning();

    res.status(201).json({ blog: created });
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: err.issues });
      return;
    }
    console.error("POST /blogs error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// PUT /api/blogs/:id — update blog
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const data = updateBlogSchema.parse(req.body);
    const id = parseInt(req.params.id as string, 10);

    const updateData: Record<string, unknown> = {
      ...data,
      updatedAt: new Date(),
    };

    if (data.publishedAt) {
      updateData.publishedAt = new Date(data.publishedAt);
    }

    const [updated] = await db
      .update(blogs)
      .set(updateData)
      .where(eq(blogs.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }

    res.json({ blog: updated });
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid input", details: err.issues });
      return;
    }
    console.error("PUT /blogs/:id error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /api/blogs/:id — delete blog
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id as string, 10);

    const [deleted] = await db
      .delete(blogs)
      .where(eq(blogs.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }

    res.json({ message: "Blog post deleted", blog: deleted });
  } catch (err) {
    console.error("DELETE /blogs/:id error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
