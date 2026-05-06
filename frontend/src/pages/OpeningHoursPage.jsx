import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { MapPinIcon, PhoneIcon, MailIcon } from '../components/Icons'

const hours = [
  { day: 'Montag',     time: null },
  { day: 'Dienstag',   time: '09:00 – 18:00' },
  { day: 'Mittwoch',   time: '09:00 – 18:00' },
  { day: 'Donnerstag', time: '09:00 – 20:00' },
  { day: 'Freitag',    time: '09:00 – 20:00' },
  { day: 'Samstag',    time: '09:00 – 16:00' },
  { day: 'Sonntag',    time: null },
]

const dayNames = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag']

export default function OpeningHoursPage() {
  useEffect(() => { window.scrollTo(0, 0); document.title = 'Hair Lounge | Öffnungszeiten' }, [])
  const today = dayNames[new Date().getDay()]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHero
        title="ÖFFNUNGSZEITEN"

        subtitle="Wir sind für dich da — hier findest du unsere aktuellen Öffnungszeiten."
      />

      <section className="px-6 pb-40">
        <div className="max-w-2xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20"
          >
            {hours.map((entry, i) => {
              const isToday = entry.day === today
              return (
                <motion.div
                  key={entry.day}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.07 }}
                  className={`flex items-center justify-between py-6 border-b border-[#1a1a1a] last:border-0 ${
                    isToday ? 'relative' : ''
                  }`}
                >
                  {isToday && (
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#C9A96E] rounded-full" />
                  )}

                  <div className={`flex items-center gap-4 pl-4 ${isToday ? 'pl-6' : ''}`}>
                    <span className={`text-lg font-medium tracking-wide ${
                      isToday ? 'text-[#C9A96E]' : 'text-[#f5f5f5]'
                    }`}>
                      {entry.day}
                    </span>
                    {isToday && (
                      <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#0a0a0a] bg-[#C9A96E] px-2.5 py-1 rounded-full">
                        Heute
                      </span>
                    )}
                  </div>

                  <span className={`text-base font-medium ${
                    !entry.time
                      ? 'text-[#4b5563]'
                      : isToday
                        ? 'text-[#C9A96E]'
                        : 'text-[#9ca3af]'
                  }`}>
                    {entry.time ?? 'Geschlossen'}
                  </span>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid sm:grid-cols-3 gap-6 mb-16"
          >
            {[
              { Icon: MapPinIcon, label: 'Adresse', value: 'Bahnhofstrasse 1\n8001 Zürich' },
              { Icon: PhoneIcon,  label: 'Telefon',  value: '+41 44 123 45 67' },
              { Icon: MailIcon,   label: 'E-Mail',   value: 'info@hairlounge.ch' },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="flex flex-col gap-3 p-6 bg-[#111111] border border-[#252525] rounded-2xl">
                <Icon className="w-5 h-5 text-[#C9A96E]" />
                <div>
                  <p className="text-[10px] font-semibold text-[#6b7280] tracking-[0.15em] uppercase mb-1">{label}</p>
                  <p className="text-sm text-[#f5f5f5] leading-relaxed whitespace-pre-line">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="text-center"
          >
            <p className="text-[#6b7280] text-sm mb-8">Buche deinen Termin jetzt online — schnell und unkompliziert.</p>
            <Link to="/booking" className="btn-gold px-10 py-4 rounded-full text-sm font-bold tracking-widest">
              TERMIN BUCHEN
            </Link>
          </motion.div>

        </div>
      </section>
    </motion.div>
  )
}
