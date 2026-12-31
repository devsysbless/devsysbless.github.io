import { useContent } from '../i18n.jsx'
import { SectionHead } from './shared.jsx'

export default function Principles() {
  const { PRINCIPLES, UI } = useContent()
  const t = UI.principles
  return (
    <section className="section" id="prinsip">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title}>
          {t.lead}
        </SectionHead>

        <div className="principles">
          {PRINCIPLES.map(({ letter, icon: Icon, title, desc, highlight }, i) => (
            <article key={i} className="principle reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="principle-letter" aria-hidden="true">
                {letter}
              </span>
              <div>
                <h3>
                  <Icon size={18} /> {title}
                </h3>
                <p>{desc}</p>
                {highlight && <span className="principle-badge">{highlight}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
