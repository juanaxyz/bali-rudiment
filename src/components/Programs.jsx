import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { corePrograms } from '../data/programs'

// pemutan kartu homepage — data tunggal di src/data/programs.js
const featured = ['private-lessons', 'musical-theatre', 'music-production', 'dance-like-a-star']
  .map((slug) => corePrograms.find((p) => p.slug === slug))
  .filter(Boolean)

function href(p) {
  return p.body ? `/programs/${p.slug}` : '/book'
}

export default function Programs() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-16 md:py-24" id="programs">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-14 gap-4">
        <div>
          <h2 className="font-['Bebas_Neue'] text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.95] text-[#f4f0ea]">
            EXPLORE YOUR PASSION.
          </h2>
        </div>
        <p className="text-[#b5ada4] text-sm md:text-base max-w-[420px]">
          Private instrumental lessons, group classes, and special programs that are free for every
          student.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {featured.map((p) => (
          <motion.div
            key={p.slug}
            initial={shouldReduceMotion ? false : { y: 26 }}
            whileInView={shouldReduceMotion ? undefined : { y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ type: 'spring', stiffness: 80, damping: 18, mass: 1 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            className="group flex flex-col sm:flex-row gap-6 bg-[#181818] hover:bg-[#1e1d1b] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl p-6 transition-colors duration-300 shadow-lg hover:shadow-2xl hover:shadow-black/40"
          >
            {/* Image Thumbnail */}
            <div className="w-full sm:w-[200px] h-[180px] sm:h-auto rounded-xl overflow-hidden border border-white/10 shrink-0 bg-[#222]">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Content & Actions */}
            <div className="flex flex-col justify-between py-1 flex-1">
              <div>
                <span className="inline-block text-[10px] tracking-wider uppercase font-semibold text-[#c47f4d] bg-[#c47f4d]/10 px-2.5 py-0.5 rounded-full mb-2">
                  {p.tagline}
                </span>

                <h3 className="font-['Bebas_Neue'] text-[24px] sm:text-[28px] text-[#f4f0ea] leading-tight mb-2 tracking-wide group-hover:text-[#c47f4d] transition-colors">
                  {p.name}
                </h3>

                <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-4">{p.blurb}</p>
              </div>

              <div>
                <Link
                  to={href(p)}
                  className="inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] group-hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
                >
                  <span>EXPLORE PROGRAM</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <Link
          to="/programs"
          className="inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
        >
          <span>VIEW ALL PROGRAMS &amp; SPECIALS</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      <div className="h-px bg-[#393633] mt-16 md:mt-24" />
    </section>
  )
}
