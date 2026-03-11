import { Link } from '@tanstack/react-router'
import { Youtube, Figma, Twitter, Sun, ChevronDown } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Header() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header 
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 w-fit w-full max-w-[850px] px-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-[calc(100%+3rem)] opacity-0'
      }`}
    >
      <nav className="flex w-full items-center justify-between gap-6 sm:gap-10 rounded-3xl bg-white/60 dark:bg-black/40 px-6 py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl border border-black/[0.06] dark:border-white/[0.08] overflow-x-auto no-scrollbar">
        
        {/* Logo */}
        <Link to="/" className="relative flex items-center pr-2 outline-none shrink-0">
          <span className="font-serif text-2xl md:text-[1.75rem] italic font-normal tracking-tight text-black dark:text-white mb-2 leading-none">
            realvjy
          </span>
          <svg className="absolute bottom-0 left-0 w-[110%]" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0 15 Q 40 5 100 12" fill="none" stroke="#ff4d4d" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          </svg>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-5 sm:gap-7 text-[14px] sm:text-[15px] font-medium text-black/50 dark:text-white/50">
          <Link to="/" className="relative outline-none">
            <span className="text-[#ff4d4d] font-semibold">
              timeline
            </span>
            <span className="absolute -top-1.5 -right-3.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#ff4d4d] px-1 text-[10px] font-bold leading-none text-white shadow-sm ring-2 ring-white dark:ring-black">
              3
            </span>
          </Link>
          <a href="#work" className="hover:text-black dark:hover:text-white transition-colors outline-none hidden sm:block">work</a>
          <Link to="/about" className="hover:text-black dark:hover:text-white transition-colors outline-none hidden sm:block">about</Link>
          <a href="#story" className="hover:text-black dark:hover:text-white transition-colors outline-none hidden md:block">story</a>
          <a href="#tips" className="relative hover:text-black dark:hover:text-white transition-colors outline-none hidden sm:block">
            tips
            <span className="absolute -top-1.5 -right-3.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#ff4d4d] px-1 text-[10px] font-bold leading-none text-white shadow-sm ring-2 ring-white dark:ring-black">
              1
            </span>
          </a>
          <button className="flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors outline-none group shrink-0">
            more 
            <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Icons right side */}
        <div className="flex items-center gap-3 sm:gap-4 text-black/35 dark:text-white/35 shrink-0">
          <a href="https://youtube.com" className="hover:text-black dark:hover:text-white transition-colors hidden sm:block"><Youtube size={18} strokeWidth={1.5} /></a>
          <a href="https://figma.com" className="hover:text-black dark:hover:text-white transition-colors"><Figma size={18} strokeWidth={1.5} /></a>
          <a href="https://twitter.com" className="hover:text-black dark:hover:text-white transition-colors"><Twitter size={18} strokeWidth={1.5} /></a>
          
          <div className="h-4 w-[1px] bg-black/10 dark:bg-white/10 mx-0.5 sm:mx-1"></div>
          
          <button className="hover:text-black dark:hover:text-white transition-colors focus:outline-none" aria-label="Toggle theme">
            <Sun size={18} strokeWidth={1.5} />
          </button>
        </div>

      </nav>
    </header>
  )
}
