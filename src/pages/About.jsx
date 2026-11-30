import { motion, useReducedMotion } from 'framer-motion'
import Teachers from '../components/Teachers'
import Cta from '../components/Cta'

// Lead dengan Our Story (bukan PageHero) — menghindari duplikasi headline homepage,
// sekaligus memberi variasi entrance pada halaman ini.
export default function About() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <main>
      {/* Our story — page lead */}
      <section className="pt-[140px] md:pt-[170px] pb-16 md:pb-24 bg-[#111] border-b border-white/[0.06]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <h1 className="font-['Bebas_Neue'] text-[52px] sm:text-[68px] lg:text-[84px] leading-[0.92] text-[#f4f0ea] tracking-tight mb-10">
                <span className="block overflow-hidden py-1">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                    animate={shouldReduceMotion ? undefined : { y: '0%' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    OUR
                  </motion.span>
                </span>
                <span className="block overflow-hidden py-1">
                  <motion.span
                    className="block text-[#c47f4d]"
                    initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                    animate={shouldReduceMotion ? undefined : { y: '0%' }}
                    transition={{ duration: 0.7, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
                  >
                    STORY
                  </motion.span>
                </span>
              </h1>
              <div className="space-y-5 text-[16px] leading-relaxed text-[#b5ada4] max-w-[620px]">
                <p>
                  Bali Rudiment began as a small rehearsal room in Denpasar where a handful of
                  working musicians taught neighborhood kids between gigs. The rule was simple:
                  lessons only counted if they ended up on a stage.
                </p>
                <p>
                  That studio grew into a performing arts academy across three branches — but the
                  rule held. Every student, from the youngest toddler to the returning adult,
                  rehearses toward a real performance in front of a real audience.
                </p>
                <p>
                  Rudiments — the technical fundamentals — remain the backbone of how we teach.
                  But discipline without joy produces players, not artists. We build both.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-[#181818] border border-white/10 rounded-2xl p-8">
                <h2 className="font-['Bebas_Neue'] text-[26px] text-[#c47f4d] tracking-wide mb-5">
                  MISI &amp; VISI
                </h2>
                <p className="text-[14px] leading-relaxed text-[#b5ada4] mb-4">
                  <span className="text-[#f4f0ea] font-bold">Misi — </span>
                  equip every student with real-world musical proficiency, stage confidence, and
                  creative expression through conservatory-grade mentorship and mandatory live
                  performance.
                </p>
                <p className="text-[14px] leading-relaxed text-[#b5ada4]">
                  <span className="text-[#f4f0ea] font-bold">Visi — </span>
                  a Bali where musical literacy is a birthright of every family, and where the
                  stage is a classroom the community gathers around.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <Teachers />

      {/* Achievements */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          ACHIEVEMENTS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { n: '500+', l: 'Students taught' },
            { n: '40+', l: 'Annual recitals & showcases' },
            { n: '3', l: 'Branches across Bali' },
            { n: '12', l: 'Active touring mentors' },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-[#181818] border border-white/10 rounded-2xl p-6"
            >
              <p className="font-['Bebas_Neue'] text-[40px] sm:text-[48px] text-[#c47f4d] leading-none mb-2">
                {s.n}
              </p>
              <p className="text-[12px] text-[#b5ada4] leading-snug">{s.l}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#8e877e] mt-5">
          ponytail: illustrative figures — replace with owner-verified numbers before launch.
        </p>
      </section>

      <Cta />
    </main>
  )
}
