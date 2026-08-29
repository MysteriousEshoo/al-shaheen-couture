import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage.jsx'

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/collection', label: t.nav.collection },
    { to: '/custom', label: t.nav.custom },
    { to: '/admin', label: t.nav.admin },
  ]

  const alwaysDark = !isHome

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        alwaysDark || scrolled
          ? 'glass-dark shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
          <div className="w-11 h-11 rounded-full border border-gold-500 flex items-center justify-center group-hover:rotate-12 transition-transform">
            <svg viewBox="0 0 64 64" className="w-7 h-7">
              <path d="M18 14 L32 14 L40 26 L32 32 L24 26 Z" fill="none" stroke="#e3ac4d" strokeWidth="4"/>
              <path d="M18 14 L14 30 L24 30 L20 46 L32 40 L44 46 L40 30 L50 30 L46 14 Z" fill="none" stroke="#e3ac4d" strokeWidth="4"/>
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg tracking-[0.18em] text-cream font-semibold">
              AL SHAHEEN
            </div>
            <div className="text-[0.6rem] tracking-[0.5em] text-gold-400 uppercase">Couture</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm tracking-widest uppercase transition-colors relative group ${
                  isActive ? 'text-gold-400' : 'text-cream/85 hover:text-gold-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-gold-400 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}

          <button
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="ml-2 px-4 py-1.5 rounded-full border border-gold-500/60 text-gold-300 text-xs tracking-widest uppercase hover:bg-gold-500/20 transition-all"
          >
            {lang === 'en' ? 'اردو' : 'English'}
          </button>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="px-3 py-1 rounded-full border border-gold-500/60 text-gold-300 text-[0.65rem] tracking-widest uppercase"
          >
            {lang === 'en' ? 'اردو' : 'EN'}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-cream p-2"
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden glass-dark border-t border-gold-500/20">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base tracking-widest uppercase ${isActive ? 'text-gold-400' : 'text-cream/90'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
