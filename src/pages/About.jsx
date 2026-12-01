import { motion, useReducedMotion } from 'framer-motion'
import Staff from '../components/Staff'
import Cta from '../components/Cta'

// Sejarah riil dari owner (dokumen linimasa). Jangan kembalikan ke versi fiktif.
const timeline = [
  {
    years: '2007 — 2011',
    phase: 'FOUNDATION PHASE',
    items: [
      'Founding of Bali Rudiment Drum Course',
      'First drum method book published',
      'First drum teaching team formed',
      'Public classes open from age 3',
    ],
  },
  {
    years: '2015 — 2018',
    phase: 'DEVELOPMENT PHASE',
    items: [
      'Collaboration with Rockschool London',
      'Music, curriculum, operations, and management teams formed',
      'Music curriculum released',
      'Musical Theater launched & Performing Arts set up (sing, act, dance)',
      'Franchise system developed',
    ],
  },
  {
    years: '2019 — 2020',
    phase: 'EXPANSION PHASE',
    items: [
      'First franchise outlet opened in Renon',
      'Performing Arts & Guitar divisions expanded',
      'Rebranded to Bali Rudiment Music Course & Performing Arts',
      'Piano (Classical & Pop), Keyboard, Synthesizer, Vlog & Podcasting divisions',
      'Online classes launched',
    ],
  },
  {
    years: '2021 — 2022',
    phase: 'ACCELERATION PHASE',
    items: [
      'Guitar and Vlog & Podcasting divisions launched',
      'Student mobile app developed',
      'Violin & children’s Chamber Orchestra set up',
      'New outlets in Jimbaran & Tabanan',
    ],
  },
  {
    years: '2023 — 2024',
    phase: 'INNOVATION PHASE',
    items: [
      'Kuta outlet opened',
      'Vlog & Podcast book published',
      'Collaboration with brand Musician Buddy',
      'Guitar & Piano method books published',
    ],
  },
  {
    years: '2025 — 2026',
    phase: 'GLOBAL & GROWTH PHASE',
    items: [
      '3 students earned full scholarships to Berklee, Boston (USA)',
      'Partnerships with international education institutions',
      'Business Development & Marketing team formed',
      'Singaraja outlet expansion',
    ],
  },
]

// Salinan owner: manfaat belajar musik & cara pengajaran (diterjemahkan ke bahasa site).
const benefits = [
  {
    k: 'Coordination',
    d: 'Playing an instrument trains hand–eye coordination that carries into writing, typing, and sport.',
  },
  {
    k: 'Memory',
    d: 'Reading and recalling notes at the right moment sharpens memory for everything else.',
  },
  {
    k: 'Less stress',
    d: 'Music is genuine relaxation — a counterweight to busy work and study, for adults as much as children.',
  },
  {
    k: 'A life skill',
    d: 'Beyond fun, music builds relationships, self-expression, and quality of life.',
  },
]

const approach = [
  {
    title: 'LEARN WITH US',
    desc: 'Fun, structured lessons with qualified instructors. You stay comfortable while you focus on real progress — you may be surprised how much you achieve in just a few weeks.',
  },
  {
    title: 'CONCERT PERFORMANCES',
    desc: 'The stage is yours. Students sharpen their musicianship through real performances in front of the right audience — nerve-wracking, and genuinely fun.',
  },
  {
    title: 'PERIODIC MEETINGS',
    desc: 'Regular parent–teacher reviews cover each student’s progress, advice, and the next steps in their musical journey.',
  },
  {
    title: 'CERTIFICATION EXAMS',
    desc: 'Rockschool-aligned exams challenge students to practice with purpose — and reward them with a real sense of achievement.',
  },
]

const achievements = [
  { n: '2007', l: 'Founded as a drum course in Bali' },
  { n: '6', l: 'Locations across Bali' },
  { n: '3', l: 'Full scholarships to Berklee, Boston' },
  { n: '4', l: 'Published method books' },
]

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
                  Bali Rudiment was founded in 2007 as a drum course. It published its first drum
                  method book, formed its first teaching team, and opened classes to students as
                  young as three years old.
                </p>
                <p>
                  What began with drums grew into a full music curriculum — a collaboration with
                  Rockschool London, the launch of Musical Theater and Performing Arts, and by 2019
                  a franchise system with its first outlet in Renon. The school rebranded into Bali
                  Rudiment Music Course &amp; Performing Arts, expanding into piano, guitar,
                  violin, and a children’s chamber orchestra.
                </p>
                <p>
                  Two decades on, Bali Rudiment runs outlets across Bali, publishes its own method
                  books, builds tools like a student mobile app — and in 2025 sent three students
                  to Berklee College of Music in Boston on full scholarship.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-[#181818] border border-white/10 rounded-2xl p-8">
                <div className="flex items-center gap-3.5 mb-7">
                  <span
                    aria-hidden="true"
                    className="block w-[3px] h-[26px] bg-[#c47f4d] shrink-0"
                  />
                  <h2 className="font-['Bebas_Neue'] text-[28px] text-[#f4f0ea] tracking-[0.02em] leading-none">
                    WHY LEARN MUSIC
                  </h2>
                </div>
                <ul className="divide-y divide-white/[0.06]">
                  {benefits.map((b) => (
                    <li key={b.k} className="py-[18px] first:pt-0 last:pb-0">
                      <h3 className="font-['Bebas_Neue'] text-[21px] tracking-[0.05em] text-[#c47f4d] leading-none mb-2">
                        {b.k.toUpperCase()}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[#b5ada4]">{b.d}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10 md:mb-14">
          TWO DECADES IN THE MAKING
        </h2>
        <ol className="relative border-l border-[#393633] pl-8 md:pl-14 space-y-10 md:space-y-14">
          {timeline.map((t, i) => (
            <motion.li
              key={t.phase}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ type: 'spring', stiffness: 80, damping: 18, delay: i * 0.05 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[38px] md:-left-[62px] top-2 w-[11px] h-[11px] rounded-full bg-[#c47f4d] ring-4 ring-[#111]"
              />
              <p className="font-['Bebas_Neue'] text-[18px] md:text-[20px] text-[#c47f4d] tracking-[0.08em] mb-1">
                {t.years}
              </p>
              <h3 className="font-['Bebas_Neue'] text-[22px] md:text-[26px] text-[#f4f0ea] leading-tight mb-3 tracking-wide">
                {t.phase}
              </h3>
              <ul className="space-y-1.5 max-w-[620px]">
                {t.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-2.5 text-[14px] md:text-[15px] leading-relaxed text-[#b5ada4]"
                  >
                    <span aria-hidden="true" className="text-[#c47f4d] mt-[7px] text-[8px]">
                      &#9679;
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* How we teach — dari copy owner */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          HOW WE TEACH
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {approach.map((a, i) => (
            <motion.div
              key={a.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              transition={{ type: 'spring', stiffness: 95, damping: 17, delay: i * 0.07 }}
              className="bg-[#181818] border border-white/10 rounded-2xl p-7"
            >
              <h3 className="font-['Bebas_Neue'] text-[20px] text-[#c47f4d] tracking-wide mb-3">
                {a.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#b5ada4]">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Staff — grid 49 staf asli */}
      <div className="border-t border-[#393633]">
        <Staff />
      </div>

      {/* Achievements */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 border-t border-[#393633]">
        <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] text-[#f4f0ea] leading-[0.95] mb-10">
          ACHIEVEMENTS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((s) => (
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
      </section>

      <Cta />
    </main>
  )
}
