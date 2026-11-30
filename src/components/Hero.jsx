import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// Curated authentic music & performing arts imagery
const collageColumns = [
  // Column 1 (Left Outer)
  [
    {
      src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      alt: 'Live drum solo performance',
      aspect: 'aspect-[4/5]',
      delayIndex: 0,
    },
    {
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      alt: 'Acoustic guitar rehearsal',
      aspect: 'aspect-[4/3]',
      delayIndex: 4,
    },
    {
      src: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
      alt: 'Student grand piano keys',
      aspect: 'aspect-[1/1]',
      delayIndex: 8,
    },
  ],
  // Column 2 (Left Inner)
  [
    {
      src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
      alt: 'Contemporary dance on stage',
      aspect: 'aspect-[3/4]',
      delayIndex: 1,
    },
    {
      src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
      alt: 'Soundboard audio production',
      aspect: 'aspect-[4/3]',
      delayIndex: 5,
    },
    {
      src: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80',
      alt: 'Annual student recital concert',
      aspect: 'aspect-[16/10]',
      delayIndex: 9,
    },
  ],
  // Column 3 (Right Inner)
  [
    {
      src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
      alt: 'Band performance on stage',
      aspect: 'aspect-[16/10]',
      delayIndex: 2,
    },
    {
      src: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
      alt: 'Guitar chords close-up',
      aspect: 'aspect-[3/4]',
      delayIndex: 6,
    },
    {
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      alt: 'Instructor coaching student',
      aspect: 'aspect-[4/5]',
      delayIndex: 10,
    },
  ],
  // Column 4 (Right Outer)
  [
    {
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      alt: 'Youth strings rehearsal',
      aspect: 'aspect-[1/1]',
      delayIndex: 3,
    },
    {
      src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
      alt: 'Masterclass conductor and orchestra',
      aspect: 'aspect-[4/3]',
      delayIndex: 7,
    },
    {
      src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
      alt: 'Vocal performance under stage lights',
      aspect: 'aspect-[4/5]',
      delayIndex: 11,
    },
  ],
]

export default function Hero() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [canHover, setCanHover] = useState(false)

  // 1. Mouse Spotlight Tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth spring physics for cursor tracking
  const springConfig = { damping: 28, stiffness: 180, mass: 0.6 }
  const spotlightX = useSpring(mouseX, springConfig)
  const spotlightY = useSpring(mouseY, springConfig)

  // Normalized offset [-1 to 1] for subtle mouse parallax
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const smoothNormX = useSpring(normX, springConfig)
  const smoothNormY = useSpring(normY, springConfig)

  // 2. Scroll Parallax Setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Staggered column vertical movements on scroll
  const scrollCol1 = useTransform(scrollYProgress, [0, 1], [0, -90])
  const scrollCol2 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const scrollCol3 = useTransform(scrollYProgress, [0, 1], [0, -70])
  const scrollCol4 = useTransform(scrollYProgress, [0, 1], [0, 80])

  // Center hero fade & lift out as it scrolls out of view
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, -40])

  // Column mouse parallax offsets (8px to 14px max)
  const col1MouseX = useTransform(smoothNormX, [-1, 1], [10, -10])
  const col1MouseY = useTransform(smoothNormY, [-1, 1], [12, -12])

  const col2MouseX = useTransform(smoothNormX, [-1, 1], [-12, 12])
  const col2MouseY = useTransform(smoothNormY, [-1, 1], [-14, 14])

  const col3MouseX = useTransform(smoothNormX, [-1, 1], [8, -8])
  const col3MouseY = useTransform(smoothNormY, [-1, 1], [10, -10])

  const col4MouseX = useTransform(smoothNormX, [-1, 1], [-10, 10])
  const col4MouseY = useTransform(smoothNormY, [-1, 1], [-12, 12])

  useEffect(() => {
    // Only enable spotlight & mouse parallax on desktop pointer devices
    const checkHover = () => {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    }
    checkHover()
    window.addEventListener('resize', checkHover)
    return () => window.removeEventListener('resize', checkHover)
  }, [])

  const handleMouseMove = (e) => {
    if (!containerRef.current || !canHover || shouldReduceMotion) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    mouseX.set(x)
    mouseY.set(y)

    // Normalize between -1 and 1
    normX.set((x / rect.width) * 2 - 1)
    normY.set((y / rect.height) * 2 - 1)
  }

  // Pre-configured column animation & scroll bindings
  const columnConfigs = [
    { scrollY: scrollCol1, mouseX: col1MouseX, mouseY: col1MouseY, offsetClass: 'pt-0 lg:-mt-14' },
    { scrollY: scrollCol2, mouseX: col2MouseX, mouseY: col2MouseY, offsetClass: 'pt-10 lg:pt-16' },
    { scrollY: scrollCol3, mouseX: col3MouseX, mouseY: col3MouseY, offsetClass: 'pt-4 lg:-mt-8' },
    { scrollY: scrollCol4, mouseX: col4MouseX, mouseY: col4MouseY, offsetClass: 'pt-14 lg:pt-24' },
  ]

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[760px] lg:h-[840px] bg-[#111] overflow-hidden flex items-center justify-center select-none"
      aria-label="Bali Rudiment Hero Section"
    >
      {/* 3. Cursor Spotlight (Soft Burnt Orange #C47F4D glow behind content) */}
      {canHover && !shouldReduceMotion && (
        <motion.div
          className="absolute pointer-events-none z-[1] rounded-full mix-blend-screen"
          style={{
            width: 320,
            height: 320,
            left: spotlightX,
            top: spotlightY,
            x: '-50%',
            y: '-50%',
            background:
              'radial-gradient(circle, rgba(196, 127, 77, 0.16) 0%, rgba(196, 127, 77, 0.08) 45%, rgba(196, 127, 77, 0) 70%)',
            filter: 'blur(35px)',
          }}
          aria-hidden="true"
        />
      )}

      {/* 1. Asymmetric Masonry Image Collage Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-auto opacity-35 lg:opacity-45"
        style={{
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0) 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0) 92%)',
        }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 md:px-8 max-w-[1560px] mx-auto h-full items-center">
          {collageColumns.map((col, colIdx) => {
            const config = columnConfigs[colIdx]
            return (
              <motion.div
                key={colIdx}
                style={{
                  y: shouldReduceMotion ? 0 : config.scrollY,
                  x: shouldReduceMotion || !canHover ? 0 : config.mouseX,
                }}
                className={`flex flex-col gap-4 md:gap-6 ${config.offsetClass}`}
              >
                {col.map((item) => {
                  const staggerDelay = 0.08 + item.delayIndex * 0.09 // 80ms - 130ms stagger
                  return (
                    <motion.div
                      key={item.src}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 0,
                              y: 30,
                              scale: 1.06,
                              clipPath: 'inset(100% 0% 0% 0%)',
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }}
                      transition={{
                        duration: 1.0,
                        delay: staggerDelay,
                        ease: [0.22, 1, 0.36, 1], // Smooth cinematic easing
                      }}
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : {
                              scale: 1.03,
                              borderColor: 'rgba(196, 127, 77, 0.5)',
                              transition: { duration: 0.25 },
                            }
                      }
                      className={`w-full ${item.aspect} rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0 cursor-pointer transition-colors duration-300`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        loading={item.delayIndex < 4 ? 'eager' : 'lazy'}
                      />
                    </motion.div>
                  )
                })}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Atmospheric vignette ensuring high text contrast */}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-b from-[#111]/75 via-[#111]/45 to-[#111] pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. Central Hero Content with Vertical Slide-up Reveal */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="relative z-10 max-w-[880px] mx-auto px-5 text-center flex flex-col items-center pointer-events-auto"
      >
        {/* Eyebrow */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold text-[11px] sm:text-[13px] tracking-[0.22em] text-[#c47f4d] uppercase mb-4"
        >
          Music &bull; Movement &bull; Performance
        </motion.p>

        {/* Vertical Text Reveal with Overflow Hidden */}
        <h1 className="font-['Bebas_Neue'] text-[64px] sm:text-[92px] lg:text-[116px] leading-[0.92] tracking-tight">
          {/* Line 1: "FIND YOUR" */}
          <span className="block overflow-hidden py-1">
            <motion.span
              className="block text-[#f4f0ea]"
              initial={shouldReduceMotion ? { y: 0 } : { y: '110%' }}
              animate={{ y: '0%' }}
              transition={{
                duration: 0.85,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              FIND YOUR
            </motion.span>
          </span>

          {/* Line 2: "RHYTHM." in Burnt Orange */}
          <span className="block overflow-hidden py-1">
            <motion.span
              className="block text-[#c47f4d]"
              initial={shouldReduceMotion ? { y: 0 } : { y: '110%' }}
              animate={{ y: '0%' }}
              transition={{
                duration: 0.85,
                delay: 0.52,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              RHYTHM.
            </motion.span>
          </span>
        </h1>

        {/* Supporting Description Fade In */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-[17px] sm:text-[21px] lg:text-[23px] leading-relaxed text-[#b5ada4] mt-5 max-w-[640px]"
        >
          Build confidence, creativity and skill through music and performing arts.
        </motion.p>

        {/* Call-to-Action Buttons */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10"
        >
          <motion.a
            href="#book"
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    scale: 1.02,
                    y: -2,
                    backgroundColor: '#d88f5d',
                    transition: { duration: 0.2 },
                  }
            }
            whileTap={shouldReduceMotion ? {} : { scale: 0.98, y: 0 }}
            className="inline-flex items-center justify-center h-[54px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[13px] tracking-wide rounded shadow-lg shadow-[#c47f4d]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
          >
            BOOK A TRIAL ↗
          </motion.a>

          <motion.a
            href="#programs"
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    scale: 1.02,
                    y: -2,
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    backgroundColor: 'rgba(41, 38, 35, 0.95)',
                    transition: { duration: 0.2 },
                  }
            }
            whileTap={shouldReduceMotion ? {} : { scale: 0.98, y: 0 }}
            className="inline-flex items-center justify-center h-[54px] px-8 bg-[#202020]/90 backdrop-blur-md text-[#f4f0ea] border border-white/10 font-bold text-[12px] tracking-wide rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
          >
            EXPLORE PROGRAMS
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}
