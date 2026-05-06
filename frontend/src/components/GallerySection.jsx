import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const galleryItems = [
  { label: 'Skin Fade', category: 'Fade', gradient: 'from-[#1a1a2e] to-[#16213e]', size: 'tall' },
  { label: 'Beard Styling', category: 'Bart', gradient: 'from-[#1a0a0a] to-[#2d1515]', size: 'normal' },
  { label: 'Classic Cut', category: 'Haircut', gradient: 'from-[#0a1a0a] to-[#152d15]', size: 'normal' },
  { label: 'High Fade', category: 'Fade', gradient: 'from-[#1a1510] to-[#2d2515]', size: 'tall' },
  { label: 'Taper Cut', category: 'Haircut', gradient: 'from-[#10101a] to-[#15152d]', size: 'normal' },
  { label: 'Full Service', category: 'Kombi', gradient: 'from-[#1a0a10] to-[#2d1520]', size: 'normal' },
]

function GalleryCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${item.size === 'tall' ? 'row-span-2' : ''}`}
      style={{ minHeight: item.size === 'tall' ? '420px' : '200px' }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-[#C9A96E]/20 text-8xl font-black display-font">
          {item.category.charAt(0)}
        </div>
      </div>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 70%, rgba(201,169,110,0.08) 0%, transparent 60%)`,
        }}
      />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'rgba(201,169,110,0.05)' }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <span className="text-[#C9A96E] text-xs font-semibold tracking-widest uppercase block mb-1">
          {item.category}
        </span>
        <span className="text-[#f5f5f5] text-base font-semibold">{item.label}</span>
      </div>
      <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#C9A96E]/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="text-[#C9A96E] text-xs">↗</span>
      </div>
    </motion.div>
  )
}

export default function GallerySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="gallery" ref={ref} className="py-28 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-xs font-semibold tracking-[0.2em] uppercase block mb-4">
            Unsere Arbeit
          </span>
          <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5] mb-4">GALERIE</h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-[#9ca3af] max-w-xl mx-auto">
            Jeder Schnitt ein Kunstwerk. Schau dir unsere Arbeit an.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <GalleryCard key={item.label} item={item} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-[#6b7280] text-sm mt-8"
        >
          Folge uns auf Instagram für mehr Eindrücke
        </motion.p>
      </div>
    </section>
  )
}
