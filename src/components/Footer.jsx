import { Link } from 'react-router-dom'

const CURRENT_YEAR = 2026

export default function Footer() {
  const socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com/balirudiment' },
    { label: 'YouTube', href: 'https://youtube.com/@balirudiment' },
    { label: 'WhatsApp', href: 'https://wa.me/6281236438878' },
    { label: 'Email', href: 'mailto:marketing@bali-rudiment.com' },
    { label: 'bali-rudiment.com', href: 'https://www.bali-rudiment.com' },
  ]

  const navLinks = [
    { label: 'ABOUT', to: '/about' },
    { label: 'PROGRAMS', to: '/programs' },
    { label: 'EVENTS', to: '/events' },
    { label: 'LOCATIONS', to: '/locations' },
    { label: 'PRICING', to: '/pricing' },
    { label: 'CONTACT', to: '/contact' },
  ]

  return (
    <footer className="bg-[#111] border-t border-white/[0.06]" id="contact">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 pt-16 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div className="flex flex-col">
            <span className="font-['Bebas_Neue'] text-[32px] md:text-[36px] leading-tight text-[#f4f0ea]">
              BALI RUDIMENT
            </span>
            <span className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase">
              Music Course &amp; Performing Arts
            </span>
          </div>

          <nav className="flex flex-wrap gap-6 md:gap-8 font-bold text-[12px] text-[#f4f0ea]" aria-label="Footer Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="hover:text-[#c47f4d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Real interactive social links */}
        <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#b5ada4] mb-16 md:mb-24">
          {socialLinks.map((social, i) => (
            <span key={social.label} className="inline-flex items-center gap-4">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#c47f4d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm"
              >
                {social.label}
              </a>
              {i < socialLinks.length - 1 && <span className="text-[#555]">&middot;</span>}
            </span>
          ))}
        </div>

        <p className="text-[12px] text-[#8e877e]">
          &copy; {CURRENT_YEAR} Bali Rudiment &mdash; Music Course &amp; Performing Arts. Since 2007. Denpasar, Bali.
        </p>
      </div>
    </footer>
  )
}
