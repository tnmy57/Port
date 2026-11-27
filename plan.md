# Portfolio Implementation Plan — Tanmoy Das

> **Purpose:** Master blueprint for the `agent-pair` workflow to finish Tanmoy Das's personal portfolio (`frontend/` + `backend/`) using **`Tanmoy Das (1).md`** and **`info.md`** as the combined source of truth, while **strictly preserving the existing ethereal, glassmorphic, editorial UI aesthetic**.

---

## 1. Non-Negotiable Aesthetic & Design Guardrails

Every existing and newly added component **must** adhere to the design language already established in `frontend/src/styles.css`, `Hero.tsx`, `Projects.tsx`, `Skillset.tsx`, `Header.tsx`, and `Footer.tsx`. Do **not** redesign the core visual identity.

### Palette & Tokens (`frontend/src/styles.css`)
- **Light Mode Canvas:** Warm Blush (`#fdf2f0`, `--bg-base`), Black ink (`#000000`, `--sea-ink`), Soft ink (`rgba(0,0,0,0.52)`).
- **Dark Mode Canvas:** Deep Obsidian (`#050505`, `--bg-base`), White ink (`#ffffff`, `--sea-ink`), Soft ink (`rgba(255,255,255,0.55)`).
- **Signature Accent:** Vibrant Coral (`#ff4d4d`, `--lagoon` / `--kicker`) paired with `#ff8a65` (gradient highlight) and `#e03e3e` (deep hover).
- **Hairline Borders:** `border-black/[0.08] dark:border-white/[0.04]` (structural) and `border-black/10 dark:border-white/10` (pills/cards).
- **No off-palette neon colors, heavy drop shadows, or solid-fill brutalist blocks.**

### Typography
- **Display & Section Titles:** `Playfair Display` (`font-serif`), `font-medium`, tight tracking (`tracking-tight`), paired with an italic `Lora` (`style={{ fontFamily: 'var(--font-serif-italic)' }}` + `italic font-normal`) accent word (e.g., *Full-Stack*, *Journey.*, *Showcase.*, *Behind.*, *Together.*).
- **Body Copy:** `Inter` (`font-sans`), generous line-height (`leading-[1.8]` to `leading-[1.9]`), airy `tracking-wide`.
- **Kickers / Micro-labels:** `9px`–`11px`, `uppercase`, `tracking-[0.3em]` to `tracking-[0.5em]`, `font-bold` or `font-semibold`.
- **Indices & Dates:** `font-mono` (`01`, `02`, `PROJECT 01`, `Dec 2025 – Present`).

### Architectural Frame ("The Ethereal Grid")
- **Public Page Background Layer:** Preserve the fixed SVG grain overlay (`#texture`) and fixed top/bottom `/23.svg` ambient gradient washes across all public pages (extracted into a shared `PageBackdrop` component so `/`, `/about`, `/projects`, `/projects/$slug`, and `/blog` share the exact same atmosphere).
- **Section Container:** Every landing and public section must live inside:
  ```tsx
  <main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-12 pb-24">
    <div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />
    ...
  </main>
  ```
- **Signature Glass Card:** Outer `rounded-2xl p-[1px]` wrapper with gradient border (`bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5`) + inner `rounded-[15px] bg-white/60 dark:bg-black/40 backdrop-blur-2xl`.
- **Coral Pulse Indicator:** `animate-ping` + solid `h-1.5 w-1.5 rounded-full bg-[#ff4d4d]` for live/active states (`Currently Building`, `Present` role, active system badges).
- **Motion:** Use `.rise-in` with staggered `animationDelay` (`50ms`–`400ms`), subtle `-translate-y-0.5` / `-translate-y-1` hover lifts, and circular border-ring icon buttons (`w-8 h-8` expanding on hover).
- **Floating Bottom Dock (`Header.tsx`):** Keep the scroll-triggered (`scrollY > 100`) floating glass pill dock at `bottom-6` with the italic `td` serif monogram and coral SVG swoop underline.

---

## 2. Source of Truth Content (`Tanmoy Das (1).md` + `info.md`)

All copy, metrics, projects, experience, skills, and contact details must strictly match `Tanmoy Das (1).md` and `info.md`.

### Content Guardrails (From `info.md`)
- **Do NOT fabricate** live URLs, repo URLs, or unverified claims. Where a live URL or screenshot is not yet provided, render clean architectural metric preview cards and optional links cleanly omitted until added in Cabin CMS.
- **Do NOT list planned/documentation-only items as shipped projects** (e.g., Asset Management System PRD, VMIT Ranchi rebuild analysis, Exam Paper OCR evaluation — mention OCR model evaluation only under AI skills, not as a shipped product, unless verified).
- **Do NOT expose internal server names** (`pbserver`) or the Jenkins security incident publicly (frame security practices generally as SSH hardening, credential rotation, and container security).

### Identity & Bio
- **Name:** Tanmoy Das
- **Title:** Full-Stack Engineer
- **Tagline:** Full-stack engineer who builds, deploys, and runs production systems end to end.
- **Location:** Ranchi, India (IST) — verified
- **Experience:** ~3 years
- **Contact & Profiles:**
  - Email: `tnmy57@gmail.com`
  - GitHub: `https://github.com/tnmy57`
  - LinkedIn: `https://linkedin.com/in/tnmy57`
  - Phone: `+91 8210540277`
- **Short Bio (`info.md`):** Full-stack engineer with a mechanical engineering background. Builds React and Node.js products backed by MongoDB or PostgreSQL, and handles deployment on Linux with Docker, NGINX, and Jenkins. Has shipped booking, ERP, CMS, certificate, and AI chatbot systems used by a university and a school. Currently leads a team of 4+ at Pyxisblu.

### Verified Numbers for Counters (`MetricsStrip`)
Display in a clean 6-cell hairline architectural grid (`grid-cols-2 md:grid-cols-3 lg:grid-cols-6` or 2 balanced rows of 3):
1. `60+` — Production Docker Containers
2. `1.4M+` — Institutional Site Visits (SBPS CMS)
3. `46K+` — Feedback Responses (46,457 from 2,813 respondents)
4. `189` — Active School ERP Users (179 staff, 15 classes)
5. `148+` — Bookings · `98%` Payment Success (100+ reimbursements)
6. `4+` — Engineers Led Across 2–3 Concurrent Projects

### Experience
1. **Software Development Engineer (SDE) — Pyxisblu Infotech** (`Dec 2025 – Present` · EdTech Startup, Ranchi)
   - Lead a team of 4+ developers across 2–3 concurrent projects: task breakdown, assignment, sprint tracking (Azure Boards), blocker follow-up, and hands-on coding.
   - Own end-to-end architecture across React, Next.js, Express, and Fastify applications (module structure, routing, reusable component libraries, team-wide coding standards, PRDs & technical documentation).
   - Built **School ERP** (Fastify, PostgreSQL, Drizzle ORM, React modular monolith) with role matrix, access-denial logs, session switching, HR, academics, admissions, and RAG-ready schema — **189 active users**, **179 staff records**, **15 classes** at Sarala Birla Public School.
   - Built **Company Sync** (Express, MongoDB, React/Vite — finance, content, CRM, resources, inventory, leave), **Bluprint** (React, Express, Prisma, PostgreSQL, Redis — orgs, roadmaps, tasks, docs, changelogs, repo activity, infra inventory), **Fitness Portal** (multi-tenant coaching SaaS), and **DeckVault** (AI pitch deck generator).
   - Run a production Linux server hosting **60+ Docker containers** (frontends, APIs, MongoDB, PostgreSQL, MSSQL, Redis) across dev & prod with Jenkins CI/CD + Telegram alerts, NGINX reverse proxies, Cloudflare DNS, container health checks, log management, storage cleanup, and automated database backups.
2. **Web Developer — Sarala Birla University (SBU)** (`Oct 2023 – Nov 2025` · Ranchi)
   - Built **Campus Sync** (hostel, guest house, hotel & restaurant management + **Basantniket** public booking site): date-based search, double-booking prevention, coupon codes, inventory, restaurant POS (orders, kanban, billing sessions), hostel operations, dark mode with 3 themes, BullMQ/Redis email queue, and 3 payment flows (online, university reimbursement, deferred employee settlement) — **148+ bookings**, **98% payment success (49/50)**, **100+ reimbursements**.
   - Built **Certificate Hero**: Fabric.js drag-and-drop canvas editor & bulk generator for degrees and convocation certificates with CSV data binding, QR codes, template management, and Docker deployment.
   - Built the **University AI Chatbot**: self-hosted **Ollama** LLM + **Qdrant** vector DB + **MongoDB** content + **Redis** background worker for RAG retrieval, paired with a usage & question analytics dashboard.
   - Built the **SBU Website & Admin Platform** (admissions, faculty profiles with autosave & completion tracking, placement card generator with in-browser AI background removal, recruitment, events, convocation, PDF tools suite, feedback system with **46,457 responses** from **2,813 respondents**, Bootstrap-to-React/Tailwind migration).
   - Shipped **SBPS CMS** (**1.4M+ visits**, 540+ notices, 550 assignments, appointment system), sites for a nursing institute and **Jharkhand Chess Association**, **Ticmag** (ticket management across university branches), **Central Email Service** (single & bulk), and React Identity/Auth frontend for the in-house microservices CRM.

### Projects Architecture (Featured 6 on Landing + Full Archive on `/projects`)

#### Featured First (Displayed on Landing `/` — exact order from `info.md`)
| # | Slug | Title | Category | Key Impact Metric | Core Tech Stack | Highlights & Hard Problems Solved |
|---|---|---|---|---|---|---|
| 01 | `campus-sync` | Campus Sync | ERP & SaaS | 148+ Bookings · 98% Payment Success | React, TypeScript, Node.js, MongoDB, BullMQ, Redis, Recharts | Hostel, guest house, hotel & restaurant POS + Basantniket public booking site; 3 payment flows; solved SMTP timeouts, stay-extension pricing recalculation & MongoDB schema issues. |
| 02 | `school-erp` | School ERP (SBPS) | ERP & SaaS | 189 Active Users · 179 Staff | Fastify, PostgreSQL, Drizzle ORM, React | Modular monolith with role matrix, access-denial logs, session switching, admissions, HR, faculty directory & RAG-ready schema across 15 classes. |
| 03 | `university-ai-chatbot` | University AI Chatbot | AI & Tools | Local LLM + Qdrant RAG | Ollama, Qdrant, MongoDB, Redis, Node.js | Self-hosted RAG chatbot answering from university site content with background embedding worker & question analytics dashboard. |
| 04 | `certificate-hero` | Certificate Hero | AI & Tools | Bulk Canvas & QR Generator | Fabric.js, React, Node.js, Docker | Drag-and-drop certificate editor & bulk generator for degrees/convocation with CSV data binding, QR codes & template management. |
| 05 | `deckvault` | DeckVault | AI & Tools | AI HTML Pitch Decks | Next.js, Node.js, LLM Integration | Turns a product details file into an editable HTML pitch deck with secure login, version control & built-in presenter mode. |
| 06 | `bluprint` | Bluprint | ERP & SaaS | Org & Infra Workspace | React, Express, Prisma, PostgreSQL, Redis | Unified workspace for organizations, projects, roadmaps, tasks, docs, changelogs, repo activity & infrastructure inventory. |

#### Additional Shipped Projects (Shown on `/projects` Archive & Filterable)
- `company-sync` — **Company Sync** (`ERP & SaaS`): Internal platform for finance, content, CRM, resources, inventory & leave (`Express, MongoDB, React, Vite`).
- `fitness-portal` — **Fitness Portal** (`ERP & SaaS`): Multi-tenant fitness coaching SaaS with branded workspaces, RBAC, client plans, progress tracking, daily accountability & chat.
- `sbu-web-platform` — **SBU Website & Admin Platform** (`Web Platforms`): 46,457 feedback responses, faculty autosave profiles, in-browser AI background removal placement cards, PDF tools, Bootstrap -> React/Tailwind migration.
- `sbps-cms-ecosystem` — **SBPS & Institutional CMS Ecosystem** (`Web Platforms`): 1.4M+ visits, 540+ notices, 550 assignments, appointment system, Nursing Institute, Jharkhand Chess Association, Ticmag ticketing & Central Email Service.
- `pyxisblu-website` — **PyxisBlu & CampusPilot Website** (`Web Platforms`): Corporate & product site with CampusPilot pages and API-backed blog publishing.

#### Lab / Side Experiments Shelf (Compact secondary grid at bottom of `/projects`)
- **Hitchhik** — Ride-sharing web app (`MERN, Tailwind CSS`).
- **Hush** — React Native prototype for timed phone silencing.
- **sangat-food-db** — Indian dish nutrition database with portion conversions.

### Grouped Skills (6 Categories)
- **Frontend:** React.js, Next.js, TypeScript, Vite, Tailwind CSS, ShadCN UI, Fabric.js, Recharts, react-pdf
- **Backend:** Node.js, Express.js, Fastify, REST APIs, JWT, RBAC, BullMQ, Payment Gateways, Email Services
- **Databases:** PostgreSQL, MongoDB (Mongoose), Drizzle ORM, Prisma ORM, Redis, MSSQL, SQLite
- **AI & Data:** RAG Pipelines, Ollama (Self-Hosted LLM), Qdrant (Vector DB), OCR Model Evaluation, Browser AI
- **DevOps & Infra:** Linux Server Admin, Docker (60+ containers), NGINX, Jenkins, GitHub Actions, Cloudflare, PM2, SSL & Backups, Telegram CI Alerts
- **Leadership & Learning:** Team Leadership (4+ devs), System Design, PRDs & Technical Docs, Azure Boards, Proposals & Pitch Decks, Learning: Python

### Education
- **B.Tech in Mechanical Engineering** — Asansol Engineering College (`2016 – 2020`)
- **Higher Secondary (CBSE)** — DAV Model School, Dhanbad (`2015 – 2016`)

---

## 3. Architecture & Shared Contracts

### Route Map (`frontend/src/routes/`)
- `/` — Full Editorial Landing Page:
  1. `Hero` (Refined with real profile, tagline, live IST clock, persistent theme toggle, GitHub/LinkedIn/Email/Phone links)
  2. `MetricsStrip` (**NEW** — 6-stat architectural hairline counter strip)
  3. `Experience` (**NEW** — Asymmetric editorial timeline for Pyxisblu Infotech & Sarala Birla University)
  4. `Projects` (Enhanced — displays the **6 featured projects** with category filter pills, architectural metric preview cards when `thumbnailUrl` is null, `"Case Study"` links to `/projects/$slug`, and a `"View Full Archive →"` CTA to `/projects`)
  5. `Skillset` (Enhanced — 6 categorized skill groups including AI & Learning badge + engineering-ethos marquee)
  6. `InfrastructureAndEducation` (**NEW** — Glass bento pairing DevOps/Leadership discipline with Academic background)
  7. `Contact` (**NEW** — Glassmorphic closing CTA with copy-to-clipboard email, GitHub/LinkedIn/Phone cards, and inquiry form wired to `POST /api/contact`)
- `/projects` — **NEW** Full filterable Project Archive (all 11 shipped projects + compact "Lab / Side Experiments" shelf)
- `/projects/$slug` — **NEW** Project Case Study detail page (renders full markdown/sections, impact metrics, stack, and "Hard Problems Solved" callout)
- `/about` — Complete Editorial About & Interactive Printable Resume page (replaces 11-line stub)
- `/blog` & `/blog/$slug` — **NEW** Public Writing / Engineering Notes routes backed by `/api/blogs` (graceful empty/fallback state when offline)
- `/cabin/*` — Existing Headless CMS Admin Panel (keep 100% compatible)

### Shared Frontend Modules (Owned by `orchestrator` in `T1`)
1. `frontend/src/lib/api.ts`:
   - Exports `API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000"`
   - Typed fetch helpers (`fetchProjects`, `fetchProjectBySlug`, `fetchResume`, `fetchBlogs`, `fetchBlogBySlug`, `submitContactMessage`) with timeout & graceful fallback so the site works identically offline or online.
2. `frontend/src/lib/theme.ts`:
   - Exports `useTheme()` hook (`theme`, `resolvedTheme`, `toggleTheme`, `setTheme`) that syncs `.dark` / `.light` class, `data-theme`, `colorScheme`, and `localStorage.getItem('theme')` across `Hero` and `Header`.
3. `frontend/src/data/portfolio.ts`:
   - Single typed source of truth (`PORTFOLIO_PROFILE`, `IMPACT_METRICS`, `FALLBACK_RESUME`, `FALLBACK_PROJECTS`, `SIDE_EXPERIMENTS`, `SKILL_CATEGORIES`, `INFRASTRUCTURE_HIGHLIGHTS`) derived from `Tanmoy Das (1).md` + `info.md`.
   - Includes optional `category`, `impactMetric`, `featured`, and `hardProblems` metadata on `ProjectItem` for rich cards and case studies.
4. `frontend/src/components/PageBackdrop.tsx`:
   - Extracted SVG grain (`#texture`) + fixed `/23.svg` top/bottom ambient wash from `routes/index.tsx`, reusable across all public routes.

### Backend API Additions & Hardening (Owned by `backend` in `T2`)
- **Database Schema (`backend/src/db/schema.ts`):**
  - Keep `adminUsers`, `projects`, `blogs`, `resume`, `media` 100% backward-compatible with Cabin CMS.
  - Add `contactMessages` table (`id`, `name`, `email`, `subject`, `message`, `read`, `createdAt`).
- **Contact Route (`backend/src/routes/contact.ts`):**
  - `POST /api/contact` — Public endpoint with Zod validation (`name`, `email`, `subject?`, `message`), inserts into `contactMessages`, returns `201`.
  - `GET /api/contact` — Admin (`requireAuth`) list of messages ordered by `createdAt DESC`.
  - `PATCH /api/contact/:id/read` — Admin (`requireAuth`) mark message read.
- **Resume Route Hardening (`backend/src/routes/resume.ts`):**
  - Allow empty string `""` for optional `website` / `url` fields so Cabin CMS never fails validation on blank optional inputs.
- **Seed Script (`backend/src/db/seed.ts`):**
  - Replace placeholder data with Tanmoy's real resume JSON (with `github.com/tnmy57`, `linkedin.com/in/tnmy57`, Ranchi, India), all featured + shipped projects (with rich markdown `content` including architecture & hard problems solved), and 2 realistic engineering blog posts (e.g., *"Running 60+ Docker Containers on One Linux Server with NGINX & Jenkins"*, *"Building a Self-Hosted University RAG Chatbot with Ollama & Qdrant"*).

---

## 4. Agent Pair Task Breakdown & File Ownership

> **For Orchestrator:** Turn each deliverable below into an `agent-pair` assignment (`id`, `owner`, `profile`, `title`, `paths`, `checks`, `dependsOn`). Every file/directory has **exactly one owner**. Combine suggested roles when running fewer workers (e.g., 2 workers = `backend` + `frontend`; 3 workers = `backend` + `frontend-landing` + `frontend-pages`).

### `T1` — Shared Contracts, Data Layer, Theme Hook & Backdrop
- **Suggested Owner:** `orchestrator`
- **Depends On:** None (start immediately)
- **Owned Paths:**
  - `frontend/src/lib/api.ts` (new)
  - `frontend/src/lib/theme.ts` (new)
  - `frontend/src/data/portfolio.ts` (new)
  - `frontend/src/components/PageBackdrop.tsx` (new)
  - `frontend/src/styles.css` (add `@media print` rules for `/about` resume printing and marquee pause-on-hover utility — do NOT alter core palette/tokens)
- **Scope:**
  - Create typed interfaces matching `backend/src/db/schema.ts` plus frontend display metadata (`impactMetric`, `category`, `hardProblems`).
  - Populate `frontend/src/data/portfolio.ts` with 100% verified content from `Tanmoy Das (1).md` and `info.md` (excluding unverified/planned items).
  - Implement `useTheme()` with `localStorage` persistence and cross-component sync.
  - Extract `PageBackdrop` from `routes/index.tsx`.
- **Checks:**
  - `cd frontend && npx tsc --noEmit`

### `T2` — Backend Seed Alignment, Contact API & Validation Hardening
- **Suggested Owner:** `backend`
- **Depends On:** None (runs in parallel with `T1`)
- **Owned Paths:**
  - `backend/src/db/schema.ts`
  - `backend/src/db/seed.ts`
  - `backend/src/routes/contact.ts` (new)
  - `backend/src/routes/resume.ts`
  - `backend/src/index.ts`
- **Scope:**
  - Add `contactMessages` table to `schema.ts`.
  - Implement `backend/src/routes/contact.ts` (`POST /api/contact`, `GET /api/contact`, `PATCH /api/contact/:id/read`) and mount at `/api/contact` in `index.ts`.
  - Harden `resume.ts` Zod schema to accept `""` on optional URL fields.
  - Update `seed.ts` with Tanmoy's real resume JSON, featured & shipped projects (with markdown case studies), and 2 technical blog posts.
- **Checks:**
  - `cd backend && npx tsc --noEmit`

### `T3` — Landing Page Core Refresh: Hero, Projects & Skillset
- **Suggested Owner:** `frontend-landing`
- **Depends On:** `T1`
- **Owned Paths:**
  - `frontend/src/components/landing/Hero.tsx`
  - `frontend/src/components/landing/Projects.tsx`
  - `frontend/src/components/landing/Skillset.tsx`
- **Scope:**
  - **Hero.tsx:** Preserve layout, dot grid, animated word-by-word manifesto, glass card, and 3 pillars. Update copy with Tanmoy's tagline, Pyxisblu leadership/60+ container focus, and 3 core disciplines (`Full-Stack Systems`, `AI & Data Pipelines`, `DevOps & Leadership`). Fix SSR hydration on the live IST clock (`useEffect`). Wire theme toggle to `useTheme()`. Replace fake `#` links with **GitHub** (`github.com/tnmy57`), **LinkedIn** (`linkedin.com/in/tnmy57`), **Email** (`tnmy57@gmail.com`), **Phone**, and `/about`.
  - **Projects.tsx:** Fetch via `fetchProjects()` with `FALLBACK_PROJECTS` fallback, showing the **6 featured projects** (`Campus Sync`, `School ERP`, `University AI Chatbot`, `Certificate Hero`, `DeckVault`, `Bluprint`). Add minimal glass category filter pills (`All`, `ERP & SaaS`, `AI & Tools`). Replace `"Under Construction"` fallback with an **Architectural Metric & Stack Preview Card** (impact stat, category badge, subtle grid lines). Add `"Case Study"` link to `/projects/$slug` and a bottom `"View All Projects →"` link to `/projects`.
  - **Skillset.tsx:** Preserve `"The Magic Behind."` header, glass bento, and angled criss-cross coral marquees. Organize skills into the **6 categories** (`Frontend`, `Backend`, `Databases`, `AI & Data`, `DevOps & Infra`, `Leadership & Learning` with a subtle `"Currently Learning: Python"` pill) with interactive filter pills or clean grouped rows. Update marquee phrases to engineering qualities (`End-to-End`, `Production-Ready`, `Self-Hosted`, `AI-Driven`, `Resilient`, `Modular`, `Zero-Downtime`, `High-Impact`).
- **Checks:**
  - `cd frontend && npx tsc --noEmit && npm run check`

### `T4` — New Landing Sections: MetricsStrip, Experience, Infra/Education & Contact
- **Suggested Owner:** `frontend-sections` (or `frontend-landing` in a 2-worker setup)
- **Depends On:** `T1`
- **Owned Paths:**
  - `frontend/src/components/landing/MetricsStrip.tsx` (new)
  - `frontend/src/components/landing/Experience.tsx` (new)
  - `frontend/src/components/landing/InfrastructureAndEducation.tsx` (new)
  - `frontend/src/components/landing/Contact.tsx` (new)
- **Scope:**
  - **MetricsStrip.tsx:** 6-counter architectural hairline grid (`60+` Containers, `1.4M+` Site Visits, `46K+` Feedback Responses, `189` ERP Users, `148+` Bookings / `98%` Payment Success, `4+` Engineers Led) with `Playfair Display` numerals and coral micro-kickers.
  - **Experience.tsx (`#experience`):** Asymmetric `lg:grid-cols-12` editorial timeline fetching `/api/resume` (fallback `FALLBACK_RESUME`). Role index (`01`, `02`), coral pulse dot on `Present`, company + Ranchi context, tenure, summary, and scannable impact bullets.
  - **InfrastructureAndEducation.tsx (`#architecture`):** Two-column glass bento pairing **Infrastructure & Process** (60+ Docker containers, Jenkins CI/CD + Telegram alerts, NGINX reverse proxies, Cloudflare DNS, Azure Boards, PRDs & technical docs) with **Education** (B.Tech Mechanical Engineering — Asansol Engineering College; Higher Secondary CBSE — DAV Model School, Dhanbad).
  - **Contact.tsx (`#contact`):** Closing glass card with kicker `Get In Touch`, serif title `Let's Build Something Remarkable.`, one-click copyable email (`tnmy57@gmail.com`), GitHub/LinkedIn/Phone links, and inquiry form submitting to `POST /api/contact` with loading/success/offline-`mailto:` fallback.
- **Checks:**
  - `cd frontend && npx tsc --noEmit && npm run check`

### `T5` — Navigation Chrome, Root Metadata & Landing Assembly
- **Suggested Owner:** `orchestrator`
- **Depends On:** `T1`, `T3`, `T4`
- **Owned Paths:**
  - `frontend/src/components/Header.tsx`
  - `frontend/src/components/Footer.tsx`
  - `frontend/src/routes/__root.tsx`
  - `frontend/src/routes/index.tsx`
- **Scope:**
  - **Header.tsx:** Keep exact bottom floating glass dock & `td` SVG logo. Wire real navigation (`home`, `experience`, `projects`, `skills`, `writing`, `about`, `contact`). Wire theme toggle to `useTheme()` with dynamic `Sun`/`Moon`. Update right-side icons to **GitHub**, **LinkedIn**, and **Mail**.
  - **Footer.tsx:** Replace `"Your name here"` and TanStack links with `© {year} Tanmoy Das`, `"Ranchi, India · Full-Stack Engineer"`, and real links (GitHub, LinkedIn, Email, `/projects`, `/about`, `/blog`, subtle `/cabin` studio link).
  - **`__root.tsx`:** Update `<title>` to `Tanmoy Das — Full-Stack Engineer` and add SEO meta description & OpenGraph tags.
  - **`routes/index.tsx`:** Compose `<PageBackdrop />` + `<Hero />` + `<MetricsStrip />` + `<Experience />` + `<Projects />` + `<Skillset />` + `<InfrastructureAndEducation />` + `<Contact />`.
- **Checks:**
  - `cd frontend && npx tsc --noEmit && npm run build`

### `T6` — Secondary Public Pages: `/about`, `/projects`, `/projects/$slug`, `/blog` & `/blog/$slug`
- **Suggested Owner:** `frontend-pages`
- **Depends On:** `T1`
- **Owned Paths:**
  - `frontend/src/components/about/Aboutme.tsx`
  - `frontend/src/routes/about.tsx`
  - `frontend/src/routes/projects.tsx` (new)
  - `frontend/src/routes/projects.$slug.tsx` (new)
  - `frontend/src/routes/blog.tsx` (new)
  - `frontend/src/routes/blog.$slug.tsx` (new)
- **Scope:**
  - **`/about` (`Aboutme.tsx`):** Full editorial bio (Mechanical Engineering -> Full-Stack Systems & Engineering Lead), interactive live Resume rendered from `fetchResume()` with `FALLBACK_RESUME`, full experience/education/skills breakdown, and a **"Print / Save PDF"** button (`window.print()`) styled cleanly with `@media print`.
  - **`/projects`:** Complete filterable archive of all 11 shipped projects (`All`, `ERP & SaaS`, `AI & Tools`, `Web Platforms`) plus a compact **"Lab & Experiments"** glass shelf for `Hitchhik`, `Hush`, and `sangat-food-db`.
  - **`/projects/$slug`:** Editorial case study page fetching `fetchProjectBySlug(slug)` (fallback `FALLBACK_PROJECTS`). Breadcrumb back to `/projects`, hero title, impact metric badge, tech stack pills, live/code links, markdown prose, and a dedicated **"Hard Problems Solved"** glass callout when present (e.g., Campus Sync SMTP timeouts & stay-extension pricing).
  - **`/blog` & `/blog/$slug`:** Editorial writing index & article reader backed by `fetchBlogs()` / `fetchBlogBySlug()`, styled with `Playfair Display` headings, coral tags, reading time estimate, and graceful empty/offline fallback.
- **Checks:**
  - `cd frontend && npx tsc --noEmit && npm run check`

### `T7` — Final Integration, Responsive & Theme QA
- **Suggested Owner:** `orchestrator` (or `quality` worker)
- **Depends On:** `T2`, `T5`, `T6`
- **Owned Paths:**
  - Integration verification across `frontend/` and `backend/` (bug fixes routed to file owners)
- **Scope:**
  - Verify TanStack Router route tree generation (`routeTree.gen.ts`) & production build (`npm run build` in `frontend`).
  - Run `npm run check` (Biome) in `frontend` and `npx tsc --noEmit` in `backend`.
  - Audit **Light Mode** (`#fdf2f0`) and **Dark Mode** (`#050505`) contrast on every new component and route.
  - Verify zero hydration warnings, zero broken `#` links, and complete graceful rendering when the backend API is offline.
- **Checks:**
  - `cd backend && npx tsc --noEmit`
  - `cd frontend && npx tsc --noEmit && npm run check && npm run build`

---

## 5. Dependency Graph

```text
T1 (Shared Contracts, Data, Theme, Backdrop) ──┬──▶ T3 (Hero, Projects, Skillset) ───────────────┐
                                               ├──▶ T4 (Metrics, Exp, Infra/Edu, Contact) ───────┼──▶ T5 (Header, Footer, Root, Index) ──┐
                                               └──▶ T6 (/about, /projects, /$slug, /blog) ───────┘                                       ├──▶ T7 (Final QA & Build)
T2 (Backend Seed, Contact API, Hardening) ───────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Definition of Done

- [ ] Core UI aesthetic (Warm Blush `#fdf2f0` / Deep Obsidian `#050505`, Coral `#ff4d4d`, `Playfair Display` + `Lora` italic + `Inter`, Ethereal Grid hairlines, glassmorphic gradient-border cards, floating bottom dock) is 100% preserved across every section and page.
- [ ] Zero placeholder text (`Your name here`, `TanStack Start Starter`, `Rune Workbench`, `Nexus Data Engine`, `Under Construction`, fake `#` social links) remains anywhere in the codebase.
- [ ] All experience, metrics, projects, skills, education, and contact details accurately reflect `Tanmoy Das (1).md` and `info.md`, with unverified/planned items excluded from shipped projects.
- [ ] Theme toggle works consistently and persists across page reloads from both `Hero` and `Header`.
- [ ] Site renders completely and gracefully both **with** the Express/PostgreSQL backend running and **offline** (via typed static fallback data).
- [ ] `cd backend && npx tsc --noEmit` passes with 0 errors.
- [ ] `cd frontend && npx tsc --noEmit && npm run check && npm run build` passes with 0 errors.

---

## 7. Pre-Publish Owner Checklist (For Tanmoy)

Items from `info.md` that can be added anytime via Cabin CMS (`/cabin`) or `portfolio.ts` before final public launch:
- [ ] Live URLs & GitHub repository links for individual projects
- [ ] Dashboard/UI screenshots uploaded via `/cabin/media` and attached to projects
- [ ] Optional profile photo for `/about` and downloadable Resume PDF
- [ ] Confirm solo vs. team attribution notes on each project case study
- [ ] Confirm whether to add VMIT Ranchi / AMS / OCR once shipped, and whether to publish a dedicated write-up on the server security hardening work
