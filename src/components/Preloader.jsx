import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { heroImageUrls } from '../data/heroCards'

// Port Square Loader (framer.com/m/Boxloader-NuIV4u) — 3-box morphing loader
// pakai CSS keyframes murni (bukan framer-motion). Diturunkan dari 2 nilai:
//   unit   = ukuran kotak dasar
//   border = tebal garis
//   big    = 2*unit + border  (panjang bilah)
//   off    = unit + border    (jarak tempuh)
function SquareLoader({ unit = 40, border = 12, color = '#c47f4d', cornerRadius = 3, duration = 1.5, delay = 0.15, easing = 'ease-in-out' }) {
  const rawId = useId()
  const id = useMemo(() => 'sl' + rawId.replace(/[^a-zA-Z0-9]/g, ''), [rawId])
  const u = unit
  const b = border
  const big = 2 * u + b
  const off = u + b

  const css = useMemo(() => {
    const px = (n) => `${n}px`
    const frame = (pct, w, h, mt, ml) =>
      `${pct}%{width:${px(w)};height:${px(h)};margin-top:${px(mt)};margin-left:${px(ml)};}`
    const box1 = [
      frame(0, big, u, off, 0), frame(12.5, u, u, off, 0), frame(25, u, u, off, 0),
      frame(37.5, u, u, off, 0), frame(50, u, u, off, 0), frame(62.5, u, u, off, 0),
      frame(75, u, big, 0, 0), frame(87.5, u, u, 0, 0), frame(100, u, u, 0, 0),
    ].join('')
    const box2 = [
      frame(0, u, u, 0, 0), frame(12.5, u, u, 0, 0), frame(25, u, u, 0, 0),
      frame(37.5, u, u, 0, 0), frame(50, big, u, 0, 0), frame(62.5, u, u, 0, off),
      frame(75, u, u, 0, off), frame(87.5, u, u, 0, off), frame(100, u, u, 0, off),
    ].join('')
    const box3 = [
      frame(0, u, u, 0, off), frame(12.5, u, u, 0, off), frame(25, u, big, 0, off),
      frame(37.5, u, u, off, off), frame(50, u, u, off, off), frame(62.5, u, u, off, off),
      frame(75, u, u, off, off), frame(87.5, u, u, off, off), frame(100, big, u, off, 0),
    ].join('')
    return `@keyframes ${id}b1{${box1}}@keyframes ${id}b2{${box2}}@keyframes ${id}b3{${box3}}`
  }, [id, u, big, off])

  const boxBase = {
    border: `${b}px solid ${color}`,
    borderRadius: cornerRadius,
    boxSizing: 'border-box',
    position: 'absolute',
    display: 'block',
  }
  const boxStyle = (name, frame) => ({
    ...boxBase,
    ...frame,
    animation: `${name} ${duration}s ${delay}s forwards ${easing} infinite`,
  })

  return (
    <div style={{ width: big, height: big, position: 'relative' }}>
      <style>{css}</style>
      <div style={boxStyle(`${id}b1`, { width: big, height: u, marginTop: off, marginLeft: 0 })} />
      <div style={boxStyle(`${id}b2`, { width: u, height: u, marginTop: 0, marginLeft: 0 })} />
      <div style={boxStyle(`${id}b3`, { width: u, height: u, marginTop: 0, marginLeft: off })} />
    </div>
  )
}

// Preloader situs: tampil selama asset kritis (hero images, fonts, bundle)
// dimuat di belakang, minimal EXIT_AFTER, maksimum MAX_WAIT. Hero entrance
// tetap jalan di balik overlay — fade exit bertemu curtain glide hero sebagai
// pintu terbuka. Reduced-motion: frame statis, exit segera tanpa animasi.
const EXIT_AFTER = 1350
const MAX_WAIT = 6000

export default function Preloader({ onReady }) {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const firedRef = useRef(false)

  useEffect(() => {
    if (reduce) {
      const t = setTimeout(() => {
        setDone(true)
        onReady?.()
      }, 200)
      return () => clearTimeout(t)
    }
    let cancelled = false
    const finish = () => {
      if (cancelled || firedRef.current) return
      firedRef.current = true
      // onReady di sini (fade mulai) supaya Hero mount bersamaan dengan exit —
      // entrance 2.6s diputar utuh setelah overlay hilang (0.4s fade).
      window.__preloaderExitedAt = performance.now()
      setDone(true)
      onReady?.()
    }
    // Minimal display time — biar morph loader terbaca, bukan kedip.
    const min = new Promise((r) => setTimeout(r, EXIT_AFTER))
    // window load: bundle CSS/JS, font, dan semua <img> yang browser ambil
    // (hero eager images). Image lazy di bawah viewport tidak menahan load.
    const assets = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })
    // Cap: remote Unsplash yang nge-hang tidak boleh mengunci layar.
    const cap = new Promise((r) => setTimeout(r, MAX_WAIT))
    Promise.race([Promise.all([min, assets]), cap]).then(finish)
    return () => {
      cancelled = true
    }
  }, [reduce, onReady])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center pointer-events-none"
          style={{ backgroundColor: '#111111' }}
          role="status"
          aria-label="Loading site"
        >
          {heroImageUrls.map((src) => (
            <link key={src} rel="preload" as="image" href={src} />
          ))}
          <SquareLoader />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
