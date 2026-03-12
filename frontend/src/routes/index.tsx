import { Hero } from '#/components/landing/Hero'
import { Projects } from '#/components/landing/Projects'
import { Skillset } from '#/components/landing/Skillset'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <>
      {/* Texture Grain Overlay */}
      <svg
        id="texture"
        className="fixed top-0 left-0 w-full -z-[99] pointer-events-none opacity-[0.25] dark:opacity-[0.1]"
        style={{
          height: 'calc(200px + 100vh)',
          filter: 'contrast(120%) brightness(120%)',
          transform: 'translateY(0)'
        }}
      >
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* Fixed Background Images */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-40">
        {/* Top Gradient */}
        <div
          className="absolute top-0 left-0 w-full h-[60vh] bg-no-repeat bg-top bg-cover opacity-80 mix-blend-normal"
          style={{ backgroundImage: "url('/23.svg')" }}
        />
        {/* Bottom Gradient */}
        <div
          className="absolute bottom-0 left-0 w-full h-[60vh] bg-no-repeat bg-bottom bg-cover opacity-80 mix-blend-normal rotate-180 transform-origin-center"
          style={{ backgroundImage: "url('/23.svg')" }}
        />
      </div>

      <Hero />
      <Projects />
      <Skillset />
    </>
  )
}
