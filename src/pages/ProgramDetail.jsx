import { Link, Navigate, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
import { getProgram, specialPrograms } from '../data/programs'

export default function ProgramDetail() {
  const { slug } = useParams()
  const shouldReduceMotion = useReducedMotion()
  const program = getProgram(slug)

  // Program tanpa detail copy (Music Theory, Teacher Training) belum punya halaman.
  if (!program || !program.body) return <Navigate to="/programs" replace />
  const isSpecial = specialPrograms.some((p) => p.slug === program.slug)

  return (
    <main>
      <PageHero kicker="Programs" title={program.name} subtitle={program.tagline} />

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Body copy — dari owner */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-[16px] leading-relaxed text-[#b5ada4] max-w-[680px]">
              {program.body.map((p, i) => (
                <motion.p
                  key={p.slice(0, 24)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ type: 'spring', stiffness: 90, damping: 18, delay: i * 0.05 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 mt-10 font-bold text-[12px] tracking-wider text-[#c47f4d] hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
            >
              <span aria-hidden="true">&larr;</span>
              <span>ALL PROGRAMS</span>
            </Link>
          </div>

          {/* Side panel */}
          <div className="lg:col-span-5 space-y-6">
            {program.image && (
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#222]">
                <img
                  src={program.image}
                  alt={program.name}
                  loading="lazy"
                  className="w-full h-[260px] object-cover"
                />
              </div>
            )}

            <div className="bg-[#181818] border border-white/10 rounded-2xl p-7">
              <div className="flex items-center gap-3.5 mb-4">
                <span
                  aria-hidden="true"
                  className="block w-[3px] h-[24px] bg-[#c47f4d] shrink-0"
                />
                <h2 className="font-['Bebas_Neue'] text-[22px] text-[#f4f0ea] tracking-[0.02em] leading-none">
                  {isSpecial ? 'FREE FOR STUDENTS' : 'FIRST SESSION IS ON US'}
                </h2>
              </div>
              <p className="text-[13px] leading-relaxed text-[#b5ada4] mb-5">
                {isSpecial
                  ? 'Every special program — Music Workshop, Choir, Percussion Ensemble, and Chamber Orchestra — is free for all students at our school. There is no reason not to take advantage of them.'
                  : 'Book a free trial session at any of our six locations and find the program that fits before you commit.'}
              </p>
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-[6px] bg-[#c47f4d] text-[#111] font-bold text-[11px] tracking-[0.14em] hover:bg-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]"
              >
                <span>BOOK A FREE TRIAL</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  )
}
