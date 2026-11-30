import { motion, useReducedMotion } from 'framer-motion'

const plans = [
  {
    title: 'INDIVIDUAL MENTORSHIP',
    tag: 'Private 1-on-1',
    price: 'IDR 350.000',
    unit: '/ 60 min session',
    desc: 'Dedicated one-on-one coaching customized to your goals, pace, and instrument of choice.',
    features: ['Weekly private studio time', 'Personalized curriculum', 'Recital rehearsal access'],
  },
  {
    title: 'GROUP ENSEMBLE',
    tag: 'Band & Cohort',
    price: 'IDR 850.000',
    unit: '/ month (4 sessions)',
    desc: 'Collaborative band rehearsals, vocal harmony groups, and youth rhythm classes built for teamwork.',
    features: ['Band coaching & chemistry', 'Live stage rehearsal', 'Seasonal student showcases'],
    popular: true,
  },
  {
    title: 'INTENSIVE MASTERCLASS',
    tag: 'Advanced & Production',
    price: 'IDR 1.400.000',
    unit: '/ intensive bootcamp',
    desc: 'Deep-dive weekend clinics with touring artists, DAW music production bootcamps, and audition prep.',
    features: ['Studio DAW project tracking', 'Visiting guest mentors', 'Recorded master portfolio'],
  },
]

export default function Pricing({ showHeading = true }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-16 md:py-24" id="pricing">
      {showHeading && (
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-14 gap-4">
        <div>
          <p className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase mb-2">
            Flexible Learning Options
          </p>
          <h2 className="font-['Bebas_Neue'] text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.95] text-[#f4f0ea]">
            FIND YOUR PERFECT CLASS.
          </h2>
        </div>
        <p className="text-[#b5ada4] text-sm md:text-base max-w-[420px]">
          Transparent learning pathways designed for individual growth, group collaboration, and technical mastery.
        </p>
      </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {plans.map((p) => (
          <motion.div
            key={p.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{
              type: 'spring',
              stiffness: 85,
              damping: 18,
              mass: 1,
              delay: p.popular ? 0.08 : 0,
            }}
            whileHover={shouldReduceMotion ? undefined : { y: p.popular ? -8 : -5 }}
            className={`relative rounded-2xl p-7 flex flex-col justify-between transition-colors duration-300 border ${
              p.popular
                ? 'bg-[#1e1c1a] border-[#c47f4d]/50 shadow-xl shadow-[#c47f4d]/10'
                : 'bg-[#181818] border-white/10 hover:border-white/20'
            }`}
          >
            {p.popular && (
              <span className="absolute -top-3 right-6 bg-[#c47f4d] text-[#111] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#c47f4d] block mb-2">
                {p.tag}
              </span>
              <h3 className="font-['Bebas_Neue'] text-[26px] sm:text-[30px] text-[#f4f0ea] leading-tight mb-2 tracking-wide">
                {p.title}
              </h3>

              <div className="flex items-baseline gap-1.5 my-4">
                <span className="font-['Bebas_Neue'] text-[32px] sm:text-[36px] text-[#f4f0ea] leading-none">
                  {p.price}
                </span>
                <span className="text-xs text-[#8e877e]">{p.unit}</span>
              </div>

              <p className="text-[14px] text-[#b5ada4] leading-relaxed mb-6">
                {p.desc}
              </p>

              <ul className="space-y-2 mb-8">
                {p.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs text-[#b5ada4]">
                    <span className="text-[#c47f4d]">&bull;</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#book"
              className={`w-full inline-flex items-center justify-center h-[46px] rounded-lg font-bold text-xs tracking-wider uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] ${
                p.popular
                  ? 'bg-[#c47f4d] text-[#111] hover:bg-[#d88f5d]'
                  : 'bg-white/10 text-[#f4f0ea] hover:bg-white/15'
              }`}
            >
              BOOK TRIAL CLASS ↗
            </a>
          </motion.div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-16 md:mt-24" />

      <p className="text-[11px] text-[#8e877e] mt-5">
        ponytail: illustrative rates — replace with owner-confirmed pricing before launch.
      </p>
    </section>
  )
}
