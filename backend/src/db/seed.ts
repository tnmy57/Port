/**
 * Seed script — creates an initial admin user and sample resume data.
 * Run with: npm run seed
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "./index.js";
import { adminUsers, resume, projects, blogs } from "./schema.js";

async function seed() {
  console.log("🌱 Seeding database...\n");

  // ─── Admin User ───
  const existingAdmin = await db.query.adminUsers.findFirst();
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("admin123", 12);
    await db.insert(adminUsers).values({
      email: "tanmoy@admin.com",
      passwordHash,
      name: "Tanmoy",
    });
    console.log("✅ Admin user created (tanmoy@admin.com / admin123)");
    console.log("   ⚠️  Change this password immediately in production!\n");
  } else {
    console.log("⏭️  Admin user already exists, skipping.\n");
  }

  // ─── Sample Resume ───
  const existingResume = await db.query.resume.findFirst();
  if (!existingResume) {
    await db.insert(resume).values({
      data: {
        name: "Tanmoy Das",
        title: "Full-Stack Developer",
        email: "tanmoy@example.com",
        location: "India",
        website: "https://tanmoy.dev",
        summary:
          "Passionate full-stack developer with experience in building modern web applications using React, Node.js, and TypeScript.",
        links: [
          { label: "GitHub", url: "https://github.com/tanmoy" },
          { label: "LinkedIn", url: "https://linkedin.com/in/tanmoy" },
          { label: "Twitter", url: "https://twitter.com/tanmoy" },
        ],
        experience: [
          {
            company: "Freelance",
            role: "Full-Stack Developer",
            startDate: "2024-01",
            current: true,
            description:
              "Building modern web applications for clients worldwide.",
            highlights: [
              "Built custom CRM systems",
              "Developed portfolio platforms",
              "Implemented REST and GraphQL APIs",
            ],
          },
        ],
        education: [
          {
            institution: "University",
            degree: "Bachelor of Technology",
            field: "Computer Science",
            startDate: "2020",
            endDate: "2024",
          },
        ],
        skills: [
          {
            category: "Frontend",
            items: ["React", "TypeScript", "TailwindCSS", "Next.js"],
          },
          {
            category: "Backend",
            items: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"],
          },
          {
            category: "Tools",
            items: ["Git", "Docker", "Figma", "VS Code"],
          },
        ],
      },
    });
    console.log("✅ Sample resume data created.\n");
  } else {
    console.log("⏭️  Resume data already exists, skipping.\n");
  }

  // ─── Sample Project ───
  const existingProject = await db.query.projects.findFirst();
  if (!existingProject) {
    await db.insert(projects).values({
      title: "Portfolio Website",
      slug: "portfolio-website",
      description:
        "A modern, glassmorphic portfolio built with TanStack Start, Express, and Drizzle ORM.",
      content:
        "# Portfolio Website\n\nThis is the project you're looking at right now! Built with a completely custom headless CMS called **Cabin**.\n\n## Tech Stack\n- TanStack Start (React SSR)\n- Express.js API\n- Drizzle ORM + PostgreSQL\n- TailwindCSS v4",
      techStack: ["React", "TypeScript", "Express", "PostgreSQL", "TailwindCSS"],
      status: "published",
      featured: true,
      sortOrder: 10,
    });
    console.log("✅ Sample project created.\n");
  } else {
    console.log("⏭️  Projects already exist, skipping.\n");
  }

  // ─── Sample Blog ───
  const existingBlog = await db.query.blogs.findFirst();
  if (!existingBlog) {
    await db.insert(blogs).values({
      title: "Building My Own Headless CMS",
      slug: "building-my-own-headless-cms",
      excerpt:
        "How I built a custom headless CMS called Cabin for my portfolio using Express, Drizzle, and PostgreSQL.",
      content:
        "# Building My Own Headless CMS\n\nInstead of using WordPress or Contentful, I decided to build my own headless CMS from scratch. Here's how I did it.\n\n## Why Build Your Own?\n\n1. **Full control** — No vendor lock-in\n2. **Learning** — Understanding APIs deeply\n3. **Portfolio piece** — Shows backend skills\n\n## The Stack\n\n- **Express.js** for the API layer\n- **Drizzle ORM** for type-safe database access\n- **PostgreSQL** for data storage\n- **JWT** for authentication\n- **Zod** for input validation",
      tags: ["backend", "typescript", "tutorial"],
      status: "published",
      publishedAt: new Date(),
    });
    console.log("✅ Sample blog post created.\n");
  } else {
    console.log("⏭️  Blog posts already exist, skipping.\n");
  }

  console.log("🎉 Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
