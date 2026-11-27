# Tanmoy Das: Portfolio Info

Source of truth for building the portfolio website. Items marked (verify) need confirming before publishing. Numbers are "last known" from dashboards.

## Identity
- Name: Tanmoy Das
- Title: Full-Stack Engineer
- Tagline idea: Full-stack engineer who builds, deploys, and runs production systems end to end.
- Email: tnmy57@gmail.com
- LinkedIn: linkedin.com/in/tnmy57
- Phone: +91 8210540277
- GitHub / portfolio URL: github.com/tnmy57
- Location: Ranchi, India (verified)
- Experience: about 3 years

## About (short bio)
Full-stack engineer with a mechanical engineering background. Builds React and Node.js products backed by MongoDB or PostgreSQL, and handles deployment on Linux with Docker, NGINX, and Jenkins. Has shipped booking, ERP, CMS, certificate, and AI chatbot systems used by a university and a school. Currently leads a team of 4+ at Pyxisblu.

## Experience

### Software Development Engineer (SDE), Pyxisblu Infotech
Dec 2025 - Present. EdTech startup, Ranchi (verified).
- Leads 4+ developers across 2-3 projects; owns architecture and deployment.
- Builds School ERP, Company Sync, Bluprint, Fitness Portal, DeckVault.
- Runs a Linux server with 60+ Docker containers (dev and prod), Jenkins CI/CD, NGINX.

### Web Developer, Sarala Birla University (SBU)
Oct 2023 - Nov 2025.
- Built Campus Sync, Certificate Hero, the AI chatbot, the email service, and several websites and tools.
- Part of the in-house CRM team (frontend only).

## Projects

### Campus Sync (featured)
- What: hostel, guest house, hotel, and restaurant management for the university, plus a public booking site (Basantniket).
- Stack: React, TypeScript, MongoDB, Node, BullMQ, Redis, Recharts.
- Highlights: room search and booking with double-booking prevention, coupon codes, inventory, 3 payment modes (online, reimbursement, deferred for employees), restaurant POS (orders, kanban, billing sessions), hostel module (room allocation, complaints, leave, visitors, transfers), dark mode with 3 themes, email queue.
- Hard problems solved: SMTP timeouts, pricing recalculation after stay extensions, MongoDB schema issues.
- Numbers: 148+ bookings, 98% payment success (49 of 50), 100+ reimbursements tracked.

### School ERP (featured)
- What: ERP for Sarala Birla Public School (SBPS): auth, access control, HR, employee records, academics, admissions, reporting.
- Stack: Fastify, PostgreSQL, Drizzle ORM, React; modular monolith.
- Highlights: role matrix and access-denial logs, session switching, admission workflow, faculty directory, dashboard redesign, schema ready for RAG-based AI features.
- Numbers: 189 active users, 179 staff records, 15 classes.

### University AI Chatbot (featured)
- What: chatbot for the university website answering from site content.
- Stack: Ollama (self-hosted LLM), Qdrant (vector DB), MongoDB content, Redis, background worker.
- Highlights: RAG pipeline, analytics dashboard for questions and usage.

### Certificate Hero
- What: certificate editor and bulk generator for degrees and convocation certificates.
- Stack: Fabric.js canvas, React, Docker.
- Highlights: drag-and-drop editor, CSV data binding, QR codes, template management, export.

### DeckVault
- What: AI tool that turns a product details file into an editable HTML pitch deck.
- Highlights: login, version control, present mode, editing.

### Bluprint
- What: workspace for organizations, projects, roadmaps, tasks, docs, changelogs, repo activity, and infrastructure inventory.
- Stack: React, Express, Prisma, PostgreSQL, Redis.

### Company Sync
- What: internal company platform for finance, content, CRM, resources, inventory, and leave.
- Stack: Express, MongoDB, React, Vite.

### Pyxisblu CRM and Operations modules
- CRM schema: leads, contacts, activities, meetings, workshops, trials, proposals, contract handoffs (Drizzle, Postgres).
- Operations schema: school onboarding, tutor workforce, availability, allocations, schedules, substitutions, delivery logs.
- Parent project: verify (likely Company Sync or the ERP effort).

### Fitness Portal
- What: multi-tenant fitness coaching SaaS.
- Highlights: branded workspaces, RBAC, client plans, progress tracking, daily accountability, chat.

### University Website and Admin Platform
- What: SBU website with admin modules for admissions, faculty, placement, recruitment, events, convocation, media, and feedback.
- Highlights: feedback system with 46,457 responses from 2,813 respondents; faculty profiles with autosave and completion tracking; role and permission auth; placement card generator (AI background removal in the browser); Bootstrap to React and Tailwind migration; PDF tools suite; notice board.

### Other university work
- SBPS CMS website: 1.4M+ visits, 540+ notices, 550 assignments, appointment system.
- Sites for a nursing institute and the Jharkhand Chess Association (events, player registration, certificates).
- Ticmag: ticket management system for the university and its branches.
- Central email service: single and bulk sending, used by the CRM and other apps.
- University CRM: team member, frontend for Identity and Authentication modules (still in development).
- Scripts that pulled SBU internal API data into structured CSVs.

### Planned or documentation-only
- Asset Management System for SBU and SBPS: wrote the PRD; status unknown.
- VMIT Ranchi website rebuild: wrote UI/UX analysis and CMS requirements (60+ pages, 10 admin modules); whether built: verify.
- Exam paper OCR pipeline: evaluated Donut, LayoutLMv3, TrOCR; final choice: verify.

### Side and concept projects
- Hitchhik: ride-sharing app (MERN, Tailwind).
- Aether: local-network video calling app (PRD only).
- Hush: React Native prototype for timed phone silencing.
- sangat-food-db: Indian dish nutrition database with portion conversions.
- Pyxisblu company website with CampusPilot product pages and blog.

## Skills
- **Frontend:** React, Next.js, TypeScript, Vite, Tailwind, ShadCN UI, Fabric.js, Recharts, react-pdf
- **Backend:** Node.js, Express, Fastify, REST, JWT, RBAC, BullMQ, payment gateways
- **Databases:** MongoDB, PostgreSQL, MSSQL, SQLite, Redis, Prisma, Drizzle
- **DevOps:** Linux, Docker, NGINX, Jenkins, GitHub Actions, Cloudflare, PM2, SSL, backups, Telegram CI alerts
- **AI:** RAG pipelines, Ollama, Qdrant, OCR model evaluation
- **Learning:** Python

## Infrastructure highlights
- Production Linux server (pbserver) with 60+ containers across dev and prod.
- Jenkins CI/CD with Telegram notifications; NGINX reverse proxies per project; Cloudflare DNS.
- Handled a Jenkins-related server compromise: removed access, disabled password SSH, rotated credentials (optional to show publicly).

## Leadership and process
- Leads 4+ developers; task breakdown, progress tracking, blocker follow-up.
- Writes PRDs, requirement documents, and technical documentation; uses Azure Boards.
- Prepares proposals and pitch decks; built own task manager and pitch deck tool.

## Education
- B.Tech, Mechanical Engineering, Asansol Engineering College (2016-2020)
- Higher Secondary (CBSE), DAV Model School, Dhanbad (2015-2016)

## Numbers for counters
60+ containers | 148+ bookings | 98% payment success | 1.4M+ site visits | 46K+ feedback responses | 189 active ERP users | 4+ team members

## Portfolio site suggestions
- Pages: Home, About, Projects, Experience, Skills, Contact.
- Feature first: Campus Sync, School ERP, AI Chatbot, Certificate Hero, DeckVault, Bluprint.
- Needs from me: live links, GitHub links, screenshots (dashboards shared in chat), profile photo, resume PDF.

## Verify before publishing
- Location, GitHub URL, Pyxisblu description, project live links
- Parent project of CRM and Operations modules
- Whether VMIT, AMS, and OCR were built
- Ownership of each project (solo or team)
- Whether to show the security incident
