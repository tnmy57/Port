import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/projects.js";
import blogRoutes from "./routes/blogs.js";
import resumeRoutes from "./routes/resume.js";
import mediaRoutes from "./routes/media.js";
import contactRoutes from "./routes/contact.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || "4000", 10);

// ─── Middleware ───

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use(
  "/uploads",
  express.static(path.join(__dirname, "..", "uploads"))
);

// ─── Routes ───

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/contact", contactRoutes);

// ─── Health Check ───

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ─── 404 ───

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// ─── Start ───

app.listen(PORT, () => {
  console.log(`\n  🚀 Port Backend API running at http://localhost:${PORT}`);
  console.log(`  📋 Health check: http://localhost:${PORT}/api/health`);
  console.log(`  📄 Resume JSON:  http://localhost:${PORT}/api/resume`);
  console.log(`  📁 Projects:     http://localhost:${PORT}/api/projects`);
  console.log(`  📝 Blogs:        http://localhost:${PORT}/api/blogs\n`);
});
