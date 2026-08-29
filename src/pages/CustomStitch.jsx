import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage.jsx'

export default function CustomStitch() {
  const { t } = useLanguage()
  const [form, setForm] = useState({
    fabric: '',
    design: '',
    occasion: '',
    colors: '',
    quantity: 1,
    budget: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.fabric.trim() || !form.design.trim() || !form.name.trim() || !form.phone.trim()) {
      setError('Please fill fabric, design, name and phone')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'Custom Stitching',
          fabric: form.fabric,
          design: form.design,
          occasion: form.occasion,
          colors: form.colors,
          quantity: form.quantity,
          budget: form.budget,
          name: form.name,
          phone: form.phone,
          email: form.email,
          notes: form.notes,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(data.order)
        setForm({
          fabric: '', design: '', occasion: '', colors: '', quantity: 1,
          budget: '', name: '', phone: '', email: '', notes: '',
        })
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch {
      setError('Could not submit request. Please try again.')
    }
    setSubmitting(false)
  }

  return (
    <div className="pt-28 pb-24 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-gold-600 text-xs tracking-[0.35em] uppercase mb-3">{t.customStitch.tag}</div>
          <h1 className="font-display text-5xl sm:text-6xl text-charcoal-950 leading-tight text-balance">
            {t.customStitch.title}
          </h1>
          <div className="divider-lux max-w-md mx-auto mt-6" />
          <p className="mt-6 text-charcoal-600 max-w-2xl mx-auto font-light leading-relaxed">
            {t.customStitch.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white/60 border border-gold-500/20 rounded-3xl p-6 sm:p-10"
          >
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="field-label">{t.customStitch.fabricLabel} *</label>
                  <input
                    name="fabric"
                    className="field-input"
                    placeholder={t.customStitch.fabricPh}
                    value={form.fabric}
                    onChange={handleChange}
                    required
                  />
                  <p className="text-xs text-charcoal-500 mt-1.5">{t.customStitch.fabricHint}</p>
                </div>

                <div className="sm:col-span-2">
                  <label className="field-label">{t.customStitch.designLabel} *</label>
                  <textarea
                    name="design"
                    rows="4"
                    className="field-input resize-none"
                    placeholder={t.customStitch.designPh}
                    value={form.design}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="field-label">{t.customStitch.occasion}</label>
                  <input
                    name="occasion"
                    className="field-input"
                    placeholder={t.customStitch.occasionPh}
                    value={form.occasion}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="field-label">{t.customStitch.colorLabel}</label>
                  <input
                    name="colors"
                    className="field-input"
                    placeholder={t.customStitch.colorPh}
                    value={form.colors}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="field-label">{t.customStitch.quantity}</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, quantity: Math.max(1, f.quantity - 1) }))}
                      className="w-10 h-10 rounded-xl border border-charcoal-950/20 text-xl hover:border-gold-500 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold">{form.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, quantity: f.quantity + 1 }))}
                      className="w-10 h-10 rounded-xl border border-charcoal-950/20 text-xl hover:border-gold-500 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="field-label">{t.customStitch.budget}</label>
                  <input
                    name="budget"
                    type="number"
                    className="field-input"
                    placeholder={t.customStitch.budgetPh}
                    value={form.budget}
                    onChange={handleChange}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="field-label">{t.customStitch.uploadLabel}</label>
                  <div className="border-2 border-dashed border-gold-500/30 rounded-xl p-6 text-center bg-cream/50">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 mx-auto text-gold-600 mb-2" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <p className="text-sm text-charcoal-600">{t.customStitch.uploadHint}</p>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="field-label">{t.dressDetail.name} *</label>
                  <input
                    name="name"
                    className="field-input"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="field-label">{t.dressDetail.phone} *</label>
                  <input
                    name="phone"
                    className="field-input"
                    placeholder="+92 300..."
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="field-label">{t.dressDetail.email}</label>
                  <input
                    name="email"
                    type="email"
                    className="field-input"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="field-label">{t.dressDetail.notes}</label>
                  <textarea
                    name="notes"
                    rows="3"
                    className="field-input resize-none"
                    value={form.notes}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {error && <p className="mt-4 text-red-600 text-sm">{error}</p>}

              <button type="submit" disabled={submitting} className="btn-gold w-full mt-8 disabled:opacity-60">
                {submitting ? '...' : `✦ ${t.customStitch.submit}`}
              </button>
            </form>
          </motion.div>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-charcoal-950 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-gold-500/20" />
              <h3 className="font-display text-3xl text-gold-300 mb-6">✦ {t.custom.tag}</h3>
              <ul className="space-y-5">
                {t.custom.features.map((f) => (
                  <li key={f} className="flex items-center gap-4 text-cream/80">
                    <span className="w-8 h-8 rounded-full bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400 text-sm shrink-0">✦</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-gold-500/20 text-cream/60 text-sm leading-relaxed font-light">
                {t.hero.subtitle}
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden aspect-[4/3] card-3d">
              <img src="/dresses/rose.svg" alt="Custom stitching" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success modal */}
      {success && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-cream rounded-3xl max-w-md w-full p-8 text-center"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center mb-6">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-display text-3xl text-charcoal-950 mb-3">{t.customStitch.successTitle}</h3>
            <p className="text-charcoal-600 mb-2">{t.customStitch.successMsg}</p>
            <p className="text-gold-700 font-semibold mb-6 tracking-widest">#{success.id}</p>
            <button onClick={() => setSuccess(null)} className="btn-gold w-full">
              {t.dressDetail.placeAnother}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
