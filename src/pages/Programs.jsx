import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'

// ponytail: kategori sementara dari homepage — ganti begitu owner konfirmasi daftar final.
const categories = [
  {
    name: 'INSTRUMENTAL LESSONS',
    tag: 'Foundations & Mastery',
    desc: 'One-on-one training in drums, guitar, piano, violin, and bass — built around your pace and goals.',
    levels: ['Beginner', 'Intermediate', 'Advanced'],
    ages: 'Kids · Youth · Adults',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'VOCAL & PERFORMING ARTS',
    tag: 'Stage & Presence',
    desc: 'Vocal projection, contemporary movement, and musical theatre that turn practice into performance.',
    levels: ['Beginner', 'Intermediate', 'Advanced'],
    ages: 'Kids · Youth · Adults',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'AUDIO PRODUCTION & TECH',
    tag: 'Studio & Sound',
    desc: 'Sound engineering, DAW workflow, beat production, and mixing in our equipped studio.',
    levels: ['Intermediate', 'Advanced'],
    ages: 'Youth · Adults',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'ENSEMBLE & MASTERCLASS',
    tag: 'Collaboration',
    desc: 'Band bootcamps, guest artist clinics, and intensive recital prep with touring mentors.',
    levels: ['Intermediate', 'Advanced'],
    ages: 'Youth · Adults',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'EARLY CHILDHOOD MOVEMENT',
    tag: 'Early Years',
    desc: 'Rhythm games, movement, and playful ear training for our youngest musicians.',
    levels: ['Beginner'],
    ages: 'Toddlers · Ages 3–6',
    image: 'https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?auto=format&fit=crop&w=900&q=80',
  },
]

const ageFilters = ['All Ages', 'Toddlers', 'Kids', 'Youth', 'Adults']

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
    q: 'Are trial classes really free?',
    a: 'Yes. One 30-minute trial per program, at any branch, with no obligation. Bring your questions — the session is as much for you to evaluate us as the reverse.',
  },
]

function ageMatches(ages, filter) {
  if (filter === 'All Ages') return true
  return ages.toLowerCase().includes(filter.toLowerCase())
}

function Card({ c, i }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{
        type: 'spring',
        stiffness: 85,
        damping: 18,
        mass: 1,
        delay: i * 0.07,
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="group flex flex-col bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl overflow-hidden transition-colors duration-300"
    >
      <div className="relative h-[200px] overflow-hidden bg-[#222]">
        <img
          src={c.image}
          alt={c.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 left-4 text-[10px] tracking-wider uppercase font-semibold text-[#111] bg-[#c47f4d] px-2.5 py-1 rounded-full">
          {c.tag}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-['Bebas_Neue'] text-[24px] text-[#f4f0ea] leading-tight mb-2 tracking-wide group-hover:text-[#c47f4d] transition-colors">
          {c.name}
        </h3>
        <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-4">{c.desc}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {c.levels.map((lvl) => (
            <span
              key={lvl}
              className="text-[11px] text-[#8e877e] bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.05]"
            >
              {lvl}
            </span>
          ))}
        </div>
        <p className="text-[11px] text-[#c47f4d] tracking-wider uppercase mb-5">{c.ages}</p>

        <Link
          to="/book"
          className="mt-auto inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] group-hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
        >
          <span>BOOK THIS PROGRAM</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </motion.article>
  )
}

export default function Programs() {
  const shouldReduceMotion = useReducedMotion()
  const [filter, setFilter] = useState('All Ages')
  const visible = categories.filter((c) => ageMatches(c.ages, filter))

  return (
    <main>
      <PageHero
        kicker="Programs"
        title="FIND YOUR INSTRUMENT."
        subtitle="Structured tracks for every age, level, and ambition. Start with a free trial — switch tracks whenever your goals change."
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10 md:mb-12">
          <span className="font-bold text-[11px] text-[#8e877e] tracking-[0.2em] uppercase mr-2">
            Age:
          </span>
          {ageFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`h-[38px] px-4 rounded-full font-bold text-[12px] tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] ${
                filter === f
                  ? 'bg-[#c47f4d] text-[#111]'
                  : 'bg-white/[0.05] text-[#b5ada4] hover:bg-white/[0.1]'
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((c, i) => (
            <Card key={c.name} c={c} i={i} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-[#b5ada4] text-center py-16">
            No programs match that age group yet — pick another filter above.
          </p>
        )}
      </section>

      {/* Learning levels */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          HOW PROGRESS WORKS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            {
              num: '01',
              title: 'FOUNDATION',
              desc: 'Technique, ear training, and the rudiments of your instrument — taught with structure, never drudgery.',
            },
            {
              num: '02',
              title: 'EXPRESSION',
              desc: 'Improvisation, songwriting, and interpretation. You start speaking in your own musical voice.',
            },
            {
              num: '03',
              title: 'THE STAGE',
              desc: 'Ensemble rehearsal turns into recitals, showcases, and band performances in front of real audiences.',
            },
          ].map((s, i) => (
            <motion.div
              key={s.num}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.12 }}
              className="flex flex-col"
            >
              <span className="font-['Bebas_Neue'] text-[24px] text-[#c47f4d] mb-2 tracking-wider">
                {s.num}
              </span>
              <h3 className="font-['Bebas_Neue'] text-[28px] text-[#f4f0ea] leading-none mb-3 tracking-wide">
                {s.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#b5ada4]">{s.desc}</p>
            </motion.div>
          ))}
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
