import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home',            to: '/' },
  { label: 'Services',        to: '/services' },
  { label: 'Galerie',         to: '/gallery' },
  { label: 'Über uns',        to: '/about' },
  { label: 'Öffnungszeiten',  to: '/hours' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#252525] shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-5">
          <Link to="/" className="display-font text-2xl tracking-widest gold-text">
            HAIR LOUNGE
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-[#C9A96E]' : 'text-[#9ca3af] hover:text-[#f5f5f5]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/booking"
            className="hidden md:block btn-gold px-6 py-2.5 rounded-full text-sm"
          >
            Termin buchen
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-[#f5f5f5] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#f5f5f5] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#f5f5f5] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#252525]">
              <span className="display-font text-2xl tracking-widest gold-text">HAIR LOUNGE</span>
              <button onClick={() => setMenuOpen(false)} className="text-[#f5f5f5] text-2xl">✕</button>
            </div>

            <nav className="flex flex-col px-8 py-10 gap-2 flex-1">
              {[...navLinks, { label: 'Termin buchen', to: '/booking' }].map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-4 text-2xl font-medium border-b border-[#1a1a1a] transition-colors duration-200 ${
                        isActive ? 'text-[#C9A96E]' : 'text-[#f5f5f5] hover:text-[#C9A96E]'
                      } ${link.to === '/booking' ? 'border-none mt-6' : ''}`
                    }
                  >
                    {link.to === '/booking' ? (
                      <span className="btn-gold px-8 py-3.5 rounded-full text-base inline-block">
                        {link.label}
                      </span>
                    ) : link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="px-8 pb-10 text-[#6b7280] text-sm">
              <p>Di – Sa · 09:00 – 20:00</p>
              <p className="mt-1">Bahnhofstrasse 1, 8001 Zürich</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
