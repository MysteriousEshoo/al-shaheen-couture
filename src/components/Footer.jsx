import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.jsx'
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, WHATSAPP_LINK } from '../data/site.js'

export default function Footer() {
  const { t, lang } = useLanguage()
  const year = new Date().getFullYear()

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/collection', label: t.nav.collection },
    { to: '/custom', label: t.nav.custom },
    { to: '/admin', label: t.nav.admin },
  ]

  return (
    <footer className="bg-charcoal-950 text-cream">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full border border-gold-500 flex items-center justify-center">
                <svg viewBox="0 0 64 64" className="w-6 h-6">
                  <path d="M18 14 L32 14 L40 26 L32 32 L24 26 Z" fill="none" stroke="#e3ac4d" strokeWidth="4"/>
                  <path d="M18 14 L14 30 L24 30 L20 46 L32 40 L44 46 L40 30 L50 30 L46 14 Z" fill="none" stroke="#e3ac4d" strokeWidth="4"/>
                </svg>
              </div>
              <div>
                <div className="font-display text-lg tracking-[0.18em] font-semibold">AL SHAHEEN</div>
                <div className="text-[0.6rem] tracking-[0.5em] text-gold-400 uppercase">Couture</div>
              </div>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed">{t.footer.about}</p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold-400 mb-5">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-cream/70 hover:text-gold-300 transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold-400 mb-5">{t.footer.contact}</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li>
                <a href={PHONE_TEL} className="flex items-center gap-3 group">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span className="group-hover:text-gold-300 transition-colors">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 group">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <path d="M22 6l-10 7L2 6"/>
                  </svg>
                  <span className="group-hover:text-gold-300 transition-colors">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold-400" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span className="group-hover:text-gold-300 transition-colors">{t.common.whatsapp}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-lux mt-14 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/40">
          <div className="flex items-center gap-2">
            {lang === 'ur' && <span className="urdu-font">❤</span>}
            <span>© {year} AL SHAHEEN COUTURE. {t.footer.rights}</span>
          </div>
          <div>
            {t.footer.crafted} <span className="text-gold-500">♦</span> {t.footer.made}
          </div>
        </div>
      </div>
    </footer>
  )
}
