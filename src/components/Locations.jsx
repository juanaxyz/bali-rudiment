const branches = Array(6).fill(null).map((_, i) => ({
  name: `BRANCH NAME ${i + 1}`,
  address: 'Address and contact details to be confirmed',
}))

export default function Locations() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-12 md:pt-16" id="locations">
      <p className="font-bold text-[11px] text-[#c47f4d] mb-2">VISIT A BRANCH</p>
      <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[42px] leading-tight text-[#f4f0ea] mb-2">
        FIND US IN BALI.
      </h2>
      <p className="text-[14px] text-[#b5ada4] mb-8 md:mb-10">
        Find the Bali Rudiment location that works for you.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {branches.map((b, i) => (
          <div
            key={i}
            className="bg-[#202020] rounded-[6px] p-5 min-h-[82px] flex flex-col justify-center"
          >
            <p className="font-bold text-[14px] leading-5 text-[#f4f0ea] mb-1">
              {b.name}
            </p>
            <p className="text-[10px] text-[#b5ada4]">
              {b.address}
            </p>
          </div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-12 md:mt-16" />
    </section>
  )
}
