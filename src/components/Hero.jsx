import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// 8 Columns stretching full-bleed across 100vw:
// - Left & right wings (Cols 0-2 & 5-7) packed tightly with minimal vertical gap
// - Center columns (Cols 3 & 4) open wide around the central headline
// - Bleeds slightly off viewport edges (-ml-[2vw] w-[104vw]) for edge-to-edge collage density
const columnsData = [
  // Column 0: Far Left Edge (bleeding left)
  {
    colIdx: 0,
    visibility: 'hidden 2xl:flex',
    paddingY: 'py-2',
    top: {
      src: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=600&q=80',
      alt: 'Acoustic drumkit closeup',
      aspect: 'aspect-[4/3] max-h-[160px] xl:max-h-[195px]',
      entranceDirection: { y: -30, x: -25 },
      splitY: -35,
      initialY: -5,
      staggerIndex: 0,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
      alt: 'Acoustic guitar fingerstyle',
      aspect: 'aspect-[4/3] max-h-[160px] xl:max-h-[195px]',
      entranceDirection: { y: 30, x: -25 },
      splitY: 35,
      initialY: 5,
      staggerIndex: 8,
    },
  },
  // Column 1: Outer Left
  {
    colIdx: 1,
    visibility: 'hidden xl:flex',
    paddingY: 'py-4 lg:py-6',
    top: {
      src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      alt: 'Live drum solo performance',
      aspect: 'aspect-[4/3] max-h-[155px] lg:max-h-[185px]',
      entranceDirection: { y: -35, x: -20 },
      splitY: -55,
      initialY: -8,
      staggerIndex: 1,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      alt: 'Concert stage illumination',
      aspect: 'aspect-[4/3] max-h-[155px] lg:max-h-[185px]',
      entranceDirection: { y: 35, x: -20 },
      splitY: 55,
      initialY: 8,
      staggerIndex: 9,
    },
  },
  // Column 2: Mid-Outer Left
  {
    colIdx: 2,
    visibility: 'hidden md:flex',
    paddingY: 'py-7 lg:py-10',
    top: {
      src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
      alt: 'Contemporary dance stage',
      aspect: 'aspect-[4/3] max-h-[150px] lg:max-h-[180px]',
      entranceDirection: { y: -45, x: -12 },
      splitY: -95,
      initialY: -10,
      staggerIndex: 2,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
      alt: 'Grand piano practice',
      aspect: 'aspect-[4/3] max-h-[150px] lg:max-h-[180px]',
      entranceDirection: { y: 45, x: -12 },
      splitY: 95,
      initialY: 10,
      staggerIndex: 10,
    },
  },
  // Column 3: Inner Left (closest to headline)
  {
    colIdx: 3,
    visibility: 'flex',
    paddingY: 'py-12 lg:py-20',
    top: {
      src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
      alt: 'Festival crowd and musician',
      aspect: 'aspect-[4/3] max-h-[145px] lg:max-h-[175px]',
      entranceDirection: { y: -55, x: -6 },
      splitY: -160,
      initialY: -16,
      staggerIndex: 3,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80',
      alt: 'Synthesizer keys in studio',
      aspect: 'aspect-[4/3] max-h-[145px] lg:max-h-[175px]',
      entranceDirection: { y: 55, x: -6 },
      splitY: 160,
      initialY: 16,
      staggerIndex: 11,
    },
  },
  // Column 4: Inner Right (closest to headline)
  {
    colIdx: 4,
    visibility: 'flex',
    paddingY: 'py-12 lg:py-20',
    top: {
      src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
      alt: 'Band live sound stage',
      aspect: 'aspect-[4/3] max-h-[145px] lg:max-h-[175px]',
      entranceDirection: { y: -55, x: 6 },
      splitY: -160,
      initialY: -16,
      staggerIndex: 4,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
      alt: 'Sound engineering mixing desk',
      aspect: 'aspect-[4/3] max-h-[145px] lg:max-h-[175px]',
      entranceDirection: { y: 55, x: 6 },
      splitY: 160,
      initialY: 16,
      staggerIndex: 12,
    },
  },
  // Column 5: Mid-Outer Right
  {
    colIdx: 5,
    visibility: 'hidden md:flex',
    paddingY: 'py-7 lg:py-10',
    top: {
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      alt: 'Youth strings rehearsal',
      aspect: 'aspect-[4/3] max-h-[150px] lg:max-h-[180px]',
      entranceDirection: { y: -45, x: 12 },
      splitY: -95,
      initialY: -10,
      staggerIndex: 5,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
      alt: 'Brass saxophone performance',
      aspect: 'aspect-[4/3] max-h-[150px] lg:max-h-[180px]',
      entranceDirection: { y: 45, x: 12 },
      splitY: 95,
      initialY: 10,
      staggerIndex: 13,
    },
  },
  // Column 6: Outer Right
  {
    colIdx: 6,
    visibility: 'hidden xl:flex',
    paddingY: 'py-4 lg:py-6',
    top: {
      src: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80',
      alt: 'Vocal studio recording mic',
      aspect: 'aspect-[4/3] max-h-[155px] lg:max-h-[185px]',
      entranceDirection: { y: -35, x: 20 },
      splitY: -55,
      initialY: -8,
      staggerIndex: 6,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80',
      alt: 'Cellist orchestra session',
      aspect: 'aspect-[4/3] max-h-[155px] lg:max-h-[185px]',
      entranceDirection: { y: 35, x: 20 },
      splitY: 55,
      initialY: 8,
      staggerIndex: 14,
    },
  },
  // Column 7: Far Right Edge (bleeding right)
  {
    colIdx: 7,
    visibility: 'hidden 2xl:flex',
    paddingY: 'py-2',
    top: {
      src: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?auto=format&fit=crop&w=600&q=80',
      alt: 'Electric bass guitarist on stage',
      aspect: 'aspect-[4/3] max-h-[160px] xl:max-h-[195px]',
      entranceDirection: { y: -30, x: 25 },
      splitY: -35,
      initialY: -5,
      staggerIndex: 7,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80',
      alt: 'Stage performance lighting',
      aspect: 'aspect-[4/3] max-h-[160px] xl:max-h-[195px]',
      entranceDirection: { y: 30, x: 25 },
      splitY: 35,
      initialY: 5,
      staggerIndex: 15,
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

  // 2. Scroll Parallax across 8 columns
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const scrollCol0 = useTransform(scrollYProgress, [0, 1], [0, -35])
  const scrollCol1 = useTransform(scrollYProgress, [0, 1], [0, 30])
  const scrollCol2 = useTransform(scrollYProgress, [0, 1], [0, -40])
  const scrollCol3 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const scrollCol4 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const scrollCol5 = useTransform(scrollYProgress, [0, 1], [0, -40])
  const scrollCol6 = useTransform(scrollYProgress, [0, 1], [0, 30])
  const scrollCol7 = useTransform(scrollYProgress, [0, 1], [0, -35])

  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, -40])

  // Mouse parallax across 8 columns
  const col0MouseX = useTransform(smoothNormX, [-1, 1], [10, -10])
  const col0MouseY = useTransform(smoothNormY, [-1, 1], [10, -10])
  const col1MouseX = useTransform(smoothNormX, [-1, 1], [-8, 8])
  const col1MouseY = useTransform(smoothNormY, [-1, 1], [-8, 8])
  const col2MouseX = useTransform(smoothNormX, [-1, 1], [6, -6])
  const col2MouseY = useTransform(smoothNormY, [-1, 1], [6, -6])
  const col3MouseX = useTransform(smoothNormX, [-1, 1], [-4, 4])
  const col3MouseY = useTransform(smoothNormY, [-1, 1], [-4, 4])
  const col4MouseX = useTransform(smoothNormX, [-1, 1], [4, -4])
  const col4MouseY = useTransform(smoothNormY, [-1, 1], [4, -4])
  const col5MouseX = useTransform(smoothNormX, [-1, 1], [-6, 6])
  const col5MouseY = useTransform(smoothNormY, [-1, 1], [-6, 6])
  const col6MouseX = useTransform(smoothNormX, [-1, 1], [8, -8])
  const col6MouseY = useTransform(smoothNormY, [-1, 1], [8, -8])
  const col7MouseX = useTransform(smoothNormX, [-1, 1], [-10, 10])
  const col7MouseY = useTransform(smoothNormY, [-1, 1], [-10, 10])

  const columnParallax = [
    { scrollY: scrollCol0, mouseX: col0MouseX, mouseY: col0MouseY },
    { scrollY: scrollCol1, mouseX: col1MouseX, mouseY: col1MouseY },
    { scrollY: scrollCol2, mouseX: col2MouseX, mouseY: col2MouseY },
    { scrollY: scrollCol3, mouseX: col3MouseX, mouseY: col3MouseY },
    { scrollY: scrollCol4, mouseX: col4MouseX, mouseY: col4MouseY },
    { scrollY: scrollCol5, mouseX: col5MouseX, mouseY: col5MouseY },
    { scrollY: scrollCol6, mouseX: col6MouseX, mouseY: col6MouseY },
    { scrollY: scrollCol7, mouseX: col7MouseX, mouseY: col7MouseY },
  ]

  useEffect(() => {
    const checkHover = () => {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    }
    checkHover()
    window.addEventListener('resize', checkHover)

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

  const renderCard = (card, isTop) => {
    const entranceDelay = 0.15 + card.staggerIndex * 0.035

    if (shouldReduceMotion) {
      return (
        <div
          key={card.src}
          className={`w-full ${card.aspect} rounded-xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-xl shrink-0`}
        >
          <img src={card.src} alt={card.alt} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )
    }

    // Awal: top ditarik ke bawah (+80px), bottom ditarik ke atas (-80px) agar saling menempel tanpa celah di tengah
    const flushY = isTop ? 80 : -80

    return (
      <motion.div
        key={card.src}
        initial={{
          opacity: 0,
          y: flushY,
          scale: 1.15,
        }}
        animate={{
          opacity: [0, 1, 1, 1],
          x: [card.entranceDirection.x, 0, 0, 0],
          y: [flushY, flushY, isTop ? 6 : -6, card.splitY], // 1. Menempel rapat -> 2. Settle saat scale down -> 3. Translasi split
          scale: [1.15, 1.15, 1.0, 1.0],
        }}
        transition={{
          duration: 3.2,
          times: [0, 0.28, 0.58, 1.0], // 0-28% rapat tanpa gap, 28-58% scale down, 58-100% translasi split
          delay: entranceDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={
          isInteractive && !shouldReduceMotion
            ? {
                scale: 1.05,
                borderColor: 'rgba(196, 127, 77, 0.65)',
                transition: { duration: 0.25 },
              }
            : {}
        }
        className={`w-full ${card.aspect} rounded-xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-[0_16px_40px_rgba(0,0,0,0.85)] shrink-0 pointer-events-auto cursor-pointer transition-colors duration-300`}
      >
        <img
          src={card.src}
          alt={card.alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading={card.staggerIndex < 6 ? 'eager' : 'lazy'}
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
      {/* Cursor Spotlight */}
      {canHover && isInteractive && !shouldReduceMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute pointer-events-none z-[1] rounded-full mix-blend-screen"
          style={{
            width: 380,
            height: 380,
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

      {/* Radial Scrim Behind Center Headline */}
      <div
        className="absolute inset-0 z-[20] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.88)_0%,rgba(17,17,17,0.5)_50%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* 
        CENTRAL HERO CONTENT (z-30):
        - Encircled by 8 columns of lively music collage
        - Center opening kept clean and unobstructed
      */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="absolute inset-0 z-[30] flex items-center justify-center pointer-events-none"
      >
        <div className="max-w-[820px] w-full mx-auto px-5 text-center flex flex-col items-center pointer-events-auto">
          {/* Eyebrow */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold text-[11px] sm:text-[13px] tracking-[0.24em] text-[#c47f4d] uppercase mb-4"
          >
            Music &bull; Movement &bull; Performance
          </motion.p>

          {/* Headline Reveal */}
          <h1 className="font-['Bebas_Neue'] text-[68px] sm:text-[92px] lg:text-[116px] leading-[0.92] tracking-tight">
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block text-[#f4f0ea]"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.85,
                  delay: 2.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                FIND YOUR
              </motion.span>
            </span>

            <span className="block overflow-hidden py-1">
              <motion.span
                className="block text-[#c47f4d]"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.85,
                  delay: 3.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                RHYTHM.
              </motion.span>
            </span>
          </h1>

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 3.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[16px] sm:text-[19px] lg:text-[21px] leading-relaxed text-[#b5ada4] mt-5 max-w-[600px]"
          >
            Build confidence, creativity and skill through music and performing arts.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 3.6,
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
              className="inline-flex items-center justify-center h-[52px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[13px] tracking-wide rounded shadow-lg shadow-[#c47f4d]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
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
              className="inline-flex items-center justify-center h-[52px] px-8 bg-[#202020]/80 backdrop-blur-sm border border-white/10 text-[#f4f0ea] font-bold text-[13px] tracking-wide rounded hover:border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
            >
              EXPLORE PROGRAMS
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* 
        EIGHT-COLUMN FULL-BLEED IMAGE COLLAGE (Dense & Packed):
        - Awal (0-28%): scale 1.25 menutupi seluruh screen tanpa ada gap
        - Fase 1 (28-58%): scale down ke 1.0, memunculkan gap antar kartu
        - Fase 2 (58-100%): translasi split atas-bawah melingkari teks tengah
      */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.25 }}
        animate={shouldReduceMotion ? { scale: 1 } : { scale: [1.25, 1.25, 1.0, 1.0] }}
        transition={{
          duration: 3.2,
          times: [0, 0.28, 0.58, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-[10] pointer-events-none flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)]"
      >
        <div className="flex justify-between items-center gap-2 sm:gap-2.5 lg:gap-3.5 px-1 sm:px-2 lg:px-4 w-full h-full pointer-events-none">
          {columnsData.map((col, idx) => (
            <motion.div
              key={col.colIdx}
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[idx].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[idx].mouseX,
              }}
              className={`flex flex-col justify-between h-full ${col.paddingY} flex-1 min-w-[90px] max-w-[220px] pointer-events-none ${col.visibility} opacity-40 md:opacity-100 transition-opacity duration-500`}
            >
              {/* Top Card */}
              <div className="w-full pointer-events-auto">
                {renderCard(col.top, true)}
              </div>

              {/* Bottom Card */}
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
