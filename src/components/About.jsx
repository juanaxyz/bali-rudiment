import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

// Homepage teaser — full story lives on /about.
export default function About() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-20 md:py-28" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <div className="lg:col-span-7">
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            className="font-['Bebas_Neue'] text-[48px] sm:text-[64px] lg:text-[76px] leading-[0.92] text-[#f4f0ea] tracking-tight"
          >
            MORE THAN LESSONS.<br />
            <span className="text-[#c47f4d]">WE BUILD ARTISTS.</span>
          </motion.h2>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <p className="text-[17px] sm:text-[19px] leading-relaxed text-[#b5ada4] mb-8">
            Founded in 2007 as a drum course, Bali Rudiment has grown into a music &amp; performing
            arts academy with six locations across Bali — and every lesson still rehearses toward
            a real stage in front of a real audience.
          </p>
          <Link
            to="/about"
            className="group inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.14em] text-[#c47f4d] hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
          >
            <span>READ OUR STORY</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
