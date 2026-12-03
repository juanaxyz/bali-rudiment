import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'ABOUT', to: '/about' },
  { label: 'PROGRAMS', to: '/programs', mega: true },
  { label: 'EVENTS', to: '/events' },
  { label: 'LOCATIONS', to: '/locations' },
  { label: 'PRICING', to: '/pricing' },
  { label: 'CONTACT', to: '/contact' },
]

const megaCategories = [
  {
    name: 'Musical Theatre',
    desc: 'Sing · Act · Dance',
    to: '/programs/musical-theatre',
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=70',
  },
  {
    name: 'Dance Like A Star!',
    desc: 'Hip Hop · Traditional',
    to: '/programs/dance-like-a-star',
    image:
      'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=300&q=70',
  },
  {
    name: 'Music Production',
    desc: 'Digital · Studio',
    to: '/programs/music-production',
    image:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=300&q=70',
  },
  {
    name: 'Vlog & Podcast',
    desc: 'Content · Broadcasting',
    to: '/programs/vlog-podcast',
    image:
      'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=300&q=70',
  },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMegaOpen, setIsMegaOpen] = useState(false)
  const megaTimer = useRef(null)
  const drawerRef = useRef(null)
  const hamburgerRef = useRef(null)

  // Focus trap + scroll lock saat drawer mobile terbuka; fokus kembali ke tombol hamburger saat ditutup.
  useEffect(() => {
    if (!isMobileMenuOpen) return
    const hamburger = hamburgerRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const drawer = drawerRef.current
    const focusables = drawer
      ? [...drawer.querySelectorAll('a[href], button:not([disabled])')]
      : []
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    first?.focus()
    const onKey = (e) => {
      if (e.key !== 'Tab' || !drawer) return
      if (!drawer.contains(document.activeElement)) {
        e.preventDefault()
        first?.focus()
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      hamburger?.focus()
    }
  }, [isMobileMenuOpen])

  // Bridge: menu tetap muncul selama perpindahan mouse dari nav ke panel mega
  const openMega = () => {
    if (megaTimer.current) window.clearTimeout(megaTimer.current)
    setIsMegaOpen(true)
  }
  const scheduleCloseMega = () => {
    if (megaTimer.current) window.clearTimeout(megaTimer.current)
    megaTimer.current = window.setTimeout(() => setIsMegaOpen(false), 180)
  }

  useEffect(() => () => {
    if (megaTimer.current) window.clearTimeout(megaTimer.current)
  }, [])
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const isVisible = !isHome || scrolled

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = window.innerHeight * 0.75
      setScrolled(window.scrollY > heroThreshold)
      if (window.scrollY <= heroThreshold) {
        setIsMobileMenuOpen(false)
      }
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsMegaOpen(false)
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleEscape)
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const linkClass = ({ isActive }) =>
    `relative py-2 hover:text-[#c47f4d] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm ${
      isActive
        ? 'text-[#c47f4d] [&>span:last-child]:w-full'
        : 'text-[#f4f0ea]'
    }`

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#111]/95 backdrop-blur-md h-[80px] md:h-[88px] w-full border-b border-white/[0.08] transition-all duration-500 ease-in-out ${
          isVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none invisible'
        }`}
        aria-hidden={!isVisible}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-20 h-full flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
          >
            <span className="font-['Bebas_Neue'] text-[26px] md:text-[30px] leading-none text-[#f4f0ea] tracking-wider group-hover:text-[#c47f4d] transition-colors">
              BALI RUDIMENT
            </span>
            <span className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase">
              Music Course &amp; Performing Arts
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-7 font-bold text-[12px] text-[#f4f0ea]"
            aria-label="Main Navigation"
            onMouseLeave={scheduleCloseMega}
          >
            {navItems.map((item) => (
              <div
                key={item.label}
                onMouseEnter={() => {
                  if (item.mega) openMega()
                }}
                className="relative"
              >
                <NavLink
                  to={item.to}
                  className={linkClass}
                  aria-expanded={item.mega ? isMegaOpen : undefined}
                  onFocus={() => {
                    if (item.mega) openMega()
                  }}
                  onBlur={item.mega ? scheduleCloseMega : undefined}
                >
                  <span>{item.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c47f4d] transition-all duration-300 group-hover:w-full" />
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 h-[42px] px-6 rounded-[6px] bg-[#c47f4d] text-[#111] font-bold text-[11px] tracking-[0.14em] hover:bg-[#d88f5d] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d] shadow-lg shadow-black/40"
            >
              <span>BOOK A TRIAL</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-11 h-11 text-[#f4f0ea] hover:text-[#c47f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-lg bg-white/[0.05]"
            aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {isMobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Programs mega menu — selalu dirender, hidden saat tertutup (keyboard/AT dapat mengakses saat fokus) */}
        <div
          className={`absolute left-0 right-0 top-full bg-[#0e0d0d] border-b border-white/[0.08] shadow-2xl shadow-black/60 ${
            isMegaOpen ? '' : 'hidden'
          }`}
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
          onFocus={openMega}
          onBlur={scheduleCloseMega}
        >
            <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-8">
              <div className="grid grid-cols-4 gap-5">
                {megaCategories.map((c) => (
                  <Link
                    key={c.name}
                    to={c.to}
                    className="group block bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-xl overflow-hidden transition-colors"
                  >
                    <div className="h-[110px] overflow-hidden bg-[#222]">
                      <img
                        src={c.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-[13px] text-[#f4f0ea] group-hover:text-[#c47f4d] transition-colors mb-1">
                        {c.name}
                      </p>
                      <p className="text-[11px] text-[#8e877e]">{c.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                to="/programs"
                className="inline-flex items-center gap-1.5 mt-6 font-bold text-[12px] tracking-wider text-[#c47f4d] hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm"
              >
                <span>VIEW ALL PROGRAMS</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isVisible && isMobileMenuOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-0 top-[80px] z-40 bg-[#111]/98 backdrop-blur-xl md:hidden flex flex-col justify-between p-6 border-b border-white/10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          <nav className="flex flex-col gap-4 pt-4">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-['Bebas_Neue'] text-3xl text-[#f4f0ea] hover:text-[#c47f4d] transition-colors py-2 border-b border-white/[0.05]"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <Link
              to="/book"
              onClick={() => setIsMobileMenuOpen(false)}
              className="group w-full inline-flex items-center justify-center gap-2 h-[50px] rounded-[6px] bg-[#c47f4d] text-[#111] font-bold text-[12px] tracking-[0.14em] uppercase shadow-lg shadow-black/40"
            >
              <span>BOOK A FREE TRIAL</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
            <p className="text-center text-xs text-[#b5ada4]">
              Bali Rudiment Music &bull; Denpasar, Bali
            </p>
          </div>
        </div>
      )}
    </>
  )
}
