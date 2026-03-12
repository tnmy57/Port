import { Sparkles } from 'lucide-react';

const techStack = [
    { name: "ReactJS", color: "#61DAFB" },
    { name: "NextJS", color: "#FFFFFF" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "Tailwind CSS", color: "#06B6D4" },
    { name: "Motion", color: "#FF00B3" },
    { name: "Sanity", color: "#F03E2F" },
    { name: "NodeJS", color: "#339933" },
    { name: "ExpressJS", color: "#ffffff" },
    { name: "PostgreSQL", color: "#4169E1" },
    { name: "MongoDB", color: "#47A248" },
    { name: "Prisma", color: "#2D3748" },
    { name: "Zustand", color: "#443E38" },
    { name: "Zod", color: "#3068b7" },
    { name: "Git", color: "#F05032" },
    { name: "GitHub", color: "#ffffff" },
    { name: "Vercel", color: "#000000" },
    { name: "AWS", color: "#FF9900" },
    { name: "Docker", color: "#2496ED" },
    { name: "Expo", color: "#ffffff" },
    { name: "Linux", color: "#FCC624" },
];

export function Skillset() {
    return (
        <section className="relative w-full py-24 min-h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-[#020202]">
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes marqueeLeft {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes marqueeRight {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0%); }
                }
                .animate-marquee-left {
                    animation: marqueeLeft 40s linear infinite;
                    display: flex;
                    width: max-content;
                }
                .animate-marquee-right {
                    animation: marqueeRight 40s linear infinite;
                    display: flex;
                    width: max-content;
                }
            `}} />

            {/* Background elements (replacing the 3D flower with a glowing atmospheric sphere) */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-b from-white/5 to-transparent rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-gradient-to-b from-[#ff4d4d]/10 to-transparent rounded-full blur-[60px] pointer-events-none" />

            {/* Header Content */}
            <div className="relative z-10 text-center mb-16 rise-in">
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-white/40 font-bold block mb-4">
                    My Skillset
                </span>
                <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-white/95">
                    The Magic <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#ff8a65] font-normal">Behind</span>
                </h2>
            </div>

            {/* Tech Stack Pills */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-3 md:gap-4 mb-32 rise-in" style={{ animationDelay: '200ms' }}>
                {techStack.map((tech) => (
                    <div 
                        key={tech.name} 
                        className="flex items-center gap-2.5 px-4 py-2 md:py-2.5 rounded-[12px] bg-[#0f0f0f] border border-white/10 hover:border-white/20 hover:-translate-y-0.5 transition-all shadow-lg"
                    >
                        <div 
                            className="w-2.5 h-2.5 rounded-full" 
                            style={{ 
                                backgroundColor: tech.color, 
                                boxShadow: `0 0 8px ${tech.color}40` 
                            }} 
                        />
                        <span className="text-xs md:text-[13px] font-medium text-white/80 tracking-wide">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </div>

            {/* Marquee Bands overlapping at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-[300px] overflow-hidden pointer-events-none flex flex-col justify-center">
                
                {/* Background Banner (Darker red, rotated counter-clockwise) */}
                <div className="absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-3 bg-[#990000] border-y border-black/20 shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-0 flex whitespace-nowrap overflow-hidden">
                    <div className="animate-marquee-left flex items-center py-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-center">
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">Protected</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">Dependable</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">Captivating</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">User-Friendly</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">Adaptive</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">Fluid</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">Future-Proof</span>
                                <Sparkles size={16} className="text-white/60" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/90 uppercase mx-8">SEO-Ready</span>
                                <Sparkles size={16} className="text-white/60" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Foreground Banner (Bright red, rotated clockwise) */}
                <div className="absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 rotate-2 bg-[#ff3333] border-y border-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.4)] z-10 flex whitespace-nowrap overflow-hidden">
                    <div className="animate-marquee-right flex items-center py-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-center">
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">SEO-Ready</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">Future-Proof</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">Fluid</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">Adaptive</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">User-Friendly</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">Captivating</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">Dependable</span>
                                <Sparkles size={16} className="text-white/80" />
                                <span className="text-[13px] md:text-[15px] font-bold tracking-[0.3em] text-white/95 uppercase mx-8">Protected</span>
                                <Sparkles size={16} className="text-white/80" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
