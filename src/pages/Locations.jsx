import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Locations from '../components/Locations'
import Cta from '../components/Cta'

const facilities = [
  {
    name: 'GRAND PIANO HALL',
    branch: 'Denpasar Central',
    desc: 'Acoustically treated recital hall with a maintained grand piano — home base for seasonal recitals.',
  },
  {
    name: 'LIVE REHEARSAL STAGE',
    branch: 'Canggu Creative Hub',
    desc: 'Full backline, PA, and stage lighting so ensembles rehearse the way they will perform.',
  },
  {
    name: 'VOCAL STAGING BOOTHS',
    branch: 'Sanur Sound Studio',
    desc: 'Treated booths for projection work, microphone technique, and recording-grade capture.',
  },
  {
    name: 'RECORDING STUDIO',
    branch: 'Denpasar Central',
    desc: 'DAW workstation, interface, and monitoring — used in the audio production track and recital archives.',
  },
  {
    name: 'EARLY CHILDHOOD STUDIO',
    branch: 'Sanur Sound Studio',
    desc: 'Soft-floored, instrument-accessible room built for toddler movement and rhythm classes.',
  },
  {
    name: 'DRUM PODS',
    branch: 'Denpasar Central',
    desc: 'Four soundproofed pods with full kits, so drummers rehear at volume without bleeding into the hall.',
  },
]

export default function LocationsPage() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <main>
      <PageHero
        kicker="Locations"
        title="FIND US IN"
        accent="BALI."
        subtitle="Three branches, all professionally equipped. Pick the studio closest to you and book a free trial at any of them."
      />

      <div className="pt-12 md:pt-16">
        <Locations showHeading={false} />
      </div>

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          INSIDE THE STUDIOS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((f, i) => (
            <motion.div
              key={f.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ type: 'spring', stiffness: 85, damping: 18, delay: i * 0.06 }}
              className="bg-[#181818] border border-white/10 rounded-2xl p-6"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#c47f4d] block mb-2">
                {f.branch}
              </span>
              <h3 className="font-['Bebas_Neue'] text-[22px] text-[#f4f0ea] leading-tight mb-2 tracking-wide">
                {f.name}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#b5ada4]">{f.desc}</p>
            </motion.div>
          ))}
        </div>
        <p className="text-[11px] text-[#8e877e] mt-5">
          ponytail: facility list dari homepage — verifikasi dengan owner dan tambahkan foto asli per cabang.
        </p>
      </section>

      <Cta />
    </main>
  )
}
