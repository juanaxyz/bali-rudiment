const programs = [
  {
    title: 'MUSIC LESSONS',
    desc: 'Drum, guitar, piano, vocal, violin and more.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'PERFORMING ARTS',
    desc: 'Musical theatre, dance and stage experience.',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'MUSIC PRODUCTION',
    desc: 'Recording, production and creative audio.',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'SPECIAL PROGRAMS',
    desc: 'Workshops, masterclasses and focused learning.',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=400&q=80',
  },
]

export default function Programs() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-12 md:pt-16" id="programs">
      <p className="font-bold text-[11px] text-[#c47f4d] mb-2">FIND YOUR PROGRAM</p>
      <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[42px] leading-tight text-[#f4f0ea] mb-2">
        EXPLORE YOUR PASSION.
      </h2>
      <p className="text-[14px] sm:text-[15px] text-[#b5ada4] mb-8 md:mb-10">
        Choose a path that inspires you.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {programs.map((p) => (
          <div
            key={p.title}
            className="flex flex-col sm:flex-row gap-5 bg-[#292623] border border-[#494039] rounded-[6px] p-5 min-h-[210px]"
          >
            <div className="w-full sm:w-[175px] h-[160px] sm:h-[174px] rounded-lg overflow-hidden border border-[#6b5748] shrink-0">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-between py-1">
              <div>
                <h3 className="font-bold text-[18px] sm:text-[21px] text-[#f4f0ea] mb-2">
                  {p.title}
                </h3>
                <p className="text-[13px] text-[#b5ada4]">
                  {p.desc}
                </p>
              </div>
              <a
                href="#programs"
                className="inline-block mt-4 font-semibold text-[11px] text-[#c47f4d] hover:underline"
              >
                EXPLORE PROGRAM ↗
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-12 md:mt-16" />
    </section>
  )
}
