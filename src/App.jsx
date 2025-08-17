import './App.css'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Motor3DScene from './components/Motor3D'
import Navbar from './components/Navbar'
import VideoSection from './components/VideoSection'
import AboutSection from './components/AboutSection'

// Register once at module scope to avoid repeated work on re-renders
gsap.registerPlugin(ScrollTrigger)

function App() {
  const heroRef = useRef(null)

  useEffect(() => {
    const root = heroRef.current
    if (!root) return
    const fast = root.querySelector('.fast-as-text')
    if (!fast) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top 70%',
        once: true
      }
    })

    tl.fromTo(
      fast,
      { opacity: 0, scale: 1.2, filter: 'drop-shadow(0 0 0 rgba(0,223,216,0))' },
      { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
    )

    const pulse = gsap.to(fast, {
      filter: 'drop-shadow(0 0 16px rgba(0,223,216,0.6))',
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      paused: true
    })

    tl.add(() => pulse.play())

    // Avoid leaking animations/triggers
    return () => {
      if (pulse) pulse.kill()
      if (tl) tl.kill()
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === root) t.kill()
      })
    }
  }, [])

  return (
    <main>
      <div>
        <Navbar />
      </div>

      {/* Hero */}
      <section ref={heroRef} className="relative w-screen min-h-screen overflow-hidden bg-white">
        {/* Background grid: subtle, non-interactive */}
        <div className="absolute inset-0 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center w-full">
          {/* Heading */}
          <div className="w-full flex items-center justify-center pt-12 md:pt-16 mb-6 md:mb-8">
            <div className="pointer-events-none select-none text-center px-4 max-w-[1000px] mx-auto">
              <h1 className="text-black tracking-tight">
                <div className="text-[clamp(36px,6vw,64px)] leading-tight">
                  Precision <span className="cnc-metal italic">CNC</span> Parts
                </div>
                <div className="text-[clamp(28px,5vw,48px)] font-semibold leading-tight">
                  Shipped as Fast as
                </div>
                <div className="text-[clamp(36px,6vw,64px)] leading-tight mb-2">
                  Tomorrow
                </div>
              </h1>
            </div>
          </div>

          {/* 3D scene */}
          <div className="w-full mb-2.5 md:mb-2">
            <Motor3DScene className="w-full h-[34vh] md:h-[44vh] bg-white" />
          </div>

          {/* Support copy + CTA (kept below model to avoid overlap) */}
          <div className="w-full flex items-center justify-center mb-10 md:mt-12 pb-14 md:pb-20">
            <div className="text-center px-4">
              <p className="pointer-events-none max-w-[620px] text-center text-[12px] md:text-sm text-black/90 leading-relaxed mx-auto font-semibold">
                Upload your CAD file, and we'll take care of machining, finishing, and shipping—accurate parts delivered fast, no stress
              </p>
              <div className="mt-3 md:mt-4">
                <button className="btn-primary pointer-events-auto rounded-full px-5 md:px-6 py-2.5 md:py-3 text-xs md:text-sm inline-flex items-center gap-3">
                  <span className="h-6 w-6 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                  <span>Upload your design</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero badges */}
        <div className="hidden md:block absolute bottom-6 left-6 z-20 text-[10px] tracking-wide text-gray-600 uppercase font-bold w-40">
          12+ years of delivering perfect details
        </div>
        <div className="hidden md:block absolute bottom-6 right-6 z-20 text-[10px] tracking-wide text-gray-600 uppercase text-right font-bold w-40">
          Over 100,000 parts manufactured annually
        </div>
      </section>

      <VideoSection />
      <AboutSection />
    </main>
  )
}

export default App
