import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "./index.js";
import { adminUsers, resume, projects, blogs } from "./schema.js";

const projectData = [
  ["campus-sync", "Campus Sync", "Hostel, guest house, hotel and restaurant management with public booking.", ["React", "TypeScript", "Node.js", "MongoDB", "BullMQ", "Redis", "Recharts"], "148+ bookings and 98% payment success. The platform supports inventory, restaurant POS and three payment flows.", "Resolved SMTP timeouts, stay-extension pricing recalculation and MongoDB schema issues."],
  ["school-erp", "School ERP (SBPS)", "A modular school ERP for admissions, HR and academics.", ["Fastify", "PostgreSQL", "Drizzle ORM", "React"], "189 active users, 179 staff records and 15 classes. Its modular monolith includes role-based access, session switching and a RAG-ready schema.", "Designed a role matrix and access-denial logs across school workflows."],
  ["university-ai-chatbot", "University AI Chatbot", "A self-hosted chatbot grounded in university website content.", ["Ollama", "Qdrant", "MongoDB", "Redis", "Node.js"], "Ollama and Qdrant support retrieval-augmented answers, with a Redis background worker and question analytics.", "Built an embedding pipeline and retrieval workflow for university content."],
  ["certificate-hero", "Certificate Hero", "A canvas editor and bulk certificate generator.", ["Fabric.js", "React", "Node.js", "Docker"], "A drag-and-drop editor generates degrees and convocation certificates from CSV data, with QR codes and reusable templates.", "Connected variable CSV data to canvas templates for bulk generation."],
  ["deckvault", "DeckVault", "An AI-assisted editable HTML pitch deck generator.", ["Next.js", "Node.js", "LLM Integration"], "Transforms product details into editable HTML decks with secure login, version control and presenter mode.", "Brings generated content into an editable presentation workflow."],
  ["bluprint", "Bluprint", "A unified workspace for organizations, projects and infrastructure.", ["React", "Express", "Prisma", "PostgreSQL", "Redis"], "Brings roadmaps, tasks, docs, changelogs, repository activity and infrastructure inventory together.", "Organizes project and infrastructure information in one workspace."],
  ["company-sync", "Company Sync", "An internal platform for finance, content, CRM, resources, inventory and leave.", ["Express", "MongoDB", "React", "Vite"], "Consolidates company operations into a single platform.", "Coordinates distinct operational modules in one application."],
  ["fitness-portal", "Fitness Portal", "A multi-tenant fitness coaching platform.", ["React", "Node.js"], "Supports branded workspaces, access control, client plans, progress tracking, accountability and chat.", "Separates coaching workflows across tenant workspaces."],
  ["sbu-web-platform", "SBU Website & Admin Platform", "University web and administrative tools.", ["React", "Tailwind CSS", "Node.js"], "Includes admissions, faculty profiles, placement tools, events and feedback with 46,457 responses from 2,813 respondents.", "Migrated Bootstrap interfaces to React and Tailwind and added profile autosave."],
  ["sbps-cms-ecosystem", "SBPS & Institutional CMS Ecosystem", "Institutional publishing and administration tools.", ["React", "Node.js"], "The school CMS recorded 1.4M+ visits, 540+ notices and 550 assignments; related work includes institutional sites, ticketing and email.", "Supported publishing and operational workflows across institutions."],
  ["pyxisblu-website", "PyxisBlu & CampusPilot Website", "Corporate and product websites with API-backed publishing.", ["React", "Node.js"], "Presents PyxisBlu and CampusPilot with blog publishing.", "Connected product content and API-backed articles."],
] as const;

async function seed() {
  if (!(await db.query.adminUsers.findFirst())) {
    await db.insert(adminUsers).values({ email: "tanmoy@admin.com", passwordHash: await bcrypt.hash("admin123", 12), name: "Tanmoy" });
    console.log("Created admin; change its initial password immediately.");
  }
  if (!(await db.query.resume.findFirst())) {
    await db.insert(resume).values({ data: {
      name: "Tanmoy Das", title: "Full-Stack Engineer", email: "tnmy57@gmail.com", phone: "+91 8210540277", location: "Ranchi, India",
      summary: "Full-stack engineer with a mechanical engineering background who builds, deploys, and runs production systems end to end. Leads a team of 4+ at Pyxisblu.",
      links: [{ label: "GitHub", url: "https://github.com/tnmy57" }, { label: "LinkedIn", url: "https://linkedin.com/in/tnmy57" }],
      experience: [
        { company: "Pyxisblu Infotech", role: "Software Development Engineer", startDate: "2025-12", current: true, description: "Lead engineering across concurrent projects and own application architecture and deployment.", highlights: ["Lead 4+ developers across 2–3 projects.", "Built School ERP for 189 active users.", "Run a Linux server with 60+ Docker containers, Jenkins and NGINX."] },
        { company: "Sarala Birla University", role: "Web Developer", startDate: "2023-10", endDate: "2025-11", description: "Built university booking, CMS, certificate and AI systems.", highlights: ["Campus Sync: 148+ bookings and 98% payment success.", "Built a self-hosted university RAG chatbot and Certificate Hero.", "Delivered feedback tools with 46,457 responses and an institutional CMS with 1.4M+ visits."] },
      ],
      education: [{ institution: "Asansol Engineering College", degree: "B.Tech", field: "Mechanical Engineering", startDate: "2016", endDate: "2020" }, { institution: "DAV Model School, Dhanbad", degree: "Higher Secondary (CBSE)", field: "", startDate: "2015", endDate: "2016" }],
      skills: [{ category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "ShadCN UI", "Fabric.js", "Recharts", "react-pdf"] }, { category: "Backend", items: ["Node.js", "Express.js", "Fastify", "REST APIs", "JWT", "RBAC", "BullMQ", "Payment Gateways", "Email Services"] }, { category: "Databases", items: ["PostgreSQL", "MongoDB", "Drizzle ORM", "Prisma ORM", "Redis", "MSSQL", "SQLite"] }, { category: "AI & Data", items: ["RAG Pipelines", "Ollama", "Qdrant", "OCR Model Evaluation", "Browser AI"] }, { category: "DevOps & Infra", items: ["Linux", "Docker", "NGINX", "Jenkins", "GitHub Actions", "Cloudflare", "PM2", "SSL & Backups"] }, { category: "Leadership & Learning", items: ["Team Leadership", "System Design", "Technical Documentation", "Azure Boards", "Python"] }],
    } });
  }
  for (const [index, [slug, title, description, stack, architecture, challenge]] of projectData.entries()) {
    if (!(await db.query.projects.findFirst({ where: (p, { eq }) => eq(p.slug, slug) }))) {
      await db.insert(projects).values({ slug, title, description, techStack: [...stack], content: `## Architecture & impact\n\n${architecture}\n\n## Hard problems solved\n\n${challenge}`, status: "published", featured: index < 6, sortOrder: projectData.length - index });
    }
  }
  const posts = [
    { slug: "running-docker-containers-with-nginx-and-jenkins", title: "Running 60+ Docker Containers on One Linux Server", excerpt: "Notes on deployment, routing and operations across development and production.", content: "## Operating the stack\n\nA Linux server runs more than 60 containers across development and production, including applications, APIs and databases. NGINX reverse proxies route traffic, while Cloudflare manages DNS.\n\n## Delivery and maintenance\n\nJenkins automates delivery with Telegram alerts. Health checks, logs, storage cleanup and database backups are part of ongoing operations.", tags: ["Docker", "NGINX", "Jenkins"] },
    { slug: "building-a-self-hosted-university-rag-chatbot", title: "Building a Self-Hosted University RAG Chatbot", excerpt: "Using Ollama and Qdrant to answer questions from university content.", content: "## Retrieval and generation\n\nThe university chatbot uses a self-hosted Ollama model and Qdrant vector database to retrieve relevant information from university website content. MongoDB stores content and a Redis-backed worker handles background embedding work.\n\n## Learning from usage\n\nA dashboard tracks usage and questions, helping identify what people ask and where content can improve.", tags: ["RAG", "Ollama", "Qdrant"] },
  ];
  for (const post of posts) {
    if (!(await db.query.blogs.findFirst({ where: (b, { eq }) => eq(b.slug, post.slug) }))) {
      await db.insert(blogs).values({ ...post, status: "published", publishedAt: new Date() });
    }
  }
  console.log("Seed complete; existing records were preserved.");
}
seed().then(() => process.exit(0)).catch((error) => { console.error(error); process.exit(1); });
