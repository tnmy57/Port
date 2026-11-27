import { IMPACT_METRICS } from "#/data/portfolio";

export function MetricsStrip() {
	return (
		<section
			aria-label="Production impact metrics"
			className="relative w-full py-10 px-6 sm:px-12 overflow-hidden bg-transparent"
		>
			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 py-12">
				{/* Top Divider */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				<div className="flex items-center justify-between gap-4 mb-8 rise-in">
					<div className="flex items-center gap-3">
						<span className="relative flex h-1.5 w-1.5">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40" />
							<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
						</span>
						<span className="text-[10px] uppercase tracking-[0.4em] text-black/60 dark:text-white/40 font-bold">
							Verified Production Scale
						</span>
					</div>
					<span className="hidden sm:inline-block text-[10px] font-mono tracking-widest text-black/40 dark:text-white/25 uppercase">
						Live Dashboards & Systems
					</span>
				</div>

				{/* 6-Cell Architectural Hairline Grid */}
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-black/[0.08] dark:border-white/[0.06] rounded-2xl overflow-hidden bg-white/55 dark:bg-black/35 backdrop-blur-2xl">
					{IMPACT_METRICS.map((metric, idx) => (
						<div
							key={metric.label}
							className="group relative p-5 md:p-6 flex flex-col justify-between border-b border-r border-black/[0.07] dark:border-white/[0.05] hover:bg-white/80 dark:hover:bg-white/[0.04] transition-colors duration-300 rise-in"
							style={{ animationDelay: `${idx * 60}ms` }}
						>
							<span className="font-mono text-[9px] text-black/35 dark:text-white/20 mb-3">
								{`0${idx + 1}`}
							</span>
							<div>
								<div className="font-serif text-3xl md:text-[2.1rem] leading-none tracking-tight font-medium text-black dark:text-white/95 group-hover:text-[#ff4d4d] transition-colors duration-300">
									{metric.value}
								</div>
								<div className="mt-3 text-[9px] uppercase tracking-[0.26em] font-bold text-[#ff4d4d]">
									{metric.label}
								</div>
								<p className="mt-2 text-[11px] leading-[1.55] text-black/60 dark:text-white/45 font-normal">
									{metric.detail}
								</p>
							</div>
						</div>
					))}
				</div>

				{/* Bottom Divider */}
				<div className="absolute bottom-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />
			</main>
		</section>
	);
}
