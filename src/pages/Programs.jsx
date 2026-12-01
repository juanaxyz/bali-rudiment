import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
import { corePrograms, specialPrograms } from '../data/programs'

const faqs = [
  {
    q: 'Do I need my own instrument to start?',
    a: 'No. Every studio is fully equipped — drum kits, grand pianos, amps, and string instruments are provided during sessions. We will advise on what to buy once you are ready to practice at home.',
  },
  {
    q: 'Can I switch programs after I start?',
    a: 'Yes. Your mentor reviews progress each term and you can move between tracks when your goals change. The first trial session is free so you can find the right fit before committing.',
  },
  {
    q: 'How long until I can perform on stage?',
    a: 'Most students are stage-ready for a showcase within 2–3 terms. Ensemble members perform each season; solo spots depend on readiness, not seniority.',
  },
  {
    q: 'Are the special programs really free?',
    a: 'Yes. Music Workshop, Choir, Percussion Ensemble, and Chamber Orchestra are free for every student enrolled at Bali Rudiment — no extra fees, no auditions required to try.',
  },
]

function CoreCard({ p, i }) {
  const shouldReduceMotion = useReducedMotion()
  const to = p.body ? `/programs/${p.slug}` : '/book'
  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ type: 'spring', stiffness: 85, damping: 18, delay: i * 0.06 }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="group flex flex-col bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl overflow-hidden transition-colors duration-300"
    >
      <div className="relative h-[180px] overflow-hidden bg-[#222]">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 left-4 text-[10px] tracking-wider uppercase font-semibold text-[#111] bg-[#c47f4d] px-2.5 py-1 rounded-full">
          {p.tagline}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-['Bebas_Neue'] text-[24px] text-[#f4f0ea] leading-tight mb-2 tracking-wide group-hover:text-[#c47f4d] transition-colors">
          {p.name}
        </h3>
        <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-5">{p.blurb}</p>

        <Link
          to={to}
          className="mt-auto inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] group-hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
        >
          <span>{p.body ? 'READ MORE' : 'BOOK THIS PROGRAM'}</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </motion.article>
  )
}

function SpecialCard({ p, i }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ type: 'spring', stiffness: 85, damping: 18, delay: i * 0.07 }}
      className="group flex flex-col bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl p-7 transition-colors duration-300"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="font-['Bebas_Neue'] text-[24px] text-[#f4f0ea] leading-none tracking-wide group-hover:text-[#c47f4d] transition-colors">
          {p.name}
        </h3>
        <span className="text-[9px] font-bold tracking-[0.14em] uppercase text-[#111] bg-[#c47f4d] px-2 py-1 rounded-full shrink-0">
          Free
        </span>
      </div>
      <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-5">{p.blurb}</p>
      <Link
        to={`/programs/${p.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] group-hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
      >
        <span>READ MORE</span>
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </motion.div>
  )
}

export default function Programs() {
  return (
    <main>
      <PageHero
        kicker="Programs"
        title="FIND"
        accent="YOUR CRAFT."
        subtitle="Beyond private lessons, we run group classes in vlog & podcast, music production, music theory, dance, musical theatre, teacher training, and diploma & masterclass — plus four special programs that are free for every student."
      />

      {/* Intent — dari copy owner */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3.5 mb-6">
              <span
                aria-hidden="true"
                className="block w-[3px] h-[28px] bg-[#c47f4d] shrink-0"
              />
              <h2 className="font-['Bebas_Neue'] text-[34px] sm:text-[42px] lg:text-[50px] leading-[0.95] text-[#f4f0ea] tracking-tight">
                THE FASTEST WAY TO LEARN IS TO FOCUS ON ONE THING.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-[#b5ada4] max-w-[480px]">
              Our goal is to give students unforgettable experiences and real opportunities in the
              performing arts. We stay focused on a single craft — music and performing arts —
              because focus is how learning gets fast. It is what makes us specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Group programs */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          GROUP CLASSES
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {corePrograms.slice(1).map((p, i) => (
            <CoreCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>

      {/* Special programs — gratis untuk siswa */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-12 gap-4">
          <div>
            <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95]">
              SPECIAL PROGRAMS
            </h2>
            <p className="text-[#c47f4d] font-bold text-[11px] tracking-[0.2em] uppercase mt-3">
              Free for every student
            </p>
          </div>
          <p className="text-[#b5ada4] text-sm md:text-base max-w-[420px]">
            Music Workshop introduces instruments and styles, Choir is singing together, Percussion
            Ensemble is rhythm, and Chamber Orchestra performs the classical repertoire. Free of
            charge — there is no reason not to join.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialPrograms.map((p, i) => (
            <SpecialCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>

      {/* Private lessons note */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-5">
              PREFER TO LEARN ONE-ON-ONE?
            </h2>
            <p className="text-[16px] leading-relaxed text-[#b5ada4] max-w-[560px] mb-6">
              Every student also gets private instrumental lessons — drums, piano, guitar, violin,
              and more — built around your own pace and goals.
            </p>
            <Link
              to="/book"
              className="inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
            >
              <span>BOOK PRIVATE LESSONS</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#222]">
              <img
                src={corePrograms[0].image}
                alt="Private instrumental lessons"
                loading="lazy"
                className="w-full h-[220px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          COMMON QUESTIONS
        </h2>
        <div className="max-w-[760px] divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-[15px] text-[#f4f0ea] hover:text-[#c47f4d] transition-colors">
                <span>{f.q}</span>
                <span
                  aria-hidden="true"
                  className="text-[#c47f4d] transition-transform duration-300 group-open:rotate-45 text-lg leading-none"
                >
                  +
                </span>
              </summary>
              <p className="text-[14px] leading-relaxed text-[#b5ada4] mt-3 max-w-[640px]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <Cta />
    </main>
  )
}
