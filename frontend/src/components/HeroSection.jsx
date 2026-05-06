import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animFrame
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.2,
        dx: (Math.random() - 0.5) * 0.25,
        dy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.35 + 0.05,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 169, 110, ${p.alpha})`
        ctx.fill()
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })
      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 60% at 70% 80%, rgba(201,169,110,0.07) 0%, transparent 70%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 40% at 15% 15%, rgba(201,169,110,0.04) 0%, transparent 60%)',
      }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]" style={{
        backgroundImage: 'repeating-linear-gradient(90deg,#C9A96E 0,#C9A96E 1px,transparent 1px,transparent 80px),repeating-linear-gradient(180deg,#C9A96E 0,#C9A96E 1px,transparent 1px,transparent 80px)',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 pt-24">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] animate-pulse" />
            <span className="text-[#C9A96E] text-xs font-semibold tracking-widest uppercase">
              Professional Barber · Zürich
            </span>
          </motion.div>

          {['FRESH', 'CUTS.', 'CLEAN STYLE.'].map((word, i) => (
            <div key={word} className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`display-font leading-[0.9] ${i < 2 ? 'gold-text' : 'text-[#f5f5f5]'}`}
                style={{ fontSize: 'clamp(64px, 10vw, 130px)' }}
              >
                {word}
              </motion.div>
            </div>
          ))}

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
            className="section-divider my-8 lg:mx-0 mx-auto"
            style={{ transformOrigin: 'left' }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-[#9ca3af] text-lg max-w-md lg:mx-0 mx-auto leading-relaxed"
          >
            Buche deinen nächsten Haarschnitt einfach online und sichere dir deinen Slot.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start"
          >
            <Link to="/booking" className="btn-gold px-8 py-4 rounded-full text-sm font-bold tracking-wider">
              TERMIN BUCHEN
            </Link>
            <Link to="/services" className="btn-outline px-8 py-4 rounded-full text-sm">
              Services entdecken
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex items-center gap-10 mt-14 justify-center lg:justify-start"
          >
            {[['500+', 'Kunden'], ['5★', 'Bewertung'], ['8+', 'Jahre']].map(([num, label]) => (
              <div key={label} className="text-center lg:text-left">
                <div className="text-2xl font-bold text-[#C9A96E]">{num}</div>
                <div className="text-xs text-[#6b7280] tracking-wide">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex flex-shrink-0 items-center justify-center"
        >
          <div className="relative w-72 h-72">
            <div className="absolute inset-0 rounded-full" style={{
              background: 'conic-gradient(from 0deg, rgba(201,169,110,0.3), rgba(201,169,110,0.04), rgba(201,169,110,0.3))',
              animation: 'spin-slow 10s linear infinite',
            }} />
            <div className="absolute inset-4 rounded-full bg-[#111111] border border-[#252525] flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.2" className="w-24 h-24">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
                <line x1="8.12" y1="8.12" x2="12" y2="12" />
              </svg>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/30 flex items-center justify-center">
              <span className="text-[#C9A96E] text-xs font-bold tracking-wider text-center leading-tight">EST<br/>2020</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#6b7280] text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#C9A96E]/50 to-transparent animate-pulse" />
      </motion.div>

      <style>{`@keyframes spin-slow{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </section>
  )
}
