import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const contactInfo = [
  {
    icon: '📍',
    label: 'Adresse',
    value: 'Bahnhofstrasse 1, 8001 Zürich',
    sub: 'Erreichbar mit ÖV',
  },
  {
    icon: '📞',
    label: 'Telefon',
    value: '+41 44 123 45 67',
    sub: 'Für dringende Anfragen',
  },
  {
    icon: '✉️',
    label: 'E-Mail',
    value: 'info@hairlounge.ch',
    sub: 'Antwort innert 24h',
  },
]

const hours = [
  ['Montag', null],
  ['Dienstag', '09:00 – 18:00'],
  ['Mittwoch', '09:00 – 18:00'],
  ['Donnerstag', '09:00 – 20:00'],
  ['Freitag', '09:00 – 20:00'],
  ['Samstag', '09:00 – 16:00'],
  ['Sonntag', null],
]

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-28 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
            Kontakt
          </span>
          <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5] mb-4">KONTAKT & ÖFFNUNGSZEITEN</h2>
          <div className="section-divider mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {contactInfo.map((item, i) => (
              <div key={item.label} className="flex items-start gap-4 p-5 bg-[#111111] border border-[#252525] rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center text-lg flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs text-[#6b7280] uppercase tracking-wide mb-1">{item.label}</div>
                  <div className="text-[#f5f5f5] font-medium text-sm">{item.value}</div>
                  <div className="text-xs text-[#6b7280] mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-[#111111] border border-[#252525] rounded-2xl p-6"
          >
            <h3 className="font-semibold text-[#f5f5f5] mb-5 text-base">Öffnungszeiten</h3>
            <div className="flex flex-col gap-3">
              {hours.map(([day, time]) => {
                const today = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'][new Date().getDay()]
                const isToday = day === today
                return (
                  <div
                    key={day}
                    className={`flex items-center justify-between py-2.5 border-b border-[#252525] last:border-0 ${isToday ? 'text-[#C9A96E]' : ''}`}
                  >
                    <span className={`text-sm font-medium ${isToday ? 'text-[#C9A96E]' : 'text-[#f5f5f5]'}`}>
                      {day}
                      {isToday && <span className="ml-2 text-xs bg-[#C9A96E]/10 border border-[#C9A96E]/30 px-2 py-0.5 rounded-full">Heute</span>}
                    </span>
                    <span className={`text-sm ${!time ? 'text-[#ef4444]' : isToday ? 'text-[#C9A96E]' : 'text-[#9ca3af]'}`}>
                      {time ?? 'Geschlossen'}
                    </span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
