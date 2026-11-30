import { useEffect, useState } from 'react'

export default function Header() {
  const [isVisible, setIsVisible] = useState(false)

  const navItems = [
    { label: 'ABOUT', href: '#about' },
    { label: 'PROGRAMS +', href: '#programs' },
    { label: 'EVENTS', href: '#events' },
    { label: 'LOCATIONS', href: '#locations' },
    { label: 'CONTACT', href: '#contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      // Navbar hanya muncul ketika user scroll melewati section hero
      const heroThreshold = window.innerHeight * 0.75
      setIsVisible(window.scrollY > heroThreshold)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-[#111]/95 backdrop-blur-md h-[88px] w-full border-b border-white/[0.05] transition-all duration-500 ease-in-out ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isVisible}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 h-full flex items-center justify-between">
        <a
          href="#"
          className="flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
        >
          <span className="font-['Bebas_Neue'] text-[28px] leading-none text-[#f4f0ea] tracking-wider group-hover:text-[#c47f4d] transition-colors">
            BALI RUDIMENT
          </span>
          <span className="font-bold text-[9px] text-[#c47f4d] tracking-[0.18em]">
            MUSIC COURSE &amp; PERFORMING ARTS
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9 font-bold text-[11px] text-[#f4f0ea]">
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

        <a
          href="#book"
          className="inline-flex items-center justify-center h-[44px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[11px] tracking-wider rounded hover:bg-[#d88f5d] transition-all hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111] focus-visible:ring-[#c47f4d]"
        >
          BOOK A TRIAL
        </a>
      </div>
    </header>
  )
}
