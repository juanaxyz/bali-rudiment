const features = [
  { num: '01', label: 'EXPERIENCED INSTRUCTORS' },
  { num: '02', label: 'PERFORMANCE OPPORTUNITIES' },
  { num: '03', label: 'DIVERSE MUSIC PROGRAMS' },
  { num: '04', label: 'LEARNING FOR DIFFERENT AGES' },
]

export default function WhyUs() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-12 md:pt-16">
      <p className="font-bold text-[11px] text-[#c47f4d] mb-2">THE BALI RUDIMENT DIFFERENCE</p>
      <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[42px] leading-tight text-[#f4f0ea] mb-8 md:mb-10">
        WHY BALI RUDIMENT?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f) => (
          <div
            key={f.num}
            className="bg-[#202020] rounded-[6px] p-5 min-h-[180px] flex flex-col justify-between"
          >
            <span className="font-['Bebas_Neue'] text-[30px] text-[#c47f4d]">
              {f.num}
            </span>
            <p className="font-bold text-[14px] leading-5 text-[#f4f0ea]">
              {f.label}
            </p>
          </div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-12 md:mt-16" />
    </section>
  )
}
