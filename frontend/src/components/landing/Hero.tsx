import { Twitter, Instagram, Linkedin, Youtube, Figma, Sun, Moon } from 'lucide-react'

export function Hero() {
    return (
        <section className="relative w-full min-h-[90vh] flex flex-col justify-center pt-4 pb-20 px-6 sm:px-12 overflow-hidden">

            {/* Background Grid Pattern (Dots UI) */}
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-[0.15] dark:opacity-[0.08]"
                style={{
                    backgroundImage: 'radial-gradient(circle at center, rgba(0,0,0,0.5) 1px, transparent 1px)',
                    backgroundSize: '32px 32px'
                }}
            />

            {/* --- AESTHETIC TOP ELEMENTS --- */}

            {/* 1 & 4. Ghost Anchor (Monogram) + Architectural Axis Line (Top Left) */}


            {/* ------------------------------- */}

            <main className="w-full max-w-7xl mx-auto flex flex-col relative z-10 mt-12 border-x border-black/[0.04] dark:border-white/[0.04] px-6 md:px-12 pb-12">

                {/* Feature 4: The Ethereal Grid (Top Rule) */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-black/[0.04] dark:bg-white/[0.04]" />

                {/* Top ethereal greeting */}
                <div className="flex items-center justify-between gap-5 pt-8 mb-8 md:mb-10 rise-in" style={{ animationDelay: '50ms' }}>
                    <div className="flex items-center gap-5">
                        <span className="text-[9px] md:text-[11px] tracking-[0.5em] uppercase text-black/40 dark:text-white/40 font-light whitespace-nowrap pl-1">
                            Hello, I am
                        </span>
                        <div className="h-[1px] w-16 md:w-24 bg-gradient-to-r from-black/10 to-transparent dark:from-white/10 dark:to-transparent" />
                    </div>

                    {/* 2 & 3. Atmospheric Status Line + Floating Control (Top Right) */}
                    <div className=" flex flex-col items-end gap-6 z-20 rise-in" style={{ animationDelay: '800ms' }}>
                        {/* Status Line */}
                        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-black/30 dark:text-white/30 font-semibold mix-blend-multiply dark:mix-blend-screen selection:bg-transparent">
                            <span className="hidden sm:inline-block">RANCHI, IN</span>
                            <span className="hidden sm:inline-block w-[3px] h-[3px] bg-[#ff4d4d]/40 rounded-full" />
                            <span className="hidden sm:inline-block">{(new Date()).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                            <button
                                className="group relative flex items-center gap-2 outline-none"
                                aria-label="Toggle Theme"
                                onClick={() => document.documentElement.classList.toggle('dark')}
                            >
                                <span className="text-[9px] uppercase tracking-[0.2em] text-black/20 dark:text-white/20 font-medium hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity duration-300">theme</span>
                                <div className="relative w-6 h-6 flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full border border-black/10 dark:border-white/15 group-hover:scale-110 group-hover:border-[#ff4d4d]/30 transition-all duration-500" />
                                    <Sun size={11} strokeWidth={1.5} className="text-black/50 dark:text-transparent dark:hidden group-hover:text-[#ff4d4d] transition-colors" />
                                    <Moon size={11} strokeWidth={1.5} className="text-transparent hidden dark:text-white/50 dark:inline-block group-hover:text-[#ff4d4d] transition-colors" />
                                </div>
                            </button>

                        </div>

                        {/* Floating Ambient Toggle (Geometric representation) */}

                    </div>
                </div>

                {/* Feature 4: The Ethereal Grid (Middle Divider) */}
                <div className="w-full h-[1px] bg-black/[0.04] dark:bg-white/[0.04] mb-12 hidden md:block" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Left Column: Name & Manifesto */}
                    <div className="lg:col-span-7 flex flex-col rise-in" style={{ animationDelay: '150ms' }}>

                        <h1 className="font-serif text-[3.2rem] md:text-[5rem] lg:text-[4rem] leading-[1] tracking-tight text-black/95 dark:text-white/95 m-0 p-0 drop-shadow-sm font-medium mb-8">
                            Tanmoy Das.
                        </h1>

                        {/* Feature 1: The Editorial Manifesto */}
                        <div className="flex flex-col gap-6 max-w-[560px]">
                            <h2 className="text-xl md:text-3xl font-serif text-black/80 dark:text-white/80 font-normal">
                                <span style={{ fontFamily: 'var(--font-serif-italic)' }} className="italic opacity-90">Multidisciplinary</span> Engineer.
                            </h2>

                            <div className="mt-6 md:mt-8">
                                <div className="w-24 h-[1px] bg-black/10 dark:bg-white/10 mb-8" />

                                <p className="flex flex-wrap items-center gap-x-[0.45em] gap-y-2 text-base md:text-lg text-black/55 dark:text-white/55 font-light tracking-wide max-w-md leading-relaxed">
                                    {['I', 'connect', 'the', 'dots', 'most', 'people', "don't", 'even', 'see.'].map((word, i) => (
                                        <span key={i} className="flex items-center gap-[0.45em]">
                                            <span
                                                className="rise-in inline-block"
                                                style={{ animationDelay: `${400 + i * 80}ms` }}
                                            >
                                                {word === 'dots' ? (
                                                    <span className="text-[#ff4d4d] font-medium">{word}</span>
                                                ) : word === 'connect' ? (
                                                    <span className="italic" style={{ fontFamily: 'var(--font-serif-italic)' }}>{word}</span>
                                                ) : (
                                                    word
                                                )}
                                            </span>
                                            {/* Tiny glowing dot connector between words */}
                                            {i < 8 && (
                                                <span
                                                    className="inline-block w-[3px] h-[3px] rounded-full bg-[#ff4d4d] rise-in"
                                                    style={{
                                                        animationDelay: `${440 + i * 80}ms`,
                                                        opacity: i % 2 === 0 ? 0.6 : 0.25
                                                    }}
                                                />
                                            )}
                                        </span>
                                    ))}
                                </p>

                                <span className="text-black/25 dark:text-white/25 text-[10px] tracking-[0.3em] uppercase mt-6 block font-medium rise-in" style={{ animationDelay: '1200ms' }}>
                                    Design &bull; Code &bull; Architecture
                                </span>
                            </div>
                            <div className="w-12 h-[1px] bg-black/10 dark:bg-white/10 my-1" />

                        </div>

                    </div>

                    {/* Right Column: Glass Card & Core Pillars */}
                    <div className="lg:col-span-5 flex flex-col gap-12 lg:border-l lg:border-black/[0.04] lg:dark:border-white/[0.04] lg:pl-12 lg:py-2 rise-in" style={{ animationDelay: '250ms' }}>

                        {/* Feature 3: The "Current Focus" Glass Card */}
                        <div className="relative rounded-2xl p-[1px] group hover:-translate-y-1 transition-transform duration-500 cursor-default overflow-hidden">
                            {/* Subtle animated gradient border */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff4d4d]/20 via-transparent to-black/5 dark:to-white/5 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative rounded-[15px] bg-white/60 dark:bg-white/[0.04] backdrop-blur-2xl p-6 flex flex-col gap-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="relative flex h-1.5 w-1.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d4d] opacity-40"></span>
                                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff4d4d]"></span>
                                        </span>
                                        <span className="text-[9px] uppercase tracking-[0.3em] text-black/40 dark:text-white/40 font-semibold">Currently Building</span>
                                    </div>
                                    <span className="text-[9px] text-black/20 dark:text-white/20 font-mono">2026</span>
                                </div>
                                <p className="text-[13px] md:text-sm text-black/60 dark:text-white/60 leading-[1.8] font-light tracking-wide">
                                    A next-generation data visualization engine mapping complex architectural patterns.
                                </p>
                            </div>
                        </div>

                        {/* Feature 2: The "Core Pillars" Lockup */}
                        <div className="flex flex-col gap-5">
                            <span className="text-[9px] uppercase tracking-[0.4em] text-black/40 dark:text-white/40 font-semibold mb-1">
                                Core Disciplines
                            </span>

                            {[
                                { label: "Computer Science", hint: "Systems & Algorithms" },
                                { label: "Mechanical Engineering", hint: "Precision & Structure" },
                                { label: "Electronics", hint: "Signals & Circuits" }
                            ].map((pillar, idx) => (
                                <div key={pillar.label} className="flex items-center gap-5 group">
                                    <span className="font-serif italic text-black/25 dark:text-white/25 text-[11px] group-hover:text-[#ff4d4d] transition-colors duration-300">{`0${idx + 1}`}</span>
                                    <div className="flex flex-col">
                                        <span className="text-sm text-black/60 dark:text-white/60 font-light tracking-wide group-hover:text-black dark:group-hover:text-white transition-colors duration-300">{pillar.label}</span>
                                        <span className="text-[9px] text-black/25 dark:text-white/25 tracking-widest uppercase font-medium mt-0.5 group-hover:text-[#ff4d4d]/60 transition-colors duration-300">{pillar.hint}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
                <div><p className="mt-6 text-base text-black/55 dark:text-white/55 leading-[1.9] font-light tracking-wide">
                    I believe in the convergence of precision code and artistic intuition. By connecting the obscure dots across architecture, interface design, and systems engineering, I build digital experiences that feel significantly less like software and more like art.
                </p></div>
                {/* Feature 4: The Ethereal Grid (Bottom Divider) */}
                <div className="w-full h-[1px] bg-black/[0.04] dark:bg-white/[0.04] mt-16 mb-6 hidden md:block rise-in" style={{ animationDelay: '300ms' }} />

                {/* Socials / Links styling */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mt-12 md:mt-2 rise-in" style={{ animationDelay: '350ms' }}>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-black/30 dark:text-white/30 font-semibold hidden lg:block">
                        Connect
                    </div>

                    <div className="flex flex-wrap justify-center lg:justify-end items-center gap-6 md:gap-8 text-[11px] tracking-widest uppercase font-semibold text-black/40 dark:text-white/40">
                        <a href="#" className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5">
                            <Twitter size={14} strokeWidth={1.5} className="md:hidden" />
                            <span>Twitter</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5">
                            <Instagram size={14} strokeWidth={1.5} className="md:hidden" />
                            <span>Instagram</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5">
                            <Linkedin size={14} strokeWidth={1.5} className="md:hidden" />
                            <span>LinkedIn</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5">
                            <Youtube size={14} strokeWidth={1.5} className="md:hidden" />
                            <span>YouTube</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:text-[#ff4d4d] transition-all hover:-translate-y-0.5">
                            <Figma size={14} strokeWidth={1.5} className="md:hidden" />
                            <span>Figma</span>
                        </a>
                    </div>
                </div>

            </main>
        </section>
    );
}