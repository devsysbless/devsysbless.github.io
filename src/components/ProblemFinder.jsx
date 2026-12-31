import { useState } from 'react'
import { ArrowRight, Lightbulb, MousePointerClick } from 'lucide-react'
import { useContent } from '../i18n.jsx'
import { SectionHead } from './shared.jsx'

export default function ProblemFinder() {
  const { PROBLEMS, SERVICES, UI } = useContent()
  const t = UI.finder
  const [activeId, setActiveId] = useState(null)
  const active = PROBLEMS.find((p) => p.id === activeId)
  const service = active && SERVICES.find((s) => s.id === active.service)
  const ServiceIcon = service?.icon

  return (
    <section className="section" id="masalah">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title}>
          {t.lead}
        </SectionHead>

        <div className="finder reveal">
          <div className="finder-list" role="list">
            {PROBLEMS.map((p) => (
              <button
                key={p.id}
                role="listitem"
                className={`finder-item ${p.id === activeId ? 'is-active' : ''}`}
                onClick={() => setActiveId(p.id)}
                aria-pressed={p.id === activeId}
              >
                <span className="finder-check" aria-hidden="true" />
                {p.text}
              </button>
            ))}
          </div>

          <div className="finder-answer" aria-live="polite">
            {active ? (
              <div key={active.id} className="finder-answer-inner">
                <span className="tag">
                  <ServiceIcon size={16} /> {service.title}
                </span>
                <h3>{t.solution}</h3>
                <p>{active.answer}</p>
                <div className="first-step">
                  <Lightbulb size={18} />
                  <div>
                    <strong>{t.firstStep}</strong>
                    <p>{active.firstStep}</p>
                  </div>
                </div>
                <a href="#kontak" className="btn btn-primary">
                  {t.cta} <ArrowRight size={18} />
                </a>
              </div>
            ) : (
              <div className="finder-empty">
                <MousePointerClick size={36} />
                <p>{t.empty}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
