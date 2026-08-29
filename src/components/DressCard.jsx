import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage.jsx'

export default function DressCard({ dress, index = 0 }) {
  const { t, lang } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group"
    >
      <Link to={`/dress/${dress.id}`}>
        <div className="card-3d relative rounded-2xl overflow-hidden bg-charcoal-950 aspect-[4/5]">
          <img
            src={dress.image}
            alt={dress.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

          <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass-dark text-gold-300 text-[0.65rem] tracking-widest uppercase">
            {dress.category}
          </div>

          <div className="absolute bottom-0 inset-x-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <div className="text-[0.6rem] tracking-[0.35em] text-gold-400 uppercase mb-1">
              {t.collections.startingAt}
            </div>
            <div className="font-display text-xl text-cream font-semibold leading-tight">{dress.name}</div>
            <div className="mt-1 text-gold-300 font-medium text-sm">Rs. {dress.price.toLocaleString()}</div>
            <div className="mt-3 flex items-center gap-2 text-gold-300 text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
              {t.collections.viewDetails}
              <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 ${lang === 'ur' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
