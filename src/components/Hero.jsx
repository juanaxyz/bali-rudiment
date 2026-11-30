import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef } from 'react'

const col1 = [
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
]

const col2 = [
  'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
]

const col3 = [
  'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
]

const col4 = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=600&q=80',
]

export default function Hero() {
  const containerRef = useRef(null)

  // Scroll parallax matching Framer speed 90 & 110
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const yCol1Raw = useTransform(scrollYProgress, [0, 1], [0, -120])
  const yCol2Raw = useTransform(scrollYProgress, [0, 1], [0, 100])
  const yCol3Raw = useTransform(scrollYProgress, [0, 1], [0, -100])
  const yCol4Raw = useTransform(scrollYProgress, [0, 1], [0, 120])

  const yCol1 = useSpring(yCol1Raw, { stiffness: 60, damping: 20 })
  const yCol2 = useSpring(yCol2Raw, { stiffness: 60, damping: 20 })
  const yCol3 = useSpring(yCol3Raw, { stiffness: 60, damping: 20 })
  const yCol4 = useSpring(yCol4Raw, { stiffness: 60, damping: 20 })

  const titleWords = ['FIND', 'YOUR', 'RHYTHM.']

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[740px] lg:h-[820px] bg-[#111] overflow-hidden flex items-center justify-center select-none"
    >
      {/* 4-Column Staggered Floating Parallax Image Grid */}
      <div
        className="absolute inset-0 z-0 opacity-40 lg:opacity-45 pointer-events-auto"
        style={{
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 25%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0) 95%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,1) 25%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0) 95%)',
        }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-7 px-4 md:px-8 max-w-[1560px] mx-auto h-full items-center">
          {/* Column 1 */}
          <motion.div
            style={{ y: yCol1 }}
            animate={{
              y: [0, -25, 0],
            }}
            transition={{
              y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="flex flex-col gap-4 md:gap-6 -mt-16 lg:-mt-24"
          >
            {col1.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0.001, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.1 * i,
                  duration: 0.7,
                  ease: [0.43, 0.01, 0.17, 1],
                }}
                whileHover={{
                  scale: 1.06,
                  borderColor: '#c47f4d',
                  transition: { duration: 0.25 },
                }}
                className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0 cursor-pointer"
              >
                <img
                  src={img}
                  alt="Bali Rudiment music gallery"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div
            style={{ y: yCol2 }}
            animate={{
              y: [0, 25, 0],
            }}
            transition={{
              y: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="flex flex-col gap-4 md:gap-6 pt-12 lg:pt-20"
          >
            {col2.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0.001, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.15 * i,
                  duration: 0.7,
                  ease: [0.43, 0.01, 0.17, 1],
                }}
                whileHover={{
                  scale: 1.06,
                  borderColor: '#c47f4d',
                  transition: { duration: 0.25 },
                }}
                className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0 cursor-pointer"
              >
                <img
                  src={img}
                  alt="Bali Rudiment music gallery"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div
            style={{ y: yCol3 }}
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              y: { duration: 8.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="flex flex-col gap-4 md:gap-6 -mt-8 lg:-mt-16"
          >
            {col3.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0.001, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.12 * i,
                  duration: 0.7,
                  ease: [0.43, 0.01, 0.17, 1],
                }}
                whileHover={{
                  scale: 1.06,
                  borderColor: '#c47f4d',
                  transition: { duration: 0.25 },
                }}
                className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0 cursor-pointer"
              >
                <img
                  src={img}
                  alt="Bali Rudiment music gallery"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Column 4 */}
          <motion.div
            style={{ y: yCol4 }}
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              y: { duration: 9.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="flex flex-col gap-4 md:gap-6 pt-16 lg:pt-28"
          >
            {col4.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0.001, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.18 * i,
                  duration: 0.7,
                  ease: [0.43, 0.01, 0.17, 1],
                }}
                whileHover={{
                  scale: 1.06,
                  borderColor: '#c47f4d',
                  transition: { duration: 0.25 },
                }}
                className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0 cursor-pointer"
              >
                <img
                  src={img}
                  alt="Bali Rudiment music gallery"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Vignette & Soft Gradient for Content Legibility */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#111]/70 via-[#111]/40 to-[#111] pointer-events-none" />

      {/* Central Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-5 text-center flex flex-col items-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-bold text-[11px] sm:text-[13px] tracking-[0.25em] text-[#c47f4d] uppercase mb-4"
        >
          Music &bull; Movement &bull; Performance
        </motion.p>

        {/* Word-by-word animated headline with blur-in effect */}
        <h1 className="font-['Bebas_Neue'] text-[64px] sm:text-[92px] lg:text-[116px] leading-[0.92] text-[#f4f0ea] tracking-tight flex flex-wrap justify-center gap-x-4 sm:gap-x-6">
          {titleWords.map((word, index) => (
            <motion.span
              key={word}
              initial={{ opacity: 0.001, y: 24, filter: 'blur(8px)', scale: 0.85 }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.25 + index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={word === 'RHYTHM.' ? 'text-[#c47f4d]' : 'text-[#f4f0ea]'}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.65, ease: 'easeOut' }}
          className="text-[17px] sm:text-[21px] lg:text-[23px] leading-relaxed text-[#b5ada4] mt-6 max-w-[660px]"
        >
          Build confidence, creativity and skill through music and performing arts in Bali.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10"
        >
          <motion.a
            href="#book"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center h-[54px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[13px] rounded hover:bg-[#d88f5d] transition-colors shadow-lg shadow-[#c47f4d]/25"
          >
            BOOK A TRIAL ↗
          </motion.a>
          <motion.a
            href="#programs"
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(41,38,35,0.95)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center h-[54px] px-8 bg-[#202020]/90 backdrop-blur-md text-[#f4f0ea] border border-white/10 font-bold text-[12px] rounded hover:border-white/25 transition-all"
          >
            EXPLORE PROGRAMS
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
