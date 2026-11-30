const pillars = [
  { title: 'MUSIC', desc: 'Learn your instrument' },
  { title: 'CREATE', desc: 'Express your ideas' },
  { title: 'PERFORM', desc: 'Share your talent' },
]

export default function About() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20" id="about">
      <div className="bg-[#191816] rounded-[18px] p-6 sm:p-10">
        <p className="font-medium text-[16px] sm:text-[20px] leading-relaxed text-[#c47f4d] mb-4 sm:mb-6">
          ABOUT BALI RUDIMENT
        </p>
        <h2 className="font-bold text-[28px] sm:text-[40px] leading-tight text-[#f4f0ea] mb-6 sm:mb-10">
          A PLACE TO DISCOVER YOUR POTENTIAL.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-8 sm:mb-10">
          <div>
            <p className="font-bold text-[22px] sm:text-[30px] leading-tight text-[#f4f0ea] mb-3">
              More than just music lessons.
            </p>
            <p className="text-[16px] sm:text-[23px] leading-relaxed text-[#b5ada4]">
              We believe music is a journey of creativity, confidence, and self-expression.
            </p>
          </div>
          <div>
            <p className="text-[16px] sm:text-[23px] leading-relaxed text-[#b5ada4]">
              At Bali Rudiment, students are encouraged to explore their talents, develop their skills, and express themselves through music and performing arts.
            </p>
            <a href="#about" className="inline-block mt-4 font-medium text-[16px] sm:text-[23px] text-[#c47f4d] hover:underline">
              DISCOVER OUR STORY ↗️
            </a>
          </div>
        </div>

        <div className="h-px bg-[#50483f] my-6 sm:my-8" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-2">
          {pillars.map((p) => (
            <div key={p.title}>
              <span className="block font-medium text-[24px] sm:text-[33px] text-[#c47f4d]">
                {p.title}
              </span>
              <span className="block text-[16px] sm:text-[24px] text-[#b5ada4] mt-1">
                {p.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
