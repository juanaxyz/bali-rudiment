import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// Exactly 4 columns with asymmetric heights and curated photos
// Each column is explicitly separated into UPPER and LOWER tiles for the horizontal split
const fourColumns = [
  // Column 1 (Left Outer)
  {
    colIdx: 0,
    offsetClass: 'pt-0 lg:-mt-10',
    upper: [
      {
        src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
        alt: 'Drum solo performance',
        aspect: 'aspect-[4/5]',
        splitY: -150,
        entranceDirection: { y: 40, x: -20 },
        staggerIndex: 0,
      },
      {
        src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
        alt: 'Acoustic guitar rehearsal',
        aspect: 'aspect-[4/3]',
        splitY: -120,
        entranceDirection: { y: 30, x: -10 },
        staggerIndex: 4,
      },
    ],
    lower: [
      {
        src: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
        alt: 'Student grand piano',
        aspect: 'aspect-[1/1]',
        splitY: 140,
        entranceDirection: { y: 50, x: -15 },
        staggerIndex: 8,
      },
    ],
  },
  // Column 2 (Left Inner)
  {
    colIdx: 1,
    offsetClass: 'pt-10 lg:pt-14',
    upper: [
      {
        src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
        alt: 'Contemporary dance stage',
        aspect: 'aspect-[3/4]',
        splitY: -160,
        entranceDirection: { y: -30, x: -10 },
        staggerIndex: 1,
      },
    ],
    lower: [
      {
        src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
        alt: 'Soundboard audio production',
        aspect: 'aspect-[4/3]',
        splitY: 130,
        entranceDirection: { y: 40, x: -5 },
        staggerIndex: 5,
      },
      {
        src: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80',
        alt: 'Annual student recital',
        aspect: 'aspect-[16/10]',
        splitY: 160,
        entranceDirection: { y: 60, x: 0 },
        staggerIndex: 9,
      },
    ],
  },
  // Column 3 (Right Inner)
  {
    colIdx: 2,
    offsetClass: 'pt-4 lg:-mt-6',
    upper: [
      {
        src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
        alt: 'Band live performance',
        aspect: 'aspect-[16/10]',
        splitY: -160,
        entranceDirection: { y: -40, x: 10 },
        staggerIndex: 2,
      },
      {
        src: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
        alt: 'Guitar strings close-up',
        aspect: 'aspect-[3/4]',
        splitY: -125,
        entranceDirection: { y: 30, x: 15 },
        staggerIndex: 6,
      },
    ],
    lower: [
      {
        src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        alt: 'Teacher student coaching',
        aspect: 'aspect-[4/5]',
        splitY: 150,
        entranceDirection: { y: 50, x: 10 },
        staggerIndex: 10,
      },
    ],
  },
  // Column 4 (Right Outer)
  {
    colIdx: 3,
    offsetClass: 'pt-14 lg:pt-20',
    upper: [
      {
        src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        alt: 'Youth strings rehearsal',
        aspect: 'aspect-[1/1]',
        splitY: -145,
        entranceDirection: { y: 35, x: 20 },
        staggerIndex: 3,
      },
    ],
    lower: [
      {
        src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
        alt: 'Orchestra masterclass',
        aspect: 'aspect-[4/3]',
        splitY: 135,
        entranceDirection: { y: 45, x: 15 },
        staggerIndex: 7,
      },
      {
        src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
        alt: 'Vocal performance',
        aspect: 'aspect-[4/5]',
        splitY: 165,
        entranceDirection: { y: 60, x: 25 },
        staggerIndex: 11,
      },
    ],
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

  const scrollCol1 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const scrollCol2 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const scrollCol3 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const scrollCol4 = useTransform(scrollYProgress, [0, 1], [0, 80])

  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, -40])

  // Mouse parallax (subtle 8px to 14px)
  const col1MouseX = useTransform(smoothNormX, [-1, 1], [8, -8])
  const col1MouseY = useTransform(smoothNormY, [-1, 1], [10, -10])
  const col2MouseX = useTransform(smoothNormX, [-1, 1], [-10, 10])
  const col2MouseY = useTransform(smoothNormY, [-1, 1], [-12, 12])
  const col3MouseX = useTransform(smoothNormX, [-1, 1], [8, -8])
  const col3MouseY = useTransform(smoothNormY, [-1, 1], [10, -10])
  const col4MouseX = useTransform(smoothNormX, [-1, 1], [-8, 8])
  const col4MouseY = useTransform(smoothNormY, [-1, 1], [-10, 10])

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

    // Interactive state activates at 91-100% of the timeline (~3.7s)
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

  // Render tile with coordinated keyframe timeline:
  // 10-25%: Entrance (opacity 0->1, clipPath reveal, subtle offset)
  // 25-50%: Grid Formation (settled in masonry)
  // 50-60%: Scale-down handled by container
  // 60-73%: HORIZONTAL SPLIT (Upper moves translateY negative, Lower moves translateY positive)
  const renderTile = (tile, isUpper) => {
    const entranceDelay = 0.35 + tile.staggerIndex * 0.08

    if (shouldReduceMotion) {
      return (
        <div
          key={tile.src}
          className={`w-full ${tile.aspect} rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0`}
        >
          <img src={tile.src} alt={tile.alt} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )
    }

    return (
      <motion.div
        key={tile.src}
        initial={{
          opacity: 0,
          y: tile.entranceDirection.y,
          x: tile.entranceDirection.x,
          scale: 1.06,
          clipPath: 'inset(100% 0% 0% 0%)',
        }}
        animate={{
          opacity: [0, 1, 1, 1],
          x: [tile.entranceDirection.x, 0, 0, 0],
          y: [tile.entranceDirection.y, 0, 0, tile.splitY],
          scale: [1.06, 1, 1, 1],
          clipPath: [
            'inset(100% 0% 0% 0%)',
            'inset(0% 0% 0% 0%)',
            'inset(0% 0% 0% 0%)',
            'inset(0% 0% 0% 0%)',
          ],
        }}
        transition={{
          duration: 3.0,
          times: [0, 0.32, 0.72, 1], // 0-25% entrance, 25-60% hold, 60-73% horizontal split
          delay: isUpper ? entranceDelay : entranceDelay + 0.05,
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
        className={`w-full ${tile.aspect} rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-[0_20px_50px_rgba(0,0,0,0.85)] shrink-0 pointer-events-auto cursor-pointer transition-colors duration-300`}
      >
        <img
          src={tile.src}
          alt={tile.alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading={tile.staggerIndex < 4 ? 'eager' : 'lazy'}
        />
      </motion.div>
    )
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[760px] lg:h-[860px] bg-[#111] overflow-hidden flex items-center justify-center select-none"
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

      {/* 
        CENTRAL HERO CONTENT (Layer di belakang ubin gambar):
        - Terletak di z-[5] di belakang grid ubin gambar (z-[20])
        - Teks berada di belakang dan tersingkap saat ubin gambar split ke atas dan ke bawah
      */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none"
      >
        <div className="max-w-[880px] w-full mx-auto px-5 text-center flex flex-col items-center pointer-events-auto">
          {/* Eyebrow: Appears at 73% right as the split finishes */}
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
          <h1 className="font-['Bebas_Neue'] text-[64px] sm:text-[92px] lg:text-[116px] leading-[0.92] tracking-tight">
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
            className="text-[17px] sm:text-[21px] lg:text-[23px] leading-relaxed text-[#b5ada4] mt-5 max-w-[640px]"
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
        FOUR-COLUMN ASYMMETRIC IMAGE COLLAGE (Layer di depan teks z-[20]):
        - Ubin gambar menutupi teks saat grid berkumpul (0–60%)
        - Menyingkap teks di belakangnya saat horizontal split (60–73%)
        - pointer-events-none pada container agar klik CTA di z-[5] tembus melalui celah tengah
      */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.05 }}
        animate={shouldReduceMotion ? { scale: 1 } : { scale: [1.05, 1.05, 1.0, 1.0] }}
        transition={{
          duration: 3.0,
          times: [0, 0.58, 0.68, 1], // scales down at 50-60% (~1.8s - 2.1s)
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-[20] pointer-events-none opacity-85 lg:opacity-95 flex items-center justify-center"
        style={{
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0) 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0) 96%)',
        }}
      >
        <div className="flex justify-center items-center gap-4 md:gap-6 lg:gap-[24px] px-4 md:px-8 max-w-[1560px] w-full mx-auto h-full pointer-events-none">
          {/* LEFT GROUP: Column 1 and Column 2 (Tight horizontal gap 24px) */}
          <div className="flex gap-4 md:gap-6 lg:gap-[24px] flex-1 justify-end max-w-[560px] pointer-events-none">
            {/* Column 1 */}
            <motion.div
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[0].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[0].mouseX,
              }}
              className={`flex flex-col gap-4 md:gap-6 w-[150px] sm:w-[190px] lg:w-[240px] shrink-0 pointer-events-none ${fourColumns[0].offsetClass}`}
            >
              {fourColumns[0].upper.map((tile) => renderTile(tile, true))}
              {fourColumns[0].lower.map((tile) => renderTile(tile, false))}
            </motion.div>

            {/* Column 2 */}
            <motion.div
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[1].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[1].mouseX,
              }}
              className={`flex flex-col gap-4 md:gap-6 w-[150px] sm:w-[190px] lg:w-[240px] shrink-0 pointer-events-none ${fourColumns[1].offsetClass}`}
            >
              {fourColumns[1].upper.map((tile) => renderTile(tile, true))}
              {fourColumns[1].lower.map((tile) => renderTile(tile, false))}
            </motion.div>
          </div>

          {/* 
            ASYMMETRIC WIDE CENTER GAP (Column 2 to Column 3):
            ~3-4x wider than the outer gaps (approx 80px - 110px on desktop)
            Creates distinct visual separation framing the center headline
          */}
          <div
            className="hidden lg:block w-[72px] xl:w-[104px] shrink-0 pointer-events-none"
            aria-hidden="true"
          />

          {/* RIGHT GROUP: Column 3 and Column 4 (Tight horizontal gap 24px) */}
          <div className="flex gap-4 md:gap-6 lg:gap-[24px] flex-1 justify-start max-w-[560px] pointer-events-none">
            {/* Column 3 */}
            <motion.div
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[2].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[2].mouseX,
              }}
              className={`flex flex-col gap-4 md:gap-6 w-[150px] sm:w-[190px] lg:w-[240px] shrink-0 pointer-events-none ${fourColumns[2].offsetClass}`}
            >
              {fourColumns[2].upper.map((tile) => renderTile(tile, true))}
              {fourColumns[2].lower.map((tile) => renderTile(tile, false))}
            </motion.div>

            {/* Column 4 */}
            <motion.div
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[3].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[3].mouseX,
              }}
              className={`flex flex-col gap-4 md:gap-6 w-[150px] sm:w-[190px] lg:w-[240px] shrink-0 pointer-events-none ${fourColumns[3].offsetClass}`}
            >
              {fourColumns[3].upper.map((tile) => renderTile(tile, true))}
              {fourColumns[3].lower.map((tile) => renderTile(tile, false))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
