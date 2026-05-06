import { motion } from 'framer-motion'

const icons = {
  'Haircut': '✂️',
  'Skin Fade': '⚡',
  'Beard Trim': '🪒',
  'Haircut + Beard': '💈',
  'Kids Cut': '⭐',
}

export default function ServiceCard({ service, index, onBook }) {
  const icon = icons[service.name] || '✂️'
  const duration = service.dauerInMinuten

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative bg-[#111111] border border-[#252525] rounded-2xl p-6 flex flex-col cursor-pointer overflow-hidden"
      onClick={() => onBook(service)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center text-xl">
          {icon}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#C9A96E]">
            CHF {service.preis.toFixed(0)}
          </div>
          <div className="text-xs text-[#6b7280]">{duration} min</div>
        </div>
      </div>

      <h3 className="text-lg font-bold text-[#f5f5f5] mb-2 group-hover:text-[#C9A96E] transition-colors duration-200">
        {service.name}
      </h3>
      <p className="text-sm text-[#6b7280] leading-relaxed flex-1 mb-5">
        {service.beschreibung}
      </p>

      <div className="flex items-center gap-2 text-[#C9A96E] text-sm font-medium">
        <span>Jetzt buchen</span>
        <motion.span
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          className="inline-block"
        >
          →
        </motion.span>
      </div>
    </motion.div>
  )
}
