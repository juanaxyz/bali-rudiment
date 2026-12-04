import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Preloader from './components/Preloader'
import CursorSpotlight from './components/CursorSpotlight'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import ProgramDetail from './pages/ProgramDetail'
import Events from './pages/Events'
import Locations from './pages/Locations'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'
import Book from './pages/Book'

export default function App() {
  // Hero entrance (2.6s) hanya boleh mulai saat preloader exit — tanpa gate,
  // choreografinya selesai di balik overlay.
  const [ready, setReady] = useState(false)

  return (
    <BrowserRouter>
      <Preloader onReady={() => setReady(true)} />
      <ScrollToTop />
      <CursorSpotlight />
      <Header />
      {ready && (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:slug" element={<ProgramDetail />} />
          <Route path="/events" element={<Events />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<Book />} />
        </Routes>
      )}
      <Footer />
    </BrowserRouter>
  )
}
