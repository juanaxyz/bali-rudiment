import { motion, useReducedMotion } from 'framer-motion'

const teachers = [
  {
    name: 'WAYAN KRISNA',
    role: 'Drum & Percussion Specialist',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'SARAH JENKINS',
    role: 'Vocal & Musical Theatre',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'MADE ARIAWAN',
    role: 'Acoustic & Electric Guitar',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'ELENA ROSTOVA',
    role: 'Classical Piano & Composition',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
]

export default function Teachers() {
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-12 md:pt-16">
      <p className="font-bold text-[11px] text-[#c47f4d] mb-2">OUR TEACHERS</p>
      <h2 className="font-['Bebas_Neue'] text-[36px] sm:text-[42px] leading-tight text-[#f4f0ea] mb-8 md:mb-10">
        MEET THE PEOPLE WHO INSPIRE.
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {teachers.map((t, i) => (
          <motion.div
            key={t.name}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{
              type: 'spring',
              stiffness: 90,
              damping: 18,
              mass: 0.9,
              delay: i * 0.09,
            }}
            whileHover={shouldReduceMotion ? undefined : { y: -6 }}
            className="flex flex-col"
          >
            <div className="w-full h-[270px] rounded-lg overflow-hidden mb-4 bg-[#242321]">
              <img
                src={t.image}
                alt={t.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
            </div>
            <p className="font-bold text-[15px] text-[#f4f0ea] mb-1">{t.name}</p>
            <p className="text-[11px] text-[#b5ada4]">{t.role}</p>
          </motion.div>
        ))}
      </div>

      <div className="h-px bg-[#393633] mt-12 md:mt-16" />
    </section>
  )
}
