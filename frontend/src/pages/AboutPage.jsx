import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ScissorsIcon, DiamondIcon, HandshakeIcon } from '../components/Icons'

const values = [
  {
    Icon: ScissorsIcon,
    title: 'Präzision',
    desc: 'Jeder Schnitt wird mit höchster Sorgfalt und Präzision ausgeführt. Kein Kompromiss beim Handwerk.',
  },
  {
    Icon: DiamondIcon,
    title: 'Qualität',
    desc: 'Wir verwenden ausschliesslich hochwertige Produkte und arbeiten stets nach aktuellsten Techniken.',
  },
  {
    Icon: HandshakeIcon,
    title: 'Vertrauen',
    desc: 'Unsere Stammkunden kommen seit Jahren zurück. Das gegenseitige Vertrauen ist unser grösster Stolz.',
  },
]

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0); document.title = 'Hair Lounge | Über uns' }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHero
        title="ÜBER UNS"

        subtitle="Wir leben für unsere Kunst. Seit 2020 steht Hair Lounge für Style, Qualität und Leidenschaft."
      />

      <section className="px-6 pb-40">
        <div className="max-w-5xl mx-auto">

          {/* Story */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-32">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-[10px] font-semibold text-[#C9A96E] tracking-[0.25em] uppercase block mb-6">
                Unsere Geschichte
              </span>
              <h2 className="display-font text-4xl md:text-5xl text-[#f5f5f5] leading-tight mb-8">
                HANDWERK TRIFFT<br />
                <span className="gold-text">MODERNE</span>
              </h2>
              <div className="section-divider mb-10" />
              <div className="flex flex-col gap-6 text-[#9ca3af] text-base leading-[1.9]">
                <p>
                  Hair Lounge wurde 2020 in Zürich gegründet mit einer klaren Vision: Ein Ort, an dem klassisches Barbierhandwerk auf modernes Design trifft — kein gewöhnlicher Salon, sondern eine Erfahrung.
                </p>
                <p>
                  Was als kleiner Laden begann, hat sich schnell zu einer der beliebtesten Adressen für Haarschnitte und Bartpflege in Zürich entwickelt. Über 500 zufriedene Kunden sprechen für sich.
                </p>
              </div>
              <div className="flex gap-10 mt-12">
                {[['8+', 'Jahre Erfahrung'], ['500+', 'Zufriedene Kunden'], ['5★', 'Bewertung']].map(([n, l]) => (
                  <div key={l}>
                    <div className="text-2xl font-bold text-[#C9A96E] mb-1">{n}</div>
                    <div className="text-xs text-[#6b7280] tracking-wide leading-snug">{l}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative rounded-2xl overflow-hidden bg-[#111111] border border-[#252525] aspect-[4/5]"
            >
              <div className="absolute inset-0" style={{
                background: 'radial-gradient(ellipse 80% 80% at 30% 60%, rgba(201,169,110,0.1) 0%, transparent 65%), linear-gradient(160deg, #111 0%, #1a1507 100%)',
              }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="display-font text-[140px] gold-text opacity-15 leading-none select-none">HL</div>
                  <p className="text-[#4b5563] text-xs tracking-[0.3em] uppercase mt-4">Hair Lounge · Est. 2020</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="mb-32"
          >
            <div className="text-center mb-16">
              <span className="text-[10px] font-semibold text-[#C9A96E] tracking-[0.25em] uppercase block mb-5">
                Was uns ausmacht
              </span>
              <h2 className="display-font text-4xl md:text-5xl text-[#f5f5f5]">UNSERE WERTE</h2>
              <div className="section-divider mx-auto mt-6" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#111111] border border-[#252525] rounded-2xl p-8"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center mb-7">
                    <Icon className="w-5 h-5 text-[#C9A96E]" />
                  </div>
                  <h3 className="font-bold text-[#f5f5f5] text-base mb-4">{title}</h3>
                  <p className="text-[#6b7280] text-sm leading-[1.8]">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <Link to="/booking" className="btn-gold px-10 py-4 rounded-full text-sm font-bold tracking-widest">
              TERMIN BUCHEN
            </Link>
            <Link to="/hours" className="btn-outline px-8 py-4 rounded-full text-sm">
              Öffnungszeiten
            </Link>
          </motion.div>

        </div>
      </section>
    </motion.div>
  )
}
