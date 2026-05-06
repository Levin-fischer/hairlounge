import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import BookingForm from './BookingForm'

export default function BookingSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="booking" ref={ref} className="py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(201,169,110,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-[#C9A96E] text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
            Online Buchung
          </span>
          <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5] mb-4">TERMIN BUCHEN</h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-[#9ca3af] max-w-md mx-auto">
            Sicher dir deinen Slot in wenigen Sekunden. Kein Anruf nötig.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-[#111111] border border-[#252525] rounded-3xl p-8 md:p-10"
        >
          <BookingForm />
        </motion.div>
      </div>
    </section>
  )
}
