import { Link } from "@tanstack/react-router";
import {
	ArrowUpRight,
	Github,
	Linkedin,
	Mail,
	Moon,
	Phone,
	Sun,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PORTFOLIO_PROFILE } from "#/data/portfolio";
import { useTheme } from "#/lib/theme";

const MANIFESTO_WORDS = [
	{ id: "w-0", text: "I" },
	{ id: "w-1", text: "connect" },
	{ id: "w-2", text: "the" },
	{ id: "w-3", text: "dots" },
	{ id: "w-4", text: "most" },
	{ id: "w-5", text: "people" },
	{ id: "w-6", text: "don't" },
	{ id: "w-7", text: "even" },
	{ id: "w-8", text: "see." },
];

function formatIstTime() {
	return new Intl.DateTimeFormat("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: true,
		timeZone: "Asia/Kolkata",
	}).format(new Date());
}

export function Hero() {
	const { resolvedTheme, mounted, toggleTheme } = useTheme();
	const [istTime, setIstTime] = useState<string>("");

	useEffect(() => {
		setIstTime(formatIstTime());
		const interval = window.setInterval(() => {
			setIstTime(formatIstTime());
		}, 30_000);
		return () => window.clearInterval(interval);
	}, []);

	const phoneHref = `tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`;

	return (
		<section
			id="home"
			className="relative w-full min-h-[90vh] flex flex-col justify-center pt-4 pb-20 px-6 sm:px-12 overflow-hidden"
		>
			{/* Background Grid Pattern (Dots UI) */}
			<div
				aria-hidden="true"
				className="absolute inset-0 z-0 pointer-events-none opacity-[0.12] dark:opacity-[0.08]"
				style={{
					backgroundImage:
						"radial-gradient(circle at center, rgba(0,0,0,0.5) 1px, transparent 1px)",
					backgroundSize: "32px 32px",
				}}
			/>

			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 mt-12 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pb-12">
				{/* The Ethereal Grid (Top Rule) */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				{/* Top ethereal greeting */}
				<div
					className="flex items-center justify-between gap-5 pt-8 mb-8 md:mb-10 rise-in"
					style={{ animationDelay: "50ms" }}
				>
					<div className="flex items-center gap-5">
						<span className="text-[9px] md:text-[11px] tracking-[0.5em] uppercase text-black/70 dark:text-white/40 font-normal whitespace-nowrap pl-1">
							Hello, I am
						</span>
						<div className="h-[1px] w-16 md:w-24 bg-gradient-to-r from-black/25 to-transparent dark:from-white/10 dark:to-transparent" />
					</div>

					{/* Atmospheric Status Line + Theme Toggle */}
					<div
						className="flex flex-col items-end gap-6 z-20 rise-in"
						style={{ animationDelay: "400ms" }}
					>
						<div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-black/65 dark:text-white/30 font-semibold selection:bg-transparent">
							<span className="hidden sm:inline-block">
								{PORTFOLIO_PROFILE.locationShort}
							</span>
							<span className="hidden sm:inline-block w-[3px] h-[3px] bg-[#ff4d4d]/40 rounded-full" />
							<span className="hidden sm:inline-block font-mono tracking-[0.2em] min-w-[78px] text-right">
								{istTime ? `${istTime} IST` : "--:-- IST"}
							</span>
							<button
								type="button"
								className="group relative flex items-center gap-2 outline-none cursor-pointer"
								aria-label={
									mounted && resolvedTheme === "dark"
										? "Switch to light theme"
										: "Switch to dark theme"
								}
								onClick={toggleTheme}
							>
								<span className="text-[9px] uppercase tracking-[0.2em] text-black/50 dark:text-white/25 font-medium hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									theme
								</span>
								<div className="relative w-6 h-6 flex items-center justify-center">
									<div className="absolute inset-0 rounded-full border border-black/20 dark:border-white/15 group-hover:scale-110 group-hover:border-[#ff4d4d]/30 transition-all duration-500" />
									{mounted && resolvedTheme === "dark" ? (
										<Moon
											size={11}
											strokeWidth={1.5}
											className="text-white/60 group-hover:text-[#ff4d4d] transition-colors"
										/>
									) : (
										<Sun
											size={11}
											strokeWidth={1.5}
											className="text-black/70 group-hover:text-[#ff4d4d] transition-colors"
										/>
									)}
								</div>
							</button>
						</div>
					</div>
				</div>

				{/* The Ethereal Grid (Middle Divider) */}
				<div className="w-full h-[1px] bg-black/[0.10] dark:bg-white/[0.04] mb-12 hidden md:block" />

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
					{/* Left Column: Name & Manifesto */}
					<div
						className="lg:col-span-7 flex flex-col rise-in"
						style={{ animationDelay: "150ms" }}
					>
						<h1 className="font-serif text-[3.2rem] md:text-[5rem] lg:text-[4.5rem] leading-[1] tracking-tight text-black dark:text-white/95 m-0 p-0 drop-shadow-sm font-medium mb-6">
							{PORTFOLIO_PROFILE.name}.
						</h1>

						<div className="flex flex-col gap-5 max-w-[580px]">
							<h2 className="text-xl md:text-3xl font-serif text-black dark:text-white/85 font-normal">
								<span
									style={{ fontFamily: "var(--font-serif-italic)" }}
									className="italic text-[#ff4d4d]"
								>
									Full-Stack
								</span>{" "}
								Engineer.
							</h2>

							<p className="text-sm md:text-base text-black/75 dark:text-white/60 leading-[1.8] tracking-wide font-normal max-w-lg">
								{PORTFOLIO_PROFILE.tagline}
							</p>

							<div className="mt-4 md:mt-6">
								<div className="w-24 h-[1px] bg-black/20 dark:bg-white/10 mb-7" />

								<p className="flex flex-wrap items-center gap-x-[0.45em] gap-y-2 text-base md:text-lg text-black/85 dark:text-white/55 font-normal tracking-wide max-w-md leading-relaxed">
									{MANIFESTO_WORDS.map((item, i) => (
										<span
											key={item.id}
											className="flex items-center gap-[0.45em]"
										>
											<span
												className="rise-in inline-block"
												style={{ animationDelay: `${400 + i * 80}ms` }}
											>
												{item.text === "dots" ? (
													<span className="text-[#ff4d4d] font-medium">
														{item.text}
													</span>
												) : item.text === "connect" ? (
													<span
														className="italic"
														style={{ fontFamily: "var(--font-serif-italic)" }}
													>
														{item.text}
													</span>
												) : (
													item.text
												)}
											</span>
											{i < MANIFESTO_WORDS.length - 1 && (
												<span
													className="inline-block w-[3px] h-[3px] rounded-full bg-[#ff4d4d] rise-in"
													style={{
														animationDelay: `${440 + i * 80}ms`,
														opacity: i % 2 === 0 ? 0.6 : 0.35,
													}}
												/>
											)}
										</span>
									))}
								</p>

								<span
									className="text-black/55 dark:text-white/30 text-[10px] tracking-[0.3em] uppercase mt-6 block font-semibold rise-in"
									style={{ animationDelay: "1200ms" }}
								>
									Architecture &bull; Products &bull; Production Linux
								</span>
							</div>
							<div className="w-12 h-[1px] bg-black/20 dark:bg-white/10 my-1" />
						</div>
					</div>

					{/* Right Column: Glass Card & Core Pillars */}
					<div
						className="lg:col-span-5 flex flex-col gap-12 lg:border-l lg:border-black/[0.12] lg:dark:border-white/[0.04] lg:pl-12 lg:py-2 rise-in"
						style={{ animationDelay: "250ms" }}
					>
						{/* Current Focus Glass Card */}
						<div className="relative rounded-2xl p-[1px] group hover:-translate-y-1 transition-transform duration-500 cursor-default overflow-hidden">
							<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/30 via-transparent to-black/10 dark:to-white/5 opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
							<div className="relative rounded-[15px] bg-white/85 dark:bg-black/40 backdrop-blur-2xl p-6 flex flex-col gap-5">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-3">
										<span className="relative flex h-1.5 w-1.5">
											<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40" />
											<span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]" />
										</span>
										<span className="text-[9px] uppercase tracking-[0.3em] text-black/75 dark:text-white/45 font-bold">
											{PORTFOLIO_PROFILE.currentFocus.label}
										</span>
									</div>
									<span className="text-[9px] text-black/50 dark:text-white/25 font-mono">
										{PORTFOLIO_PROFILE.currentFocus.year}
									</span>
								</div>
								<p className="text-[13px] md:text-sm text-black/85 dark:text-white/65 leading-[1.8] font-normal tracking-wide">
									{PORTFOLIO_PROFILE.currentFocus.text}
								</p>
							</div>
						</div>

						{/* Core Disciplines Lockup */}
						<div className="flex flex-col gap-5">
							<span className="text-[9px] uppercase tracking-[0.4em] text-black/70 dark:text-white/40 font-bold mb-1">
								Core Disciplines
							</span>

							{PORTFOLIO_PROFILE.disciplines.map((pillar, idx) => (
								<div
									key={pillar.label}
									className="flex items-center gap-5 group"
								>
									<span className="font-serif italic text-black/50 dark:text-white/25 text-[11px] group-hover:text-[#ff4d4d] transition-colors duration-300">
										{`0${idx + 1}`}
									</span>
									<div className="flex flex-col">
										<span className="text-sm text-black/90 dark:text-white/75 font-normal tracking-wide group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
											{pillar.label}
										</span>
										<span className="text-[9px] text-black/50 dark:text-white/30 tracking-widest uppercase font-semibold mt-0.5 group-hover:text-[#ff4d4d]/80 transition-colors duration-300">
											{pillar.hint}
										</span>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Editorial Bio */}
				<div className="rise-in" style={{ animationDelay: "280ms" }}>
					<p className="mt-8 text-base text-black/80 dark:text-white/55 leading-[1.9] font-normal tracking-wide max-w-4xl">
						{PORTFOLIO_PROFILE.editorialBio}
					</p>
				</div>

				{/* The Ethereal Grid (Bottom Divider) */}
				<div
					className="w-full h-[1px] bg-black/[0.10] dark:bg-white/[0.04] mt-14 mb-6 hidden md:block rise-in"
					style={{ animationDelay: "300ms" }}
				/>

				{/* Real Socials & Primary Links */}
				<div
					className="flex flex-col lg:flex-row justify-between items-center gap-6 mt-10 md:mt-2 rise-in"
					style={{ animationDelay: "350ms" }}
				>
					<div className="text-[10px] uppercase tracking-[0.3em] text-black/60 dark:text-white/30 font-bold hidden lg:block">
						Connect
					</div>

					<div className="flex flex-wrap justify-center lg:justify-end items-center gap-6 md:gap-8 text-[11px] tracking-widest uppercase font-bold text-black/70 dark:text-white/45">
						<a
							href={PORTFOLIO_PROFILE.github}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5"
						>
							<Github size={14} strokeWidth={1.5} />
							<span>GitHub</span>
						</a>
						<a
							href={PORTFOLIO_PROFILE.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5"
						>
							<Linkedin size={14} strokeWidth={1.5} />
							<span>LinkedIn</span>
						</a>
						<a
							href={`mailto:${PORTFOLIO_PROFILE.email}`}
							className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5"
						>
							<Mail size={14} strokeWidth={1.5} />
							<span>Email</span>
						</a>
						<a
							href={phoneHref}
							className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5"
						>
							<Phone size={14} strokeWidth={1.5} />
							<span>Phone</span>
						</a>
						<Link
							to="/about"
							className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-black/15 dark:border-white/15 bg-white/50 dark:bg-white/[0.04] hover:border-[#ff4d4d]/50 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5"
						>
							<span>About & Resume</span>
							<ArrowUpRight size={13} strokeWidth={1.75} />
						</Link>
					</div>
				</div>
			</main>
		</section>
	);
}
