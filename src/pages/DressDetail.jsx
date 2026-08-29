import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage.jsx'
import { dresses, sizes, standardSizes } from '../data/dresses.js'

const MEASUREMENT_KEYS = ['chest', 'waist', 'shoulders', 'length', 'sleeve', 'trouserLength']

function OrderSuccess({ t, orderId, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-cream rounded-3xl max-w-md w-full p-8 text-center relative"
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center mb-6">
          <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="font-display text-3xl text-charcoal-950 mb-3">{t.dressDetail.orderPlaced}</h3>
        <p className="text-charcoal-600 mb-2">{t.dressDetail.orderPlacedMsg}</p>
        <p className="text-gold-700 font-semibold mb-6 tracking-widest">#{orderId}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={onClose} className="btn-gold">{t.dressDetail.placeAnother}</button>
          <Link to="/" className="btn-outline">{t.nav.home}</Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function DressDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, lang } = useLanguage()
  const dress = dresses.find((d) => d.id === id)

  const [selectedSize, setSelectedSize] = useState('M')
  const [customMode, setCustomMode] = useState(false)
  const [measurements, setMeasurements] = useState({ ...standardSizes.M })
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [submitting, setSubmitting] = useState(false)
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [placed, setPlaced] = useState(null)
  const [error, setError] = useState('')

  if (!dress) {
    return (
      <div className="min-h-screen pt-40 text-center px-6">
        <h1 className="font-display text-4xl text-charcoal-950 mb-4">Dress not found</h1>
        <Link to="/collection" className="btn-gold inline-block">← Back to Collection</Link>
      </div>
    )
  }

  const handleSizeSelect = (s) => {
    setSelectedSize(s)
    setCustomMode(s === 'Custom')
    if (s !== 'Custom') {
      setMeasurements({ ...standardSizes[s] })
    }
  }

  const updateMeasurement = (key, value) => {
    setMeasurements((m) => ({ ...m, [key]: value }))
    if (!customMode) {
      setCustomMode(true)
      setSelectedSize('Custom')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please fill your name and phone number')
      return
    }

    setSubmitting(true)
    try {
      const payload = {
        type: 'Dress Order',
        product: { id: dress.id, name: dress.name, price: dress.price, image: dress.image },
        size: selectedSize,
        measurements,
        ...form,
      }
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (data.success) {
        setPlaced(data.order)
        setForm({ name: '', phone: '', email: '', notes: '' })
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch {
      setError('Could not place order. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <div className="pt-28 pb-24 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center gap-2 text-xs tracking-widest uppercase text-charcoal-500 mb-8">
          <Link to="/collection" className="hover:text-gold-700">{t.dressDetail.breadcrumb}</Link>
          <span className="text-gold-500">/</span>
          <span className="text-charcoal-800">{dress.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: lang === 'ur' ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-charcoal-950 card-3d">
              <img src={dress.image} alt={dress.name} className="w-full h-full object-cover" />
              <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full glass-dark text-gold-300 text-[0.65rem] tracking-widest uppercase">
                {dress.category}
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="text-gold-600 text-xs tracking-[0.35em] uppercase mb-3">AL SHAHEEN COUTURE</div>
            <h1 className="font-display text-4xl sm:text-5xl text-charcoal-950 leading-tight">{dress.name}</h1>
            <p className="mt-3 text-gold-700 text-2xl font-semibold">Rs. {dress.price.toLocaleString()}</p>
            <p className="mt-6 text-charcoal-600 font-light leading-relaxed max-w-lg">{dress.desc}</p>

            <div className="divider-lux mt-8 mb-8" />

            {/* Size selector */}
            <div className="mb-4 flex items-center justify-between">
              <label className="field-label !mb-0">{t.dressDetail.size}</label>
              <button
                onClick={() => setShowSizeGuide(true)}
                className="text-xs text-gold-700 underline hover:text-gold-500"
              >
                {t.dressDetail.sizeGuide}
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSizeSelect(s)}
                  className={`w-14 h-14 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                    selectedSize === s
                      ? 'bg-charcoal-950 text-gold-300 border-gold-500 shadow-lg scale-105'
                      : 'border-charcoal-950/20 text-charcoal-700 hover:border-gold-500'
                  }`}
                >
                  {s === 'Custom' ? (lang === 'ur' ? 'اپنی' : 'Custom') : s}
                </button>
              ))}
            </div>

            {/* Measurements */}
            <div className="bg-white/60 border border-gold-500/20 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display text-2xl text-charcoal-950">{t.dressDetail.measurements}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-gold-500/15 text-gold-700 tracking-wider">
                  {selectedSize}
                </span>
              </div>
              <p className="text-xs text-charcoal-500 mb-6">{t.dressDetail.measurementsHint}</p>

              <div className="space-y-5">
                {MEASUREMENT_KEYS.map((key) => (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-charcoal-800 font-medium">
                        {t.dressDetail[key]}
                      </span>
                      <span className="text-sm font-semibold text-gold-700">
                        {measurements[key]}"
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="60"
                      value={measurements[key]}
                      onChange={(e) => updateMeasurement(key, Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Order form */}
            <form onSubmit={handleSubmit} className="bg-charcoal-950 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-2xl text-gold-300 mb-6">{t.dressDetail.customization}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="field-label !text-gold-400">{t.dressDetail.name} *</label>
                  <input
                    className="field-input !bg-white/5 !border-white/15 !text-cream placeholder:text-cream/30"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="field-label !text-gold-400">{t.dressDetail.phone} *</label>
                  <input
                    className="field-input !bg-white/5 !border-white/15 !text-cream placeholder:text-cream/30"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+92 300..."
                    required
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="field-label !text-gold-400">{t.dressDetail.email}</label>
                <input
                  type="email"
                  className="field-input !bg-white/5 !border-white/15 !text-cream placeholder:text-cream/30"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="mt-5">
                <label className="field-label !text-gold-400">{t.dressDetail.notes}</label>
                <textarea
                  rows="3"
                  className="field-input !bg-white/5 !border-white/15 !text-cream placeholder:text-cream/30 resize-none"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              {error && <p className="mt-4 text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="btn-gold w-full mt-6 disabled:opacity-60"
              >
                {submitting ? '...' : `✦ ${t.dressDetail.placeOrder}`}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setShowSizeGuide(false)}>
          <div className="bg-cream rounded-3xl max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-3xl text-charcoal-950">{t.dressDetail.sizeGuide}</h3>
              <button onClick={() => setShowSizeGuide(false)} className="text-charcoal-500 hover:text-charcoal-950 p-2">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-charcoal-950 text-gold-300">
                    <th className="p-3 text-left">{t.dressDetail.size}</th>
                    {MEASUREMENT_KEYS.map((k) => (
                      <th key={k} className="p-3 text-left text-[0.7rem] tracking-wider">{t.dressDetail[k]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(standardSizes).map(([size, m]) => (
                    <tr key={size} className="border-b border-charcoal-950/10">
                      <td className="p-3 font-semibold text-gold-700">{size}</td>
                      {MEASUREMENT_KEYS.map((k) => (
                        <td key={k} className="p-3 text-charcoal-700">{m[k]}"</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-charcoal-500">{t.dressDetail.measurementsHint}</p>
          </div>
        </div>
      )}

      {placed && (
        <OrderSuccess
          t={t}
          orderId={placed.id}
          onClose={() => {
            setPlaced(null)
            navigate('/collection')
          }}
        />
      )}
    </div>
  )
}
