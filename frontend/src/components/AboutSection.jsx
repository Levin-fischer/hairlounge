import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const highlights = [
  { icon: '✂', label: 'Fades & Haircuts', desc: 'Präzise Cuts nach aktuellsten Trends' },
  { icon: '🪒', label: 'Bartpflege', desc: 'Professionelles Trimmen und Formen' },
  { icon: '💎', label: 'Premium Service', desc: 'Hochwertige Produkte und Atmosphere' },
]

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-28 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[#C9A96E] text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
              Über uns
            </span>
            <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5] mb-2 leading-tight">
              DEIN BARBER.
            </h2>
            <h2 className="display-font text-5xl md:text-6xl gold-text mb-8 leading-tight">
              DEIN STYLE.
            </h2>
            <div className="section-divider mb-8" />
            <p className="text-[#9ca3af] text-base leading-relaxed mb-6">
              Seit über 8 Jahren steht Hair Lounge für präzise Schnitte, moderne Fades und erstklassige Bartpflege. Unser Barber verbindet klassisches Handwerk mit modernen Styling-Techniken.
            </p>
            <p className="text-[#9ca3af] text-base leading-relaxed mb-10">
              Ob du einen klassischen Haircut, einen sauberen Skin Fade oder einen gepflegten Bart suchst — bei uns bist du in den besten Händen. Jeder Besuch ist eine Erfahrung, kein einfacher Haarschnitt.
            </p>

            <button
              onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold px-8 py-3.5 rounded-full text-sm font-bold tracking-wider cursor-pointer"
            >
              TERMIN BUCHEN
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#111111] border border-[#252525] card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center text-xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[#f5f5f5] text-base mb-1">{item.label}</h3>
                  <p className="text-[#6b7280] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            <div className="grid grid-cols-2 gap-4 mt-2">
              {[['Montag', 'Geschlossen'], ['Di – Mi', '09:00 – 18:00'], ['Do – Fr', '09:00 – 20:00'], ['Samstag', '09:00 – 16:00']].map(([day, time]) => (
                <div key={day} className="p-4 rounded-xl bg-[#111111] border border-[#252525]">
                  <div className="text-xs text-[#6b7280] tracking-wide uppercase mb-1">{day}</div>
                  <div className={`text-sm font-medium ${time === 'Geschlossen' ? 'text-[#ef4444]' : 'text-[#C9A96E]'}`}>{time}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
