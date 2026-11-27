import { Sparkles } from "lucide-react";
import { useState } from "react";
import { SKILL_CATEGORIES } from "#/data/portfolio";

const MARQUEE_BACK_ITEMS = [
	"End-to-End",
	"Production-Ready",
	"Self-Hosted",
	"AI-Driven",
];

const MARQUEE_FRONT_ITEMS = [
	"Resilient",
	"Modular",
	"Zero-Downtime",
	"High-Impact",
];

const MARQUEE_COPIES = ["c1", "c2", "c3", "c4"];

export function Skillset() {
	const [activeCategory, setActiveCategory] = useState<string>("all");

	const visibleCategories =
		activeCategory === "all"
			? SKILL_CATEGORIES
			: SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

	return (
		<section
			id="skills"
			className="relative w-full py-24 px-6 sm:px-12 overflow-hidden bg-transparent"
		>
			<style>{`
				@keyframes marqueeLeft {
					0% { transform: translateX(0%); }
					100% { transform: translateX(-50%); }
				}
				@keyframes marqueeRight {
					0% { transform: translateX(-50%); }
					100% { transform: translateX(0%); }
				}
				.animate-marquee-left {
					animation: marqueeLeft 40s linear infinite;
					display: flex;
					width: max-content;
				}
				.animate-marquee-right {
					animation: marqueeRight 40s linear infinite;
					display: flex;
					width: max-content;
				}
				.marquee-band:hover .animate-marquee-left,
				.marquee-band:hover .animate-marquee-right {
					animation-play-state: paused;
				}
			`}</style>

			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-12 pb-24">
				{/* Top Divider */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				{/* Header Content */}
				<div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 rise-in">
					<div className="flex flex-col items-center md:items-start">
						<span className="text-[10px] uppercase tracking-[0.4em] text-black/60 dark:text-white/40 font-bold mb-4">
							Core Competencies
						</span>
						<h2 className="font-serif text-[2.5rem] md:text-[4.5rem] leading-[1] tracking-tight text-black dark:text-white/95 m-0 p-0 drop-shadow-sm font-medium text-center md:text-left">
							The Magic{" "}
							<span
								className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#ff8a65]"
								style={{ fontFamily: "var(--font-serif-italic)" }}
							>
								Behind.
							</span>
						</h2>
					</div>

					{/* Subtle Currently Learning Pill */}
					<div className="inline-flex items-center gap-2.5 self-center md:self-auto px-4 py-2 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] backdrop-blur-xl">
						<span className="relative flex h-1.5 w-1.5">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40" />
							<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
						</span>
						<span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/70 dark:text-white/60">
							Currently Learning: Python
						</span>
					</div>
				</div>

				{/* Bento Container for Categorized Skills */}
				<div
					className="relative rounded-2xl p-[1px] group cursor-default overflow-hidden mb-28 rise-in"
					style={{ animationDelay: "200ms" }}
				>
					<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5 opacity-40 group-hover:opacity-100 transition-opacity duration-700" />
					<div className="relative rounded-[15px] bg-white/60 dark:bg-black/40 backdrop-blur-2xl p-6 md:p-12">
						{/* Top Bar + Interactive Category Filter Pills */}
						<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-6 border-b border-black/[0.08] dark:border-white/[0.06]">
							<div className="flex items-center gap-3">
								<span className="relative flex h-1.5 w-1.5">
									<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40" />
									<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
								</span>
								<span className="text-[9px] uppercase tracking-[0.3em] text-black/75 dark:text-white/45 font-bold">
									Tech Stack & Disciplines
								</span>
							</div>

							<div
								className="flex flex-wrap items-center gap-2"
								role="tablist"
								aria-label="Filter skills by category"
							>
								<button
									type="button"
									role="tab"
									aria-selected={activeCategory === "all"}
									onClick={() => setActiveCategory("all")}
									className={`px-3.5 py-1.5 rounded-full text-[9px] uppercase tracking-[0.22em] font-bold transition-all cursor-pointer border ${
										activeCategory === "all"
											? "border-[#ff4d4d] bg-[#ff4d4d] text-white"
											: "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] text-black/65 dark:text-white/50 hover:border-[#ff4d4d]/40"
									}`}
								>
									All
								</button>
								{SKILL_CATEGORIES.map((category) => {
									const isActive = activeCategory === category.id;
									return (
										<button
											key={category.id}
											type="button"
											role="tab"
											aria-selected={isActive}
											onClick={() => setActiveCategory(category.id)}
											className={`px-3.5 py-1.5 rounded-full text-[9px] uppercase tracking-[0.22em] font-bold transition-all cursor-pointer border ${
												isActive
													? "border-[#ff4d4d] bg-[#ff4d4d] text-white"
													: "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] text-black/65 dark:text-white/50 hover:border-[#ff4d4d]/40"
											}`}
										>
											{category.label}
										</button>
									);
								})}
							</div>
						</div>

						{/* Grouped Skill Rows */}
						<div className="flex flex-col gap-8 relative z-10">
							{visibleCategories.map((category, idx) => (
								<div
									key={category.id}
									className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start ${
										idx > 0
											? "pt-7 border-t border-black/[0.06] dark:border-white/[0.05]"
											: ""
									}`}
								>
									<div className="md:col-span-3 flex items-center gap-3 pt-1.5">
										<span className="font-mono text-[10px] text-black/40 dark:text-white/25">
											{`0${SKILL_CATEGORIES.findIndex((c) => c.id === category.id) + 1}`}
										</span>
										<span className="text-[10px] uppercase tracking-[0.3em] font-bold text-black/75 dark:text-white/60">
											{category.label}
										</span>
									</div>

									<div className="md:col-span-9 flex flex-wrap gap-2.5 md:gap-3">
										{category.items.map((tech) => {
											const isLearning = tech.name
												.toLowerCase()
												.startsWith("learning:");
											return (
												<div
													key={tech.name}
													className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border backdrop-blur-sm hover:-translate-y-0.5 transition-all shadow-sm ${
														isLearning
															? "border-[#ff4d4d]/40 bg-[#ff4d4d]/[0.08] dark:bg-[#ff4d4d]/15"
															: "border-black/10 dark:border-white/10 bg-white/55 dark:bg-black/50 hover:border-[#ff4d4d]/40"
													}`}
												>
													<div
														className="w-2 h-2 rounded-full shrink-0"
														style={{
															backgroundColor:
																tech.color === "#000000"
																	? "currentColor"
																	: tech.color,
															boxShadow:
																tech.color !== "#000000"
																	? `0 0 8px ${tech.color}40`
																	: "none",
															opacity: tech.color === "#000000" ? 0.75 : 1,
														}}
													/>
													<span className="text-xs md:text-[13px] font-medium text-black/80 dark:text-white/80 tracking-wide leading-none">
														{tech.name}
													</span>
												</div>
											);
										})}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Angled Criss-Cross Marquee Bands */}
				<div
					className="marquee-band relative w-full h-[280px] overflow-hidden flex flex-col justify-center rounded-3xl opacity-90 rise-in"
					style={{ animationDelay: "400ms" }}
				>
					{/* Background Banner */}
					<div className="absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-2 bg-[#ff4d4d]/10 dark:bg-[#ff4d4d]/15 border-y border-black/[0.08] dark:border-white/[0.04] backdrop-blur-md flex whitespace-nowrap overflow-hidden z-0">
						<div className="animate-marquee-left flex items-center py-4">
							{MARQUEE_COPIES.map((copyKey) => (
								<div key={copyKey} className="flex items-center">
									{MARQUEE_BACK_ITEMS.map((phrase) => (
										<div
											key={`${copyKey}-${phrase}`}
											className="flex items-center"
										>
											<span className="text-[11px] md:text-[13px] font-bold tracking-[0.4em] text-black/55 dark:text-white/45 uppercase mx-8">
												{phrase}
											</span>
											<Sparkles size={14} className="text-[#ff4d4d]/60" />
										</div>
									))}
								</div>
							))}
						</div>
					</div>

					{/* Foreground Coral Banner */}
					<div className="absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-1 bg-[#ff4d4d] border-y border-black/[0.08] dark:border-white/[0.04] shadow-lg flex whitespace-nowrap overflow-hidden z-10">
						<div className="animate-marquee-right flex items-center py-4">
							{MARQUEE_COPIES.map((copyKey) => (
								<div key={copyKey} className="flex items-center">
									{MARQUEE_FRONT_ITEMS.map((phrase) => (
										<div
											key={`${copyKey}-${phrase}`}
											className="flex items-center"
										>
											<span className="text-[11px] md:text-[13px] font-bold tracking-[0.4em] text-white/95 uppercase mx-8">
												{phrase}
											</span>
											<Sparkles size={14} className="text-white/80" />
										</div>
									))}
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Bottom Divider */}
				<div className="w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04] mt-24 mb-6 hidden md:block" />
			</main>
		</section>
	);
}
