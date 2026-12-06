import { ArrowRight, CalendarDays, Check, FlaskConical, KeyRound, ShieldCheck, Stethoscope, Wallet } from 'lucide-react'
import { FREE_STARTERS, GUARANTEES, OFFERS, PACKAGES, WORK_SCHEDULE } from '../data/content.js'
import { SectionHead } from './shared.jsx'

const STARTER_ICONS = { prototipe: FlaskConical, 'cek-ringan': Stethoscope }
const GUARANTEE_ICONS = { wallet: Wallet, key: KeyRound, shield: ShieldCheck }

// Kirim pilihan ke formulir kontak agar pengunjung tidak mengisi ulang
function pickNeed(need) {
  window.dispatchEvent(new CustomEvent('dsb:need', { detail: need }))
}

export default function Offers() {
  return (
    <section className="section" id="paket">
      <div className="container">
        <SectionHead eyebrow={OFFERS.eyebrow} title={OFFERS.title}>
          {OFFERS.lead}
        </SectionHead>

        {/* 1. Langkah pertama tanpa biaya */}
        <div className="grid grid-2 offer-starters">
          {FREE_STARTERS.map((s) => {
            const Icon = STARTER_ICONS[s.id] || FlaskConical
            return (
              <article key={s.id} className="card offer-card reveal">
                <div className="offer-top">
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <span className="free-tag">Gratis</span>
                </div>
                {s.badge && <span className="offer-badge">{s.badge}</span>}
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="check-list">
                  {s.points.map((p) => (
                    <li key={p}>
                      <Check size={16} /> {p}
                    </li>
                  ))}
                </ul>
                <a href="#kontak" className="btn btn-primary btn-sm" onClick={() => pickNeed(s.need)}>
                  {s.cta} <ArrowRight size={16} />
                </a>
              </article>
            )
          })}
        </div>

        {/* 2. Paket dengan lingkup & durasi yang jelas */}
        <h3 className="offer-subhead reveal">Kalau sudah cocok, ini gambaran paketnya</h3>
        <div className="grid grid-3 packages">
          {PACKAGES.map((p) => (
            <article key={p.id} className={`card package reveal ${p.featured ? 'is-featured' : ''}`}>
              {p.featured && <span className="package-flag">Direkomendasikan</span>}
              <h4>{p.name}</h4>
              <p className="package-for">{p.for}</p>
              <p className="package-price">
                {p.price ? (
                  <>
                    <small>mulai dari</small> {p.price}
                  </>
                ) : (
                  <span className="package-price-empty">Estimasi tertulis sebelum mulai</span>
                )}
              </p>
              <p className="package-duration">{p.duration}</p>
              <ul className="check-list">
                {p.points.map((pt) => (
                  <li key={pt}>
                    <Check size={16} /> {pt}
                  </li>
                ))}
              </ul>
              <a
                href="#kontak"
                className={`btn btn-sm btn-block ${p.featured ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => pickNeed(p.need)}
              >
                Minta usulan tertulis
              </a>
            </article>
          ))}
        </div>

        {/* 3. Pembalik risiko */}
        <ul className="guarantees reveal">
          {GUARANTEES.map((g) => {
            const Icon = GUARANTEE_ICONS[g.icon] || ShieldCheck
            return (
              <li key={g.title}>
                <Icon size={22} />
                <span>
                  <strong>{g.title}</strong>
                  <small>{g.desc}</small>
                </span>
              </li>
            )
          })}
        </ul>

        {/* 4. Catatan waktu pengerjaan */}
        <div className="worktime reveal">
          <div className="worktime-icon">
            <CalendarDays size={28} />
          </div>
          <div className="worktime-body">
            <h3>{WORK_SCHEDULE.title}</h3>
            <p>{WORK_SCHEDULE.desc}</p>
          </div>
          <ul className="worktime-days" aria-label="Hari pengerjaan">
            {WORK_SCHEDULE.days.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>

        <p className="offer-honesty reveal">{OFFERS.honesty}</p>
      </div>
    </section>
  )
}
