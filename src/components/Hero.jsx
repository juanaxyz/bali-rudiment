import { useEffect, useRef, useState } from 'react'
import { columnsData } from '../data/heroCards'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'


export default function Hero() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [canHover, setCanHover] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)

  // Normalized offset [-1 to 1] for subtle mouse parallax
  const springConfig = { damping: 26, stiffness: 150, mass: 0.8 }
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const smoothNormX = useSpring(normX, springConfig)
  const smoothNormY = useSpring(normY, springConfig)

  // 2. Scroll Parallax — spring-smoothed so scroll-linked motion never steps
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  })

  const scrollCol0 = useTransform(smoothScroll, [0, 1], [0, -35])
  const scrollCol1 = useTransform(smoothScroll, [0, 1], [0, 30])
  const scrollCol2 = useTransform(smoothScroll, [0, 1], [0, -35])
  const scrollCol3 = useTransform(smoothScroll, [0, 1], [0, 30])

  const heroOpacity = useTransform(smoothScroll, [0, 0.65], [1, 0])
  const heroY = useTransform(smoothScroll, [0, 0.65], [0, -40])

  // Mouse parallax across 4 columns
  const col0MouseX = useTransform(smoothNormX, [-1, 1], [9, -9])
  const col0MouseY = useTransform(smoothNormY, [-1, 1], [9, -9])
  const col1MouseX = useTransform(smoothNormX, [-1, 1], [-7, 7])
  const col1MouseY = useTransform(smoothNormY, [-1, 1], [-7, 7])
  const col2MouseX = useTransform(smoothNormX, [-1, 1], [7, -7])
  const col2MouseY = useTransform(smoothNormY, [-1, 1], [7, -7])
  const col3MouseX = useTransform(smoothNormX, [-1, 1], [-9, 9])
  const col3MouseY = useTransform(smoothNormY, [-1, 1], [-9, 9])

  const columnParallax = [
    { scrollY: scrollCol0, mouseX: col0MouseX, mouseY: col0MouseY },
    { scrollY: scrollCol1, mouseX: col1MouseX, mouseY: col1MouseY },
    { scrollY: scrollCol2, mouseX: col2MouseX, mouseY: col2MouseY },
    { scrollY: scrollCol3, mouseX: col3MouseX, mouseY: col3MouseY },
  ]

  useEffect(() => {
    const checkHover = () => {
      setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    }
    checkHover()
    window.addEventListener('resize', checkHover)

    const timer = setTimeout(() => {
      setIsInteractive(true)
    }, 2300)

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

    normX.set((x / rect.width) * 2 - 1)
    normY.set((y / rect.height) * 2 - 1)
  }

  // Render individual card with authentic micro-rotation and diverse aspect ratio.
  // Purely decorative collage: no hover, no pointer, no cursor to avoid false affordance.
  const renderCard = (card) => {
    return (
      <div
        key={card.src}
        style={shouldReduceMotion ? undefined : { rotate: `${card.rotate}deg` }}
        className={`w-full ${card.aspect} rounded-2xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-[0_12px_36px_rgba(0,0,0,0.85)] shrink-0 pointer-events-none select-none`}
      >
        <img
          src={card.src}
          alt={card.alt}
          className="w-full h-full object-cover select-none"
          loading="eager"
        />
      </div>
    )
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-svh min-h-svh bg-[#111] overflow-hidden flex items-center justify-center select-none"
      aria-label="Bali Rudiment Hero Section"
    >
      {/* Radial scrim sits below the text so the headline stays legible on the dark
          center, but above the page background. The collage (z-10) covers both. */}
      <div
        className="absolute inset-0 z-[5] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.88)_0%,rgba(17,17,17,0.5)_50%,transparent_82%)]"
        aria-hidden="true"
      />

      {/* 
        CENTRAL HERO CONTENT (z-8, below the z-10 collage):
        - Physically covered by the card groups; uncovered as they split apart.
        - Pointer events stay off until the entrance settles, so the hidden CTA
          cannot be clicked through the photos.
      */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="absolute inset-0 z-[8] flex items-center justify-center pointer-events-none"
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className={`max-w-[820px] w-full mx-auto px-5 text-center flex flex-col items-center ${
            shouldReduceMotion || isInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Eyebrow: restyled as rule-line label (not tracked-caps chip) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 90,
              damping: 20,
              mass: 0.9,
              delay: 1.3,
            }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-[#c47f4d]/55" aria-hidden="true" />
            <span className="text-[11px] sm:text-[12px] tracking-[0.42em] text-[#b5ada4] uppercase">
              Music &nbsp;Movement &nbsp;Performance
            </span>
            <span className="h-px w-10 bg-[#c47f4d]/55" aria-hidden="true" />
          </motion.div>

          {/* Headline Reveal */}
          <h1 className="font-['Bebas_Neue'] text-[68px] sm:text-[92px] lg:text-[116px] leading-[0.92] tracking-tight">
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block text-[#f4f0ea]"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.9,
                  delay: 1.4,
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
                  duration: 0.9,
                  delay: 1.53,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                RHYTHM.
              </motion.span>
            </span>
          </h1>

          {/* Description */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 85,
              damping: 18,
              mass: 0.9,
              delay: 1.75,
            }}
            className="text-[16px] sm:text-[19px] lg:text-[21px] leading-relaxed text-[#b5ada4] mt-5 max-w-[600px]"
          >
            Build confidence, creativity and skill through music and performing arts.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 90,
              damping: 18,
              mass: 0.9,
              delay: 1.95,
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
        </motion.div>
      </motion.div>

      {/* 
        FOUR-COLUMN FULL-BLEED IMAGE COLLAGE (Matching Image 1):
        - At 0%: opacity 0, scale 0.95
        - At 10%-35%: fully visible grid with 20px uniform gap (Image 1)
        - At 35%-68%: Top group translates UP (-splitTop), Bottom group translates DOWN (+splitBottom)
        - At 68%-100%: Center opening cleared, text revealed
      */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : {
                opacity: [0, 1, 1, 1],
                scale: [0.96, 1, 1, 1],
              }
        }
        transition={{
          duration: 1.5,
          times: [0, 0.3, 0.6, 1],
          ease: [
            [0.16, 1, 0.3, 1],
            'linear',
            'linear',
          ],
        }}
        className="absolute inset-0 z-[10] pointer-events-none flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)]"
      >
        <div className="flex justify-center items-center gap-3 sm:gap-4 lg:gap-5 w-full max-w-[1580px] px-2 sm:px-4 h-full pointer-events-none">
          {columnsData.map((col, idx) => {
          // Curtain ring staging: inner columns part first, outer wings follow by 120ms
          const splitDelay = idx === 1 || idx === 2 ? 0 : 0.12
          return (
          <motion.div
            key={col.colIdx}
            style={{
              y: shouldReduceMotion ? 0 : columnParallax[idx].scrollY,
              x: shouldReduceMotion || !isInteractive ? 0 : columnParallax[idx].mouseX,
            }}
            className={`flex flex-col items-center gap-3 sm:gap-4 lg:gap-5 flex-1 min-w-[150px] max-w-[370px] h-full justify-center pointer-events-none ${col.offsetY}`}
          >
            {/* TOP GROUP: 2 cards stacked (peeking bleed + main card) */}
            <motion.div
              initial={shouldReduceMotion ? { y: 0 } : { y: 0 }}
              animate={
                shouldReduceMotion
                  ? { y: 0 }
                  : {
                      y: [0, 0, col.splitTop, col.splitTop],
                    }
              }
              transition={{
                duration: 1.9,
                times: [0, 0.14, 0.82, 1],
                ease: ['linear', [0.65, 0, 0.35, 1], 'linear'],
                delay: 0.6 + splitDelay,
              }}
              className="w-full flex flex-col gap-3 sm:gap-4 lg:gap-5 pointer-events-none"
            >
              {col.topGroup.map((card) => renderCard(card))}
            </motion.div>

            {/* BOTTOM GROUP: 2 cards stacked (main card + peeking bleed) */}
            <motion.div
              initial={shouldReduceMotion ? { y: 0 } : { y: 0 }}
              animate={
                shouldReduceMotion
                  ? { y: 0 }
                  : {
                      y: [0, 0, col.splitBottom, col.splitBottom],
                    }
              }
              transition={{
                duration: 1.9,
                times: [0, 0.14, 0.82, 1],
                ease: ['linear', [0.65, 0, 0.35, 1], 'linear'],
                delay: 0.6 + splitDelay,
              }}
              className="w-full flex flex-col gap-3 sm:gap-4 lg:gap-5 pointer-events-none"
            >
              {col.bottomGroup.map((card) => renderCard(card))}
            </motion.div>
          </motion.div>
          )
        })}
        </div>
      </motion.div>
    </section>
  )
}
