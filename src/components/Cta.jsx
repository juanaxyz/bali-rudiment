export default function Cta() {
  return (
    <section className="bg-[#c47f4d] mt-12 md:mt-16" id="book">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-12 md:py-16 min-h-[300px] md:min-h-[330px] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <h2 className="font-['Bebas_Neue'] text-[40px] sm:text-[52px] leading-tight text-[#f4f0ea]">
          YOUR MUSICAL JOURNEY<br />STARTS HERE.
        </h2>
        <a
          href="#book"
          className="inline-flex items-center justify-center h-[58px] px-10 bg-[#090909] text-[#f4f0ea] font-bold text-[14px] rounded hover:opacity-90 transition-opacity shrink-0"
        >
          BOOK A TRIAL ↗
        </a>
      </div>
    </section>
  )
}
