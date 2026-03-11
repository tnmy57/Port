import { Hero } from '#/components/landing/Hero'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <>
      {/* Fixed Background Images */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-40">
        {/* Top Gradient */}
        <div 
          className="absolute top-0 left-0 w-full h-[60vh] bg-no-repeat bg-top bg-cover opacity-80 mix-blend-screen"
          style={{ backgroundImage: "url('/23.svg')" }}
        />
        {/* Bottom Gradient */}
        <div 
          className="absolute bottom-0 left-0 w-full h-[60vh] bg-no-repeat bg-bottom bg-cover opacity-80 mix-blend-screen rotate-180 transform-origin-center"
          style={{ backgroundImage: "url('/23.svg')" }}
        />
      </div>

      <Hero />
    </>
  )
}
