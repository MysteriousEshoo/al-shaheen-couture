import { useState } from 'react'
import { useLanguage } from '../context/useLanguage.jsx'
import { dresses } from '../data/dresses.js'
import DressCard from '../components/DressCard.jsx'

export default function Collection() {
  const { t } = useLanguage()
  const categories = ['all', 'bridal', 'evening', 'formal', 'casual', 'men']
  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? dresses : dresses.filter((d) => d.category === active)

  return (
    <div className="pt-32 pb-24 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-600 text-xs tracking-[0.35em] uppercase mb-3">{t.collections.tag}</div>
          <h1 className="font-display text-5xl sm:text-6xl text-charcoal-950">{t.collections.title}</h1>
          <div className="divider-lux max-w-md mx-auto mt-6" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-6 py-2 rounded-full text-xs tracking-widest uppercase transition-all duration-300 ${
                active === c
                  ? 'bg-charcoal-950 text-gold-300 shadow-lg'
                  : 'border border-charcoal-950/20 text-charcoal-600 hover:border-gold-500 hover:text-gold-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((d, i) => (
            <DressCard key={d.id} dress={d} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-charcoal-500 mt-20">{t.collections.desc}</p>
        )}
      </div>
    </div>
  )
}
