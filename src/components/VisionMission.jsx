import { Eye, Flag } from 'lucide-react'
import { useContent } from '../i18n.jsx'
import { SectionHead } from './shared.jsx'

export default function VisionMission() {
  const { MISSIONS, UI, VISION } = useContent()
  const t = UI.vision
  return (
    <section className="section" id="visi-misi">
      <div className="container">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />

        <div className="vm-grid">
          <div className="vision reveal">
            <span className="vm-label">
              <Eye size={18} /> {t.vision}
            </span>
            <blockquote>{VISION}</blockquote>
          </div>

          <div className="card mission reveal">
            <span className="vm-label">
              <Flag size={18} /> {t.mission}
            </span>
            <ol>
              {MISSIONS.map((m, i) => (
                <li key={m}>
                  <span className="mission-num">{String(i + 1).padStart(2, '0')}</span>
                  <p>{m}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
