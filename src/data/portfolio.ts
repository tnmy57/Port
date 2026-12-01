export interface ResumeLink {
	label: string;
	url: string;
}

export interface ResumeExperience {
	company: string;
	role: string;
	location?: string;
	startDate: string;
	endDate?: string;
	current?: boolean;
	description: string;
	highlights: string[];
}

export interface ResumeEducation {
	institution: string;
	degree: string;
	field: string;
	startDate: string;
	endDate?: string;
	description?: string;
}

export interface ResumeSkillGroup {
	category: string;
	items: string[];
}

export interface ResumeCertification {
	name: string;
	issuer: string;
	date: string;
	url?: string;
}

export interface ResumeData {
	name: string;
	title: string;
	email: string;
	phone?: string;
	location?: string;
	website?: string;
	summary: string;
	links: ResumeLink[];
	experience: ResumeExperience[];
	education: ResumeEducation[];
	skills: ResumeSkillGroup[];
	certifications?: ResumeCertification[];
}

export type ProjectCategory = "ERP & SaaS" | "AI & Tools" | "Web Platforms";

export interface ProjectItem {
	id: number;
	title: string;
	slug: string;
	description: string | null;
	content?: string | null;
	techStack: string[];
	thumbnailUrl: string | null;
	liveUrl: string | null;
	githubUrl: string | null;
	status?: "draft" | "published";
	featured?: boolean;
	sortOrder?: number;
	createdAt?: string;
	updatedAt?: string;
	category?: ProjectCategory;
	impactMetric?: string;
	year?: string;
	hardProblems?: string[];
	highlights?: string[];
}

export interface BlogPost {
	id: number;
	title: string;
	slug: string;
	excerpt: string | null;
	content?: string | null;
	coverImageUrl: string | null;
	tags: string[];
	status?: "draft" | "published";
	publishedAt: string | null;
	createdAt: string;
	updatedAt?: string;
}

export interface ImpactMetric {
	value: string;
	label: string;
	detail: string;
}

export interface SkillCategory {
	id: string;
	label: string;
	items: { name: string; color: string }[];
}

export interface SideExperiment {
	name: string;
	summary: string;
	stack: string[];
}

export interface InfrastructureHighlight {
	title: string;
	detail: string;
	tag: string;
}

export const PORTFOLIO_PROFILE = {
	name: "Tanmoy Das",
	title: "Full-Stack Engineer",
	tagline:
		"Full-stack engineer who builds, deploys, and runs production systems end to end.",
	shortBio:
		"Full-stack engineer with a mechanical engineering background. Builds React and Node.js products backed by MongoDB or PostgreSQL, and handles deployment on Linux with Docker, NGINX, and Jenkins. Has shipped booking, ERP, CMS, certificate, and AI chatbot systems used by a university and a school. Currently leads a team of 4+ at Pyxisblu.",
	editorialBio:
		"With a foundation in Mechanical Engineering and 3 years of shipping production web applications, I connect architecture, interface craft, and Linux infrastructure end to end — leading a team of 4+ engineers across ERP, SaaS, and self-hosted AI products.",
	location: "Ranchi, India",
	locationShort: "RANCHI, IN",
	email: "tnmy57@gmail.com",
	phone: "+91 8210540277",
	github: "https://github.com/tnmy57",
	linkedin: "https://linkedin.com/in/tnmy57",
	currentFocus: {
		year: "2026",
		label: "Currently Building",
		text: "Leading a team of 4+ engineers at Pyxisblu Infotech — shipping School ERP, multi-tenant SaaS, AI pitch-deck tools, and running 60+ production Docker containers on Linux.",
	},
	disciplines: [
		{
			label: "Full-Stack Systems",
			hint: "React · Next.js · Fastify · Express",
		},
		{
			label: "AI & Data Pipelines",
			hint: "Ollama · Qdrant RAG · PostgreSQL · MongoDB",
		},
		{
			label: "DevOps & Leadership",
			hint: "Linux · 60+ Containers · Jenkins · Team Delivery",
		},
	],
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
	{
		value: "60+",
		label: "Docker Containers",
		detail: "Self-hosted Linux dev & prod infrastructure",
	},
	{
		value: "1.4M+",
		label: "Site Visits",
		detail: "SBPS CMS & institutional platforms",
	},
	{
		value: "46K+",
		label: "Feedback Responses",
		detail: "46,457 responses from 2,813 respondents",
	},
	{
		value: "189",
		label: "Active ERP Users",
		detail: "179 staff records across 15 classes",
	},
	{
		value: "98%",
		label: "Payment Success",
		detail: "148+ bookings & 100+ reimbursements",
	},
	{
		value: "4+",
		label: "Engineers Led",
		detail: "Across 2–3 concurrent production projects",
	},
];

export const FALLBACK_RESUME: ResumeData = {
	name: "Tanmoy Das",
	title: "Full-Stack Engineer",
	email: "tnmy57@gmail.com",
	phone: "+91 8210540277",
	location: "Ranchi, India",
	summary:
		"Full-stack engineer with 3 years of experience building and shipping production web applications using React.js, Next.js, Node.js (Express, Fastify), and MongoDB/PostgreSQL. Currently leading a team of 4+ engineers across 2–3 concurrent projects, including AI-driven products, and owning architecture, delivery, and deployment end to end. Experienced in CRM and ERP systems, workflow automation, CI/CD, and Linux infrastructure.",
	links: [
		{ label: "GitHub", url: "https://github.com/tnmy57" },
		{ label: "LinkedIn", url: "https://linkedin.com/in/tnmy57" },
	],
	experience: [
		{
			company: "Pyxisblu Infotech",
			role: "Software Development Engineer (SDE)",
			location: "EdTech Startup · Ranchi, India",
			startDate: "Dec 2025",
			endDate: "Present",
			current: true,
			description:
				"Lead a team of 4+ developers across 2–3 concurrent projects, owning system architecture, sprint execution, code standards, and Linux/Docker production deployments.",
			highlights: [
				"Lead 4+ developers across 2–3 concurrent projects — handling task breakdown, Azure Boards tracking, PRDs, blocker resolution, and hands-on coding.",
				"Built School ERP (Fastify, PostgreSQL, Drizzle ORM, React modular monolith) with role matrix, access-denial logs, HR, academics, admissions, and RAG-ready schema — 189 active users, 179 staff records, 15 classes at Sarala Birla Public School.",
				"Built Company Sync (Express, MongoDB, React/Vite) for finance, content, CRM, inventory, and leave workflows, and Bluprint (React, Express, Prisma, PostgreSQL, Redis) for org roadmaps, tasks, docs, changelogs, and infra inventory.",
				"Built Fitness Portal (multi-tenant coaching SaaS with branded workspaces, RBAC, client plans, progress tracking, and chat) and DeckVault (AI HTML pitch deck builder).",
				"Run a production Linux server hosting 60+ Docker containers across dev and prod with Jenkins CI/CD, Telegram CI alerts, NGINX reverse proxies, Cloudflare DNS, health checks, and automated database backups.",
			],
		},
		{
			company: "Sarala Birla University",
			role: "Web Developer",
			location: "Ranchi, India",
			startDate: "Oct 2023",
			endDate: "Nov 2025",
			current: false,
			description:
				"Architected and shipped core university platforms covering hospitality/hostel management, bulk certificate generation, self-hosted RAG AI, institutional CMS websites, and internal services.",
			highlights: [
				"Built Campus Sync — hostel, guest house, hotel & restaurant POS platform plus Basantniket public booking site (React, TypeScript, Node.js, MongoDB, BullMQ, Redis, Recharts) handling 148+ bookings with double-booking prevention and 3 payment flows (online, reimbursement, deferred) at a 98% payment success rate and 100+ reimbursements tracked.",
				"Built Certificate Hero — Fabric.js drag-and-drop canvas editor and bulk generator for degrees and convocation certificates with CSV data binding, QR codes, template management, and Docker deployment.",
				"Built the University AI Chatbot using self-hosted Ollama, Qdrant vector database, MongoDB content embeddings, Redis background worker, and a usage analytics dashboard.",
				"Developed the SBU website and admin platform (46,457 feedback responses from 2,813 respondents, faculty autosave profiles, in-browser AI background-removal placement cards, PDF tools, Bootstrap-to-React/Tailwind migration).",
				"Delivered SBPS CMS (1.4M+ visits, 540+ notices, 550 assignments, appointment system), sites for a nursing institute and Jharkhand Chess Association, Ticmag ticket management, Central Email Service, and React Identity/Auth frontend for the microservices CRM.",
			],
		},
	],
	education: [
		{
			institution: "Asansol Engineering College",
			degree: "B.Tech",
			field: "Mechanical Engineering",
			startDate: "2016",
			endDate: "2020",
		},
		{
			institution: "DAV Model School, Dhanbad",
			degree: "Higher Secondary (CBSE)",
			field: "Science",
			startDate: "2015",
			endDate: "2016",
		},
	],
	skills: [
		{
			category: "Frontend",
			items: [
				"React.js",
				"Next.js",
				"TypeScript",
				"Vite",
				"Tailwind CSS",
				"ShadCN UI",
				"Fabric.js",
				"Recharts",
				"react-pdf",
			],
		},
		{
			category: "Backend",
			items: [
				"Node.js",
				"Express.js",
				"Fastify",
				"REST APIs",
				"JWT",
				"RBAC",
				"BullMQ",
				"Payment Gateways",
				"Email Services",
			],
		},
		{
			category: "Databases",
			items: [
				"PostgreSQL",
				"MongoDB",
				"Drizzle ORM",
				"Prisma ORM",
				"Redis",
				"MSSQL",
				"SQLite",
			],
		},
		{
			category: "AI & Data",
			items: [
				"RAG Pipelines",
				"Ollama (Self-Hosted LLM)",
				"Qdrant (Vector DB)",
				"OCR Model Evaluation",
				"Browser AI",
			],
		},
		{
			category: "DevOps & Infra",
			items: [
				"Linux",
				"Docker (60+ containers)",
				"NGINX",
				"Jenkins",
				"GitHub Actions",
				"Cloudflare",
				"PM2",
				"SSL & Backups",
				"Telegram CI Alerts",
			],
		},
		{
			category: "Leadership & Learning",
			items: [
				"Team Leadership (4+ devs)",
				"System Design",
				"PRDs & Technical Docs",
				"Azure Boards",
				"Proposals & Pitch Decks",
				"Learning: Python",
			],
		},
	],
};

export const FALLBACK_PROJECTS: ProjectItem[] = [
	{
		id: 1,
		title: "Campus Sync",
		slug: "campus-sync",
		category: "ERP & SaaS",
		impactMetric: "148+ Bookings · 98% Payment Success",
		year: "2024 – 2025",
		featured: true,
		sortOrder: 100,
		status: "published",
		description:
			"University hostel, guest house, hotel, and restaurant POS management suite paired with the Basantniket public booking website — featuring anti-double-booking inventory, 3 payment flows, and an async BullMQ email queue.",
		techStack: [
			"React",
			"TypeScript",
			"Node.js",
			"MongoDB",
			"BullMQ",
			"Redis",
			"Recharts",
		],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		highlights: [
			"Date-based room search & booking engine with availability checks preventing double bookings, booking release logic, coupon codes, and inventory tracking.",
			"Three payment modes: online payment, university reimbursement, and deferred employee settlement (98% payment success rate across 49/50 transactions, 100+ reimbursements tracked).",
			"Restaurant POS (orders, kanban board, billing sessions), full hostel module (room allocation, complaints, leave, visitors, transfers), and dark mode with 3 themes.",
		],
		hardProblems: [
			"Eliminated SMTP timeout failures by offloading transactional notifications to a BullMQ + Redis retry queue.",
			"Solved complex pricing recalculation edge cases when guests extended stays mid-booking with active coupons or partial reimbursements.",
			"Refactored legacy MongoDB schemas to guarantee atomic availability checks and eliminate race-condition double bookings.",
		],
		content: `# Campus Sync

Campus Sync is a unified hospitality and residential operations platform built for **Sarala Birla University**, paired with the **Basantniket** public guest booking website.

## Core Modules
- **Public Booking Engine:** Date-range room search, real-time inventory availability, double-booking prevention, automated booking release logic, and coupon support (**148+ bookings** handled).
- **Three-Mode Payment Architecture:** Online gateway checkout (**98% success rate**, 49 of 50), university reimbursement tracking (**100+ reimbursements**), and deferred payment allowing employees to check in immediately and settle later.
- **Restaurant POS:** Live order management, kitchen kanban workflow, and shift billing sessions.
- **Hostel Management:** Room allocation, student complaints, leave requests, visitor logs, and room transfers.
- **UX & Reliability:** 3-theme dark mode support, Recharts operational analytics, and BullMQ + Redis asynchronous email queues.

## Hard Engineering Problems Solved
- **SMTP Timeouts:** Decoupled mail delivery from booking HTTP requests using BullMQ workers with exponential backoff.
- **Stay Extension Recalculation:** Designed deterministic ledger recalculation for mid-stay extensions combined with coupon discounts and split payment modes.
- **MongoDB Schema Consistency:** Hardened booking and room-slot schemas to enforce conflict-free reservations under concurrent requests.`,
	},
	{
		id: 2,
		title: "School ERP (SBPS)",
		slug: "school-erp",
		category: "ERP & SaaS",
		impactMetric: "189 Active Users · 179 Staff · 15 Classes",
		year: "2025 – 2026",
		featured: true,
		sortOrder: 95,
		status: "published",
		description:
			"Modular monolith ERP for Sarala Birla Public School covering authentication, granular role matrices, HR, employee records, academics, admissions, and reporting — with a PostgreSQL schema engineered for RAG-based AI features.",
		techStack: ["Fastify", "PostgreSQL", "Drizzle ORM", "React", "TypeScript"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		highlights: [
			"Granular role matrix with auditable access-denial logs and academic session switching.",
			"End-to-end admission workflow, faculty directory, HR & employee records (179 staff records across 15 classes).",
			"Clean modular monolith on Fastify + Drizzle ORM with redesigned executive dashboards and RAG-ready database schema.",
		],
		hardProblems: [
			"Designed an explicit role-permission matrix with structured access-denial logging to satisfy school administration audit requirements.",
			"Implemented multi-session academic year switching without duplicating staff or student master records.",
		],
		content: `# School ERP — Sarala Birla Public School

A production modular-monolith ERP built at **Pyxisblu Infotech** for **Sarala Birla Public School**, actively serving **189 users**, **179 staff records**, and **15 classes**.

## Architecture & Highlights
- **Stack:** Fastify API, PostgreSQL with Drizzle ORM, and a modern React admin client.
- **Security & Governance:** Granular role matrix, explicit permission guards, and auditable access-denial logs.
- **School Operations:** Academic session switching, admissions pipeline, HR & employee records, faculty directory, and reporting dashboards.
- **AI-Ready Data Layer:** Structured schema prepared for upcoming RAG-powered querying and administrative assistance.`,
	},
	{
		id: 3,
		title: "University AI Chatbot",
		slug: "university-ai-chatbot",
		category: "AI & Tools",
		impactMetric: "Self-Hosted Ollama + Qdrant RAG",
		year: "2025",
		featured: true,
		sortOrder: 90,
		status: "published",
		description:
			"Retrieval-augmented AI assistant for the Sarala Birla University website powered by a self-hosted Ollama LLM and Qdrant vector database — indexing live MongoDB site content via a background worker with an analytics dashboard.",
		techStack: ["Ollama", "Qdrant", "MongoDB", "Redis", "Node.js", "React"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		highlights: [
			"Zero third-party LLM API dependency using self-hosted Ollama models and Qdrant vector similarity search.",
			"Background worker continuously chunks and embeds university website content stored in MongoDB.",
			"Built-in analytics dashboard tracking student questions, retrieval hits, and usage trends.",
		],
		hardProblems: [
			"Kept vector embeddings synchronized with live CMS edits in MongoDB using an incremental Redis-backed background worker.",
			"Tuned chunking and retrieval thresholds to ground responses strictly in official university notices and admission policies.",
		],
		content: `# University AI Chatbot (RAG)

A self-hosted Retrieval-Augmented Generation (RAG) chatbot built for **Sarala Birla University** so prospective students and parents can get accurate answers directly from live university content.

## Pipeline Architecture
1. **Content Ingestion:** Background worker reads structured university pages and notices from MongoDB.
2. **Vector Indexing:** Content is chunked, embedded, and indexed into **Qdrant**.
3. **Grounded Generation:** User queries retrieve top semantic matches from Qdrant and synthesize answers via a self-hosted **Ollama** LLM.
4. **Observability:** Dedicated analytics dashboard monitors top questions, fallback rates, and daily usage.`,
	},
	{
		id: 4,
		title: "Certificate Hero",
		slug: "certificate-hero",
		category: "AI & Tools",
		impactMetric: "Bulk Canvas & QR Generation",
		year: "2024 – 2025",
		featured: true,
		sortOrder: 85,
		status: "published",
		description:
			"Browser-based Fabric.js drag-and-drop certificate editor and bulk generator for university degrees and convocation certificates — supporting CSV data binding, dynamic QR verification codes, templates, and Docker deployment.",
		techStack: ["React", "Fabric.js", "Node.js", "CSV Binding", "Docker"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		highlights: [
			"Interactive Fabric.js canvas editor for designing reusable institutional certificate templates.",
			"Bulk generation pipeline binding hundreds of student rows from CSV with unique verification QR codes.",
			"Containerized with Docker for reliable on-campus deployment during convocation cycles.",
		],
		content: `# Certificate Hero

A visual certificate studio and bulk generation engine built for **Sarala Birla University** to produce official degree and convocation certificates without manual desktop design work.

## Key Capabilities
- **Visual Canvas Editor:** Built on **Fabric.js** for precise typography, seals, signatures, and layout positioning.
- **CSV Data Binding:** Maps spreadsheet columns directly to dynamic text and QR code placeholders.
- **Template Library & Export:** Save reusable institutional templates and export print-ready batches cleanly inside Docker.`,
	},
	{
		id: 5,
		title: "DeckVault",
		slug: "deckvault",
		category: "AI & Tools",
		impactMetric: "AI HTML Pitch Deck Studio",
		year: "2026",
		featured: true,
		sortOrder: 80,
		status: "published",
		description:
			"AI-powered pitch deck tool that transforms a structured product details file into a polished, editable HTML presentation — complete with secure authentication, slide version control, and a built-in presenter mode.",
		techStack: [
			"Next.js",
			"Node.js",
			"TypeScript",
			"LLM Integration",
			"HTML/CSS",
		],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		highlights: [
			"Converts raw product specification files into structured, editable HTML pitch decks.",
			"Includes secure user login, revision/version history, inline editing, and fullscreen presentation mode.",
		],
		content: `# DeckVault

An AI-assisted presentation platform built to turn product briefs and technical specs into client-ready HTML pitch decks in minutes.

## Key Capabilities
- **Spec-to-Deck Generation:** Parses product details files into cleanly styled, editable HTML slides.
- **Version Control & Auth:** Secure login with snapshot history so teams can iterate on client proposals safely.
- **Built-In Presenter Mode:** Present directly from the browser without exporting to bloated slide formats.`,
	},
	{
		id: 6,
		title: "Bluprint",
		slug: "bluprint",
		category: "ERP & SaaS",
		impactMetric: "Org, Roadmap & Infra Workspace",
		year: "2026",
		featured: true,
		sortOrder: 75,
		status: "published",
		description:
			"Internal engineering and project workspace unifying organizations, roadmaps, tasks, technical docs, changelogs, repository activity, and infrastructure inventory in one fast React + PostgreSQL platform.",
		techStack: ["React", "Express", "Prisma", "PostgreSQL", "Redis"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		highlights: [
			"Multi-project organization workspace covering roadmaps, task tracking, documentation, and release changelogs.",
			"Tracks repository activity alongside live infrastructure and container inventory.",
		],
		content: `# Bluprint

An internal engineering command center built at **Pyxisblu Infotech** to unify project management, technical documentation, release changelogs, repository activity, and server infrastructure inventory.

## Architecture
- **Frontend:** React workspace optimized for fast keyboard-friendly navigation across projects and docs.
- **Backend:** Express.js API with Prisma ORM over PostgreSQL and Redis caching.`,
	},
	{
		id: 7,
		title: "Company Sync",
		slug: "company-sync",
		category: "ERP & SaaS",
		impactMetric: "Finance, CRM & Ops Suite",
		year: "2025 – 2026",
		featured: false,
		sortOrder: 70,
		status: "published",
		description:
			"Internal operations platform built with Express, MongoDB, and React/Vite unifying company finance, content workflows, CRM, resources, inventory, and employee leave management.",
		techStack: ["React", "Vite", "Express", "MongoDB", "Tailwind CSS"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		content: `# Company Sync

Internal business operations suite consolidating finance tracking, CRM, content operations, resource allocation, inventory, and leave management on Express, MongoDB, and React/Vite.`,
	},
	{
		id: 8,
		title: "Fitness Portal",
		slug: "fitness-portal",
		category: "ERP & SaaS",
		impactMetric: "Multi-Tenant Coaching SaaS",
		year: "2026",
		featured: false,
		sortOrder: 65,
		status: "published",
		description:
			"Multi-tenant fitness coaching SaaS platform featuring branded coach workspaces, role-based access control, tailored client plans, progress tracking, daily accountability check-ins, and integrated chat.",
		techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "RBAC"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		content: `# Fitness Portal

A multi-tenant SaaS built for fitness coaches to run branded client workspaces with RBAC, workout and nutrition plans, progress tracking, daily accountability logs, and direct messaging.`,
	},
	{
		id: 9,
		title: "SBU Website & Admin Platform",
		slug: "sbu-web-platform",
		category: "Web Platforms",
		impactMetric: "46,457 Feedback Responses · 2,813 Respondents",
		year: "2023 – 2025",
		featured: false,
		sortOrder: 60,
		status: "published",
		description:
			"Full university web platform and administrative suite covering admissions, faculty autosave profiles, placement card generation with in-browser AI background removal, recruitment, convocation, PDF tools, and a high-volume feedback system.",
		techStack: ["React", "Tailwind CSS", "Node.js", "MongoDB", "react-pdf"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		content: `# Sarala Birla University Website & Admin Platform

End-to-end university web presence and internal administration system migrated from Bootstrap to React and Tailwind CSS.

## Key Modules
- **Feedback System:** Collected **46,457 responses** from **2,813 respondents**.
- **Faculty & Placement Tools:** Faculty profile manager with autosave and completion tracking, plus a placement card generator with in-browser AI background removal.
- **Utilities:** Role/permission auth, convocation registration, PDF tools suite, and digital notice board.`,
	},
	{
		id: 10,
		title: "SBPS & Institutional CMS Ecosystem",
		slug: "sbps-cms-ecosystem",
		category: "Web Platforms",
		impactMetric: "1.4M+ Site Visits · 540+ Notices",
		year: "2023 – 2025",
		featured: false,
		sortOrder: 55,
		status: "published",
		description:
			"CMS-driven institutional websites and utilities including Sarala Birla Public School (1.4M+ visits, 540+ notices, 550 assignments, appointment system), Nursing Institute, Jharkhand Chess Association, Ticmag ticketing, and Central Email Service.",
		techStack: ["React", "Next.js", "Node.js", "MongoDB", "NGINX"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		content: `# Institutional CMS & Utility Ecosystem

A family of high-traffic institutional websites and shared internal tools built across Sarala Birla University and its affiliated institutions:
- **Sarala Birla Public School CMS:** 1.4M+ visits, 540+ notices, 550 assignments, and an online appointment system.
- **Affiliated Portals:** Nursing Institute website and Jharkhand Chess Association portal (events, player registration, certificates).
- **Shared Services:** **Ticmag** multi-branch ticket management system and the **Central Email Service** (single & bulk sending) powering university apps and the in-house CRM.`,
	},
	{
		id: 11,
		title: "PyxisBlu & CampusPilot Website",
		slug: "pyxisblu-website",
		category: "Web Platforms",
		impactMetric: "Corporate & Product Site + API Blog",
		year: "2025 – 2026",
		featured: false,
		sortOrder: 50,
		status: "published",
		description:
			"Corporate web presence for Pyxisblu Infotech featuring CampusPilot product showcase pages and an API-backed blog publishing pipeline.",
		techStack: ["Next.js", "React", "Tailwind CSS", "REST API"],
		thumbnailUrl: null,
		liveUrl: null,
		githubUrl: null,
		content: `# PyxisBlu & CampusPilot Website

Corporate and product marketing site for **Pyxisblu Infotech**, showcasing CampusPilot product pages alongside an API-backed editorial blog publishing workflow.`,
	},
];

export const SIDE_EXPERIMENTS: SideExperiment[] = [
	{
		name: "Hitchhik",
		summary: "Ride-sharing web application prototype built on the MERN stack.",
		stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
	},
	{
		name: "Hush",
		summary:
			"React Native mobile prototype for scheduled, timed phone silencing.",
		stack: ["React Native", "TypeScript"],
	},
	{
		name: "sangat-food-db",
		summary:
			"Indian dish nutrition database with realistic household portion conversions.",
		stack: ["JSON", "Data Modeling", "TypeScript"],
	},
];

export const SKILL_CATEGORIES: SkillCategory[] = [
	{
		id: "frontend",
		label: "Frontend",
		items: [
			{ name: "React.js", color: "#61DAFB" },
			{ name: "Next.js", color: "#000000" },
			{ name: "TypeScript", color: "#3178C6" },
			{ name: "Vite", color: "#646CFF" },
			{ name: "Tailwind CSS", color: "#06B6D4" },
			{ name: "ShadCN UI", color: "#000000" },
			{ name: "Fabric.js", color: "#ff4d4d" },
			{ name: "Recharts", color: "#22B5BF" },
			{ name: "react-pdf", color: "#E03E3E" },
		],
	},
	{
		id: "backend",
		label: "Backend",
		items: [
			{ name: "Node.js", color: "#339933" },
			{ name: "Express.js", color: "#000000" },
			{ name: "Fastify", color: "#000000" },
			{ name: "REST APIs", color: "#ff4d4d" },
			{ name: "JWT & RBAC", color: "#D97706" },
			{ name: "BullMQ", color: "#E11D48" },
			{ name: "Payment Gateways", color: "#10B981" },
			{ name: "Email Services", color: "#6366F1" },
		],
	},
	{
		id: "databases",
		label: "Databases",
		items: [
			{ name: "PostgreSQL", color: "#4169E1" },
			{ name: "MongoDB", color: "#47A248" },
			{ name: "Drizzle ORM", color: "#C5F74F" },
			{ name: "Prisma ORM", color: "#2D3748" },
			{ name: "Redis", color: "#DC382D" },
			{ name: "MSSQL", color: "#CC2927" },
			{ name: "SQLite", color: "#003B57" },
		],
	},
	{
		id: "ai",
		label: "AI & Data",
		items: [
			{ name: "RAG Pipelines", color: "#ff4d4d" },
			{ name: "Ollama (Self-Hosted LLM)", color: "#000000" },
			{ name: "Qdrant (Vector DB)", color: "#DC244C" },
			{ name: "OCR Model Evaluation", color: "#8B5CF6" },
			{ name: "Browser AI", color: "#EC4899" },
		],
	},
	{
		id: "devops",
		label: "DevOps & Infra",
		items: [
			{ name: "Linux Admin", color: "#FCC624" },
			{ name: "Docker (60+)", color: "#2496ED" },
			{ name: "NGINX", color: "#009639" },
			{ name: "Jenkins CI/CD", color: "#D24939" },
			{ name: "GitHub Actions", color: "#2088FF" },
			{ name: "Cloudflare", color: "#F38020" },
			{ name: "PM2 & SSL", color: "#2B037A" },
			{ name: "Telegram CI Alerts", color: "#26A5E4" },
		],
	},
	{
		id: "leadership",
		label: "Leadership & Learning",
		items: [
			{ name: "Team Lead (4+ Devs)", color: "#ff4d4d" },
			{ name: "System Design", color: "#000000" },
			{ name: "PRDs & Tech Docs", color: "#64748B" },
			{ name: "Azure Boards", color: "#0078D4" },
			{ name: "Pitch Decks", color: "#F97316" },
			{ name: "Learning: Python", color: "#3776AB" },
		],
	},
];

export const INFRASTRUCTURE_HIGHLIGHTS: InfrastructureHighlight[] = [
	{
		tag: "Production Linux",
		title: "60+ Docker Containers",
		detail:
			"Separate dev and production environments running frontends, APIs, MongoDB, PostgreSQL, MSSQL, and Redis with health checks, log rotation, storage cleanup, and automated backups.",
	},
	{
		tag: "CI/CD & Edge",
		title: "Jenkins, NGINX & Cloudflare",
		detail:
			"Automated Jenkins pipelines with Telegram deployment alerts, per-project NGINX reverse proxies with SSL/caching, Cloudflare DNS, and hardened SSH/credential practices.",
	},
	{
		tag: "Team Delivery",
		title: "Leading 4+ Engineers",
		detail:
			"Owning architecture, task breakdown on Azure Boards, PRDs, technical documentation, coding standards, and client proposals across 2–3 concurrent projects.",
	},
];

export const FALLBACK_BLOGS: BlogPost[] = [
	{
		id: 1,
		title:
			"Running 60+ Docker Containers on One Linux Server with NGINX & Jenkins",
		slug: "running-60-docker-containers-on-linux",
		excerpt:
			"Practical lessons from operating separate dev and production stacks—frontends, APIs, PostgreSQL, MongoDB, MSSQL, and Redis—with automated backups and Telegram CI alerts.",
		coverImageUrl: null,
		tags: ["devops", "docker", "linux", "jenkins"],
		publishedAt: "2026-02-15T10:00:00.000Z",
		createdAt: "2026-02-15T10:00:00.000Z",
		content: `# Running 60+ Docker Containers on One Linux Server

When a small engineering team ships 2–3 concurrent products across dev and production, infrastructure sprawl can quickly slow everyone down. Here is how we keep 60+ containers predictable on a single Linux host.

## Core Practices
- **Isolated Compose Stacks:** Separate dev and production networks, volumes, and environment files per product.
- **NGINX + Cloudflare Edge:** Clean per-project reverse proxies with SSL termination and static asset caching.
- **Jenkins + Telegram Alerts:** Every build and deployment posts concise status alerts so regressions are caught immediately.
- **Hygiene & Backups:** Scheduled container health checks, log rotation, Docker image pruning, and automated off-container database dumps.`,
	},
	{
		id: 2,
		title: "Building a Self-Hosted University RAG Chatbot with Ollama & Qdrant",
		slug: "self-hosted-university-rag-chatbot-ollama-qdrant",
		excerpt:
			"How we indexed live MongoDB university website content into Qdrant using a Redis background worker and served grounded answers via Ollama with zero external LLM API costs.",
		coverImageUrl: null,
		tags: ["ai", "rag", "ollama", "qdrant"],
		publishedAt: "2025-10-10T10:00:00.000Z",
		createdAt: "2025-10-10T10:00:00.000Z",
		content: `# Building a Self-Hosted University RAG Chatbot

Universities publish hundreds of notices, admission rules, and academic schedules. We built a retrieval-augmented chatbot that stays strictly grounded in live website content without sending data to third-party APIs.

## Architecture
- **Source of Truth:** University CMS content stored in MongoDB.
- **Async Indexing:** A Redis-backed background worker chunks updates and writes vector embeddings to Qdrant.
- **Inference:** Self-hosted Ollama answers queries strictly from retrieved context, while an analytics dashboard surfaces the most frequently asked student questions.`,
	},
];

export function mergeProjectMetadata(projects: ProjectItem[]): ProjectItem[] {
	const bySlug = new Map(FALLBACK_PROJECTS.map((p) => [p.slug, p]));
	return projects.map((proj) => {
		const meta = bySlug.get(proj.slug);
		return {
			...proj,
			category: proj.category ?? meta?.category ?? "Web Platforms",
			impactMetric: proj.impactMetric ?? meta?.impactMetric,
			year: proj.year ?? meta?.year,
			hardProblems: proj.hardProblems ?? meta?.hardProblems,
			highlights: proj.highlights ?? meta?.highlights,
		};
	});
}
