import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_PROFILE } from "#/data/portfolio";

export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-16 px-4 pb-28 sm:pb-24 pt-10 relative z-10 print:hidden">
			<div className="page-wrap bg-white/50 dark:bg-black/30 backdrop-blur-2xl border border-black/[0.06] dark:border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.04)] rounded-3xl p-8 flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left text-black/55 dark:text-white/50">
				<div className="flex flex-col gap-2">
					<p className="m-0 text-sm text-black/75 dark:text-white/75 font-medium">
						&copy; {year} {PORTFOLIO_PROFILE.name}. All rights reserved.
					</p>
					<p className="island-kicker m-0 opacity-75">
						{PORTFOLIO_PROFILE.location} &bull; {PORTFOLIO_PROFILE.title}
					</p>
				</div>

				<div className="flex flex-wrap items-center justify-center gap-5 text-[11px] uppercase tracking-[0.22em] font-semibold">
					<Link
						to="/projects"
						className="hover:text-[#ff4d4d] transition-colors no-underline"
					>
						Projects
					</Link>
					<Link
						to="/about"
						className="hover:text-[#ff4d4d] transition-colors no-underline"
					>
						About
					</Link>
					<Link
						to="/blog"
						className="hover:text-[#ff4d4d] transition-colors no-underline"
					>
						Writing
					</Link>
					<Link
						to="/cabin"
						className="opacity-50 hover:opacity-100 hover:text-[#ff4d4d] transition-all no-underline"
					>
						Cabin
					</Link>
				</div>

				<div className="flex justify-center gap-3">
					<a
						href={PORTFOLIO_PROFILE.github}
						target="_blank"
						rel="noreferrer"
						aria-label="Tanmoy Das on GitHub"
						className="rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.04] dark:hover:bg-white/[0.08] p-2.5 transition-colors text-black/50 hover:text-[#ff4d4d] dark:text-white/50 dark:hover:text-[#ff4d4d]"
					>
						<Github size={17} strokeWidth={1.6} />
					</a>
					<a
						href={PORTFOLIO_PROFILE.linkedin}
						target="_blank"
						rel="noreferrer"
						aria-label="Tanmoy Das on LinkedIn"
						className="rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.04] dark:hover:bg-white/[0.08] p-2.5 transition-colors text-black/50 hover:text-[#ff4d4d] dark:text-white/50 dark:hover:text-[#ff4d4d]"
					>
						<Linkedin size={17} strokeWidth={1.6} />
					</a>
					<a
						href={`mailto:${PORTFOLIO_PROFILE.email}`}
						aria-label="Email Tanmoy Das"
						className="rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.04] dark:hover:bg-white/[0.08] p-2.5 transition-colors text-black/50 hover:text-[#ff4d4d] dark:text-white/50 dark:hover:text-[#ff4d4d]"
					>
						<Mail size={17} strokeWidth={1.6} />
					</a>
				</div>
			</div>
		</footer>
	);
}
