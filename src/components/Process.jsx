import { useContent } from '../i18n.jsx'
import { SectionHead } from './shared.jsx'

export default function Process() {
  const { PROCESS, UI } = useContent()
  const t = UI.process
  return (
    <section className="section section-alt" id="cara-kerja">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title}>
          {t.lead}
        </SectionHead>

        <ol className="process">
          {PROCESS.map(({ icon: Icon, title, desc }, i) => (
            <li key={i} className="process-step reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="process-num">{i + 1}</span>
              <Icon size={26} className="process-icon" />
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
