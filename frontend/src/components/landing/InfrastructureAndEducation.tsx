import { GraduationCap, Server } from "lucide-react";
import { FALLBACK_RESUME, INFRASTRUCTURE_HIGHLIGHTS } from "#/data/portfolio";

export function InfrastructureAndEducation() {
	return (
		<section
			id="architecture"
			className="relative w-full py-20 px-6 sm:px-12 overflow-hidden bg-transparent"
		>
			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-12 pb-24">
				{/* Top Divider */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				{/* Header */}
				<div
					className="flex flex-col items-center md:items-start mb-16 rise-in"
					style={{ animationDelay: "100ms" }}
				>
					<span className="text-[10px] uppercase tracking-[0.4em] text-black/60 dark:text-white/40 font-bold mb-4">
						Operations & Academic Roots
					</span>
					<h2 className="font-serif text-[2.5rem] md:text-[4.5rem] leading-[1] tracking-tight text-black dark:text-white/95 m-0 p-0 drop-shadow-sm font-medium text-center md:text-left">
						Systems &{" "}
						<span
							className="italic font-normal"
							style={{ fontFamily: "var(--font-serif-italic)" }}
						>
							Foundation.
						</span>
					</h2>
				</div>

				{/* Two-Column Glass Bento */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
					{/* Left Column: Infrastructure & Process */}
					<div
						className="lg:col-span-7 relative rounded-2xl p-[1px] group overflow-hidden rise-in"
						style={{ animationDelay: "150ms" }}
					>
						<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5 opacity-55 group-hover:opacity-100 transition-opacity duration-500" />
						<div className="relative h-full rounded-[15px] bg-white/65 dark:bg-black/40 backdrop-blur-2xl p-6 md:p-10 flex flex-col justify-between gap-8">
							<div>
								<div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-black/[0.08] dark:border-white/[0.06]">
									<div className="flex items-center gap-3">
										<span className="relative flex h-1.5 w-1.5">
											<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40" />
											<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
										</span>
										<span className="text-[10px] uppercase tracking-[0.3em] font-bold text-black/75 dark:text-white/55">
											Infrastructure & Process
										</span>
									</div>
									<Server
										size={16}
										strokeWidth={1.5}
										className="text-black/45 dark:text-white/35"
									/>
								</div>

								<div className="flex flex-col gap-7">
									{INFRASTRUCTURE_HIGHLIGHTS.map((item, idx) => (
										<div
											key={item.title}
											className={
												idx > 0
													? "pt-6 border-t border-black/[0.06] dark:border-white/[0.05]"
													: ""
											}
										>
											<div className="flex flex-wrap items-center justify-between gap-2 mb-2">
												<h3 className="font-serif text-xl md:text-2xl text-black dark:text-white/95 font-medium m-0">
													{item.title}
												</h3>
												<span className="px-3 py-1 rounded-full border border-[#ff4d4d]/25 bg-[#ff4d4d]/[0.08] text-[9px] uppercase tracking-[0.25em] font-bold text-[#ff4d4d]">
													{item.tag}
												</span>
											</div>
											<p className="text-[13.5px] md:text-sm text-black/75 dark:text-white/60 leading-[1.8] tracking-wide m-0">
												{item.detail}
											</p>
										</div>
									))}
								</div>
							</div>

							<div className="pt-5 border-t border-black/[0.08] dark:border-white/[0.06] flex flex-wrap items-center gap-2 text-[10px] font-mono text-black/55 dark:text-white/40">
								<span>SSH Hardening</span>
								<span>&bull;</span>
								<span>Automated DB Backups</span>
								<span>&bull;</span>
								<span>Azure Boards</span>
								<span>&bull;</span>
								<span>PRDs & Tech Docs</span>
							</div>
						</div>
					</div>

					{/* Right Column: Education */}
					<div
						className="lg:col-span-5 relative rounded-2xl p-[1px] group overflow-hidden rise-in"
						style={{ animationDelay: "250ms" }}
					>
						<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5 opacity-45 group-hover:opacity-100 transition-opacity duration-500" />
						<div className="relative h-full rounded-[15px] bg-white/65 dark:bg-black/40 backdrop-blur-2xl p-6 md:p-10 flex flex-col justify-between gap-8">
							<div>
								<div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-black/[0.08] dark:border-white/[0.06]">
									<span className="text-[10px] uppercase tracking-[0.3em] font-bold text-black/75 dark:text-white/55">
										Academic Background
									</span>
									<GraduationCap
										size={16}
										strokeWidth={1.5}
										className="text-black/45 dark:text-white/35"
									/>
								</div>

								<div className="flex flex-col gap-7">
									{FALLBACK_RESUME.education.map((edu, idx) => (
										<div
											key={edu.institution}
											className={
												idx > 0
													? "pt-6 border-t border-black/[0.06] dark:border-white/[0.05]"
													: ""
											}
										>
											<span className="font-mono text-[11px] tracking-wider text-[#ff4d4d] font-medium block mb-2">
												{edu.startDate} – {edu.endDate}
											</span>
											<h3 className="font-serif text-xl md:text-2xl text-black dark:text-white/95 font-medium m-0 leading-[1.2]">
												{edu.degree} in {edu.field}
											</h3>
											<p className="mt-2 text-xs md:text-sm text-black/65 dark:text-white/50 tracking-wide">
												{edu.institution}
											</p>
										</div>
									))}
								</div>
							</div>

							<div className="rounded-xl border border-black/[0.08] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.03] p-5">
								<span className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#ff4d4d] block mb-2">
									Engineering Ethos
								</span>
								<p className="text-xs md:text-[13px] text-black/75 dark:text-white/55 leading-[1.75] m-0">
									Mechanical engineering instilled a first-principles approach
									to constraints, tolerances, and reliability — the same
									discipline I apply to database schemas, API boundaries, and
									60+ production containers.
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Bottom Divider */}
				<div className="w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04] mt-20 hidden md:block" />
			</main>
		</section>
	);
}
