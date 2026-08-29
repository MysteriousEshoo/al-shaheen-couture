import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage.jsx'
import { dresses } from '../data/dresses.js'
import DressCard from '../components/DressCard.jsx'

export default function Home() {
  const { t } = useLanguage()
  const featured = dresses.filter((d) => d.featured)

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen bg-charcoal-950 hero-pattern flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/dresses/shaheen.svg"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-transparent" />
        </div>

        <div className="absolute -right-24 top-1/3 w-96 h-96 rounded-full border border-gold-500/20 animate-float hidden lg:block" />
        <div className="absolute -right-8 top-1/3 w-72 h-72 rounded-full border border-gold-500/15 animate-float hidden lg:block" style={{ animationDelay: '1.5s' }} />

        <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-16 bg-gold-500" />
              <span className="text-gold-400 text-xs tracking-[0.35em] uppercase">{t.hero.tag}</span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-cream leading-[1.05] font-medium">
              {t.hero.title1}
              <br />
              <span className="text-gold-gradient italic">{t.hero.title2}</span>
            </h1>

            <p className="mt-8 max-w-xl text-cream/70 text-base sm:text-lg leading-relaxed font-light">
              {t.hero.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/collection" className="btn-gold">{t.hero.cta1}</Link>
              <Link to="/custom" className="btn-outline !text-gold-300 !border-gold-400 hover:!text-cream">{t.hero.cta2}</Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-20 grid grid-cols-3 max-w-md gap-8"
          >
            {[
              { n: '500+', l: t.hero.stat1 },
              { n: '100%', l: t.hero.stat2 },
              { n: '1200+', l: t.hero.stat3 },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl text-gold-400">{s.n}</div>
                <div className="text-cream/50 text-[0.65rem] tracking-[0.2em] uppercase mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40 text-xs tracking-[0.3em] uppercase flex items-center gap-3">
          {t.hero.scroll}
          <svg viewBox="0 0 24 24" className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-charcoal-900 border-y border-gold-500/20 py-4 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0">
              {t.marquee.map((item) => (
                <span key={item} className="flex items-center gap-8 mx-4">
                  <span className="text-gold-300 tracking-[0.25em] uppercase text-sm font-light">{item}</span>
                  <span className="text-gold-500">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED COLLECTION */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-gold-600 text-xs tracking-[0.35em] uppercase mb-3">{t.collections.tag}</div>
            <h2 className="font-display text-4xl sm:text-5xl text-charcoal-950">{t.collections.title}</h2>
            <p className="mt-4 text-charcoal-600 max-w-xl mx-auto font-light">{t.collections.desc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((d, i) => (
              <DressCard key={d.id} dress={d} index={i} />
            ))}
          </div>

          <div className="text-center mt-14">
            <Link to="/collection" className="btn-outline">{t.collections.viewAll}</Link>
          </div>
        </div>
      </section>

      {/* CUSTOM STITCHING CTA */}
      <section className="relative py-28 bg-charcoal-950 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="/dresses/emerald.svg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/70 to-charcoal-950" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="text-gold-400 text-xs tracking-[0.35em] uppercase mb-4">{t.custom.tag}</div>
          <h2 className="font-display text-4xl sm:text-6xl text-cream leading-tight">{t.custom.title}</h2>
          <p className="mt-6 text-cream/70 max-w-2xl mx-auto font-light leading-relaxed">{t.custom.desc}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {t.custom.features.map((f) => (
              <span key={f} className="px-5 py-2 rounded-full glass-dark text-gold-200 text-xs tracking-widest uppercase border border-gold-500/30">
                ✦ {f}
              </span>
            ))}
          </div>

          <Link to="/custom" className="btn-gold mt-12 inline-block">{t.custom.cta}</Link>
        </div>
      </section>
    </div>
  )
}
