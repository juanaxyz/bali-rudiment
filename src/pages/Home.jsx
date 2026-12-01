import Hero from '../components/Hero'
import About from '../components/About'
import Programs from '../components/Programs'
import WhyUs from '../components/WhyUs'
import Gallery from '../components/Gallery'
import Staff from '../components/Staff'
import Pricing from '../components/Pricing'
import Locations from '../components/Locations'
import Cta from '../components/Cta'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Programs />
      <WhyUs />
      <Gallery />
      <Staff team="Leadership" />
      <Pricing />
      <Locations />
      <Cta />
    </main>
  )
}
