import { ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FALLBACK_PROJECTS, mergeProjectMetadata } from "#/data/portfolio";
import {
	fetchProjects,
	type ProjectCategory,
	type ProjectItem,
} from "#/lib/api";

type FilterOption =
	| "All"
	| Extract<ProjectCategory, "ERP & SaaS" | "AI & Tools">;

const FILTER_OPTIONS: FilterOption[] = ["All", "ERP & SaaS", "AI & Tools"];

const FEATURED_SLUGS = new Set([
	"campus-sync",
	"school-erp",
	"university-ai-chatbot",
	"certificate-hero",
	"deckvault",
	"bluprint",
]);

function selectFeaturedProjects(items: ProjectItem[]): ProjectItem[] {
	const merged = mergeProjectMetadata(items);
	const featured = merged.filter(
		(proj) => proj.featured === true || FEATURED_SLUGS.has(proj.slug),
	);
	const list = featured.length > 0 ? featured : merged;
	return list.slice(0, 6);
}

export function Projects() {
	const [projects, setProjects] = useState<ProjectItem[]>(() =>
		selectFeaturedProjects(FALLBACK_PROJECTS),
	);
	const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

	useEffect(() => {
		let cancelled = false;
		fetchProjects().then((remote) => {
			if (!cancelled && remote && remote.length > 0) {
				setProjects(selectFeaturedProjects(remote));
			}
		});
		return () => {
			cancelled = true;
		};
	}, []);

	const visibleProjects = useMemo(() => {
		if (activeFilter === "All") return projects;
		return projects.filter((proj) => proj.category === activeFilter);
	}, [projects, activeFilter]);

	return (
		<section
			id="work"
			className="relative w-full py-20 px-6 sm:px-12 overflow-hidden bg-transparent"
		>
			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-12 pb-24">
				{/* Top Divider */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				{/* Header & Filter Pills */}
				<div
					className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 rise-in"
					style={{ animationDelay: "100ms" }}
				>
					<div className="flex flex-col items-center md:items-start">
						<span className="text-[10px] uppercase tracking-[0.4em] text-black/60 dark:text-white/40 font-bold mb-4">
							Selected Works
						</span>
						<h2 className="font-serif text-[2.5rem] md:text-[4.5rem] leading-[1] tracking-tight text-black dark:text-white/95 m-0 p-0 drop-shadow-sm font-medium text-center md:text-left">
							Production{" "}
							<span
								className="italic font-normal"
								style={{ fontFamily: "var(--font-serif-italic)" }}
							>
								Showcase.
							</span>
						</h2>
					</div>

					{/* Minimal Glass Category Filter Pills */}
					<div
						className="flex flex-wrap items-center justify-center md:justify-end gap-2.5"
						role="tablist"
						aria-label="Filter featured projects by category"
					>
						{FILTER_OPTIONS.map((category) => {
							const isActive = activeFilter === category;
							return (
								<button
									key={category}
									type="button"
									role="tab"
									aria-selected={isActive}
									onClick={() => setActiveFilter(category)}
									className={`px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 cursor-pointer border backdrop-blur-md ${
										isActive
											? "border-[#ff4d4d]/60 bg-[#ff4d4d] text-white shadow-sm"
											: "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] text-black/65 dark:text-white/50 hover:border-[#ff4d4d]/40 hover:text-black dark:hover:text-white"
									}`}
								>
									{category}
								</button>
							);
						})}
					</div>
				</div>

				{/* Featured Projects Stack */}
				<div className="flex flex-col gap-16 md:gap-24">
					{visibleProjects.map((proj, i) => (
						<article
							key={proj.slug}
							className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch rise-in"
							style={{ animationDelay: `${Math.min(i * 100, 400)}ms` }}
						>
							{/* Project Info Block */}
							<div className="lg:col-span-5 flex flex-col justify-center">
								<div className="flex items-center gap-4 mb-6">
									<span className="text-[10px] text-black/45 dark:text-white/25 font-mono tracking-wider">
										{`PROJECT 0${i + 1}`}
									</span>
									<div className="h-[1px] flex-1 bg-black/[0.08] dark:bg-white/[0.04]" />
									{proj.category && (
										<span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#ff4d4d]">
											{proj.category}
										</span>
									)}
								</div>

								<h3 className="font-serif text-[2rem] md:text-[2.7rem] leading-[1.1] text-black dark:text-white/95 mb-5 transition-colors duration-300">
									{proj.title}
								</h3>

								{proj.impactMetric && (
									<div className="inline-flex items-center gap-2.5 mb-5 text-[11px] font-mono tracking-wide text-black/75 dark:text-white/65">
										<span className="h-1.5 w-1.5 rounded-full bg-[#ff4d4d]" />
										<span>{proj.impactMetric}</span>
									</div>
								)}

								<p className="text-[14px] md:text-[15px] text-black/75 dark:text-white/60 leading-[1.8] font-normal tracking-wide max-w-md mb-8">
									{proj.description}
								</p>

								<div className="flex flex-wrap gap-2 mb-9">
									{proj.techStack.map((tech) => (
										<span
											key={tech}
											className="px-3 py-1.5 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] text-[10px] uppercase tracking-widest font-semibold text-black/70 dark:text-white/55 hover:border-[#ff4d4d]/50 transition-colors cursor-default"
										>
											{tech}
										</span>
									))}
								</div>

								<div className="flex flex-wrap items-center gap-6 mt-auto">
									<a
										href={`/projects/${proj.slug}`}
										className="group relative flex items-center gap-2.5 outline-none"
									>
										<div className="relative w-8 h-8 flex items-center justify-center">
											<div className="absolute inset-0 rounded-full border border-[#ff4d4d]/40 dark:border-[#ff4d4d]/35 group-hover:scale-110 group-hover:border-[#ff4d4d] transition-all duration-500" />
											<ArrowUpRight
												size={13}
												strokeWidth={1.75}
												className="text-[#ff4d4d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
											/>
										</div>
										<span className="text-[10px] uppercase tracking-[0.22em] text-black/80 dark:text-white/75 font-bold group-hover:text-[#ff4d4d] transition-colors">
											Case Study
										</span>
									</a>

									{proj.liveUrl && (
										<a
											href={proj.liveUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="group relative flex items-center gap-2 outline-none"
										>
											<div className="relative w-8 h-8 flex items-center justify-center">
												<div className="absolute inset-0 rounded-full border border-black/20 dark:border-white/15 group-hover:scale-110 group-hover:border-[#ff4d4d]/50 transition-all duration-500" />
												<ExternalLink
													size={12}
													strokeWidth={1.5}
													className="text-black/70 dark:text-white/50 group-hover:text-[#ff4d4d] transition-colors"
												/>
											</div>
											<span className="text-[10px] uppercase tracking-[0.2em] text-black/60 dark:text-white/40 font-bold group-hover:text-black dark:group-hover:text-white transition-colors">
												Launch
											</span>
										</a>
									)}

									{proj.githubUrl && (
										<a
											href={proj.githubUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="group relative flex items-center gap-2 outline-none"
										>
											<div className="relative w-8 h-8 flex items-center justify-center">
												<div className="absolute inset-0 rounded-full border border-black/20 dark:border-white/15 group-hover:scale-110 transition-all duration-500" />
												<Github
													size={12}
													strokeWidth={1.5}
													className="text-black/70 dark:text-white/50 group-hover:text-black dark:group-hover:text-white transition-colors"
												/>
											</div>
											<span className="text-[10px] uppercase tracking-[0.2em] text-black/60 dark:text-white/40 font-bold group-hover:text-black dark:group-hover:text-white transition-colors">
												Code
											</span>
										</a>
									)}
								</div>
							</div>

							{/* Project Visual / Architectural Metric & Stack Preview Card */}
							<div className="lg:col-span-7">
								<a
									href={`/projects/${proj.slug}`}
									className="block relative h-full min-h-[380px] rounded-2xl p-[1px] group overflow-hidden no-underline"
								>
									{/* Subtle animated gradient border matching Hero Focus card */}
									<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5 opacity-45 group-hover:opacity-100 transition-opacity duration-700" />
									<div className="relative h-full w-full rounded-[15px] bg-white/60 dark:bg-black/40 backdrop-blur-2xl p-6 md:p-9 flex flex-col justify-between overflow-hidden">
										{/* Background ambient glow inside card */}
										<div className="absolute inset-0 bg-gradient-to-tr from-[#ff4d4d]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

										{proj.thumbnailUrl ? (
											<div className="relative z-10 w-full my-auto rounded-xl overflow-hidden shadow-xl group-hover:-translate-y-1.5 group-hover:scale-[1.01] transition-all duration-700 border border-black/10 dark:border-white/10">
												<img
													src={proj.thumbnailUrl}
													alt={proj.title}
													className="w-full h-auto object-cover"
												/>
											</div>
										) : (
											<div className="relative z-10 w-full h-full min-h-[310px] rounded-xl bg-black/[0.025] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.06] p-6 md:p-8 flex flex-col justify-between overflow-hidden group-hover:-translate-y-1 transition-transform duration-700">
												{/* Subtle architectural grid lines */}
												<div
													aria-hidden="true"
													className="absolute inset-0 pointer-events-none opacity-[0.35] dark:opacity-[0.18]"
													style={{
														backgroundImage:
															"linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
														backgroundSize: "28px 28px",
													}}
												/>

												{/* Top bar: Category & Year */}
												<div className="relative z-10 flex items-center justify-between gap-4">
													<span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-black/50 text-[9px] uppercase tracking-[0.28em] font-bold text-black/70 dark:text-white/65">
														<span className="relative flex h-1.5 w-1.5">
															<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40" />
															<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
														</span>
														{proj.category ?? "Production System"}
													</span>
													{proj.year && (
														<span className="text-[10px] font-mono tracking-widest text-black/45 dark:text-white/35">
															{proj.year}
														</span>
													)}
												</div>

												{/* Centerpiece: Impact Metric & Title */}
												<div className="relative z-10 my-8">
													<span className="text-[9px] uppercase tracking-[0.35em] font-bold text-[#ff4d4d] block mb-3">
														Production Impact
													</span>
													<p className="font-serif text-2xl md:text-3xl leading-[1.2] text-black dark:text-white/95 font-medium m-0">
														{proj.impactMetric ?? proj.title}
													</p>
													{proj.highlights?.[0] && (
														<p className="mt-4 text-xs md:text-[13px] text-black/65 dark:text-white/50 leading-[1.7] max-w-lg line-clamp-2">
															{proj.highlights[0]}
														</p>
													)}
												</div>

												{/* Bottom architectural stack & read link */}
												<div className="relative z-10 pt-4 border-t border-black/[0.08] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
													<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-black/55 dark:text-white/40">
														{proj.techStack.slice(0, 4).map((tech) => (
															<span key={tech}>{tech}</span>
														))}
													</div>
													<span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] font-bold text-black/65 dark:text-white/55 group-hover:text-[#ff4d4d] transition-colors">
														Read Case Study
														<ArrowRight
															size={12}
															className="transition-transform duration-300 group-hover:translate-x-1"
														/>
													</span>
												</div>
											</div>
										)}
									</div>
								</a>
							</div>
						</article>
					))}
				</div>

				{/* Bottom Archive CTA */}
				<div className="w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04] mt-20 mb-10" />
				<div className="flex flex-col sm:flex-row items-center justify-between gap-6">
					<p className="text-xs md:text-sm text-black/60 dark:text-white/45 tracking-wide">
						Exploring 6 featured systems — 11 shipped products & lab experiments
						in the archive.
					</p>
					<a
						href="/projects"
						className="group inline-flex items-center gap-3 px-6 py-3 rounded-full border border-black/15 dark:border-white/15 bg-white/65 dark:bg-white/[0.04] backdrop-blur-xl text-[10px] uppercase tracking-[0.28em] font-bold text-black dark:text-white hover:border-[#ff4d4d]/60 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5 no-underline"
					>
						<span>View Full Archive</span>
						<ArrowRight
							size={13}
							className="transition-transform duration-300 group-hover:translate-x-1"
						/>
					</a>
				</div>
			</main>
		</section>
	);
}
