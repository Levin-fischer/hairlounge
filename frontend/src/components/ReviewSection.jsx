import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { StarIcon } from './Icons'

const reviews = [
  {
    name: 'Kevin M.',
    rating: 5,
    text: 'Absolut der beste Barber in Zürich. Der Skin Fade ist immer perfekt sauber und das Ambiente ist top. Buche immer online — super einfach.',
    service: 'Skin Fade',
  },
  {
    name: 'Luca B.',
    rating: 5,
    text: 'Endlich ein Barber, der weiss was er macht. Den Haircut mit Beard kombiniert gemacht und bin mega zufrieden. Sehr empfehlenswert.',
    service: 'Haircut + Beard',
  },
  {
    name: 'Noah S.',
    rating: 5,
    text: 'Professionell, schnell und das Ergebnis ist immer sauber. Genau so wie ich mir vorgestellt habe. Komme definitiv wieder.',
    service: 'High Fade',
  },
]

export default function ReviewSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-36 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20"
        >
          <div>
            <span className="text-[10px] font-semibold text-[#C9A96E] tracking-[0.25em] uppercase block mb-5">
              Kundenstimmen
            </span>
            <h2 className="display-font text-5xl md:text-6xl text-[#f5f5f5]">BEWERTUNGEN</h2>
            <div className="section-divider mt-6" />
          </div>
          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} className="w-4 h-4 text-[#C9A96E]" />
            ))}
            <span className="text-[#f5f5f5] font-semibold ml-2">5.0</span>
            <span className="text-[#6b7280] text-sm ml-1">· 500+ Bewertungen</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="bg-[#111111] border border-[#252525] rounded-2xl p-8 flex flex-col"
            >
              <div className="flex gap-0.5 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <StarIcon key={j} className="w-3.5 h-3.5 text-[#C9A96E]" />
                ))}
              </div>

              <p className="text-[#9ca3af] text-sm leading-[1.85] flex-1 mb-8">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#f5f5f5]">{review.name}</span>
                <span className="text-[10px] font-medium text-[#C9A96E] border border-[#C9A96E]/25 px-2.5 py-1 rounded-full tracking-wide">
                  {review.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
