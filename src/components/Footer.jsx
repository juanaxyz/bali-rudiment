export default function Footer() {
  return (
    <footer className="bg-[#111]" id="contact">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 pt-16 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div className="flex flex-col">
            <span className="font-['Bebas_Neue'] text-[32px] leading-tight text-[#f4f0ea]">
              BALI RUDIMENT
            </span>
            <span className="font-bold text-[10px] text-[#c47f4d] tracking-wider">
              MUSIC COURSE & PERFORMING ARTS
            </span>
          </div>

          <nav className="flex flex-wrap gap-6 md:gap-8 font-bold text-[12px] text-[#f4f0ea]">
            <a href="#about" className="hover:text-[#c47f4d] transition-colors">ABOUT</a>
            <a href="#programs" className="hover:text-[#c47f4d] transition-colors">PROGRAMS</a>
            <a href="#events" className="hover:text-[#c47f4d] transition-colors">EVENTS</a>
            <a href="#locations" className="hover:text-[#c47f4d] transition-colors">LOCATIONS</a>
            <a href="#contact" className="hover:text-[#c47f4d] transition-colors">CONTACT</a>
          </nav>
        </div>

        <p className="text-[13px] text-[#b5ada4] mb-20 md:mb-36">
          Instagram &middot; YouTube &middot; WhatsApp
        </p>

        <p className="text-[11px] text-[#b5ada4]">
          &copy; Bali Rudiment &mdash; All rights reserved
        </p>
      </div>
    </footer>
  )
}
