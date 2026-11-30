const branches = [
  {
    name: 'DENPASAR CENTRAL ACADEMY',
    area: 'Denpasar City',
    address: 'Jl. Teuku Umar No. 88, Denpasar Barat',
    features: 'Main Grand Piano Hall, 4 Drum Pods, Digital Recording Studio',
    hours: 'Mon – Sat: 09:00 – 20:00',
    mapsUrl: 'https://maps.google.com/?q=Denpasar+Bali',
  },
  {
    name: 'CANGGU CREATIVE HUB',
    area: 'Badung / Canggu',
    address: 'Jl. Pantai Batu Bolong No. 42, Canggu',
    features: 'Live Rehearsal Stage, Youth Ensemble Space, Acoustic Lounge',
    hours: 'Mon – Sun: 10:00 – 21:00',
    mapsUrl: 'https://maps.google.com/?q=Canggu+Bali',
  },
  {
    name: 'SANUR SOUND STUDIO',
    area: 'Denpasar Selatan / Sanur',
    address: 'Jl. Danau Tamblingan No. 115, Sanur',
    features: 'Vocal Staging Booths, Strings Ensemble, Early Childhood Studio',
    hours: 'Tue – Sun: 09:00 – 19:00',
    mapsUrl: 'https://maps.google.com/?q=Sanur+Bali',
  },
]

export default function Locations({ showHeading = true }) {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 py-16 md:py-24" id="locations">
      {showHeading && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 md:mb-14 gap-4">
          <div>
            <p className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase mb-2">
              Studios &amp; Locations
            </p>
          <h2 className="font-['Bebas_Neue'] text-[40px] sm:text-[50px] lg:text-[58px] leading-[0.95] text-[#f4f0ea]">
            FIND US IN BALI.
          </h2>
        </div>
        <p className="text-[#b5ada4] text-sm md:text-base max-w-[420px]">
          Soundproofed, acoustically treated studios equipped with professional instruments across Bali.
        </p>
      </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {branches.map((b) => (
          <div
            key={b.name}
            className="bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-black/40"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#c47f4d] block mb-2">
                {b.area}
              </span>
              <h3 className="font-['Bebas_Neue'] text-[24px] sm:text-[28px] text-[#f4f0ea] leading-tight mb-3 tracking-wide">
                {b.name}
              </h3>
              <p className="text-[14px] text-[#f4f0ea]/90 mb-3">
                {b.address}
              </p>
              <p className="text-[12px] text-[#b5ada4] leading-relaxed mb-4">
                {b.features}
              </p>
              <div className="flex items-center gap-2 text-xs text-[#8e877e] pt-3 border-t border-white/[0.08]">
                <span>Hours:</span>
                <span className="text-[#f4f0ea]/80">{b.hours}</span>
              </div>
            </div>

            <a
              href={b.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-6 font-bold text-xs tracking-wider text-[#c47f4d] hover:text-[#d88f5d] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c47f4d] rounded-sm py-1"
            >
              <span>OPEN IN GOOGLE MAPS</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-16 md:mt-24" />
    </section>
  )
}
