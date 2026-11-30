import { useEffect, useState } from 'react'

export default function Header() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'ABOUT', href: '#about' },
    { label: 'PROGRAMS +', href: '#programs' },
    { label: 'WHY US', href: '#why-us' },
    { label: 'LOCATIONS', href: '#locations' },
    { label: 'CONTACT', href: '#contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      // Navbar muncul ketika scroll > 75% dari tinggi viewport
      const heroThreshold = window.innerHeight * 0.75
      setIsVisible(window.scrollY > heroThreshold)
      if (window.scrollY <= heroThreshold) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#111]/95 backdrop-blur-md h-[80px] md:h-[88px] w-full border-b border-white/[0.08] transition-all duration-500 ease-in-out ${
          isVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isVisible}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-20 h-full flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
          >
            <span className="font-['Bebas_Neue'] text-[26px] md:text-[30px] leading-none text-[#f4f0ea] tracking-wider group-hover:text-[#c47f4d] transition-colors">
              BALI RUDIMENT
            </span>
            <span className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase">
              Music Course &amp; Performing Arts
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-8 font-bold text-[12px] text-[#f4f0ea]"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative py-2 hover:text-[#c47f4d] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c47f4d] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#book"
              className="inline-flex items-center justify-center h-[44px] px-7 bg-[#c47f4d] text-[#111] font-bold text-[12px] tracking-wider rounded hover:bg-[#d88f5d] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
            >
              BOOK A TRIAL
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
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
      </header>

      {/* Mobile Drawer Navigation */}
      {isVisible && isMobileMenuOpen && (
        <div
          className="fixed inset-0 top-[80px] z-40 bg-[#111]/98 backdrop-blur-xl md:hidden flex flex-col justify-between p-6 border-b border-white/10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          <nav className="flex flex-col gap-4 pt-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-['Bebas_Neue'] text-3xl text-[#f4f0ea] hover:text-[#c47f4d] transition-colors py-2 border-b border-white/[0.05]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
            <a
              href="#book"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center h-[50px] bg-[#c47f4d] text-[#111] font-bold text-[13px] tracking-wider rounded uppercase"
            >
              BOOK A FREE TRIAL ↗
            </a>
            <p className="text-center text-xs text-[#b5ada4]">
              Bali Rudiment Music &bull; Denpasar, Bali
            </p>
          </div>
        </div>
      )}
    </>
  )
}
