import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ScissorsIcon, RazorIcon, BarberPoleIcon, DiamondIcon, ArrowRightIcon } from '../components/Icons'
import axios from 'axios'

const iconMap = {
  'Haircut':        ScissorsIcon,
  'Skin Fade':      DiamondIcon,
  'Beard Trim':     RazorIcon,
  'Haircut + Beard': BarberPoleIcon,
  'Kids Cut':       ScissorsIcon,
}

function ServiceRow({ service, index }) {
  const Icon = iconMap[service.name] ?? ScissorsIcon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group grid md:grid-cols-[auto_1fr_auto] gap-8 items-center py-10 border-b border-[#1a1a1a] last:border-0"
    >
      <div className="w-14 h-14 rounded-xl bg-[#111111] border border-[#252525] flex items-center justify-center flex-shrink-0 group-hover:border-[#C9A96E]/40 transition-colors duration-300">
        <Icon className="w-5 h-5 text-[#C9A96E]" />
      </div>

      <div>
        <div className="flex items-center gap-4 mb-3">
          <h3 className="text-lg font-semibold text-[#f5f5f5] group-hover:text-[#C9A96E] transition-colors duration-200">
            {service.name}
          </h3>
          <span className="text-[11px] text-[#6b7280] border border-[#252525] px-2.5 py-1 rounded-full tracking-wide">
            {service.dauerInMinuten} min
          </span>
        </div>
        <p className="text-sm text-[#6b7280] leading-relaxed max-w-lg">{service.beschreibung}</p>
      </div>

      <div className="flex flex-col items-end gap-4">
        <span className="text-2xl font-bold text-[#C9A96E]">CHF {service.preis.toFixed(0)}</span>
        <Link
          to="/booking"
          state={{ serviceId: service.id }}
          className="btn-gold px-6 py-2.5 rounded-full text-xs font-bold tracking-wider whitespace-nowrap flex items-center gap-2"
        >
          BUCHEN
          <ArrowRightIcon className="w-3 h-3" />
        </Link>
      </div>
    </motion.div>
  )
}

export default function ServicesPage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Hair Lounge | Services'
    axios.get('/api/services')
      .then(r => setServices(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHero
        title="SERVICES"

        subtitle="Von klassischen Schnitten bis zu modernen Fades — für jeden Style das Richtige."
      />

      <section className="px-6 pb-40">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="flex flex-col gap-8">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-24 bg-[#111111] rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div>
              {services.map((s, i) => <ServiceRow key={s.id} service={s} index={i} />)}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  )
}
