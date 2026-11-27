import {
	createFileRoute,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageBackdrop } from "#/components/PageBackdrop";
import {
	FALLBACK_PROJECTS,
	mergeProjectMetadata,
	SIDE_EXPERIMENTS,
} from "#/data/portfolio";
import { fetchProjects } from "#/lib/api";

export const Route = createFileRoute("/projects")({ component: Projects });
function Projects() {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const [projects, setProjects] = useState(FALLBACK_PROJECTS);
	const [filter, setFilter] = useState("All");
	useEffect(() => {
		let active = true;
		fetchProjects().then((data) => {
			if (active && data) setProjects(mergeProjectMetadata(data));
		});
		return () => {
			active = false;
		};
	}, []);
	if (pathname.replace(/\/$/, "") !== "/projects") return <Outlet />;
	return (
		<>
			<PageBackdrop />
			<main className="w-full max-w-7xl mx-auto relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-16 pb-24">
				<p className="text-[#ff4d4d] text-xs uppercase font-bold tracking-[0.3em]">
					Selected work
				</p>
				<h1 className="font-serif text-5xl md:text-7xl mt-5">
					Project <em className="font-normal">archive.</em>
				</h1>
				<p className="mt-5 opacity-70 max-w-2xl leading-relaxed">
					Products and platforms built across education, operations and AI.
				</p>
				<div className="flex flex-wrap gap-2 mt-10">
					{["All", "ERP & SaaS", "AI & Tools", "Web Platforms"].map(
						(category) => (
							<button
								type="button"
								key={category}
								aria-pressed={filter === category}
								onClick={() => setFilter(category)}
								className={`rounded-full px-4 py-2 border text-xs tracking-wide ${filter === category ? "border-[#ff4d4d] text-[#ff4d4d]" : "border-black/10 dark:border-white/10"}`}
							>
								{category}
							</button>
						),
					)}
				</div>
				<div className="grid md:grid-cols-2 gap-5 mt-10">
					{projects
						.filter(
							(project) => filter === "All" || project.category === filter,
						)
						.map((project) => (
							<article
								key={project.slug}
								className="rounded-2xl p-[1px] bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5"
							>
								<div className="h-full rounded-[15px] bg-white/60 dark:bg-black/40 backdrop-blur-2xl p-7">
									<p className="text-xs text-[#ff4d4d] uppercase tracking-widest">
										{project.category} · {project.impactMetric}
									</p>
									<h2 className="font-serif text-3xl mt-4">{project.title}</h2>
									<p className="mt-4 leading-relaxed opacity-70">
										{project.description}
									</p>
									<p className="mt-5 text-xs opacity-60">
										{project.techStack.join(" · ")}
									</p>
									<a
										className="inline-block mt-7 text-sm text-[#ff4d4d]"
										href={`/projects/${encodeURIComponent(project.slug)}`}
									>
										Case study →
									</a>
								</div>
							</article>
						))}
				</div>
				<section className="mt-20">
					<p className="text-xs text-[#ff4d4d] uppercase tracking-widest">
						Beyond the day job
					</p>
					<h2 className="font-serif text-4xl mt-3">
						Lab & <em className="font-normal">experiments.</em>
					</h2>
					<div className="grid md:grid-cols-3 gap-4 mt-8">
						{SIDE_EXPERIMENTS.map((item) => (
							<article
								key={item.name}
								className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/40 dark:bg-black/30 p-6"
							>
								<h3 className="font-serif text-2xl">{item.name}</h3>
								<p className="mt-3 opacity-70 leading-relaxed">
									{item.summary}
								</p>
								<p className="mt-4 text-xs opacity-60">
									{item.stack.join(" · ")}
								</p>
							</article>
						))}
					</div>
				</section>
			</main>
		</>
	);
}
