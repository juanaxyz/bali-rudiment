import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// 4 Columns with organic asymmetry matching real editorial contact prints & Image 1:
// - Varied aspect ratios (square 1:1, tall portrait 3:4, wide 16:9, classic 4:3 & 16/11)
// - Staggered column vertical baselines (0px, 36px, -28px, 24px)
// - Micro-rotations (-1.4deg to +1.5deg) for tactile depth
// - Asymmetric split translation distances
const columnsData = [
  // Column 1 (Left Outer)
  {
    colIdx: 0,
    offsetY: 'mt-0',
    splitTop: -230,
    splitBottom: 235,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=600&q=80',
        alt: 'Drumkit overhead rehearsal',
        aspect: 'aspect-[4/3]',
        rotate: -1.2,
        delay: 0.06,
      },
      {
        src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
        alt: 'Live drum solo performance',
        aspect: 'aspect-[16/11]',
        rotate: 0.8,
        delay: 0.16,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
        alt: 'Concert stage illumination',
        aspect: 'aspect-[1/1]',
        rotate: -0.6,
        delay: 0.12,
      },
      {
        src: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
        alt: 'Acoustic guitar fingerstyle',
        aspect: 'aspect-[16/10]',
        rotate: 1.0,
        delay: 0.22,
      },
    ],
    parallaxSpeed: -35,
  },
  // Column 2 (Left Inner - staggered down)
  {
    colIdx: 1,
    offsetY: 'mt-7 sm:mt-9',
    splitTop: -275,
    splitBottom: 280,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80',
        alt: 'Synthesizer console production',
        aspect: 'aspect-[16/9]',
        rotate: 1.2,
        delay: 0.14,
      },
      {
        src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
        alt: 'Contemporary dance stage',
        aspect: 'aspect-[4/3]',
        rotate: -1.4,
        delay: 0.08,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
        alt: 'Grand piano practice',
        aspect: 'aspect-[5/4]',
        rotate: 0.9,
        delay: 0.19,
      },
      {
        src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
        alt: 'Festival stage lighting',
        aspect: 'aspect-[4/3]',
        rotate: -0.8,
        delay: 0.26,
      },
    ],
    parallaxSpeed: 30,
  },
  // Column 3 (Right Inner - staggered up)
  {
    colIdx: 2,
    offsetY: '-mt-6 sm:-mt-8',
    splitTop: -270,
    splitBottom: 275,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80',
        alt: 'Vocal studio recording mic',
        aspect: 'aspect-[5/4]',
        rotate: -0.9,
        delay: 0.1,
      },
      {
        src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
        alt: 'Band live sound stage',
        aspect: 'aspect-[3/4]',
        rotate: 1.5,
        delay: 0.2,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
        alt: 'Sound engineering mixing desk',
        aspect: 'aspect-[16/11]',
        rotate: -1.1,
        delay: 0.15,
      },
      {
        src: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80',
        alt: 'Cellist orchestra session',
        aspect: 'aspect-[1/1]',
        rotate: 0.7,
        delay: 0.25,
      },
    ],
    parallaxSpeed: -35,
  },
  // Column 4 (Right Outer - staggered down)
  {
    colIdx: 3,
    offsetY: 'mt-5 sm:mt-6',
    splitTop: -240,
    splitBottom: 245,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?auto=format&fit=crop&w=600&q=80',
        alt: 'Electric bass guitarist on stage',
        aspect: 'aspect-[4/3]',
        rotate: 1.1,
        delay: 0.18,
      },
      {
        src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        alt: 'Youth strings rehearsal',
        aspect: 'aspect-[16/10]',
        rotate: -1.3,
        delay: 0.12,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
        alt: 'Brass saxophone performance',
        aspect: 'aspect-[4/3]',
        rotate: 0.8,
        delay: 0.22,
      },
      {
        src: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80',
        alt: 'Stage performance lighting',
        aspect: 'aspect-[16/9]',
        rotate: -0.6,
        delay: 0.28,
      },
    ],
    parallaxSpeed: 30,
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
  const scrollCol2 = useTransform(scrollYProgress, [0, 1], [0, -35])
  const scrollCol3 = useTransform(scrollYProgress, [0, 1], [0, 30])

  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, -40])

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
    }, 3600)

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

  // Render individual card with authentic micro-rotation and diverse aspect ratio
  const renderCard = (card) => {
    return (
      <motion.div
        key={card.src}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.6,
          delay: card.delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={
          isInteractive && !shouldReduceMotion
            ? {
                scale: 1.04,
                rotate: 0,
                borderColor: 'rgba(196, 127, 77, 0.65)',
                transition: { duration: 0.25 },
              }
            : {}
        }
        style={{
          rotate: shouldReduceMotion ? 0 : card.rotate,
        }}
        className={`w-full ${card.aspect} rounded-2xl overflow-hidden border border-white/10 bg-[#1c1c1c] shadow-[0_12px_36px_rgba(0,0,0,0.85)] shrink-0 transition-all duration-300 pointer-events-auto cursor-pointer`}
      >
        <img
          src={card.src}
          alt={card.alt}
          className="w-full h-full object-cover select-none transition-transform duration-500 hover:scale-105"
          loading="eager"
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
        className="absolute inset-0 z-[20] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.88)_0%,rgba(17,17,17,0.5)_50%,transparent_82%)]"
        aria-hidden="true"
      />

      {/* 
        CENTRAL HERO CONTENT (z-30):
        - Reveals as Top and Bottom card groups slide away
      */}
      <motion.div
        style={{
          opacity: shouldReduceMotion ? 1 : heroOpacity,
          y: shouldReduceMotion ? 0 : heroY,
        }}
        className="absolute inset-0 z-[30] flex items-center justify-center pointer-events-none"
      >
        <div className="max-w-[820px] w-full mx-auto px-5 text-center flex flex-col items-center pointer-events-auto">
          {/* Eyebrow: reveals at 68% */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.3, ease: [0.22, 1, 0.36, 1] }}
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
                  delay: 2.4,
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
                  delay: 2.55,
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
              delay: 2.8,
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
              delay: 3.0,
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
          duration: 3.2,
          times: [0, 0.12, 0.35, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-[10] pointer-events-none flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)]"
      >
        <div className="flex justify-center items-center gap-3 sm:gap-4 lg:gap-5 w-full max-w-[1580px] px-2 sm:px-4 h-full pointer-events-none">
          {columnsData.map((col, idx) => (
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
                  duration: 3.2,
                  times: [0, 0.32, 0.65, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full flex flex-col gap-3 sm:gap-4 lg:gap-5 pointer-events-auto"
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
                  duration: 3.2,
                  times: [0, 0.32, 0.65, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full flex flex-col gap-3 sm:gap-4 lg:gap-5 pointer-events-auto"
              >
                {col.bottomGroup.map((card) => renderCard(card))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
