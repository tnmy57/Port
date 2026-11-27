import { useEffect, useState } from "react";
import { FALLBACK_RESUME } from "#/data/portfolio";
import { fetchResume, type ResumeExperience } from "#/lib/api";

export function Experience() {
	const [experience, setExperience] = useState<ResumeExperience[]>(
		FALLBACK_RESUME.experience,
	);

	useEffect(() => {
		let cancelled = false;
		fetchResume().then((remote) => {
			if (!cancelled && remote?.experience && remote.experience.length > 0) {
				setExperience(remote.experience);
			}
		});
		return () => {
			cancelled = true;
		};
	}, []);

	return (
		<section
			id="experience"
			className="relative w-full py-20 px-6 sm:px-12 overflow-hidden bg-transparent"
		>
			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-12 pb-24">
				{/* Top Divider */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				{/* Section Header */}
				<div
					className="flex flex-col items-center md:items-start mb-16 md:mb-20 rise-in"
					style={{ animationDelay: "100ms" }}
				>
					<span className="text-[10px] uppercase tracking-[0.4em] text-black/60 dark:text-white/40 font-bold mb-4">
						Professional Timeline
					</span>
					<h2 className="font-serif text-[2.5rem] md:text-[4.5rem] leading-[1] tracking-tight text-black dark:text-white/95 m-0 p-0 drop-shadow-sm font-medium text-center md:text-left">
						Career{" "}
						<span
							className="italic font-normal"
							style={{ fontFamily: "var(--font-serif-italic)" }}
						>
							Journey.
						</span>
					</h2>
				</div>

				{/* Asymmetric Editorial Timeline */}
				<div className="flex flex-col gap-12 md:gap-16">
					{experience.map((item, idx) => {
						const isCurrent =
							item.current === true ||
							item.endDate?.toLowerCase() === "present" ||
							!item.endDate;
						const period = `${item.startDate} – ${item.endDate || "Present"}`;

						return (
							<article
								key={`${item.company}-${item.startDate}`}
								className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rise-in"
								style={{ animationDelay: `${150 + idx * 120}ms` }}
							>
								{/* Left Meta Column */}
								<div className="lg:col-span-4 flex flex-col lg:sticky lg:top-24">
									<div className="flex items-center gap-4 mb-5">
										<span className="font-mono text-[11px] text-black/45 dark:text-white/30 tracking-widest">
											{`0${idx + 1}`}
										</span>
										<div className="h-[1px] flex-1 bg-black/[0.08] dark:bg-white/[0.06]" />
										{isCurrent && (
											<span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff4d4d]/30 bg-[#ff4d4d]/10 text-[9px] uppercase tracking-[0.25em] font-bold text-[#ff4d4d]">
												<span className="relative flex h-1.5 w-1.5">
													<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-50" />
													<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
												</span>
												Present
											</span>
										)}
									</div>

									<h3 className="font-serif text-2xl md:text-3xl leading-[1.15] text-black dark:text-white/95 font-medium m-0">
										{item.company}
									</h3>

									<div className="mt-3 flex flex-col gap-1.5">
										<span className="font-mono text-xs tracking-wider text-[#ff4d4d] font-medium">
											{period}
										</span>
										{item.location && (
											<span className="text-[11px] uppercase tracking-[0.22em] text-black/55 dark:text-white/40 font-semibold">
												{item.location}
											</span>
										)}
									</div>
								</div>

								{/* Right Signature Glass Card */}
								<div className="lg:col-span-8">
									<div className="relative rounded-2xl p-[1px] group overflow-hidden">
										<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
										<div className="relative rounded-[15px] bg-white/65 dark:bg-black/40 backdrop-blur-2xl p-6 md:p-9 flex flex-col gap-6">
											<div className="flex flex-col gap-2 pb-5 border-b border-black/[0.07] dark:border-white/[0.06]">
												<span className="text-[9px] uppercase tracking-[0.3em] font-bold text-black/50 dark:text-white/35">
													Role
												</span>
												<h4 className="font-serif text-xl md:text-2xl text-black dark:text-white/90 font-medium m-0">
													{item.role}
												</h4>
												<p className="text-sm text-black/75 dark:text-white/60 leading-[1.8] tracking-wide mt-2">
													{item.description}
												</p>
											</div>

											{item.highlights.length > 0 && (
												<ul className="m-0 p-0 list-none flex flex-col gap-4">
													{item.highlights.map((bullet) => (
														<li
															key={bullet}
															className="flex items-start gap-3.5 text-[13.5px] md:text-sm text-black/80 dark:text-white/65 leading-[1.8] tracking-wide"
														>
															<span
																aria-hidden="true"
																className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#ff4d4d]/75 shrink-0"
															/>
															<span>{bullet}</span>
														</li>
													))}
												</ul>
											)}
										</div>
									</div>
								</div>
							</article>
						);
					})}
				</div>

				{/* Bottom Divider */}
				<div className="w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04] mt-20 hidden md:block" />
			</main>
		</section>
	);
}
