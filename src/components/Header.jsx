export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#111] h-[88px] w-full">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 h-full flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-['Bebas_Neue'] text-[28px] leading-none text-[#f4f0ea]">
            BALI RUDIMENT
          </span>
          <span className="font-bold text-[9px] text-[#c47f4d] tracking-wider">
            MUSIC COURSE & PERFORMING ARTS
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-9 font-bold text-[11px] text-[#f4f0ea]">
          <a href="#about" className="hover:text-[#c47f4d] transition-colors">ABOUT</a>
          <a href="#programs" className="hover:text-[#c47f4d] transition-colors">PROGRAMS +</a>
          <a href="#events" className="hover:text-[#c47f4d] transition-colors">EVENTS</a>
          <a href="#locations" className="hover:text-[#c47f4d] transition-colors">LOCATIONS</a>
          <a href="#contact" className="hover:text-[#c47f4d] transition-colors">CONTACT</a>
        </nav>

        <a
          href="#book"
          className="inline-flex items-center justify-center h-[44px] px-8 bg-[#c47f4d] text-[#111] font-bold text-[11px] rounded hover:opacity-90 transition-opacity"
        >
          BOOK A TRIAL
        </a>
      </div>
    </header>
  )
}
