import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { staff, staffTeams } from '../data/staff'

// Pola TeamFilterGrid (Framer) disesuaikan dengan token brand:
// chip filter + jumlah, grid foto square, tombol + membuka panel bio via flip 3D.
// Bio owner belum ada — panel diisi division + role (lihat src/data/staff.js).
// Foto sumber beda background/lighting, jadi semua di-grayscale + warm wash supaya
// terbaca sebagai satu contact sheet; warna asli kembali saat hover.
// Grid panjang dipangkas progressif: 12 kartu tampil dulu, sisanya via Show more.
const PAGE = 12

export default function Staff({ team, showHeading = true }) {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState(team ?? '__all')
  const [openKey, setOpenKey] = useState(null)
  const [visible, setVisible] = useState(PAGE)

  const toggleBtn = useRef(null)
  const openKeyRef = useRef(null)

  useEffect(() => {
    openKeyRef.current = openKey
  }, [openKey])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && openKeyRef.current !== null) {
        toggleBtn.current?.focus()
        setOpenKey(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const list = team
    ? staff.filter((s) => s.team === team)
    : staff.filter((s) => filter === '__all' || s.team === filter)

  const shown = list.slice(0, visible)
  const remaining = list.length - shown.length

  const counts = team
    ? null
    : [
        { label: 'All', value: '__all', n: staff.length },
        ...staffTeams.map((t) => ({
          label: t,
          value: t,
          n: staff.filter((s) => s.team === t).length,
        })),
      ]

  const toggle = (i, el) => {
    toggleBtn.current = el
    setOpenKey((k) => (k === i ? null : i))
  }

  return (
    <section
      className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 scroll-mt-24"
      id="staff"
    >
      {showHeading && (
        <>
          <div className="flex items-center gap-3.5 mb-4">
            <span
              aria-hidden="true"
              className="block w-[3px] h-[28px] bg-[#c47f4d] shrink-0"
            />
            <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[44px] lg:text-[52px] leading-[0.95] text-[#f4f0ea] tracking-tight">
              MEET THE STAFF
            </h2>
          </div>
          <p className="text-[#b5ada4] text-sm md:text-base mb-8 max-w-[520px]">
            {team
              ? 'Directors and division heads who lead the faculty across drums, guitar, piano, vocals, bass and production.'
              : `${staff.length} people across leadership, operations and every instrument faculty — the team behind each lesson and each stage.`}
          </p>
        </>
      )}

      {counts && (
        <div className="flex flex-wrap gap-2.5 mb-10">
          {counts.map((c) => {
            const active = filter === c.value
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => {
                  setFilter(c.value)
                  setVisible(PAGE)
                  setOpenKey(null)
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 h-[40px] px-[18px] rounded-full font-bold text-[12px] tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] ${
                  active
                    ? 'bg-[#c47f4d] text-[#111]'
                    : 'bg-white/[0.05] text-[#b5ada4] hover:bg-white/[0.1]'
                }`}
              >
                <span>{c.label.toUpperCase()}</span>
                <span className={active ? 'text-[#111]' : 'text-[#8e877e]'}>{c.n}</span>
              </button>
            )
          })}
        </div>
      )}

      <div
        id="staff-grid"
        className={`grid gap-x-5 gap-y-7 ${
          team ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
        }`}
      >
        {shown.map((m, i) => {
          const open = openKey === i
          return (
            <article key={m.name} className="group flex flex-col gap-3.5 min-w-0">
              <div className="relative" style={{ perspective: 1200 }}>
                <motion.div
                  initial={false}
                  animate={{ rotateY: open ? 180 : 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 260, damping: 32 }
                  }
                  className="relative aspect-square"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* front — photo, graded to one contact-sheet tone; colour returns on hover */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl bg-[#1b1a18] backface-hidden">
                    <img
                      src={m.photo}
                      alt={m.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="absolute inset-0 h-full w-full select-none object-cover grayscale contrast-[1.04] brightness-[0.94] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:brightness-100 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    {/* warm wash: unifies mismatched studio backgrounds into one palette */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#c47f4d]/12 transition-opacity duration-700 group-hover:opacity-0 motion-reduce:transition-none"
                    />
                    {/* vignette: pulls every source frame into the dark page */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_38%,rgba(17,17,17,0.45)_100%)]"
                    />
                  </div>
                  {/* back — panel bio */}
                  <div
                    aria-hidden={!open}
                    className="absolute inset-0 rounded-2xl bg-[#181818] border border-white/10 p-5 flex flex-col justify-end gap-2.5 backface-hidden"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#c47f4d]">
                      {m.team}
                    </span>
                    <p className="text-[14px] leading-relaxed text-[#f4f0ea]">{m.role}</p>
                  </div>
                </motion.div>
                <button
                  type="button"
                  onClick={(e) => toggle(i, e.currentTarget)}
                  aria-expanded={open}
                  aria-label={`${open ? 'Close' : 'Open'} bio for ${m.name}`}
                  className={`absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#111]/55 text-[#f4f0ea] backdrop-blur-sm transition-transform duration-300 after:absolute after:-inset-1 after:rounded-full after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] ${
                    open ? 'rotate-45' : ''
                  }`}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path
                      d="M6 1v10M1 6h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-0.5 px-1">
                <span className="text-[15px] leading-snug text-[#f4f0ea]">{m.name}</span>
                <span className="line-clamp-2 text-[13px] leading-snug text-[#b5ada4]">
                  {m.role}
                </span>
              </div>
            </article>
          )
        })}
      </div>

      {remaining > 0 && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            aria-controls="staff-grid"
            className="inline-flex h-[46px] items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 text-[12px] font-bold tracking-[0.12em] text-[#f4f0ea] transition-colors hover:border-[#c47f4d]/60 hover:bg-[#c47f4d]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d]"
          >
            SHOW MORE
            <span className="tabular-nums text-[#8e877e]">+{remaining}</span>
          </button>
        </div>
      )}
    </section>
  )
}
