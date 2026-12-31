import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useContent } from '../i18n.jsx'
import { SectionHead } from './shared.jsx'

export default function Faq() {
  const { FAQ, UI } = useContent()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section" id="faq">
      <div className="container container-narrow">
        <SectionHead eyebrow={UI.faq.eyebrow} title={UI.faq.title} />

        <div className="faq reveal">
          {FAQ.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={i} className={`faq-item ${open ? 'is-open' : ''}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  aria-controls={`faq-a-${i}`}
                >
                  {item.q}
                  <ChevronDown size={20} />
                </button>
                <div className="faq-a" id={`faq-a-${i}`} role="region">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
