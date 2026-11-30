import { motion, useReducedMotion } from 'framer-motion'

const programs = [
  {
    title: 'INSTRUMENTAL LESSONS',
    tag: 'Foundations & Mastery',
    desc: 'Comprehensive one-on-one training in drums, acoustic & electric guitar, grand piano, violin, and bass tailored to your pace.',
    features: ['Drums & Percussion', 'Piano & Keys', 'Guitar & Strings'],
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    link: '#book',
  },
  {
    title: 'PERFORMING ARTS & VOCALS',
    tag: 'Stage & Presence',
    desc: 'Vocal projection, contemporary movement, musical theatre, and stage dynamics that transform practice into captivating performance.',
    features: ['Vocal Coaching', 'Stage Movement', 'Musical Theatre'],
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
    link: '#book',
  },
  {
    title: 'AUDIO PRODUCTION & TECH',
    tag: 'Studio & Sound',
    desc: 'Hands-on sound engineering, digital audio workstations (DAW), beat production, and mixing in our equipped studio environment.',
    features: ['DAW & Synthesis', 'Tracking & Mixing', 'Sound Design'],
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80',
    link: '#book',
  },
  {
    title: 'ENSEMBLE & MASTERCLASSES',
    tag: 'Collaboration',
    desc: 'Collaborative band bootcamps, guest touring artist clinics, and intensive ensemble preparation for seasonal recitals.',
    features: ['Band Showcases', 'Visiting Mentors', 'Recital Prep'],
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
    link: '#book',
  },
]

export default function Programs() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-16 md:py-24" id="programs">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-14 gap-4">
        <div>
          <p className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase mb-2">
            Curated Programs
          </p>
          <h2 className="font-['Bebas_Neue'] text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.95] text-[#f4f0ea]">
            EXPLORE YOUR PASSION.
          </h2>
        </div>
        <p className="text-[#b5ada4] text-sm md:text-base max-w-[420px]">
          Structured learning tracks designed for technical depth, stage readiness, and creative autonomy.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {programs.map((p) => (
          <motion.div
            key={p.title}
            initial={shouldReduceMotion ? false : { y: 26 }}
            whileInView={shouldReduceMotion ? undefined : { y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{
              type: 'spring',
              stiffness: 80,
              damping: 18,
              mass: 1,
            }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            className="group flex flex-col sm:flex-row gap-6 bg-[#181818] hover:bg-[#1e1d1b] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl p-6 transition-colors duration-300 shadow-lg hover:shadow-2xl hover:shadow-black/40"
          >
            {/* Image Thumbnail */}
            <div className="w-full sm:w-[200px] h-[180px] sm:h-auto rounded-xl overflow-hidden border border-white/10 shrink-0 bg-[#222]">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Content & Actions */}
            <div className="flex flex-col justify-between py-1 flex-1">
              <div>
                <span className="inline-block text-[10px] tracking-wider uppercase font-semibold text-[#c47f4d] bg-[#c47f4d]/10 px-2.5 py-0.5 rounded-full mb-2">
                  {p.tag}
                </span>

                <h3 className="font-['Bebas_Neue'] text-[24px] sm:text-[28px] text-[#f4f0ea] leading-tight mb-2 tracking-wide group-hover:text-[#c47f4d] transition-colors">
                  {p.title}
                </h3>

                <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-4">
                  {p.desc}
                </p>

                {/* Micro tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-[11px] text-[#8e877e] bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.05]"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={p.link}
                  className="inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] group-hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
                >
                  <span>LEARN MORE &amp; BOOK</span>
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-16 md:mt-24" />
    </section>
  )
}
