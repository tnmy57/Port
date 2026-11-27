import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageBackdrop } from "#/components/PageBackdrop";
import { FALLBACK_PROJECTS, mergeProjectMetadata } from "#/data/portfolio";
import type { ProjectItem } from "#/lib/api";
import { fetchProjectBySlug } from "#/lib/api";

export const Route = createFileRoute("/projects/$slug")({
	component: ProjectDetail,
});

export function MarkdownText({ content }: { content: string }) {
	return (
		<div className="space-y-4 leading-[1.9] opacity-80">
			{content.split("\n").map((line, index) => {
				const text = line
					.replace(/^#{1,3}\s+/, "")
					.replace(/^[-*]\s+/, "")
					.replace(/\*\*/g, "");
				if (!text.trim()) return null;
				if (line.startsWith("#"))
					return (
						<h2
							key={`${line}-${content.slice(0, content.split("\n").slice(0, index).join("\n").length).length}`}
							className="font-serif text-2xl pt-5"
						>
							{text}
						</h2>
					);
				return (
					<p
						key={`${line}-${content.slice(0, content.split("\n").slice(0, index).join("\n").length).length}`}
					>
						{line.match(/^[-*]\s/) ? "• " : ""}
						{text}
					</p>
				);
			})}
		</div>
	);
}
function ProjectDetail() {
	const { slug } = Route.useParams();
	const fallback = FALLBACK_PROJECTS.find((item) => item.slug === slug);
	const [project, setProject] = useState<ProjectItem | undefined>(fallback);
	useEffect(() => {
		let active = true;
		setProject(FALLBACK_PROJECTS.find((item) => item.slug === slug));
		fetchProjectBySlug(slug).then((data) => {
			if (active && data) setProject(mergeProjectMetadata([data])[0]);
		});
		return () => {
			active = false;
		};
	}, [slug]);
	return (
		<>
			<PageBackdrop />
			<main className="w-full max-w-7xl mx-auto relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-16 pb-24">
				<a
					href="/projects"
					className="text-xs uppercase tracking-widest text-[#ff4d4d]"
				>
					← Project archive
				</a>
				{project ? (
					<article className="max-w-4xl">
						<p className="mt-12 text-xs uppercase tracking-widest text-[#ff4d4d]">
							{project.category} · {project.impactMetric}
						</p>
						<h1 className="font-serif text-5xl md:text-7xl mt-5">
							{project.title}
						</h1>
						<p className="text-lg leading-relaxed opacity-70 mt-6">
							{project.description}
						</p>
						<div className="flex flex-wrap gap-2 mt-8">
							{project.techStack.map((tech) => (
								<span
									key={tech}
									className="rounded-full border border-black/10 dark:border-white/10 px-4 py-2 text-xs"
								>
									{tech}
								</span>
							))}
						</div>
						<div className="flex gap-5 mt-6 text-sm text-[#ff4d4d]">
							{project.liveUrl && <a href={project.liveUrl}>Live site ↗</a>}
							{project.githubUrl && (
								<a href={project.githubUrl}>Source code ↗</a>
							)}
						</div>
						<div className="border-t border-black/10 dark:border-white/10 mt-12 pt-8">
							<MarkdownText
								content={project.content || project.description || ""}
							/>
						</div>
						{project.hardProblems && project.hardProblems.length > 0 && (
							<section className="mt-12 rounded-2xl border border-[#ff4d4d]/20 bg-white/60 dark:bg-black/40 backdrop-blur-2xl p-7">
								<h2 className="font-serif text-3xl">Hard problems solved</h2>
								<ul className="list-disc pl-5 space-y-3 mt-5 leading-relaxed opacity-70">
									{project.hardProblems.map((problem) => (
										<li key={problem}>{problem}</li>
									))}
								</ul>
							</section>
						)}
					</article>
				) : (
					<p className="mt-12">Project not found.</p>
				)}
			</main>
		</>
	);
}
