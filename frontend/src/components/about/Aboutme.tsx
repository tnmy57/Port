import { useEffect, useState } from "react";
import { PageBackdrop } from "#/components/PageBackdrop";
import { FALLBACK_RESUME, PORTFOLIO_PROFILE } from "#/data/portfolio";
import { fetchResume } from "#/lib/api";

export default function Aboutme() {
	const [resume, setResume] = useState(FALLBACK_RESUME);
	useEffect(() => {
		let active = true;
		fetchResume().then((data) => {
			if (active && data) setResume(data);
		});
		return () => {
			active = false;
		};
	}, []);
	return (
		<>
			<PageBackdrop />
			<main className="resume-print w-full max-w-7xl mx-auto relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-16 pb-24">
				<p className="text-[#ff4d4d] uppercase tracking-[0.3em] text-xs font-bold">
					About / Resume
				</p>
				<div className="flex flex-wrap justify-between items-end gap-6 mt-5">
					<div>
						<h1 className="font-serif text-5xl md:text-7xl tracking-tight">
							The story <em className="font-normal">behind.</em>
						</h1>
						<p className="mt-6 max-w-3xl leading-[1.9] opacity-70">
							{PORTFOLIO_PROFILE.shortBio}
						</p>
					</div>
					<button
						type="button"
						onClick={() => window.print()}
						className="print:hidden rounded-full border border-black/10 dark:border-white/10 px-6 py-3 text-xs uppercase tracking-widest"
					>
						Print / Save PDF
					</button>
				</div>
				<section className="mt-16 border-t border-black/10 dark:border-white/10 pt-10">
					<h2 className="font-serif text-4xl">{resume.name}</h2>
					<p className="mt-2 text-[#ff4d4d]">
						{resume.title} · {resume.location}
					</p>
					<p className="mt-4 leading-relaxed max-w-3xl opacity-70">
						{resume.summary}
					</p>
					<div className="flex flex-wrap gap-4 mt-4 text-sm">
						<a href={`mailto:${resume.email}`}>{resume.email}</a>
						{resume.phone && (
							<a href={`tel:${resume.phone.replace(/\s/g, "")}`}>
								{resume.phone}
							</a>
						)}
						{resume.links
							.filter((link) => link.url)
							.map((link) => (
								<a key={link.label} href={link.url}>
									{link.label} ↗
								</a>
							))}
					</div>
				</section>
				<section className="mt-14">
					<h2 className="font-serif text-3xl">Experience</h2>
					{resume.experience.map((job) => (
						<article
							key={`${job.company}-${job.role}`}
							className="border-t border-black/10 dark:border-white/10 mt-6 pt-6"
						>
							<p className="font-mono text-xs opacity-60">
								{job.startDate} — {job.current ? "Present" : job.endDate}
							</p>
							<h3 className="font-serif text-2xl mt-2">{job.role}</h3>
							<p className="text-[#ff4d4d] mt-1">{job.company}</p>
							<p className="mt-4 leading-relaxed opacity-70">
								{job.description}
							</p>
							<ul className="list-disc pl-5 mt-4 space-y-2 leading-relaxed opacity-70">
								{job.highlights.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</article>
					))}
				</section>
				<section className="mt-14">
					<h2 className="font-serif text-3xl">Education</h2>
					<div className="grid md:grid-cols-2 gap-6 mt-6">
						{resume.education.map((item) => (
							<div
								key={item.institution}
								className="border-t border-black/10 dark:border-white/10 pt-5"
							>
								<h3 className="font-serif text-xl">
									{item.degree} {item.field && `· ${item.field}`}
								</h3>
								<p className="mt-2 opacity-70">
									{item.institution} · {item.startDate} — {item.endDate}
								</p>
							</div>
						))}
					</div>
				</section>
				<section className="mt-14">
					<h2 className="font-serif text-3xl">Skills</h2>
					<div className="grid md:grid-cols-2 gap-6 mt-6">
						{resume.skills.map((group) => (
							<div
								key={group.category}
								className="border-t border-black/10 dark:border-white/10 pt-5"
							>
								<h3 className="text-xs font-bold uppercase tracking-widest text-[#ff4d4d]">
									{group.category}
								</h3>
								<p className="mt-3 leading-relaxed opacity-70">
									{group.items.join(" · ")}
								</p>
							</div>
						))}
					</div>
				</section>
			</main>
		</>
	);
}
