export default function Gallery() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-12 md:pt-16" id="events">
      <p className="font-bold text-[11px] text-[#c47f4d] mb-2">LIFE AT BALI RUDIMENT</p>
      <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[42px] leading-tight text-[#f4f0ea] mb-8 md:mb-10">
        LEARN. PERFORM. GROW.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="md:col-span-2 md:row-span-2 h-[260px] md:h-[320px] rounded-lg overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80"
            alt="Live concert performance"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 p-5 flex items-end">
            <span className="font-bold text-[12px] text-[#f4f0ea]">ANNUAL RECITAL</span>
          </div>
        </div>

        <div className="h-[150px] rounded-lg overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=400&q=80"
            alt="Guitar masterclass"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 p-4 flex items-end">
            <span className="font-bold text-[12px] text-[#f4f0ea]">MASTERCLASS</span>
          </div>
        </div>

        <div className="h-[150px] rounded-lg overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1520523839898-507125cd53c1?auto=format&fit=crop&w=400&q=80"
            alt="Piano student rehearsal"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 p-4 flex items-end">
            <span className="font-bold text-[12px] text-[#f4f0ea]">REHEARSAL</span>
          </div>
        </div>

        <div className="md:col-span-2 h-[150px] rounded-lg overflow-hidden relative group">
          <img
            src="https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=800&q=80"
            alt="Stage festival and community"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 p-4 flex items-end">
            <span className="font-bold text-[12px] text-[#f4f0ea]">COMMUNITY FESTIVAL</span>
          </div>
        </div>
      </div>

      <div className="h-px bg-[#393633] mt-12 md:mt-16" />
    </section>
  )
}
