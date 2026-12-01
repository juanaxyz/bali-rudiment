// Data outlet asli dari owner (Juni 2026). Jam operasional belum diberikan —
// jangan tambahkan jam fake.
const branches = [
  {
    name: 'BALI RUDIMENT HEADQUARTERS',
    area: 'Gatot Subroto Barat · Denpasar',
    address: 'Jl. Lc Penamparan Indah IIIA No.1, Padangsambian, Denpasar Barat, Bali 80118',
    phone: '+62 8180-5523-125',
    mapsUrl: 'https://maps.google.com/?q=Bali+Rudiment+Headquarters+Jl+Lc+Penamparan+Indah+IIIA+Denpasar',
  },
  {
    name: 'BALI RUDIMENT RENON',
    area: 'Renon · Denpasar Selatan',
    address: 'Jl. Drupadi No.31, Renon, Denpasar Selatan, Kota Denpasar, Bali 80234',
    phone: '+62 878-8780-7172',
    mapsUrl: 'https://maps.google.com/?q=Bali+Rudiment+Renon+Jl+Drupadi+31',
  },
  {
    name: 'BALI RUDIMENT JIMBARAN',
    area: 'Taman Griya · Kuta Selatan',
    address: 'Jl. Danau Tamblingan Raya No.1, Taman Griya, Jimbaran, Kec. Kuta Sel., Kabupaten Badung, Bali 80361',
    phone: '+62 819-4900-1630',
    mapsUrl: 'https://maps.google.com/?q=Bali+Rudiment+Jimbaran+Jl+Danau+Tamblingan+Raya+1',
  },
  {
    name: 'BALI RUDIMENT KUTA',
    area: 'Kuta · Badung',
    address: 'Jl. Kauripan, Kuta, Kec. Kuta, Kabupaten Badung, Bali 80361',
    phone: '+62 819-1537-9999',
    mapsUrl: 'https://maps.google.com/?q=Bali+Rudiment+Kuta+Jl+Kauripan',
  },
  {
    name: 'BALI RUDIMENT TABANAN',
    area: 'Dajan Peken · Tabanan',
    address: 'Jl. Diponegoro No.47, Dajan Peken, Kec. Tabanan, Kabupaten Tabanan, Bali 82121',
    phone: '+62 817-4148-889',
    mapsUrl: 'https://maps.google.com/?q=Bali+Rudiment+Tabanan+Jl+Diponegoro+47',
  },
  {
    name: 'BALI RUDIMENT SINGARAJA',
    area: 'Buleleng',
    address: 'Jl. Gunung Rinjani No.4, Kec. Buleleng, Kab. Buleleng, Bali 81117',
    phone: '+62 877-9185-5060',
    mapsUrl: 'https://maps.google.com/?q=Bali+Rudiment+Singaraja+Jl+Gunung+Rinjani+4',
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
          Six locations across Bali — headquarters in Denpasar plus five branches. Book a free trial at any of them.
        </p>
      </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {branches.map((b) => (
          <div
            key={b.name}
            className="bg-[#181818] border border-white/10 hover:border-[#c47f4d]/40 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-black/40"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#c47f4d] block mb-2">
                {b.area}
              </span>
              <h3 className="font-['Bebas_Neue'] text-[22px] sm:text-[24px] text-[#f4f0ea] leading-tight mb-3 tracking-wide">
                {b.name}
              </h3>
              <p className="text-[13px] text-[#f4f0ea]/90 mb-4 leading-relaxed">
                {b.address}
              </p>
              <a
                href={`tel:${b.phone.replace(/[\s-]/g, '')}`}
                className="flex items-center gap-2 text-[13px] text-[#b5ada4] hover:text-[#f4f0ea] transition-colors pt-3 border-t border-white/[0.08]"
              >
                <span className="text-[#c47f4d] font-bold text-[11px] tracking-wider">PHONE</span>
                <span className="text-[#f4f0ea]/80">{b.phone}</span>
              </a>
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
