import { motion, useReducedMotion } from 'framer-motion'

export default function Cta() {
  const shouldReduceMotion = useReducedMotion()
  const whatsappUrl =
    'https://wa.me/6281236438878?text=' +
    encodeURIComponent('Halo Bali Rudiment, saya tertarik untuk mencoba free trial class musik & performing arts.')

  return (
    <section className="bg-[#c47f4d] mt-16 md:mt-24" id="book">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-14 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="font-bold text-[12px] uppercase tracking-[0.2em] text-[#2b180d] block mb-2">
            Free Consultation &amp; Trial
          </span>
          <h2 className="font-['Bebas_Neue'] text-[44px] sm:text-[56px] lg:text-[68px] leading-[0.92] text-[#111]">
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                whileInView={shouldReduceMotion ? undefined : { y: '0%' }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                YOUR MUSICAL JOURNEY
              </motion.span>
            </span>
            <span className="block overflow-hidden py-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? { y: 0 } : { y: '115%' }}
                whileInView={shouldReduceMotion ? undefined : { y: '0%' }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                STARTS HERE.
              </motion.span>
            </span>
          </h2>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-[58px] px-10 bg-[#111] text-[#f4f0ea] font-bold text-[13px] tracking-wider uppercase rounded hover:bg-[#202020] transition-all hover:scale-105 active:scale-95 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#c47f4d] focus-visible:ring-[#111] shadow-2xl shadow-black/30"
        >
          <span>BOOK FREE TRIAL VIA WHATSAPP</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  )
}
