import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import PricingTable from '../components/Pricing'
import Cta from '../components/Cta'

// ponytail: kategori dari website lama — harga & ketentuan menunggu konfirmasi owner.
const packages = [
  {
    cat: 'DEBUT',
    target: 'First-time learners',
    desc: 'Single-instrument starter packages with all basics included. Ideal for the first term.',
    note: 'Pricing upon confirmation',
  },
  {
    cat: 'REGULAR',
    target: 'Ongoing students',
    desc: 'Term-based weekly sessions across any instrument, vocal, or performing arts track.',
    note: 'Pricing upon confirmation',
  },
  {
    cat: 'INTERNATIONAL',
    target: 'Exam-track students',
    desc: 'Curriculum aligned to international graded exams with dedicated prep mentorship.',
    note: 'Pricing upon confirmation',
  },
  {
    cat: 'SPECIAL NEEDS',
    target: 'Adaptive learning',
    desc: 'Adapted one-on-one sessions with mentors trained in inclusive music education.',
    note: 'Pricing upon confirmation',
  },
  {
    cat: 'GROUP',
    target: 'Ensembles & bands',
    desc: 'Shared coaching for bands, vocal groups, and youth rhythm cohorts.',
    note: 'Pricing upon confirmation',
  },
  {
    cat: 'TEACHER TRAINING',
    target: 'Diploma & Masterclass',
    desc: 'Advanced tracks for aspiring educators, diploma candidates, and masterclass intensives.',
    note: 'Pricing upon confirmation',
  },
]

export default function PricingPage() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <main>
      <PageHero
        kicker="Pricing"
        title="HONEST PRICING,"
        accent="NO SURPRISES."
        subtitle="Every trial is free. Below is how packages are organized — published rates are confirmed with the academy before enrollment."
      />

      <div className="pt-12 md:pt-16">
        <PricingTable showHeading={false} />
      </div>

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-3">
          COURSE CATEGORIES
        </h2>
        <p className="text-[#b5ada4] text-sm md:text-base max-w-[560px] mb-10">
          Package families carried over from the previous site. Rates are confirmed per branch
          and program at enrollment.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((p, i) => (
            <motion.div
              key={p.cat}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ type: 'spring', stiffness: 85, damping: 18, delay: i * 0.06 }}
              className="bg-[#181818] border border-white/10 rounded-2xl p-6 flex flex-col"
            >
              <h3 className="font-['Bebas_Neue'] text-[26px] text-[#c47f4d] leading-tight mb-1 tracking-wide">
                {p.cat}
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8e877e] mb-3">
                {p.target}
              </p>
              <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-5">{p.desc}</p>
              <p className="mt-auto text-[12px] text-[#f4f0ea]/80 border-t border-white/[0.08] pt-4">
                {p.note}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <p className="text-[15px] text-[#b5ada4] max-w-[520px]">
            Want an exact quote for your instrument, branch, and schedule?
          </p>
          <Link
            to="/book"
            className="inline-flex items-center justify-center h-[48px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[12px] tracking-wider rounded hover:bg-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
          >
            ASK FOR RATES ↗
          </Link>
        </div>
      </section>

      <Cta />
    </main>
  )
}
