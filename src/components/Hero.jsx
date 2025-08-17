import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// GSAP plugins
gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const headingRef = useRef(null)
  const subtextRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const heading = headingRef.current
    const subtext = subtextRef.current
    const button = buttonRef.current

    // Prime elements offscreen for entrance
    gsap.set([heading, subtext, button], {
      y: 100,
      opacity: 0
    })

    // Timeline scoped to hero visibility
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play reverse restart reverse"
      }
    })

    // Stagger heading lines
    tl.to(heading.children, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out"
    })

    // Subtext
    .to(subtext, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out"
    }, "-=0.8")

    // CTA
    .to(button, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out"
    }, "-=0.6")

    // Teardown
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden"
    >
      {/* Dot grid */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(1,1,1,0.5) 1px, transparent 1px)",
          backgroundSize: "15px 15px"
        }}
      />
      
      {/* Copy */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Heading */}
        <h1 
          ref={headingRef}
          className="text-5xl md:text-7xl font-extrabold text-black mb-8 tracking-tight"
          style={{
            fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          }}
        >
          <span className="block bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
            Precision CNC
          </span>
          <span className="block bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
            Parts Shipped
          </span>
          <span className="block bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
            As Fast As Tomorrow
          </span>
        </h1>

        {/* Body */}
        <p 
          ref={subtextRef}
          className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Upload your CAD file, and we'll take care of machining, finishing, and shipping—accurate parts delivered fast, no stress.
        </p>

        {/* CTA */}
        <button 
          ref={buttonRef}
          className="btn-primary text-lg px-8 py-4"
        >
          UPLOAD YOUR DESIGN
        </button>
      </div>
    </section>
  )
}
