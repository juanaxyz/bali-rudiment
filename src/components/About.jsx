import { motion, useReducedMotion } from 'framer-motion'

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const pillars = [
    {
      num: '01',
      title: 'FOUNDATION',
      desc: 'Master the technical fundamentals, ear training, and rudiments of your instrument with structured discipline.',
    },
    {
      num: '02',
      title: 'EXPRESSION',
      desc: 'Unlock original songwriting, improvisation, and creative confidence under the guidance of active artists.',
    },
    {
      num: '03',
      title: 'PERFORMANCE',
      desc: 'Step out of the practice room and onto real stages with regular student recitals and collaborative band shows.',
    },
  ]

  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-20 md:py-28" id="about">
      {/* Manifesto Headline & Core Purpose */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 md:mb-20">
        <div className="lg:col-span-7">
          <h2 className="font-['Bebas_Neue'] text-[48px] sm:text-[64px] lg:text-[76px] leading-[0.92] text-[#f4f0ea] tracking-tight">
            MORE THAN LESSONS.<br />
            <span className="text-[#c47f4d]">WE BUILD ARTISTS.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <p className="text-[17px] sm:text-[19px] leading-relaxed text-[#b5ada4]">
            Bali Rudiment bridges classical discipline with live performance culture. We mentor students of all ages to move past repetitive solitary drills into confident stage presence, musical collaboration, and genuine creative expression.
          </p>
        </div>
      </div>

      {/* 3 Distilled Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-8 border-t border-[#393633]">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.num}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{
              type: 'spring',
              stiffness: 90,
              damping: 16,
              mass: 0.9,
              delay: i * 0.12,
            }}
            className="flex flex-col"
          >
            <span className="font-['Bebas_Neue'] text-[24px] text-[#c47f4d] mb-2 tracking-wider">
              {pillar.num}
            </span>
            <h3 className="font-['Bebas_Neue'] text-[28px] sm:text-[32px] text-[#f4f0ea] leading-none mb-3 tracking-wide">
              {pillar.title}
            </h3>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#b5ada4]">
              {pillar.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
