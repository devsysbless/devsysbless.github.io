import { ArrowRight, CircleCheck, Sparkles } from 'lucide-react'
import { useContent } from '../i18n.jsx'

export default function Hero() {
  const { HERO_STATUS, UI } = useContent()
  const t = UI.hero
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <span className="pill">
            <Sparkles size={14} /> {t.pill}
          </span>
          <h1>
            {t.title.before}
            <span className="text-gradient">{t.title.highlight}</span>
            {t.title.after}
          </h1>
          <p className="hero-sub">{t.sub}</p>
          <div className="hero-cta">
            <a href="#kontak" className="btn btn-primary">
              {t.ctaPrimary} <ArrowRight size={18} />
            </a>
            <a href="#masalah" className="btn btn-ghost">
              {t.ctaSecondary}
            </a>
          </div>
          <ul className="hero-assurances">
            {t.assurances.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <div className="hero-card reveal" aria-label={t.cardLabel}>
          <div className="hero-card-top">
            <span className="dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span className="mono">{t.cardName}</span>
          </div>
          <p className="hero-card-title">{t.cardTitle}</p>
          <ul className="status-list">
            {HERO_STATUS.map((s, i) => (
              <li key={i} style={{ animationDelay: `${0.4 + i * 0.25}s` }}>
                <CircleCheck size={20} className="ok" />
                <span>
                  <strong>{s.text}</strong>
                  <small>{s.note}</small>
                </span>
              </li>
            ))}
          </ul>
          <p className="hero-card-foot">{t.cardFoot}</p>
        </div>
      </div>

    </section>
  )
}
