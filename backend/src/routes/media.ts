import { Router } from "express";
import { desc } from "drizzle-orm";
import multer from "multer";
import path from "path";
import { db } from "../db/index.js";
import { media } from "../db/schema.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, "uploads/");
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (_req, file, cb) => {
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/svg+xml",
      "application/pdf",
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${file.mimetype} not allowed`));
    }
  },
});

// GET /api/media — list all uploads
router.get("/", requireAuth, async (_req, res) => {
  try {
    const allMedia = await db
      .select()
      .from(media)
      .orderBy(desc(media.createdAt));

    res.json({ media: allMedia });
  } catch (err) {
    console.error("GET /media error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/media/upload — upload a file
router.post("/upload", requireAuth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    const [created] = await db
      .insert(media)
      .values({
        url: fileUrl,
        filename: req.file.originalname,
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
        altText: (req.body.altText as string) || null,
      })
      .returning();

    res.status(201).json({ media: created });
  } catch (err) {
    console.error("POST /media/upload error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
