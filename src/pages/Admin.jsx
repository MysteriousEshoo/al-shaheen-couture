import { useState, useEffect, useCallback } from 'react'
import { useLanguage } from '../context/useLanguage.jsx'

const TOKEN_KEY = 'asc-admin-token'

// Buyer ke number ko WhatsApp format mein convert karta hai
// '03079841245' → '923079841245' | '+92 324 6175568' → '923246175568'
function waLinkFor(phone) {
  const digits = String(phone || '').replace(/\D/g, '')
  let num = digits
  if (num.startsWith('00')) num = num.slice(2)
  if (num.startsWith('0')) num = '92' + num.slice(1)
  return num ? `https://wa.me/${num}` : null
}

function StatusBadge({ status, label }) {
  const colors = {
    pending: 'bg-amber-500/15 text-amber-700 border-amber-500/40',
    confirmed: 'bg-sky-500/15 text-sky-700 border-sky-500/40',
    in_the_way: 'bg-violet-500/15 text-violet-700 border-violet-500/40',
    completed: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/40',
    rejected: 'bg-red-500/15 text-red-700 border-red-500/40',
  }
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${colors[status] || colors.pending}`}>
      {label}
    </span>
  )
}

export default function Admin() {
  const { t } = useLanguage()
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [password, setPassword] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  const [loginError, setLoginError] = useState('')

  const fetchOrders = async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.status === 401) {
        setToken('')
        localStorage.removeItem(TOKEN_KEY)
        return
      }
      const data = await res.json()
      setOrders(data)
    } catch {
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const fetchOrdersRef = useCallback(fetchOrders, [token])

  useEffect(() => {
    if (token) fetchOrdersRef()
  }, [token, fetchOrdersRef])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (data.success) {
        setToken(data.token)
        localStorage.setItem(TOKEN_KEY, data.token)
        setPassword('')
      } else {
        setLoginError(data.error || 'Login failed')
      }
    } catch {
      setLoginError('Server unreachable')
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })
      fetchOrdersRef()
    } catch {}
  }

  const logout = () => {
    setToken('')
    localStorage.removeItem(TOKEN_KEY)
    setOrders([])
  }

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter)

  if (!token) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-cream px-6">
        <div className="bg-white/70 border border-gold-500/20 rounded-3xl p-10 max-w-md w-full">
          <div className="w-16 h-16 mx-auto rounded-full bg-charcoal-950 flex items-center justify-center mb-6">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="font-display text-3xl text-center text-charcoal-950 mb-2">{t.admin.loginTitle}</h1>
          <p className="text-center text-charcoal-500 text-sm mb-8">{t.admin.subtitle}</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              className="field-input text-center tracking-widest"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {loginError && <p className="text-red-600 text-sm mt-3 text-center">{loginError}</p>}
            <button type="submit" className="btn-gold w-full mt-6">{t.admin.login}</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-28 pb-24 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="font-display text-5xl text-charcoal-950">{t.admin.title}</h1>
            <p className="text-charcoal-500 mt-2">{t.admin.subtitle} — {orders.length}</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchOrdersRef} className="btn-outline !py-2.5">{t.admin.refresh}</button>
            <button onClick={logout} className="px-6 py-2.5 rounded-full border border-red-400/50 text-red-600 text-xs tracking-widest uppercase hover:bg-red-50 transition-colors">
              {t.admin.logout}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {['all', 'pending', 'confirmed', 'in_the_way', 'completed', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-xs tracking-widest uppercase transition-all ${
                filter === f
                  ? 'bg-charcoal-950 text-gold-300'
                  : 'border border-charcoal-950/20 text-charcoal-600 hover:border-gold-500'
              }`}
            >
              {t.admin[f]}
              <span className="ml-2 opacity-60">
                {f === 'all' ? orders.length : orders.filter((o) => o.status === f).length}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-24">
            <div className="w-10 h-10 mx-auto mb-4 border-4 border-gold-500/30 border-t-gold-600 rounded-full animate-spin" />
            <p className="text-charcoal-500">...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4 text-gold-500/40">✦</div>
            <p className="text-charcoal-500">{t.admin.noOrders}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((o) => (
              <div key={o.id} className="bg-white/70 border border-gold-500/20 rounded-2xl p-6 hover:shadow-xl transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-gold-700 tracking-wider">{o.id}</span>
                    <StatusBadge status={o.status} label={t.admin[o.status] || o.status} />
                  </div>
                  <span className="text-xs text-charcoal-500">{new Date(o.createdAt).toLocaleString()}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-[0.65rem] uppercase tracking-widest text-charcoal-400 mb-1">{t.admin.type}</div>
                    <span className="px-3 py-1 rounded-full bg-charcoal-950 text-gold-300 text-xs font-semibold">
                      {o.type === 'Dress Order' ? t.admin.dressOrder : t.admin.customRequest}
                    </span>
                  </div>
                  <div>
                    <div className="text-[0.65rem] uppercase tracking-widest text-charcoal-400 mb-1">{t.admin.customer}</div>
                    <div className="font-medium">{o.name}</div>
                    <div className="text-charcoal-500 text-xs">{o.phone}</div>
                    {o.email && <div className="text-charcoal-500 text-xs">{o.email}</div>}
                  </div>
                </div>

                {o.product && (
                  <div className="mt-4 pt-4 border-t border-charcoal-950/10 flex items-center gap-3">
                    <img src={o.product.image} alt="" className="w-12 h-14 object-cover rounded-lg" />
                    <div>
                      <div className="font-medium text-sm">{o.product.name}</div>
                      <div className="text-xs text-gold-700">Rs. {o.product.price?.toLocaleString?.() || o.product.price}</div>
                    </div>
                  </div>
                )}

                {(o.fabric || o.design) && (
                  <div className="mt-4 pt-4 border-t border-charcoal-950/10 text-sm space-y-1.5">
                    {o.fabric && <div><span className="text-charcoal-400 text-xs uppercase tracking-widest mr-2">{t.customStitch.fabricLabel}:</span><span className="font-medium">{o.fabric}</span></div>}
                    {o.design && <div><span className="text-charcoal-400 text-xs uppercase tracking-widest mr-2">{t.customStitch.designLabel}:</span><span className="font-medium">{o.design}</span></div>}
                    {o.occasion && <div><span className="text-charcoal-400 text-xs uppercase tracking-widest mr-2">{t.customStitch.occasion}:</span><span className="font-medium">{o.occasion}</span></div>}
                    {o.budget && <div><span className="text-charcoal-400 text-xs uppercase tracking-widest mr-2">{t.customStitch.budget}:</span><span className="font-medium">Rs. {o.budget}</span></div>}
                    {o.colors && <div><span className="text-charcoal-400 text-xs uppercase tracking-widest mr-2">{t.customStitch.colorLabel}:</span><span className="font-medium">{o.colors}</span></div>}
                  </div>
                )}

                {o.measurements && (
                  <div className="mt-4 pt-4 border-t border-charcoal-950/10">
                    <div className="text-[0.65rem] uppercase tracking-widest text-charcoal-400 mb-2">{t.admin.measurements}</div>
                    <div className="grid grid-cols-3 gap-2">
                      {Object.entries(o.measurements).map(([k, v]) => (
                        <div key={k} className="bg-cream rounded-lg px-3 py-2 text-center">
                          <div className="text-[0.6rem] uppercase tracking-wider text-charcoal-500">{t.dressDetail[k]}</div>
                          <div className="font-semibold text-sm">{v}"</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {o.notes && (
                  <div className="mt-4 pt-4 border-t border-charcoal-950/10 text-sm">
                    <span className="text-charcoal-400 text-xs uppercase tracking-widest mr-2">{t.dressDetail.notes}:</span>
                    <span className="text-charcoal-700">{o.notes}</span>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  {o.phone && waLinkFor(o.phone) && (
                    <a
                      href={waLinkFor(o.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full bg-[#25D366] text-white text-xs tracking-widest uppercase font-semibold hover:bg-[#1fb959] shadow-md shadow-[#25D366]/30 transition-all inline-flex items-center gap-2"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      {t.admin.contactBuyer}
                    </a>
                  )}
                  {o.status === 'pending' && (
                    <button onClick={() => updateStatus(o.id, 'confirmed')} className="btn-gold !py-2 !px-5 text-xs">
                      ✓ {t.admin.markConfirmed}
                    </button>
                  )}
                  {o.status === 'confirmed' && (
                    <button
                      onClick={() => updateStatus(o.id, 'in_the_way')}
                      className="px-5 py-2 rounded-full border border-violet-500/50 text-violet-700 text-xs tracking-widest uppercase hover:bg-violet-50 transition-colors"
                    >
                      🚚 {t.admin.markInTheWay}
                    </button>
                  )}
                  {(o.status === 'pending' || o.status === 'confirmed' || o.status === 'in_the_way') && (
                    <button
                      onClick={() => updateStatus(o.id, 'completed')}
                      className="px-5 py-2 rounded-full border border-emerald-500/50 text-emerald-700 text-xs tracking-widest uppercase hover:bg-emerald-50 transition-colors"
                    >
                      ✓ {t.admin.markCompleted}
                    </button>
                  )}
                  {(o.status === 'pending' || o.status === 'confirmed') && (
                    <button
                      onClick={() => updateStatus(o.id, 'rejected')}
                      className="px-5 py-2 rounded-full border border-red-500/50 text-red-700 text-xs tracking-widest uppercase hover:bg-red-50 transition-colors"
                    >
                      ✕ {t.admin.reject}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
