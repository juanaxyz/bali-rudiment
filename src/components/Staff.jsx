import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { staff, staffTeams } from '../data/staff'

// Pola TeamFilterGrid (Framer) disesuaikan dengan token brand:
// chip filter + jumlah, grid foto square, tombol + membuka panel bio via flip 3D.
// Bio owner belum ada — panel diisi division + role (lihat src/data/staff.js).
const pad = (n) => String(n).padStart(2, '0')

export default function Staff({ team, showHeading = true }) {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState(team ?? '__all')
  const [openKey, setOpenKey] = useState(null)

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
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20" id="staff">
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
              ? 'Bali Rudiment Music Course & Performing Arts Team.'
              : `Bali Rudiment Music Course & Performing Arts Team — ${staff.length} people across leadership, operations, and our instrument faculties.`}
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

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {list.map((m, i) => {
          const open = openKey === i
          return (
            <article key={m.name} className="flex flex-col gap-3.5 min-w-0">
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
                  {/* front — photo */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#242321] backface-hidden">
                    <img
                      src={m.photo}
                      alt={m.name}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover select-none"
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
                  className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full grid place-items-center bg-[#242321] text-[#f4f0ea] border border-white/10 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] ${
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

              <div className="flex items-start justify-between gap-3 px-1">
                <div className="flex flex-col min-w-0">
                  <span className="text-[15px] leading-tight text-[#f4f0ea] truncate">
                    {m.name}
                  </span>
                  <span className="text-[13px] text-[#b5ada4] truncate">{m.role}</span>
                </div>
                <span className="text-[13px] text-[#8e877e] tabular-nums shrink-0">
                  {pad(i + 1)}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
