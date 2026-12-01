import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'

const programs = [
  'Private Instrumental Lessons',
  'Vlog & Podcast',
  'Music Production',
  'Music Theory',
  'Dance Like A Star!',
  'Musical Theatre',
  'Teacher Training',
  'Diploma & Masterclass',
  'Special Program (Workshop / Choir / Ensemble / Orchestra)',
]

const branches = [
  'Headquarters (Denpasar)',
  'Renon',
  'Jimbaran',
  'Kuta',
  'Tabanan',
  'Singaraja',
]

export default function Book() {
  const shouldReduceMotion = useReducedMotion()
  const [submitted, setSubmitted] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setSubmitted({
      name: data.get('studentName'),
      program: data.get('program'),
      branch: data.get('branch'),
      ref: `BR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    })
  }

  return (
    <main className="min-h-svh">
      <PageHero
        kicker="Book A Trial"
        title="YOUR FIRST SESSION"
        accent="IS ON US."
        subtitle="Pick your program and branch. We confirm the schedule by WhatsApp within one working day — the trial itself is completely free."
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <div className="max-w-[680px]">
          {submitted ? (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="bg-[#181818] border border-[#c47f4d]/40 rounded-2xl p-8 md:p-10"
            >
              <h2 className="font-['Bebas_Neue'] text-[34px] text-[#c47f4d] tracking-wide mb-3">
                REQUEST RECEIVED
              </h2>
              <p className="text-[15px] leading-relaxed text-[#b5ada4] mb-6">
                Terima kasih, <span className="text-[#f4f0ea] font-bold">{submitted.name}</span>.
                Trial request for <span className="text-[#f4f0ea]">{submitted.program}</span> at{' '}
                <span className="text-[#f4f0ea]">{submitted.branch}</span> is in. Our admin will
                confirm the exact schedule via WhatsApp within one working day.
              </p>
              <p className="text-[13px] text-[#8e877e] mb-8">
                Reference: {submitted.ref}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/6281236438878"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-[48px] px-7 bg-[#c47f4d] text-[#111] font-bold text-[12px] tracking-wider rounded hover:bg-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] focus-visible:ring-[#c47f4d]"
                >
                  CONTINUE ON WHATSAPP ↗
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center justify-center h-[48px] px-7 bg-white/10 text-[#f4f0ea] font-bold text-[12px] tracking-wider rounded hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]"
                >
                  BOOK ANOTHER TRIAL
                </button>
              </div>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#181818] border border-white/10 rounded-2xl p-7 md:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Student Name" name="studentName" required />
                <Field label="Age" name="age" type="number" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone / WhatsApp" name="phone" type="tel" required />
              </div>

              <div>
                <label
                  htmlFor="program"
                  className="block font-bold text-[11px] tracking-[0.15em] uppercase text-[#8e877e] mb-2"
                >
                  Program
                </label>
                <select
                  id="program"
                  name="program"
                  required
                  className="w-full h-[48px] bg-[#111] border border-white/10 rounded-lg px-3 text-[14px] text-[#f4f0ea] focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
                >
                  {programs.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="branch"
                  className="block font-bold text-[11px] tracking-[0.15em] uppercase text-[#8e877e] mb-2"
                >
                  Branch
                </label>
                <select
                  id="branch"
                  name="branch"
                  required
                  className="w-full h-[48px] bg-[#111] border border-white/10 rounded-lg px-3 text-[14px] text-[#f4f0ea] focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
                >
                  {branches.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="schedule"
                  className="block font-bold text-[11px] tracking-[0.15em] uppercase text-[#8e877e] mb-2"
                >
                  Preferred Schedule (optional)
                </label>
                <input
                  id="schedule"
                  name="schedule"
                  placeholder="e.g. Saturday afternoons"
                  className="w-full h-[48px] bg-[#111] border border-white/10 rounded-lg px-3 text-[14px] text-[#f4f0ea] placeholder:text-[#555] focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center h-[54px] bg-[#c47f4d] text-[#111] font-bold text-[13px] tracking-wider rounded hover:bg-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] focus-visible:ring-[#c47f4d]"
              >
                SUBMIT TRIAL REQUEST ↗
              </button>

              <p className="text-[12px] text-[#8e877e] text-center">
                No payment now. One free 30-minute trial per program, at any branch.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}

function Field({ label, name, type = 'text', required }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-bold text-[11px] tracking-[0.15em] uppercase text-[#8e877e] mb-2"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full h-[48px] bg-[#111] border border-white/10 rounded-lg px-3 text-[14px] text-[#f4f0ea] focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
      />
    </div>
  )
}
