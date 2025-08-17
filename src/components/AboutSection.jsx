import React, { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const items = [
  { id: '01.', title: 'Custom Brackets', icon: '🧩', img: '/images/img1.jpg' },
  { id: '02.', title: 'Steel Adapters', icon: '🌐', img: '/images/img2.webp' },
  { id: '03.', title: 'Motor Mounts', icon: '⚙️', img: '/images/img3.jpg' },
  { id: '04.', title: 'Enclosures', icon: '🛡️', img: '/images/img4.avif' }
]

export default function AboutSection() {
  const [active, setActive] = useState(0)
  const headingRef = useRef(null)
  const precisionRef = useRef(null)
  const listRef = useRef(null)
  const imageCardRef = useRef(null)
  const testimonialRef = useRef(null)

  useEffect(() => {
    if (!headingRef.current) return
    const lines = headingRef.current.querySelectorAll('.headline-line')

    gsap.set(lines, { y: 40, opacity: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 80%',
        end: 'bottom 60%',
        toggleActions: 'play none none reverse'
      }
    })

    tl.to(lines, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12
    }).to(precisionRef.current, {
      filter: 'brightness(1.15) saturate(1.2)',
      duration: 0.6,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut'
    }, '-=0.2')

   // Staggered fade-up: options list
   if (listRef.current) {
     const optionItems = listRef.current.querySelectorAll('li')
     gsap.set(optionItems, { y: 20, opacity: 0 })
     gsap.to(optionItems, {
       y: 0,
       opacity: 1,
       duration: 0.7,
       ease: 'power3.out',
       stagger: 0.08,
       scrollTrigger: {
         trigger: listRef.current,
         start: 'top 85%'
       }
     })
   }

  // Fade-up: preview card
  if (imageCardRef.current) {
    gsap.fromTo(
      imageCardRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageCardRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse'
        }
      }
    )
  }

  // Fade-up: testimonial card
  if (testimonialRef.current) {
    gsap.fromTo(
      testimonialRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: testimonialRef.current,
          start: 'top 85%',
          toggleActions: 'play reverse play reverse'
        }
      }
    )
  }


   return () => {
     ScrollTrigger.getAll().forEach(t => t.kill())
     tl.kill()
   }
 }, [])

  return (
    <section className="relative w-screen bg-white">
      <div className="mx-auto w-[min(1200px,92%)] py-10 md:py-14 lg:py-20">
        {/* Section badge */}
        <div className="mb-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 backdrop-blur px-3 py-1 text-xs font-semibold shadow">
            <span className="text-blue-600">→</span> About
          </span>
        </div>

        {/* Layout: left content + testimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10 lg:gap-14">
          <div>
            <h2 ref={headingRef} className="text-black leading-[0.95] tracking-[-0.02em]">
              <span className="headline-line block text-[clamp(28px,6.5vw,64px)] font-semibold">
                Revolutionizing
              </span>
              <span className="headline-line block text-[clamp(28px,6.5vw,64px)] font-semibold">
                Manufacturing with
              </span>
              <span className="headline-line block text-[clamp(28px,6.5vw,64px)] font-semibold">
                Speed and{' '}
                <span ref={precisionRef} className="cnc-metal italic inline-block align-baseline">
                  Precision
                </span>
              </span>
            </h2>

            {/* Options list */}
            <div className="mt-8 md:mt-10">
              <ul
                ref={listRef}
                className="divide-y divide-black/10 border-y border-black/10"
                onMouseLeave={() => setActive(0)}
              >
                {items.map((it, idx) => (
                  <li
                    key={it.title}
                    className={`group grid grid-cols-[auto_1fr_auto] items-center gap-3 py-4 md:py-5 ${idx === active ? 'bg-blue-50/40' : ''}`}
                    onMouseEnter={() => setActive(idx)}
                    onFocus={() => setActive(idx)}
                  >
                    <span className="w-10 text-xs md:text-sm tabular-nums text-black/60">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <a
                      href="#"
                      className="flex items-center gap-2 text-sm md:text-base font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-4 decoration-transparent hover:decoration-current transition-colors"
                    >
                      <span className="text-blue-600">→</span>
                      {it.title}
                    </a>
                    <span className="text-base md:text-lg">{it.icon}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preview card (image updates on hover) */}
            <div ref={imageCardRef} className="mt-8 md:mt-10 rounded-2xl overflow-hidden border border-black/10 bg-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
              <div className="relative w-full aspect-[16/9] bg-white">
                <img
                  key={items[active].img}
                  src={items[active].img}
                  alt={`${items[active].title} preview`}
                  className="absolute inset-0 w-full h-full object-contain p-3 md:p-5"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <aside className="lg:pt-6">
            <div ref={testimonialRef} className="rounded-2xl border border-black/10 bg-white/70 backdrop-blur p-5 md:p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-semibold">
                  AS
                </div>
                <div>
                  <div className="text-sm font-semibold">Ayrton Senna</div>
                  <div className="text-[11px] text-black/60">
                    CEO & Senior Partner at Forge
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className="mt-4 space-y-4 text-[13px] md:text-sm leading-relaxed text-black/80">
                <p>
                  At Forge, we believe that getting custom CNC parts should be fast, reliable, and effortless. That’s why we built a fully streamlined platform that turns your CAD files into production‑ready parts—delivered in as fast as one day. Whether you’re prototyping or scaling, we remove the friction from manufacturing so you can focus on building what matters.
                </p>
                <p>
                  We operate high‑performance CNC machines backed by in‑house automation and a trusted network of suppliers. From one‑off prototypes to small production runs, our system is built to deliver precise, high‑quality parts with speed. You can also reserve your own dedicated CNC machine through our RM (Reserved Machines) offering—your own production line, without the overhead.
                </p>
              </div>

              <div className="border-t border-black/10 pt-3 text-[10px] uppercase tracking-wide text-black/55 mt-50">
                Every detail matters — we craft each part with care, accuracy, and a finish that feels just right
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}