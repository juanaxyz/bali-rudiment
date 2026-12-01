import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import PageHero from '../components/PageHero'

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/balirudiment' },
  { label: 'YouTube', href: 'https://youtube.com/@balirudiment' },
  { label: 'WhatsApp', href: 'https://wa.me/6281236438878' },
]

const branches = [
  'Headquarters (Denpasar)',
  'Renon',
  'Jimbaran',
  'Kuta',
  'Tabanan',
  'Singaraja',
]

export default function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const [sent, setSent] = useState(false)

  return (
    <main>
      <PageHero
        kicker="Contact"
        title="TALK TO US. WE"
        accent="ANSWER."
        subtitle="Questions about programs, schedules, or pricing? Send an inquiry and our admin team replies within one working day."
      />

      <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-['Bebas_Neue'] text-[28px] text-[#f4f0ea] tracking-wide mb-4">
                REACH US DIRECTLY
              </h2>
              <div className="space-y-3 text-[14px] text-[#b5ada4]">
                <p>
                  <span className="text-[#c47f4d] font-bold">WhatsApp · </span>
                  <a
                    href="https://wa.me/6281236438878"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#f4f0ea] transition-colors underline underline-offset-4 decoration-white/20"
                  >
                    +62 812-3643-8878
                  </a>{' '}
                </p>
                <p>
                  <span className="text-[#c47f4d] font-bold">Email · </span>
                  <a
                    href="mailto:marketing@bali-rudiment.com"
                    className="hover:text-[#f4f0ea] transition-colors underline underline-offset-4 decoration-white/20"
                  >
                    marketing@bali-rudiment.com
                  </a>
                </p>
                <p>
                  <span className="text-[#c47f4d] font-bold">Hours · </span>
                  Mon – Sat, 09:00 – 20:00 WITA
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-['Bebas_Neue'] text-[22px] text-[#f4f0ea] tracking-wide mb-3">
                BRANCHES
              </h3>
              <ul className="space-y-2 text-[14px] text-[#b5ada4]">
                {branches.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <span className="text-[#c47f4d]" aria-hidden="true">
                      &bull;
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-['Bebas_Neue'] text-[22px] text-[#f4f0ea] tracking-wide mb-3">
                FOLLOW ALONG
              </h3>
              <div className="flex flex-wrap gap-4 text-[13px]">
                {socials.map((s, i) => (
                  <span key={s.label} className="inline-flex items-center gap-4">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#b5ada4] hover:text-[#c47f4d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm"
                    >
                      {s.label}
                    </a>
                    {i < socials.length - 1 && <span className="text-[#555]">&middot;</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="lg:col-span-7">
            <div className="bg-[#181818] border border-white/10 rounded-2xl p-7 md:p-9">
              {sent ? (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className="text-center py-10"
                >
                  <h3 className="font-['Bebas_Neue'] text-[32px] text-[#c47f4d] tracking-wide mb-3">
                    REQUEST RECEIVED
                  </h3>
                  <p className="text-[15px] text-[#b5ada4] max-w-[420px] mx-auto mb-8">
                    Terima kasih — kami akan membalas dalam 1 hari kerja. Untuk hal mendesak,
                    hubungi kami langsung via WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="inline-flex items-center justify-center h-[46px] px-7 bg-white/10 text-[#f4f0ea] font-bold text-[12px] tracking-wider rounded hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]"
                  >
                    SEND ANOTHER INQUIRY
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSent(true)
                  }}
                  className="space-y-5"
                >
                  <h2 className="font-['Bebas_Neue'] text-[28px] text-[#f4f0ea] tracking-wide mb-2">
                    SEND AN INQUIRY
                  </h2>

                  <Field label="Your Name" name="name" required />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field label="Email" name="email" type="email" required />
                    <Field label="Phone" name="phone" type="tel" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="program"
                        className="block font-bold text-[11px] tracking-[0.15em] uppercase text-[#8e877e] mb-2"
                      >
                        Program of Interest
                      </label>
                      <select
                        id="program"
                        name="program"
                        className="w-full h-[48px] bg-[#111] border border-white/10 rounded-lg px-3 text-[14px] text-[#f4f0ea] focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
                      >
                        <option>General Inquiry</option>
                        <option>Private Instrumental Lessons</option>
                        <option>Vlog &amp; Podcast</option>
                        <option>Music Production</option>
                        <option>Music Theory</option>
                        <option>Dance Like A Star!</option>
                        <option>Musical Theatre</option>
                        <option>Teacher Training</option>
                        <option>Diploma &amp; Masterclass</option>
                        <option>Special Program (Workshop / Choir / Ensemble / Orchestra)</option>
                        <option>Pricing &amp; Packages</option>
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
                        className="w-full h-[48px] bg-[#111] border border-white/10 rounded-lg px-3 text-[14px] text-[#f4f0ea] focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
                      >
                        <option>Any</option>
                        {branches.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-bold text-[11px] tracking-[0.15em] uppercase text-[#8e877e] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full bg-[#111] border border-white/10 rounded-lg px-3 py-3 text-[14px] text-[#f4f0ea] resize-none focus:border-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]/40"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center h-[52px] px-10 bg-[#c47f4d] text-[#111] font-bold text-[13px] tracking-wider rounded hover:bg-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] focus-visible:ring-[#c47f4d]"
                  >
                    SEND INQUIRY ↗
                  </button>
                </form>
              )}
            </div>

            <p className="text-[12px] text-[#8e877e] mt-4">
              Ready to commit? Skip the queue and{' '}
              <Link to="/book" className="text-[#c47f4d] hover:underline underline-offset-4">
                book a free trial directly
              </Link>
              .
            </p>
          </div>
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
