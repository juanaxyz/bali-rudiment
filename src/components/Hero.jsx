import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// 6 Columns forming an elliptical aperture encircling the center text:
// - Outer columns (0 & 5): small vertical gap, cards closer to vertical center
// - Mid columns (1 & 4): medium vertical gap
// - Inner columns (2 & 3): large vertical gap, maximum clearance for the headline
// Density increased, horizontal distance to text tightened.
const columnsData = [
  // Column 0: Far Left Outer (visible on lg+)
  {
    colIdx: 0,
    paddingY: 'py-2 lg:py-5',
    top: {
      src: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=600&q=80',
      alt: 'Acoustic drumkit closeup',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: -30, x: -20 },
      splitY: -45,
      initialY: -5,
      staggerIndex: 0,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
      alt: 'Acoustic guitar fingerstyle',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: 30, x: -20 },
      splitY: 45,
      initialY: 5,
      staggerIndex: 6,
    },
  },
  // Column 1: Mid Left (visible on sm+)
  {
    colIdx: 1,
    paddingY: 'py-6 lg:py-9',
    top: {
      src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      alt: 'Live drum solo performance',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: -40, x: -15 },
      splitY: -90,
      initialY: -10,
      staggerIndex: 1,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
      alt: 'Concert stage illumination',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: 40, x: -15 },
      splitY: 90,
      initialY: 10,
      staggerIndex: 7,
    },
  },
  // Column 2: Inner Left (closest to headline)
  {
    colIdx: 2,
    paddingY: 'py-10 lg:py-16',
    top: {
      src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
      alt: 'Contemporary dance stage',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: -50, x: -8 },
      splitY: -150,
      initialY: -15,
      staggerIndex: 2,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
      alt: 'Grand piano practice',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: 50, x: -8 },
      splitY: 150,
      initialY: 15,
      staggerIndex: 8,
    },
  },
  // Column 3: Inner Right (closest to headline)
  {
    colIdx: 3,
    paddingY: 'py-10 lg:py-16',
    top: {
      src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
      alt: 'Band live sound stage',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: -50, x: 8 },
      splitY: -150,
      initialY: -15,
      staggerIndex: 3,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
      alt: 'Sound engineering mixing desk',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: 50, x: 8 },
      splitY: 150,
      initialY: 15,
      staggerIndex: 9,
    },
  },
  // Column 4: Mid Right (visible on sm+)
  {
    colIdx: 4,
    paddingY: 'py-6 lg:py-9',
    top: {
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      alt: 'Youth strings rehearsal',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: -40, x: 15 },
      splitY: -90,
      initialY: -10,
      staggerIndex: 4,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
      alt: 'Brass saxophone performance',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: 40, x: 15 },
      splitY: 90,
      initialY: 10,
      staggerIndex: 10,
    },
  },
  // Column 5: Far Right Outer (visible on lg+)
  {
    colIdx: 5,
    paddingY: 'py-2 lg:py-5',
    top: {
      src: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80',
      alt: 'Vocal studio recording mic',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: -30, x: 20 },
      splitY: -45,
      initialY: -5,
      staggerIndex: 5,
    },
    bottom: {
      src: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80',
      alt: 'Cellist orchestra session',
      aspect: 'aspect-[4/3] max-h-[140px] lg:max-h-[175px]',
      entranceDirection: { y: 30, x: 20 },
      splitY: 45,
      initialY: 5,
      staggerIndex: 11,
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

  const scrollCol0 = useTransform(scrollYProgress, [0, 1], [0, -35])
  const scrollCol1 = useTransform(scrollYProgress, [0, 1], [0, 30])
  const scrollCol2 = useTransform(scrollYProgress, [0, 1], [0, -45])
  const scrollCol3 = useTransform(scrollYProgress, [0, 1], [0, -45])
  const scrollCol4 = useTransform(scrollYProgress, [0, 1], [0, 30])
  const scrollCol5 = useTransform(scrollYProgress, [0, 1], [0, -35])

  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, -40])

  // Mouse parallax across 6 columns
  const col0MouseX = useTransform(smoothNormX, [-1, 1], [9, -9])
  const col0MouseY = useTransform(smoothNormY, [-1, 1], [9, -9])
  const col1MouseX = useTransform(smoothNormX, [-1, 1], [-7, 7])
  const col1MouseY = useTransform(smoothNormY, [-1, 1], [-7, 7])
  const col2MouseX = useTransform(smoothNormX, [-1, 1], [5, -5])
  const col2MouseY = useTransform(smoothNormY, [-1, 1], [5, -5])
  const col3MouseX = useTransform(smoothNormX, [-1, 1], [-5, 5])
  const col3MouseY = useTransform(smoothNormY, [-1, 1], [-5, 5])
  const col4MouseX = useTransform(smoothNormX, [-1, 1], [7, -7])
  const col4MouseY = useTransform(smoothNormY, [-1, 1], [7, -7])
  const col5MouseX = useTransform(smoothNormX, [-1, 1], [-9, 9])
  const col5MouseY = useTransform(smoothNormY, [-1, 1], [-9, 9])

  const columnParallax = [
    { scrollY: scrollCol0, mouseX: col0MouseX, mouseY: col0MouseY },
    { scrollY: scrollCol1, mouseX: col1MouseX, mouseY: col1MouseY },
    { scrollY: scrollCol2, mouseX: col2MouseX, mouseY: col2MouseY },
    { scrollY: scrollCol3, mouseX: col3MouseX, mouseY: col3MouseY },
    { scrollY: scrollCol4, mouseX: col4MouseX, mouseY: col4MouseY },
    { scrollY: scrollCol5, mouseX: col5MouseX, mouseY: col5MouseY },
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

  const renderCard = (card) => {
    const entranceDelay = 0.3 + card.staggerIndex * 0.055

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
          y: [card.entranceDirection.y, card.initialY, card.initialY, card.splitY],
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
          times: [0, 0.32, 0.68, 1],
          delay: entranceDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={
          isInteractive && !shouldReduceMotion
            ? {
                scale: 1.04,
                borderColor: 'rgba(196, 127, 77, 0.6)',
                transition: { duration: 0.25 },
              }
            : {}
        }
        className={`w-full ${card.aspect} rounded-xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-[0_16px_40px_rgba(0,0,0,0.8)] shrink-0 pointer-events-auto cursor-pointer transition-colors duration-300`}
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
      {/* Cursor Spotlight */}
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

      {/* Radial Scrim Behind Center Headline */}
      <div
        className="absolute inset-0 z-[20] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.85)_0%,rgba(17,17,17,0.45)_55%,transparent_82%)]"
        aria-hidden="true"
      />

      {/* 
        CENTRAL HERO CONTENT (z-30):
        - Encircled seamlessly by the 6-column card arch
        - Center clearance wide open
      */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="absolute inset-0 z-[30] flex items-center justify-center pointer-events-none"
      >
        <div className="max-w-[840px] w-full mx-auto px-5 text-center flex flex-col items-center pointer-events-auto">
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
            className="text-[16px] sm:text-[19px] lg:text-[21px] leading-relaxed text-[#b5ada4] mt-5 max-w-[620px]"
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
        SIX-COLUMN IMAGE COLLAGE (Encircling Aperture):
        - 6 Columns: 3 on left, 3 on right
        - Outer columns have narrow vertical gap (cards closer together)
        - Inner columns have wide vertical gap (encircling the text)
        - Masked with vertical top & bottom fade
      */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.04 }}
        animate={shouldReduceMotion ? { scale: 1 } : { scale: [1.04, 1.04, 1.0, 1.0] }}
        transition={{
          duration: 3.1,
          times: [0, 0.58, 0.68, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-[10] pointer-events-none flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
      >
        <div className="flex justify-between items-center gap-2 sm:gap-3 lg:gap-4 px-2 sm:px-4 lg:px-6 max-w-[1520px] w-full mx-auto h-full pointer-events-none">
          {columnsData.map((col, idx) => (
            <motion.div
              key={col.colIdx}
              style={{
                y: shouldReduceMotion ? 0 : columnParallax[idx].scrollY,
                x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[idx].mouseX,
              }}
              className={`flex flex-col justify-between h-full ${col.paddingY} flex-1 min-w-[110px] max-w-[240px] pointer-events-none ${
                col.colIdx === 0 || col.colIdx === 5
                  ? 'hidden lg:flex'
                  : col.colIdx === 1 || col.colIdx === 4
                    ? 'hidden sm:flex'
                    : 'flex'
              } opacity-40 md:opacity-100 transition-opacity duration-500`}
            >
              {/* Top Card */}
              <div className="w-full pointer-events-auto">
                {renderCard(col.top)}
              </div>

              {/* Bottom Card */}
              <div className="w-full pointer-events-auto">
                {renderCard(col.bottom)}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
