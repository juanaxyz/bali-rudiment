const plans = [
  { title: 'INDIVIDUAL LESSONS', desc: 'Explore learning options' },
  { title: 'GROUP CLASSES', desc: 'Explore learning options' },
  { title: 'SPECIAL PROGRAMS', desc: 'Explore learning options' },
]

export default function Pricing() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-12 md:pt-16">
      <p className="font-bold text-[11px] text-[#c47f4d] mb-2">FLEXIBLE LEARNING OPTIONS</p>
      <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[42px] leading-tight text-[#f4f0ea] mb-2">
        FIND YOUR PERFECT CLASS.
      </h2>
      <p className="text-[14px] text-[#b5ada4] mb-8 md:mb-10">
        Explore class formats designed around different goals and needs.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div
            key={p.title}
            className="bg-[#202020] rounded-[6px] p-6 min-h-[170px] flex flex-col justify-between"
          >
            <div>
              <h3 className="font-['Bebas_Neue'] text-[20px] text-[#f4f0ea] mb-3">
                {p.title}
              </h3>
              <p className="text-[12px] text-[#b5ada4]">
                {p.desc}
              </p>
            </div>
            <a
              href="#pricing"
              className="inline-block mt-6 font-bold text-[11px] text-[#c47f4d] hover:underline"
            >
              VIEW DETAILS ↗
            </a>
          </div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-12 md:mt-16" />
    </section>
  )
}
