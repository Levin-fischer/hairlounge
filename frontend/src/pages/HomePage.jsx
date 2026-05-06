import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import IntroOverlay from '../components/IntroOverlay'
import ReviewSection from '../components/ReviewSection'
import { ScissorsIcon, RazorIcon, BarberPoleIcon, ArrowRightIcon } from '../components/Icons'
import axios from 'axios'

const serviceIcons = [ScissorsIcon, BarberPoleIcon, RazorIcon]

function FeaturedServices() {
  const [services, setServices] = useState([])

  useEffect(() => {
    axios.get('/api/services').then(r => setServices(r.data.slice(0, 3))).catch(() => {})
  }, [])

  return (
    <section className="py-36 px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20"
        >
          <div>
            <span className="text-[10px] font-semibold text-[#C9A96E] tracking-[0.25em] uppercase block mb-5">
              Was wir anbieten
            </span>
            <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5] leading-tight">
              UNSERE SERVICES
            </h2>
            <div className="section-divider mt-6" />
          </div>
          <Link
            to="/services"
            className="btn-outline px-7 py-3 rounded-full text-sm self-start flex items-center gap-2"
          >
            Alle Services
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const Icon = serviceIcons[i] ?? ScissorsIcon
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#111111] border border-[#252525] rounded-2xl p-8 card-hover flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#C9A96E]" />
                  </div>
                  <span className="text-2xl font-bold text-[#C9A96E]">CHF {s.preis.toFixed(0)}</span>
                </div>
                <h3 className="text-base font-bold text-[#f5f5f5] mb-3 group-hover:text-[#C9A96E] transition-colors">
                  {s.name}
                </h3>
                <p className="text-sm text-[#6b7280] leading-relaxed flex-1 mb-8">
                  {s.beschreibung}
                </p>
                <Link
                  to="/booking"
                  className="flex items-center gap-2 text-[#C9A96E] text-sm font-medium"
                >
                  Buchen
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CtaBanner() {
  return (
    <section className="py-36 px-6 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[10px] font-semibold text-[#C9A96E] tracking-[0.25em] uppercase block mb-8">
            Jetzt online buchen
          </span>
          <h2 className="display-font text-5xl md:text-7xl text-[#f5f5f5] leading-tight mb-3">
            BEREIT FÜR
          </h2>
          <h2 className="display-font text-5xl md:text-7xl gold-text leading-tight mb-12">
            DEINEN LOOK?
          </h2>
          <Link to="/booking" className="btn-gold px-10 py-4 rounded-full text-sm font-bold tracking-widest">
            TERMIN BUCHEN
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const [introDone, setIntroDone] = useState(
    () => sessionStorage.getItem('introSeen') === '1'
  )

  useEffect(() => { document.title = 'Hair Lounge' }, [])

  const handleIntroDone = () => {
    sessionStorage.setItem('introSeen', '1')
    setIntroDone(true)
  }

  return (
    <>
      {!introDone && <IntroOverlay onDone={handleIntroDone} />}
      <motion.div
        initial={{ opacity: introDone ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: introDone ? 0 : 0.1 }}
      >
        <HeroSection />
        <FeaturedServices />
        <ReviewSection />
        <CtaBanner />
      </motion.div>
    </>
  )
}
