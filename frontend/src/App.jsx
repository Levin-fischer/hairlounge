import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import './index.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import GalleryPage from './pages/GalleryPage'
import AboutPage from './pages/AboutPage'
import BookingPage from './pages/BookingPage'
import OpeningHoursPage from './pages/OpeningHoursPage'
import AdminPage from './pages/AdminPage'

function PublicLayout() {
  const location = useLocation()
  return (
    <div className="bg-[#0a0a0a] text-[#f5f5f5] overflow-x-hidden min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"        element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/gallery"  element={<GalleryPage />} />
            <Route path="/about"    element={<AboutPage />} />
            <Route path="/booking"  element={<BookingPage />} />
            <Route path="/hours"    element={<OpeningHoursPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/*"    element={<PublicLayout />} />
      </Routes>
    </BrowserRouter>
  )
}
