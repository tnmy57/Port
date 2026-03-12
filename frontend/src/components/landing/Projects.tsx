import { useEffect, useState } from 'react';
import { Sparkles, ExternalLink, Github } from 'lucide-react';

interface Project { id: number; title: string; slug: string; description: string | null; techStack: string[]; thumbnailUrl: string | null; liveUrl: string | null; githubUrl: string | null; }

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  useEffect(() => {
    fetch('http://localhost:4000/api/projects')
      .then(r => r.json()).then(d => setProjects(d.projects || [])).catch(console.error);
  }, []);

  const data = projects.length ? projects : [
    { id: 1, title: 'Rune Workbench', slug: 'rune', description: 'Your all-in-one productivity toolkit featuring 145+ powerful tools for learning, creating, and working smarter.', techStack: ['React', 'Next.js', 'Tailwind', 'Node.js'], thumbnailUrl: null, liveUrl: '#', githubUrl: '#' },
    { id: 2, title: 'Nexus Data Engine', slug: 'nexus', description: 'A next-generation data visualization engine mapping complex architectural patterns. Built for real-time rendering.', techStack: ['WebGL', 'Rust', 'React'], thumbnailUrl: null, liveUrl: '#', githubUrl: '#' }
  ];

  return (
    <section id="work" className="relative w-full py-24 px-6 md:px-12 overflow-hidden bg-transparent">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-b from-[#ff4d4d]/5 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        <div className="max-w-7xl mx-auto border-x border-black/[0.08] dark:border-white/[0.04]">
            <div className="text-center mb-24 pt-12 rise-in">
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-[var(--sea-ink-soft)] font-bold block mb-4">Crafting Modern Experiences</span>
                <h2 className="text-5xl md:text-7xl font-semibold tracking-[-0.02em] text-[var(--sea-ink)]">
                    VENTURE <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#ff8a65] font-normal pb-2">Showcase</span>
                </h2>
            </div>

            <div className="flex flex-col gap-32 pb-16">
                {data.map((proj, i) => (
                    <div key={proj.id} className="grid grid-cols-1 lg:grid-cols-[4.5fr_auto_6.5fr] gap-8 lg:gap-12 items-center px-6 md:px-12 rise-in" style={{ animationDelay: `${i * 150}ms` }}>
                        
                        <div className="flex flex-col gap-6 order-2 lg:order-1 relative z-10 w-full">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-1.5 bg-gradient-to-r from-[#ff4d4d] to-[#ff8a65] rounded-full shadow-[0_0_10px_rgba(255,77,77,0.4)]" />
                                <h3 className="text-3xl md:text-5xl font-semibold text-[var(--sea-ink)] tracking-tight">{proj.title}</h3>
                            </div>
                            
                            <p className="text-[15px] text-[var(--sea-ink-soft)] leading-[1.8] tracking-wide mt-2">🚀 {proj.description}</p>

                            <ul className="flex flex-col gap-3 mt-2">
                                {['Modern glassmorphism UI with fluid animations.', 'Optimized architecture ensuring maximum performance.', 'Integrated with robust headless CMS limitlessly.'].map((b,idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <Sparkles size={16} className="text-[#ff4d4d] mt-1 shrink-0" />
                                        <span className="text-[14px] text-[var(--sea-ink-soft)] font-medium">{b}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2.5 mt-4">
                                {proj.techStack.map((tech) => (
                                    <span key={tech} className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[11px] font-semibold text-[var(--sea-ink)] shadow-sm hover:border-[#ff4d4d]/30">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-4 mt-6">
                                {proj.liveUrl && (
                                    <a href={proj.liveUrl} className="flex items-center gap-2 px-6 py-2.5 rounded-[12px] bg-[var(--sea-ink)] text-[var(--bg-base)] text-xs font-semibold hover:-translate-y-1 transition-transform">
                                        Visit Live <ExternalLink size={14} />
                                    </a>
                                )}
                                {proj.githubUrl && (
                                    <a href={proj.githubUrl} className="flex items-center gap-2 px-6 py-2.5 rounded-[12px] border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--sea-ink)] text-xs font-semibold hover:-translate-y-1 transition-transform">
                                        Source <Github size={14} />
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="hidden lg:flex flex-col items-center h-[130%] relative px-4 order-2">
                            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--line)] to-transparent absolute top-0" />
                            <div className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surface-strong)] backdrop-blur-md z-10 p-1 mt-10 hover:border-[#ff4d4d]/50">
                                <div className="w-full h-full rounded-full bg-[var(--sea-ink)] overflow-hidden">
                                    <img src={`https://ui-avatars.com/api/?name=${proj.title}&background=ff4d4d&color=fff&size=128`} className="w-full h-full object-cover" alt="avatar" />
                                </div>
                            </div>
                        </div>

                        <div className="island-shell w-full rounded-[2rem] p-4 bg-gradient-to-br from-[var(--surface)] to-[var(--surface-strong)] shadow-lg order-1 lg:order-3 relative z-10 group">
                            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#ff4d4d]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                            
                            <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_2fr] gap-4 w-full h-[400px] relative z-10">
                                <div className="hidden sm:grid grid-rows-2 gap-4 h-full">
                                    <Mockup delay={0} url={proj.thumbnailUrl} title={proj.title} type="mobile" />
                                    <Mockup delay={1} url={proj.thumbnailUrl} title={proj.title} type="mobile" />
                                </div>
                                <div className="rounded-[1.25rem] border border-white/10 dark:border-white/5 bg-[#050505] overflow-hidden relative shadow-xl">
                                    <div className="absolute top-0 inset-x-0 h-8 border-b border-white/10 flex items-center justify-between px-4 bg-[#111] z-20">
                                        <div className="flex gap-1.5">
                                            <div className="w-2 h-2 rounded bg-red-400/80" />
                                            <div className="w-2 h-2 rounded bg-amber-400/80" />
                                            <div className="w-2 h-2 rounded bg-green-400/80" />
                                        </div>
                                    </div>
                                    <div className="w-full h-full pt-8 relative overflow-hidden">
                                        {proj.thumbnailUrl ? (
                                            <img src={proj.thumbnailUrl} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700" alt="desktop" />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center">
                                                <h4 className="text-white text-2xl font-semibold mb-2">Welcome 👋</h4>
                                                <div className="grid grid-cols-2 gap-3 w-full px-2 mt-auto pb-4">
                                                    <div className="h-12 bg-white/5 rounded-xl border border-white/5" />
                                                    <div className="h-12 bg-white/5 rounded-xl border border-white/5" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}

function Mockup({ url, title, delay }: any) {
    return (
        <div className="rounded-2xl border border-white/10 dark:border-white/5 bg-[#050505] overflow-hidden relative shadow-inner">
            <div className="absolute top-0 inset-x-0 h-6 bg-[#111] border-b border-white/10 flex items-center justify-between px-3 z-20">
                <span className="text-[7px] text-white/50">9:41</span>
                <div className="w-10 h-2.5 bg-black rounded-b-lg border border-white/5 border-t-0" />
            </div>
            <div className="w-full h-full pt-8 relative z-10 overflow-hidden">
                {url ? (
                    <img src={url} className={`w-full object-cover opacity-80 mix-blend-screen scale-[1.15] group-hover:scale-100 transition-transform duration-[${800+delay*200}ms]`} alt="mobile" />
                ) : (
                    <div className="text-center mt-6 px-2">
                        <h4 className="text-white font-serif text-lg truncate opacity-60">{title}</h4>
                        <div className="w-12 h-1 bg-[#ff4d4d]/30 mx-auto rounded mt-2" />
                    </div>
                )}
            </div>
        </div>
    )
}