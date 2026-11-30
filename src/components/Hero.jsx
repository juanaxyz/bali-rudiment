export default function Hero() {
  return (
    <section className="bg-[#111] px-5 md:px-20 max-w-[1440px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-10 pt-10 md:pt-[88px] pb-16 md:pb-[100px] items-start">
        <div className="w-full lg:w-[500px] shrink-0">
          <p className="font-bold text-[12px] leading-4 text-[#c47f4d] mb-6 md:mb-10">
            MUSIC &bull; MOVEMENT &bull; PERFORMANCE
          </p>
          <h1 className="font-['Bebas_Neue'] text-[56px] sm:text-[72px] lg:text-[94px] leading-none text-[#f4f0ea]">
            FIND YOUR<br />
            <span className="text-[#c47f4d]">RHYTHM.</span>
          </h1>
          <p className="text-[16px] md:text-[18px] leading-7 text-[#f4f0ea] mt-6">
            Build confidence, creativity and skill<br className="hidden sm:inline" />
            through music and performing arts.
          </p>
          <div className="flex flex-wrap gap-3.5 mt-8 md:mt-10">
            <a
              href="#book"
              className="inline-flex items-center justify-center h-[52px] px-7 bg-[#c47f4d] text-[#111] font-bold text-[13px] rounded hover:opacity-90 transition-opacity"
            >
              BOOK A TRIAL ↗
            </a>
            <a
              href="#programs"
              className="inline-flex items-center justify-center h-[52px] px-7 bg-[#292623] text-[#f4f0ea] font-bold text-[12px] rounded hover:opacity-90 transition-opacity"
            >
              EXPLORE PROGRAMS
            </a>
          </div>
        </div>

        <div className="w-full flex-1">
          <div className="w-full h-[320px] sm:h-[420px] lg:h-[565px] rounded-lg overflow-hidden border border-[#66503f]">
            <img
              src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80"
              alt="Bali Rudiment student music performance"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
