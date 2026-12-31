import { Check } from 'lucide-react'
import { useContent } from '../i18n.jsx'
import { SectionHead } from './shared.jsx'

export default function Services() {
  const { SERVICES, UI } = useContent()
  const t = UI.services
  return (
    <section className="section section-alt" id="layanan">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title}>
          {t.lead}
        </SectionHead>

        <div className="grid grid-3">
          {SERVICES.map(({ id, icon: Icon, title, plain, examples }) => (
            <article key={id} className="card service-card reveal">
              <div className="icon-box">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{plain}</p>
              <ul className="check-list">
                {examples.map((ex) => (
                  <li key={ex}>
                    <Check size={16} /> {ex}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
