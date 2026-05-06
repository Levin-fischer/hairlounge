import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLocation, Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import BookingForm from '../components/BookingForm'
import { ClockIcon, MapPinIcon, CalendarIcon } from '../components/Icons'

export default function BookingPage() {
  const { state } = useLocation()
  useEffect(() => { window.scrollTo(0, 0); document.title = 'Hair Lounge | Termin buchen' }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHero
        title="TERMIN BUCHEN"

        subtitle="Online buchen — kein Anruf, keine Wartezeit."
      />

      <section className="px-6 pb-40">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_360px] gap-12 xl:gap-20 items-start">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#111111] border border-[#252525] rounded-2xl p-8 md:p-12"
            >
              <BookingForm preselectedServiceId={state?.serviceId} />
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-6 lg:sticky lg:top-28"
            >
              <div className="bg-[#111111] border border-[#252525] rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-7">
                  <CalendarIcon className="w-4 h-4 text-[#C9A96E]" />
                  <h3 className="text-sm font-semibold text-[#f5f5f5] tracking-wide">So einfach geht's</h3>
                </div>
                <div className="flex flex-col gap-6">
                  {[
                    ['01', 'Service wählen'],
                    ['02', 'Datum & Uhrzeit'],
                    ['03', 'Daten eingeben'],
                    ['04', 'Bestätigung erhalten'],
                  ].map(([n, label]) => (
                    <div key={n} className="flex items-center gap-4">
                      <div className="w-7 h-7 rounded-full border border-[#C9A96E]/30 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#C9A96E] text-[10px] font-bold">{n}</span>
                      </div>
                      <span className="text-sm text-[#9ca3af]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#111111] border border-[#252525] rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-6">
                  <ClockIcon className="w-4 h-4 text-[#C9A96E]" />
                  <h3 className="text-sm font-semibold text-[#f5f5f5] tracking-wide">Öffnungszeiten</h3>
                </div>
                <div className="flex flex-col gap-3">
                  {[
                    ['Montag',    null],
                    ['Di – Mi',   '09:00 – 18:00'],
                    ['Do – Fr',   '09:00 – 20:00'],
                    ['Samstag',   '09:00 – 16:00'],
                    ['Sonntag',   null],
                  ].map(([d, t]) => (
                    <div key={d} className="flex justify-between items-center py-1.5 border-b border-[#1a1a1a] last:border-0">
                      <span className="text-[#9ca3af] text-xs">{d}</span>
                      <span className={`text-xs font-medium ${!t ? 'text-[#4b5563]' : 'text-[#C9A96E]'}`}>{t ?? 'Geschlossen'}</span>
                    </div>
                  ))}
                </div>
                <Link to="/hours" className="text-xs text-[#C9A96E] mt-5 block hover:underline">
                  Alle Öffnungszeiten →
                </Link>
              </div>

              <div className="bg-[#111111] border border-[#252525] rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <MapPinIcon className="w-4 h-4 text-[#C9A96E]" />
                  <h3 className="text-sm font-semibold text-[#f5f5f5] tracking-wide">Standort</h3>
                </div>
                <p className="text-sm text-[#9ca3af] leading-relaxed">
                  Bahnhofstrasse 1<br />8001 Zürich
                </p>
              </div>
            </motion.aside>

          </div>
        </div>
      </section>
    </motion.div>
  )
}
