import { motion } from 'framer-motion'

const imagesCol1 = [
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
]

const imagesCol2 = [
  'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
]

const imagesCol3 = [
  'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
]

const imagesCol4 = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=600&q=80',
]

const columns = [
  { images: imagesCol1, offset: 'pt-0 lg:-mt-12' },
  { images: imagesCol2, offset: 'pt-12 lg:pt-16' },
  { images: imagesCol3, offset: 'pt-4 lg:-mt-8' },
  { images: imagesCol4, offset: 'pt-16 lg:pt-20' },
]

export default function Hero() {
  return (
    <section className="relative w-full min-h-[720px] lg:h-[780px] bg-[#111] overflow-hidden flex items-center justify-center">
      {/* Framer Section-qkH2Mv Staggered 4-Column Image Wall Background */}
      <div
        className="absolute inset-0 z-0 pointer-events-auto opacity-35 lg:opacity-40 select-none"
        style={{
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 90%)',
        }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 md:px-8 max-w-[1560px] mx-auto h-full">
          {columns.map((col, colIdx) => (
            <motion.div
              key={colIdx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: colIdx * 0.12,
                ease: [0.42, 0, 0.58, 1],
              }}
              className={`flex flex-col gap-4 md:gap-6 ${col.offset}`}
            >
              {col.images.map((img, imgIdx) => (
                <motion.div
                  key={imgIdx}
                  whileHover={{ scale: 1.05, opacity: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-[#202020] shadow-2xl shrink-0"
                >
                  <img
                    src={img}
                    alt="Bali Rudiment gallery visual"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Radial Dark Gradient Overlays for readable text contrast */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#111]/80 via-[#111]/40 to-[#111] pointer-events-none" />

      {/* Central Content (Matches Framer title & description container) */}
      <div className="relative z-10 max-w-[860px] mx-auto px-5 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-bold text-[11px] sm:text-[12px] tracking-[0.2em] text-[#c47f4d] uppercase mb-4"
        >
          Music &bull; Movement &bull; Performance
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(4px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-['Bebas_Neue'] text-[60px] sm:text-[88px] lg:text-[108px] leading-[0.92] text-[#f4f0ea] tracking-tight"
        >
          FIND YOUR <span className="text-[#c47f4d]">RHYTHM.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-[16px] sm:text-[20px] lg:text-[22px] leading-relaxed text-[#b5ada4] mt-5 max-w-[620px]"
        >
          Build confidence, creativity and skill through music and performing arts in Bali.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10"
        >
          <a
            href="#book"
            className="inline-flex items-center justify-center h-[52px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[13px] rounded hover:bg-[#d88f5d] transition-all duration-200 shadow-lg shadow-[#c47f4d]/20 active:scale-95"
          >
            BOOK A TRIAL ↗
          </a>
          <a
            href="#programs"
            className="inline-flex items-center justify-center h-[52px] px-8 bg-[#202020]/90 backdrop-blur-md text-[#f4f0ea] border border-white/10 font-bold text-[12px] rounded hover:bg-[#292623] hover:border-white/20 transition-all duration-200 active:scale-95"
          >
            EXPLORE PROGRAMS
          </a>
        </motion.div>
      </div>
    </section>
  )
}
