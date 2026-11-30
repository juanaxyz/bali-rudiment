import SwatchAccordion from './SwatchAccordion'

const whyItems = [
  {
    title: 'EXPERIENCED INSTRUCTORS',
    description:
      'Learn from conservatory-trained musicians and touring professionals dedicated to personalized mentorship and technical mastery.',
    tags: ['Mentorship', 'Masterclasses', 'Certified Faculty'],
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    color: '#241c16',
    buttonText: 'Meet Our Teachers',
    link: '#teachers',
  },
  {
    title: 'PERFORMANCE OPPORTUNITIES',
    description:
      'Regular live recitals, student showcases, and collaborative band concerts designed to build authentic stage presence and confidence.',
    tags: ['Live Recitals', 'Band Showcases', 'Stage Craft'],
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    color: '#302219',
    buttonText: 'Explore Events',
    link: '#events',
  },
  {
    title: 'DIVERSE MUSIC PROGRAMS',
    description:
      'Explore everything from classical piano and acoustic guitar to dynamic drum fundamentals, vocal coaching, and modern digital production.',
    tags: ['Instruments', 'Vocal Coaching', 'Audio Tech'],
    image:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    color: '#211d1a',
    buttonText: 'View All Programs',
    link: '#programs',
  },
  {
    title: 'LEARNING FOR ALL AGES',
    description:
      'Structured curricula thoughtfully adapted for curious toddlers, disciplined youth, and adults rediscovering their creative musical passion.',
    tags: ['Early Childhood', 'Youth Cohorts', 'Adult Classes'],
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
    color: '#2c2018',
    buttonText: 'Book A Free Trial',
    link: '#book',
  },
]

export default function WhyUs() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 md:px-20 pt-16 md:pt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 md:mb-12 gap-4">
        <div>
          <p className="font-bold text-[11px] text-[#c47f4d] tracking-[0.2em] uppercase mb-2">
            The Bali Rudiment Difference
          </p>
          <h2 className="font-['Bebas_Neue'] text-[40px] sm:text-[48px] lg:text-[56px] leading-[0.95] text-[#f4f0ea]">
            WHY BALI RUDIMENT?
          </h2>
        </div>
        <p className="text-[#b5ada4] text-sm md:text-base max-w-[420px]">
          Hover or tap any pillar below to discover how our holistic approach nurtures artistic excellence.
        </p>
      </div>

      {/* Swatch Accordion Component */}
      <SwatchAccordion items={whyItems} initialOpen={0} height="540px" />

      <div className="h-px bg-[#393633] mt-16 md:mt-24" />
    </section>
  )
}
