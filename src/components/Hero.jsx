import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// 4 Columns, each having exactly 1 TOP tile and 1 BOTTOM tile (total 8 cards)
// Creates the exact horizontal split from hero-load-animation.framer.website:
// - Top cards move UP to the top edge
// - Bottom cards move DOWN to the bottom edge
// - Center remains completely pristine and unobstructed for the headline and CTA
const columnsData = [
  // Column 1 (Left Outer - visible on desktop)
  {
    colIdx: 0,
    top: {
      src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
      alt: 'Live drum solo performance',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: -40, x: -20 },
      splitY: -140,
      staggerIndex: 0,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
      alt: 'Acoustic concert lighting',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: 40, x: -20 },
      splitY: 140,
      staggerIndex: 4,
    },
  },
  // Column 2 (Left Inner)
  {
    colIdx: 1,
    top: {
      src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
      alt: 'Contemporary dance stage',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: -50, x: -10 },
      splitY: -150,
      staggerIndex: 1,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=800&q=80',
      alt: 'Grand piano practice',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: 50, x: -10 },
      splitY: 150,
      staggerIndex: 5,
    },
  },
  // Column 3 (Right Inner)
  {
    colIdx: 2,
    top: {
      src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=800&q=80',
      alt: 'Band live sound stage',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: -50, x: 10 },
      splitY: -150,
      staggerIndex: 2,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
      alt: 'Sound engineering mixing desk',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: 50, x: 10 },
      splitY: 150,
      staggerIndex: 6,
    },
  },
  // Column 4 (Right Outer - visible on desktop)
  {
    colIdx: 3,
    top: {
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
      alt: 'Youth strings rehearsal',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: -40, x: 20 },
      splitY: -140,
      staggerIndex: 3,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
      alt: 'Brass orchestra masterclass',
      aspect: 'aspect-[16/10] max-h-[150px] lg:max-h-[190px] xl:max-h-[210px]',
      entranceDirection: { y: 40, x: 20 },
      splitY: 140,
      staggerIndex: 7,
    },
  },
]

export default function Hero() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [canHover, setCanHover] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)

  // 1. Mouse Spotlight tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { damping: 28, stiffness: 180, mass: 0.6 }
  const spotlightX = useSpring(mouseX, springConfig)
  const spotlightY = useSpring(mouseY, springConfig)

  // Normalized offset [-1 to 1] for subtle mouse parallax
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const smoothNormX = useSpring(normX, springConfig)
  const smoothNormY = useSpring(normY, springConfig)

  // 2. Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const scrollCol1 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const scrollCol2 = useTransform(scrollYProgress, [0, 1], [0, 40])
  const scrollCol3 = useTransform(scrollYProgress, [0, 1], [0, -40])
  const scrollCol4 = useTransform(scrollYProgress, [0, 1], [0, 60])

  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, -40])

  // Mouse parallax (subtle 6px to 12px)
  const col1MouseX = useTransform(smoothNormX, [-1, 1], [8, -8])
  const col1MouseY = useTransform(smoothNormY, [-1, 1], [8, -8])
  const col2MouseX = useTransform(smoothNormX, [-1, 1], [-8, 8])
  const col2MouseY = useTransform(smoothNormY, [-1, 1], [-8, 8])
  const col3MouseX = useTransform(smoothNormX, [-1, 1], [8, -8])
  const col3MouseY = useTransform(smoothNormY, [-1, 1], [8, -8])
  const col4MouseX = useTransform(smoothNormX, [-1, 1], [-8, 8])
  const col4MouseY = useTransform(smoothNormY, [-1, 1], [-8, 8])

  const columnParallax = [
    { scrollY: scrollCol1, mouseX: col1MouseX, mouseY: col1MouseY },
    { scrollY: scrollCol2, mouseX: col2MouseX, mouseY: col2MouseY },
    { scrollY: scrollCol3, mouseX: col3MouseX, mouseY: col3MouseY },
    { scrollY: scrollCol4, mouseX: col4MouseX, mouseY: col4MouseY },
  ]

  useEffect(() => {
    const checkHover = () => {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    }
    checkHover()
    window.addEventListener('resize', checkHover)

    // Interactive state diaktifkan setelah animasi intro selesai
    const timer = setTimeout(() => {
      setIsInteractive(true)
    }, 3700)

    return () => {
      window.removeEventListener('resize', checkHover)
      clearTimeout(timer)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (!containerRef.current || !canHover || !isInteractive || shouldReduceMotion) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    mouseX.set(x)
    mouseY.set(y)

    normX.set((x / rect.width) * 2 - 1)
    normY.set((y / rect.height) * 2 - 1)
  }

  // Render individual card matching the clean Framer website cards:
  // - Top card stays in upper zone, then separates cleanly further UP
  // - Bottom card stays in lower zone, then separates cleanly further DOWN
  // - Settles before split, then performs the horizontal split at 68-100%
  const renderCard = (card, isTop) => {
    const entranceDelay = 0.35 + card.staggerIndex * 0.07

    if (shouldReduceMotion) {
      return (
        <div
          key={card.src}
          className={`w-full ${card.aspect} rounded-2xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-2xl shrink-0`}
        >
          <img src={card.src} alt={card.alt} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )
    }

    const initialY = isTop ? -10 : 10

    return (
      <motion.div
        key={card.src}
        initial={{
          opacity: 0,
          y: card.entranceDirection.y,
          x: card.entranceDirection.x,
          scale: 0.9,
          clipPath: 'inset(100% 0% 0% 0%)',
        }}
        animate={{
          opacity: [0, 1, 1, 1],
          x: [card.entranceDirection.x, 0, 0, 0],
          y: [card.entranceDirection.y, initialY, initialY, card.splitY],
          scale: [0.9, 1, 1, 1],
          clipPath: [
            'inset(100% 0% 0% 0%)',
            'inset(0% 0% 0% 0%)',
            'inset(0% 0% 0% 0%)',
            'inset(0% 0% 0% 0%)',
          ],
        }}
        transition={{
          duration: 3.1,
          times: [0, 0.32, 0.68, 1], // entrance (0-32%), hold (32-68%), split (68-100%)
          delay: entranceDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={
          isInteractive && !shouldReduceMotion
            ? {
                scale: 1.03,
                borderColor: 'rgba(196, 127, 77, 0.55)',
                transition: { duration: 0.25 },
              }
            : {}
        }
        className={`w-full ${card.aspect} rounded-2xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-[0_20px_50px_rgba(0,0,0,0.85)] shrink-0 pointer-events-auto cursor-pointer transition-colors duration-300`}
      >
        <img
          src={card.src}
          alt={card.alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading={card.staggerIndex < 4 ? 'eager' : 'lazy'}
        />
      </motion.div>
    )
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen min-h-screen bg-[#111] overflow-hidden flex items-center justify-center select-none"
      aria-label="Bali Rudiment Hero Section"
    >
      {/* Cursor-Following Orange Spotlight (Active at 91-100%) */}
      {canHover && isInteractive && !shouldReduceMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute pointer-events-none z-[1] rounded-full mix-blend-screen"
          style={{
            width: 340,
            height: 340,
            left: spotlightX,
            top: spotlightY,
            x: '-50%',
            y: '-50%',
            background:
              'radial-gradient(circle, rgba(196, 127, 77, 0.18) 0%, rgba(196, 127, 77, 0.08) 45%, rgba(196, 127, 77, 0) 70%)',
            filter: 'blur(35px)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Soft Radial Scrim Behind Center Text for Uncompromised Legibility */}
      <div
        className="absolute inset-0 z-[20] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.82)_0%,rgba(17,17,17,0.4)_50%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* 
        CENTRAL HERO CONTENT:
        - Positioned cleanly with higher z-index (z-30) above cards
        - 100% unobstructed, crisp, and accessible
      */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="absolute inset-0 z-[30] flex items-center justify-center pointer-events-none"
      >
        <div className="max-w-[880px] w-full mx-auto px-5 text-center flex flex-col items-center pointer-events-auto">
          {/* Eyebrow: Appears at 73% right as the split completes */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold text-[11px] sm:text-[13px] tracking-[0.24em] text-[#c47f4d] uppercase mb-4"
          >
            Music &bull; Movement &bull; Performance
          </motion.p>

          {/* 
            73-83%: HEADLINE REVEAL
            - "FIND YOUR" appears first
            - "RHYTHM." appears slightly afterward in burnt orange
            - Strict vertical text-mask reveal (overflow-hidden)
          */}
          <h1 className="font-['Bebas_Neue'] text-[68px] sm:text-[96px] lg:text-[120px] leading-[0.92] tracking-tight">
            {/* Line 1: "FIND YOUR" */}
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block text-[#f4f0ea]"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.85,
                  delay: 2.95, // 73% timeline marker
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                FIND YOUR
              </motion.span>
            </span>

            {/* Line 2: "RHYTHM." in Burnt Orange #C47F4D */}
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block text-[#c47f4d]"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.85,
                  delay: 3.12, // slightly afterward
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                RHYTHM.
              </motion.span>
            </span>
          </h1>

          {/* 83-91%: Supporting Description Fade In */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 3.42, // 83% timeline marker
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[17px] sm:text-[20px] lg:text-[22px] leading-relaxed text-[#b5ada4] mt-5 max-w-[640px]"
          >
            Build confidence, creativity and skill through music and performing arts.
          </motion.p>

          {/* 83-91%: Call-to-Action Buttons Fade In */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 3.6, // right after description
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10"
          >
            <motion.a
              href="#book"
              whileHover={
                isInteractive && !shouldReduceMotion
                  ? {
                      scale: 1.02,
                      y: -2,
                      backgroundColor: '#d88f5d',
                      transition: { duration: 0.2 },
                    }
                  : {}
              }
              whileTap={isInteractive && !shouldReduceMotion ? { scale: 0.98, y: 0 } : {}}
              className="inline-flex items-center justify-center h-[54px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[13px] tracking-wide rounded shadow-lg shadow-[#c47f4d]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
            >
              BOOK A TRIAL ↗
            </motion.a>

            <motion.a
              href="#programs"
              whileHover={
                isInteractive && !shouldReduceMotion
                  ? {
                      scale: 1.02,
                      y: -2,
                      borderColor: 'rgba(255, 255, 255, 0.25)',
                      backgroundColor: 'rgba(41, 38, 35, 0.95)',
                      transition: { duration: 0.2 },
                    }
                  : {}
              }
              whileTap={isInteractive && !shouldReduceMotion ? { scale: 0.98, y: 0 } : {}}
              className="inline-flex items-center justify-center h-[54px] px-8 bg-[#202020]/90 backdrop-blur-md text-[#f4f0ea] border border-white/10 font-bold text-[12px] tracking-wide rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
            >
              EXPLORE PROGRAMS
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* 
        FOUR-COLUMN IMAGE COLLAGE (Matching hero-load-animation.framer.website):
        - 4 Columns: Col 1 & 2 on left, Col 3 & 4 on right
        - Each column has 1 TOP card and 1 BOTTOM card
        - Behind the text layer (z-10) with vertical edge fade mask
        - Columns split cleanly up and down, keeping the center corridor open
      */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.04 }}
        animate={shouldReduceMotion ? { scale: 1 } : { scale: [1.04, 1.04, 1.0, 1.0] }}
        transition={{
          duration: 3.1,
          times: [0, 0.58, 0.68, 1], // scales down at 50-60% into settled grid
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-[10] pointer-events-none flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
      >
        <div className="flex justify-between items-center gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] w-full mx-auto h-full pointer-events-none">
          {columnsData.map((col, idx) => (
            <motion.div
              key={col.colIdx}
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[idx].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[idx].mouseX,
              }}
              className={`flex flex-col justify-between h-full py-6 sm:py-8 lg:py-12 flex-1 max-w-[340px] pointer-events-none ${
                col.colIdx === 0 || col.colIdx === 3 ? 'hidden xl:flex' : 'flex'
              } opacity-40 md:opacity-100 transition-opacity duration-500`}
            >
              {/* Top Card: moves UP during split */}
              <div className="w-full pointer-events-auto">
                {renderCard(col.top, true)}
              </div>

              {/* Bottom Card: moves DOWN during split */}
              <div className="w-full pointer-events-auto">
                {renderCard(col.bottom, false)}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
