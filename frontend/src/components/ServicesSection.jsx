import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import axios from 'axios'
import ServiceCard from './ServiceCard'

export default function ServicesSection() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    axios.get('/api/services')
      .then(res => setServices(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleBook = (service) => {
    const el = document.querySelector('#booking')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('selectService', { detail: service }))
      }, 600)
    }
  }

  return (
    <section id="services" ref={ref} className="py-28 px-6 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
            Was wir anbieten
          </span>
          <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5] mb-4">UNSERE SERVICES</h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-[#9ca3af] max-w-xl mx-auto">
            Von klassischen Schnitten bis zu modernen Fades — wir haben das Richtige für jeden Style.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-[#111111] border border-[#252525] rounded-2xl h-52 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} onBook={handleBook} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
