import { Check, Copy, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { type FormEvent, useId, useState } from "react";
import { PORTFOLIO_PROFILE } from "#/data/portfolio";
import { submitContactMessage } from "#/lib/api";

type SubmitState = "idle" | "submitting" | "success" | "offline" | "error";

export function Contact() {
	const nameId = useId();
	const emailId = useId();
	const subjectId = useId();
	const messageId = useId();

	const [copied, setCopied] = useState(false);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [status, setStatus] = useState<SubmitState>("idle");
	const [feedback, setFeedback] = useState("");

	const phoneHref = `tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`;

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2200);
		} catch {
			window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
		}
	};

	const buildMailtoHref = () => {
		const mailSubject = encodeURIComponent(
			subject.trim() || `Portfolio inquiry from ${name.trim() || "Visitor"}`,
		);
		const mailBody = encodeURIComponent(
			`${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ""}`,
		);
		return `mailto:${PORTFOLIO_PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
	};

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!name.trim() || !email.trim() || !message.trim()) {
			setStatus("error");
			setFeedback("Please fill in your name, email, and message.");
			return;
		}

		setStatus("submitting");
		setFeedback("");

		const res = await submitContactMessage({
			name: name.trim(),
			email: email.trim(),
			subject: subject.trim() || undefined,
			message: message.trim(),
		});

		if (res.ok) {
			setStatus("success");
			setFeedback(
				res.message || "Message received — thank you for reaching out.",
			);
			setName("");
			setEmail("");
			setSubject("");
			setMessage("");
			return;
		}

		if (res.offline) {
			setStatus("offline");
			setFeedback(
				"The live inbox API is currently offline. You can send your message directly via email below.",
			);
			return;
		}

		setStatus("error");
		setFeedback(res.error || "Unable to send message right now.");
	};

	return (
		<section
			id="contact"
			className="relative w-full py-20 px-6 sm:px-12 overflow-hidden bg-transparent"
		>
			<main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 border-x border-black/[0.08] dark:border-white/[0.04] px-6 md:px-12 pt-12 pb-24">
				{/* Top Divider */}
				<div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.08] dark:bg-white/[0.04]" />

				{/* Signature Closing Glass Card */}
				<div className="relative rounded-2xl p-[1px] overflow-hidden rise-in">
					<div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/35 via-transparent to-black/10 dark:to-white/5" />
					<div className="relative rounded-[15px] bg-white/70 dark:bg-black/45 backdrop-blur-2xl p-6 sm:p-10 md:p-14">
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
							{/* Left Column: Copy & Direct Channels */}
							<div className="lg:col-span-5 flex flex-col gap-8">
								<div>
									<span className="text-[10px] uppercase tracking-[0.4em] text-[#ff4d4d] font-bold block mb-4">
										Get In Touch
									</span>
									<h2 className="font-serif text-[2.3rem] md:text-[3.4rem] leading-[1.05] tracking-tight text-black dark:text-white/95 font-medium m-0">
										Let&apos;s Build Something{" "}
										<span
											className="italic font-normal"
											style={{ fontFamily: "var(--font-serif-italic)" }}
										>
											Remarkable.
										</span>
									</h2>
									<p className="mt-5 text-sm md:text-[15px] text-black/75 dark:text-white/60 leading-[1.85] tracking-wide">
										Open to engineering leadership, full-stack architecture, and
										high-impact product builds. Based in{" "}
										{PORTFOLIO_PROFILE.location} (IST).
									</p>
								</div>

								{/* One-Click Copyable Email */}
								<div className="flex flex-col gap-3">
									<span className="text-[9px] uppercase tracking-[0.3em] font-bold text-black/50 dark:text-white/35">
										Direct Email
									</span>
									<div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.04]">
										<a
											href={`mailto:${PORTFOLIO_PROFILE.email}`}
											className="flex items-center gap-3 text-sm font-mono text-black dark:text-white/90 hover:text-[#ff4d4d] transition-colors truncate no-underline"
										>
											<Mail size={15} className="text-[#ff4d4d] shrink-0" />
											<span className="truncate">
												{PORTFOLIO_PROFILE.email}
											</span>
										</a>
										<button
											type="button"
											onClick={handleCopyEmail}
											className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.05] text-[10px] uppercase tracking-[0.2em] font-bold text-black/70 dark:text-white/70 hover:border-[#ff4d4d]/50 hover:text-[#ff4d4d] transition-colors cursor-pointer shrink-0"
										>
											{copied ? <Check size={12} /> : <Copy size={12} />}
											<span>{copied ? "Copied" : "Copy"}</span>
										</button>
									</div>
								</div>

								{/* Social & Phone Link Cards */}
								<div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
									<a
										href={PORTFOLIO_PROFILE.github}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center justify-between px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/[0.03] hover:border-[#ff4d4d]/45 hover:-translate-y-0.5 transition-all no-underline"
									>
										<span className="flex items-center gap-3 text-xs font-medium text-black/80 dark:text-white/75">
											<Github
												size={15}
												className="text-black/60 dark:text-white/50"
											/>
											GitHub
										</span>
										<span className="text-[11px] font-mono text-black/45 dark:text-white/35">
											@tnmy57
										</span>
									</a>

									<a
										href={PORTFOLIO_PROFILE.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center justify-between px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/[0.03] hover:border-[#ff4d4d]/45 hover:-translate-y-0.5 transition-all no-underline"
									>
										<span className="flex items-center gap-3 text-xs font-medium text-black/80 dark:text-white/75">
											<Linkedin
												size={15}
												className="text-black/60 dark:text-white/50"
											/>
											LinkedIn
										</span>
										<span className="text-[11px] font-mono text-black/45 dark:text-white/35">
											in/tnmy57
										</span>
									</a>

									<a
										href={phoneHref}
										className="flex items-center justify-between px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/55 dark:bg-white/[0.03] hover:border-[#ff4d4d]/45 hover:-translate-y-0.5 transition-all no-underline"
									>
										<span className="flex items-center gap-3 text-xs font-medium text-black/80 dark:text-white/75">
											<Phone
												size={15}
												className="text-black/60 dark:text-white/50"
											/>
											Phone
										</span>
										<span className="text-[11px] font-mono text-black/45 dark:text-white/35">
											{PORTFOLIO_PROFILE.phone}
										</span>
									</a>
								</div>
							</div>

							{/* Right Column: Inquiry Form */}
							<div className="lg:col-span-7 lg:border-l lg:border-black/[0.08] lg:dark:border-white/[0.06] lg:pl-12">
								<form onSubmit={handleSubmit} className="flex flex-col gap-5">
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
										<div className="flex flex-col gap-2">
											<label
												htmlFor={nameId}
												className="text-[10px] uppercase tracking-[0.28em] font-bold text-black/65 dark:text-white/45"
											>
												Name *
											</label>
											<input
												id={nameId}
												type="text"
												required
												value={name}
												onChange={(e) => setName(e.target.value)}
												placeholder="Your name"
												className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-white/[0.04] text-sm text-black dark:text-white placeholder:text-black/35 dark:placeholder:text-white/25 focus:outline-none focus:border-[#ff4d4d]/60 transition-colors"
											/>
										</div>

										<div className="flex flex-col gap-2">
											<label
												htmlFor={emailId}
												className="text-[10px] uppercase tracking-[0.28em] font-bold text-black/65 dark:text-white/45"
											>
												Email *
											</label>
											<input
												id={emailId}
												type="email"
												required
												value={email}
												onChange={(e) => setEmail(e.target.value)}
												placeholder="you@company.com"
												className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-white/[0.04] text-sm text-black dark:text-white placeholder:text-black/35 dark:placeholder:text-white/25 focus:outline-none focus:border-[#ff4d4d]/60 transition-colors"
											/>
										</div>
									</div>

									<div className="flex flex-col gap-2">
										<label
											htmlFor={subjectId}
											className="text-[10px] uppercase tracking-[0.28em] font-bold text-black/65 dark:text-white/45"
										>
											Subject
										</label>
										<input
											id={subjectId}
											type="text"
											value={subject}
											onChange={(e) => setSubject(e.target.value)}
											placeholder="Role, consulting, or project inquiry"
											className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-white/[0.04] text-sm text-black dark:text-white placeholder:text-black/35 dark:placeholder:text-white/25 focus:outline-none focus:border-[#ff4d4d]/60 transition-colors"
										/>
									</div>

									<div className="flex flex-col gap-2">
										<label
											htmlFor={messageId}
											className="text-[10px] uppercase tracking-[0.28em] font-bold text-black/65 dark:text-white/45"
										>
											Message *
										</label>
										<textarea
											id={messageId}
											required
											rows={5}
											value={message}
											onChange={(e) => setMessage(e.target.value)}
											placeholder="Tell me about what you're building or looking to collaborate on..."
											className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/75 dark:bg-white/[0.04] text-sm text-black dark:text-white placeholder:text-black/35 dark:placeholder:text-white/25 focus:outline-none focus:border-[#ff4d4d]/60 transition-colors resize-y"
										/>
									</div>

									{feedback && (
										<output
											className={`block rounded-xl px-4 py-3 text-xs md:text-sm leading-relaxed border ${
												status === "success"
													? "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200"
													: "border-[#ff4d4d]/30 bg-[#ff4d4d]/10 text-black/85 dark:text-white/85"
											}`}
										>
											<p className="m-0">{feedback}</p>
											{status === "offline" && (
												<a
													href={buildMailtoHref()}
													className="inline-flex items-center gap-1.5 mt-2 text-[11px] uppercase tracking-[0.22em] font-bold text-[#ff4d4d] hover:underline"
												>
													<Mail size={12} />
													Open in Email Client
												</a>
											)}
										</output>
									)}

									<div className="flex flex-wrap items-center justify-between gap-4 pt-2">
										<span className="text-[11px] text-black/45 dark:text-white/35">
											Typically responds within 24 hours.
										</span>
										<button
											type="submit"
											disabled={status === "submitting"}
											className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#ff4d4d] hover:bg-[#e03e3e] disabled:opacity-60 text-white text-[10px] uppercase tracking-[0.28em] font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
										>
											<span>
												{status === "submitting"
													? "Sending..."
													: "Send Message"}
											</span>
											<Send size={12} />
										</button>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</main>
		</section>
	);
}
