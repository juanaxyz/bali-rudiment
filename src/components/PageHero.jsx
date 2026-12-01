import { motion, useReducedMotion } from 'framer-motion'

// Header band seragam untuk inner pages. Mask reveal dua baris menyamai hero.
export default function PageHero({ kicker, title, accent, subtitle }) {
  const shouldReduceMotion = useReducedMotion()
  const [first, ...rest] = title.split(' ')
  const tail = rest.join(' ')
  // ponytail: keep first-word split only for single-prop titles (ProgramDetail);
  // when accent is given, whole title is line one.
  const lead = accent ? title : first
  const second = accent ?? tail

  return (
    <section className="pt-[140px] md:pt-[170px] pb-12 md:pb-16 bg-[#111] border-b border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        {kicker && (
          <p className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase mb-3">
            {kicker}
          </p>
        )}
        <h1 className="font-['Bebas_Neue'] text-[52px] sm:text-[68px] lg:text-[84px] leading-[0.92] text-[#f4f0ea] tracking-tight">
          <span className="block overflow-hidden py-1">
            <motion.span
              className="block"
              initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
              animate={shouldReduceMotion ? undefined : { y: '0%' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {lead}
            </motion.span>
          </span>
          {second && (
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block text-[#c47f4d]"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                animate={shouldReduceMotion ? undefined : { y: '0%' }}
                transition={{ duration: 0.7, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
              >
                {second}
              </motion.span>
            </span>
          )}
        </h1>
        {subtitle && (
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 18, mass: 0.8, delay: 0.18 }}
            className="text-[16px] sm:text-[18px] leading-relaxed text-[#b5ada4] mt-6 max-w-[560px]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
