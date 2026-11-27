import { Link, useLocation } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { PORTFOLIO_PROFILE } from "#/data/portfolio";
import { useTheme } from "#/lib/theme";

export default function Header() {
	const [visible, setVisible] = useState(false);
	const { resolvedTheme, mounted, toggleTheme } = useTheme();
	const location = useLocation();
	const isHome = location.pathname === "/";

	useEffect(() => {
		const onScroll = () => {
			setVisible(window.scrollY > 100 || !isHome);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [isHome]);

	const navLinkClass = (active: boolean) =>
		active
			? "text-[#ff4d4d] font-semibold transition-colors outline-none"
			: "hover:text-black dark:hover:text-white transition-colors outline-none";

	return (
		<header
			className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-[850px] px-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] print:hidden ${
				visible
					? "translate-y-0 opacity-100"
					: "translate-y-[calc(100%+3rem)] opacity-0 pointer-events-none"
			}`}
		>
			<nav
				aria-label="Primary navigation"
				className="flex w-full items-center justify-between gap-4 sm:gap-8 rounded-3xl bg-white/85 dark:bg-black/50 px-5 sm:px-6 py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.08)] backdrop-blur-2xl border border-black/10 dark:border-white/[0.08] overflow-x-auto no-scrollbar"
			>
				{/* Logo */}
				<Link
					to="/"
					className="relative flex items-center pr-2 outline-none shrink-0"
					aria-label="Tanmoy Das Home"
				>
					<span className="font-serif text-2xl md:text-[1.75rem] italic font-normal tracking-tight text-black dark:text-white mb-2 leading-none">
						td
					</span>
					<svg
						aria-hidden="true"
						className="absolute bottom-0 left-0 w-[110%]"
						viewBox="0 0 100 20"
						preserveAspectRatio="none"
					>
						<path
							d="M0 15 Q 40 5 100 12"
							fill="none"
							stroke="#ff4d4d"
							strokeWidth="2.5"
							strokeLinecap="round"
							opacity="0.8"
						/>
					</svg>
				</Link>

				{/* Navigation Links */}
				<div className="flex items-center gap-4 sm:gap-6 text-[13px] sm:text-[14px] font-medium text-black/70 dark:text-white/55 shrink-0">
					<Link to="/" className={navLinkClass(isHome)}>
						home
					</Link>
					<a
						href={isHome ? "#experience" : "/#experience"}
						className="hover:text-black dark:hover:text-white transition-colors outline-none hidden md:block"
					>
						experience
					</a>
					<Link
						to="/projects"
						className={navLinkClass(location.pathname.startsWith("/projects"))}
					>
						projects
					</Link>
					<a
						href={isHome ? "#skills" : "/#skills"}
						className="hover:text-black dark:hover:text-white transition-colors outline-none hidden lg:block"
					>
						skills
					</a>
					<Link
						to="/blog"
						className={navLinkClass(location.pathname.startsWith("/blog"))}
					>
						writing
					</Link>
					<Link
						to="/about"
						className={navLinkClass(location.pathname === "/about")}
					>
						about
					</Link>
					<a
						href={isHome ? "#contact" : "/#contact"}
						className="hover:text-black dark:hover:text-white transition-colors outline-none hidden sm:block"
					>
						contact
					</a>
				</div>

				{/* Social & Theme Controls */}
				<div className="flex items-center gap-3 sm:gap-3.5 text-black/55 dark:text-white/40 shrink-0">
					<a
						href={PORTFOLIO_PROFILE.github}
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub"
						className="hover:text-[#ff4d4d] transition-colors hidden sm:block"
					>
						<Github size={17} strokeWidth={1.5} />
					</a>
					<a
						href={PORTFOLIO_PROFILE.linkedin}
						target="_blank"
						rel="noreferrer"
						aria-label="LinkedIn"
						className="hover:text-[#ff4d4d] transition-colors"
					>
						<Linkedin size={17} strokeWidth={1.5} />
					</a>
					<a
						href={`mailto:${PORTFOLIO_PROFILE.email}`}
						aria-label="Email Tanmoy Das"
						className="hover:text-[#ff4d4d] transition-colors"
					>
						<Mail size={17} strokeWidth={1.5} />
					</a>

					<div className="h-4 w-[1px] bg-black/15 dark:bg-white/10 mx-0.5" />

					<button
						type="button"
						onClick={toggleTheme}
						className="hover:text-[#ff4d4d] transition-colors focus:outline-none cursor-pointer"
						aria-label="Toggle color theme"
						title={
							mounted
								? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`
								: "Toggle theme"
						}
					>
						{mounted && resolvedTheme === "dark" ? (
							<Moon size={17} strokeWidth={1.5} />
						) : (
							<Sun size={17} strokeWidth={1.5} />
						)}
					</button>
				</div>
			</nav>
		</header>
	);
}
