import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHero from '../components/PageHero'

const categories = ['Alle', 'Fade', 'Haircut', 'Bart', 'Kombi']

const galleryItems = [
  { label: 'Skin Fade',      category: 'Fade',    gradient: 'from-[#1a1a2e] to-[#0e0e20]', tall: true  },
  { label: 'Classic Cut',    category: 'Haircut', gradient: 'from-[#0e1a0e] to-[#0a120a]', tall: false },
  { label: 'Beard Styling',  category: 'Bart',    gradient: 'from-[#1a0e0e] to-[#120a0a]', tall: false },
  { label: 'High Fade',      category: 'Fade',    gradient: 'from-[#1a1510] to-[#12100a]', tall: true  },
  { label: 'Taper Cut',      category: 'Haircut', gradient: 'from-[#10101a] to-[#0a0a12]', tall: false },
  { label: 'Haircut + Bart', category: 'Kombi',   gradient: 'from-[#1a0e12] to-[#12080e]', tall: false },
  { label: 'Low Fade',       category: 'Fade',    gradient: 'from-[#0e0e1a] to-[#080812]', tall: false },
  { label: 'Buzz Cut',       category: 'Haircut', gradient: 'from-[#1a100e] to-[#120c0a]', tall: false },
  { label: 'Full Beard',     category: 'Bart',    gradient: 'from-[#0e1a12] to-[#0a120c]', tall: true  },
]

function GalleryCard({ item, i }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: i * 0.04 }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${item.tall ? 'row-span-2' : ''}`}
      style={{ minHeight: item.tall ? '460px' : '220px' }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 35% 65%, rgba(201,169,110,0.07) 0%, transparent 55%)',
      }} />
      <div className="absolute inset-0 bg-[#C9A96E]/0 group-hover:bg-[#C9A96E]/[0.04] transition-colors duration-400" />

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-[10px] font-semibold text-[#C9A96E] tracking-[0.2em] uppercase mb-1">{item.category}</p>
        <p className="text-[#f5f5f5] text-sm font-semibold">{item.label}</p>
      </div>
    </motion.div>
  )
}

export default function GalleryPage() {
  const [active, setActive] = useState('Alle')
  const filtered = active === 'Alle' ? galleryItems : galleryItems.filter(i => i.category === active)

  useEffect(() => { window.scrollTo(0, 0); document.title = 'Hair Lounge | Galerie' }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <PageHero
        title="GALERIE"

        subtitle="Jeder Schnitt ein Statement. Hier siehst du unsere Arbeit."
      />

      <section className="px-6 pb-40">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 mb-14">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active === cat
                    ? 'bg-[#C9A96E] text-[#0a0a0a] font-semibold'
                    : 'bg-transparent border border-[#252525] text-[#9ca3af] hover:border-[#C9A96E]/40 hover:text-[#f5f5f5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-5 auto-rows-[220px]">
            <AnimatePresence>
              {filtered.map((item, i) => <GalleryCard key={item.label} item={item} i={i} />)}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
