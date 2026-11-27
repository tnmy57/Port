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
	// Optional display metadata (merged from static portfolio metadata when absent from CMS)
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

export interface ContactPayload {
	name: string;
	email: string;
	subject?: string;
	message: string;
}

export interface ContactResponse {
	ok: boolean;
	offline?: boolean;
	message?: string;
	error?: string;
}

export const API_BASE_URL =
	import.meta.env.VITE_API_URL || "http://localhost:4000";

async function fetchWithTimeout<T>(
	url: string,
	options: RequestInit = {},
	timeoutMs = 3500,
): Promise<T> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	try {
		const res = await fetch(url, { ...options, signal: controller.signal });
		if (!res.ok) {
			throw new Error(`HTTP ${res.status}`);
		}
		return (await res.json()) as T;
	} finally {
		clearTimeout(timer);
	}
}

export async function fetchProjects(): Promise<ProjectItem[] | null> {
	try {
		const data = await fetchWithTimeout<{ projects?: ProjectItem[] }>(
			`${API_BASE_URL}/api/projects`,
		);
		if (Array.isArray(data.projects) && data.projects.length > 0) {
			return data.projects;
		}
		return null;
	} catch {
		return null;
	}
}

export async function fetchProjectBySlug(
	slug: string,
): Promise<ProjectItem | null> {
	try {
		const data = await fetchWithTimeout<{ project?: ProjectItem }>(
			`${API_BASE_URL}/api/projects/${encodeURIComponent(slug)}`,
		);
		return data.project ?? null;
	} catch {
		return null;
	}
}

export async function fetchResume(): Promise<ResumeData | null> {
	try {
		const data = await fetchWithTimeout<ResumeData>(
			`${API_BASE_URL}/api/resume`,
		);
		if (data?.name) {
			return data;
		}
		return null;
	} catch {
		return null;
	}
}

export async function fetchBlogs(): Promise<BlogPost[] | null> {
	try {
		const data = await fetchWithTimeout<{ blogs?: BlogPost[] }>(
			`${API_BASE_URL}/api/blogs`,
		);
		if (Array.isArray(data.blogs)) {
			return data.blogs;
		}
		return null;
	} catch {
		return null;
	}
}

export async function fetchBlogBySlug(slug: string): Promise<BlogPost | null> {
	try {
		const data = await fetchWithTimeout<{ blog?: BlogPost }>(
			`${API_BASE_URL}/api/blogs/${encodeURIComponent(slug)}`,
		);
		return data.blog ?? null;
	} catch {
		return null;
	}
}

export async function submitContactMessage(
	payload: ContactPayload,
): Promise<ContactResponse> {
	try {
		const res = await fetchWithTimeout<{ message?: string; error?: string }>(
			`${API_BASE_URL}/api/contact`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			},
			5000,
		);
		return { ok: true, message: res.message || "Message sent successfully." };
	} catch (err) {
		const message =
			err instanceof Error ? err.message : "Unable to reach server";
		return { ok: false, offline: true, error: message };
	}
}
