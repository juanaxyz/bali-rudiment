import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Teachers from '../components/Teachers'
import Cta from '../components/Cta'

const values = [
  {
    num: '01',
    title: 'PERFORMANCE OVER SOLITUDE',
    desc: 'Competence is proven on stage, not just in a practice room. Every track leads to live recitals and collaborative shows.',
  },
  {
    num: '02',
    title: 'MENTORSHIP BY PRACTITIONERS',
    desc: 'Our faculty are active musicians and touring performers who teach with empathy and technical rigor.',
  },
  {
    num: '03',
    title: 'EVERY AGE, EVERY STAGE',
    desc: 'From toddlers finding rhythm to adults reigniting a creative spark — the curriculum adapts to the student.',
  },
]

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <main>
      <PageHero
        kicker="About"
        title="MORE THAN LESSONS."
        accent="WE BUILD ARTISTS."
        subtitle="Bali Rudiment bridges classical discipline with live performance culture — so students move past repetitive drills into real stage presence and creative confidence."
      />

      {/* Our story */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[46px] lg:text-[54px] leading-[0.95] text-[#f4f0ea] tracking-tight mb-6">
              OUR STORY
            </h2>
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
              <h3 className="font-['Bebas_Neue'] text-[26px] text-[#c47f4d] tracking-wide mb-5">
                MISI &amp; VISI
              </h3>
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
      </section>

      {/* Philosophy */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          OUR PHILOSOPHY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {values.map((v, i) => (
            <motion.div
              key={v.num}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 16, delay: i * 0.12 }}
              className="flex flex-col"
            >
              <span className="font-['Bebas_Neue'] text-[24px] text-[#c47f4d] mb-2 tracking-wider">
                {v.num}
              </span>
              <h3 className="font-['Bebas_Neue'] text-[24px] text-[#f4f0ea] leading-tight mb-3 tracking-wide">
                {v.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#b5ada4]">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Teachers */}
      <div className="border-t border-[#393633]">
        <Teachers />
      </div>

      {/* Achievements */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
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
