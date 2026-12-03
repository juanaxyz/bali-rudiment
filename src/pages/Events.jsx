import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Gallery from '../components/Gallery'
import Cta from '../components/Cta'

// ponytail: data sampel — ganti dengan jadwal owner sebelum publikasi.
const events = [
  {
    type: 'Student Showcase',
    title: 'WINTER RECITAL NIGHT',
    date: '12 Dec 2026',
    time: '19:00 WITA',
    venue: 'Bali Rudiment Headquarters, Denpasar',
    desc: 'Solo and ensemble performances across piano, drums, strings, and vocals. Free entry for families.',
  },
  {
    type: 'Workshop',
    title: 'GROOVE & INDEPENDENCE — DRUM CLINIC',
    date: '19 Dec 2026',
    time: '15:00 WITA',
    venue: 'Bali Rudiment Kuta',
    desc: 'Two-hour hands-on clinic with touring drummer on limb independence, dynamics, and pocket.',
  },
  {
    type: 'Masterclass',
    title: 'VOCAL MASTERCLASS WITH GUEST MENTOR',
    date: '09 Jan 2027',
    time: '18:30 WITA',
    venue: 'Bali Rudiment Renon',
    desc: 'Limited-slot masterclass on projection, breath control, and stage microphone technique.',
  },
  {
    type: 'Ensemble',
    title: 'YOUTH BAND SHOWCASE',
    date: '23 Jan 2027',
    time: '19:30 WITA',
    venue: 'Bali Rudiment Jimbaran',
    desc: 'Four student bands debut their sets — rock, pop, and fusion cohorts from the ensemble track.',
  },
]

const typeColor = {
  'Student Showcase': 'bg-[#c47f4d] text-[#111]',
  Workshop: 'bg-white/10 text-[#f4f0ea]',
  Masterclass: 'bg-[#292623] text-[#c47f4d] border border-[#c47f4d]/40',
  Ensemble: 'bg-[#241c16] text-[#f4f0ea] border border-white/15',
}

function EventCard({ e, i }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, x: -28 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ type: 'spring', stiffness: 85, damping: 18, delay: i * 0.08 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      className="group flex flex-col bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl p-6 transition-colors duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <span
          className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${typeColor[e.type]}`}
        >
          {e.type}
        </span>
        <span className="text-[12px] text-[#8e877e] tracking-wider">{e.date}</span>
      </div>

      <h3 className="font-['Bebas_Neue'] text-[24px] sm:text-[28px] text-[#f4f0ea] leading-tight mb-3 tracking-wide group-hover:text-[#c47f4d] transition-colors">
        {e.title}
      </h3>
      <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-5">{e.desc}</p>

      <div className="mt-auto space-y-1.5 text-[12px] text-[#8e877e]">
        <p>
          <span className="text-[#c47f4d] font-bold">{e.time}</span> · {e.venue}
        </p>
      </div>

      <Link
        to="/book"
        className="inline-flex items-center gap-1.5 font-bold text-[12px] tracking-wider text-[#c47f4d] group-hover:text-[#d88f5d] transition-colors mt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
      >
        <span>RESERVE A SEAT</span>
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </motion.article>
  )
}

export default function Events() {
  return (
    <main>
      <PageHero
        kicker="Events"
        title="WHAT HAPPENS ON"
        accent="STAGE."
        subtitle="Recitals, showcases, workshops, and masterclasses — the moments where practice becomes performance."
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          UPCOMING EVENTS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {events.map((e, i) => (
            <EventCard key={e.title} e={e} i={i} />
          ))}
        </div>
      </section>

      <div className="border-t border-[#393633]">
        <Gallery />
      </div>

      <Cta />
    </main>
  )
}
