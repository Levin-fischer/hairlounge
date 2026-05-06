import { Link } from 'react-router-dom'
import { InstagramIcon, MessageIcon } from './Icons'

const pages = [
  { label: 'Home',            to: '/' },
  { label: 'Services',        to: '/services' },
  { label: 'Galerie',         to: '/gallery' },
  { label: 'Über uns',        to: '/about' },
  { label: 'Öffnungszeiten',  to: '/hours' },
  { label: 'Termin buchen',   to: '/booking' },
]

const hours = [
  ['Montag',    null],
  ['Di – Mi',   '09:00 – 18:00'],
  ['Do – Fr',   '09:00 – 20:00'],
  ['Samstag',   '09:00 – 16:00'],
  ['Sonntag',   null],
]

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1a1a1a] pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">

          <div className="md:col-span-1">
            <Link to="/" className="display-font text-2xl gold-text tracking-widest block mb-5">
              HAIR LOUNGE
            </Link>
            <p className="text-[#6b7280] text-sm leading-relaxed mb-8 max-w-xs">
              Professionelle Barber-Dienstleistungen in Zürich. Moderne Schnitte, klassisches Handwerk.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#252525] flex items-center justify-center text-[#6b7280] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all duration-200">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-[#252525] flex items-center justify-center text-[#6b7280] hover:text-[#C9A96E] hover:border-[#C9A96E]/40 transition-all duration-200">
                <MessageIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold text-[#4b5563] tracking-[0.2em] uppercase mb-6">Navigation</h4>
            <ul className="flex flex-col gap-4">
              {pages.map(p => (
                <li key={p.to}>
                  <Link to={p.to} className="text-sm text-[#6b7280] hover:text-[#C9A96E] transition-colors duration-200">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold text-[#4b5563] tracking-[0.2em] uppercase mb-6">Öffnungszeiten</h4>
            <div className="flex flex-col gap-3">
              {hours.map(([d, t]) => (
                <div key={d} className="flex justify-between items-center">
                  <span className="text-[#6b7280] text-xs">{d}</span>
                  <span className={`text-xs ${!t ? 'text-[#3b3b3b]' : 'text-[#9ca3af]'}`}>{t ?? 'Geschlossen'}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold text-[#4b5563] tracking-[0.2em] uppercase mb-6">Kontakt</h4>
            <div className="flex flex-col gap-4 text-sm text-[#6b7280] mb-8">
              <span>Bahnhofstrasse 1<br />8001 Zürich</span>
              <span>+41 44 123 45 67</span>
              <span>info@hairlounge.ch</span>
            </div>
            <Link to="/booking" className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold tracking-wider inline-block">
              TERMIN BUCHEN
            </Link>
          </div>

        </div>

        <div className="border-t border-[#1a1a1a] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#3b3b3b] text-xs">
            © {new Date().getFullYear()} Hair Lounge Zürich. Alle Rechte vorbehalten.
          </p>
          <p className="text-[#3b3b3b] text-xs">Datenschutz · Impressum</p>
        </div>
      </div>
    </footer>
  )
}
