import { useEffect, useState } from 'react'
import { Mail, Send, Copy, Check, CircleCheck, CircleAlert } from 'lucide-react'
import { SITE } from '../data/content.js'
import { useContent, useLang } from '../i18n.jsx'
import { apiEnabled, sendContact } from '../lib/api.js'
import { GithubIcon } from './shared.jsx'

const EMPTY_FORM = { name: '', email: '', phone: '', business: '', need: '', story: '', website: '' }

function mailtoLink(form, t, needLabel) {
  const subject = `[${t.subject}] ${needLabel} — ${form.name}`
  const body = [
    `${t.hello} ${SITE.name},`,
    '',
    `${t.name}: ${form.name}`,
    `${t.phone}: ${form.phone || '-'}`,
    `${t.business}: ${form.business || '-'}`,
    `${t.need}: ${needLabel}`,
    '',
    `${t.story}:`,
    form.story,
  ].join('\n')
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function Contact() {
  const { CONTACT_NEEDS, ERRORS, PRIVACY_NOTE, UI } = useContent()
  const { lang } = useLang()
  const t = UI.contact
  const emptyForm = { ...EMPTY_FORM, need: CONTACT_NEEDS[0].value }
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('') // kode error, lihat ERRORS di content.*.js
  const [copied, setCopied] = useState(false)

  // Pilihan dari section Paket & Promo mengisi kolom "Yang Anda butuhkan"
  useEffect(() => {
    const onPick = (e) => {
      if (CONTACT_NEEDS.some((n) => n.value === e.detail)) setForm((f) => ({ ...f, need: e.detail }))
    }
    window.addEventListener('dsb:need', onPick)
    return () => window.removeEventListener('dsb:need', onPick)
  }, [CONTACT_NEEDS])

  const mailto = mailtoLink(form, t.mail, CONTACT_NEEDS.find((n) => n.value === form.need).label)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Tanpa backend: susun email siap kirim lewat aplikasi email pengunjung
    if (!apiEnabled) {
      window.location.href = mailto
      return
    }
    setStatus('sending')
    setError('')
    try {
      await sendContact(form, lang)
      setStatus('success')
    } catch (err) {
      setError(err.code || 'offline')
      setStatus('error')
    }
  }

  const reset = () => {
    setForm(emptyForm)
    setStatus('idle')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard tidak tersedia; alamat tetap terlihat di layar
    }
  }

  return (
    <section className="section" id="kontak">
      <div className="container">
        <div className="contact reveal">
          <div className="contact-info">
            <span className="eyebrow eyebrow-light">{t.eyebrow}</span>
            <h2>{t.title}</h2>
            <p>{t.lead}</p>

            <div className="contact-links">
              <div className="contact-link">
                <Mail size={20} />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <button className="icon-btn icon-btn-light" onClick={copyEmail} aria-label={t.copyEmail}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <div className="contact-link">
                <GithubIcon size={20} />
                <a href={SITE.github} target="_blank" rel="noreferrer">
                  github.com/devsysbless
                </a>
              </div>
            </div>
          </div>

          {status === 'success' ? (
            <div className="contact-form form-success" role="status">
              <CircleCheck size={48} />
              <h3>{t.successTitle}</h3>
              <p>
                {t.successBefore(form.name)}
                <strong>{form.email}</strong>
                {t.successAfter}
              </p>
              <button type="button" className="btn btn-ghost" onClick={reset}>
                {t.sendAnother}
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                {t.name}
                <input required maxLength={100} value={form.name} onChange={update('name')} placeholder={t.namePlaceholder} />
              </label>
              <div className="form-row">
                <label>
                  {t.email}
                  <input
                    required
                    type="email"
                    maxLength={254}
                    value={form.email}
                    onChange={update('email')}
                    placeholder={t.emailPlaceholder}
                  />
                </label>
                <label>
                  {t.phone} <span className="optional">{t.optional}</span>
                  <input
                    type="tel"
                    maxLength={30}
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder={t.phonePlaceholder}
                  />
                </label>
              </div>
              <label>
                {t.business} <span className="optional">{t.optional}</span>
                <input
                  maxLength={150}
                  value={form.business}
                  onChange={update('business')}
                  placeholder={t.businessPlaceholder}
                />
              </label>
              <label>
                {t.need}
                <select value={form.need} onChange={update('need')}>
                  {CONTACT_NEEDS.map((n) => (
                    <option key={n.value} value={n.value}>
                      {n.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t.story}
                <textarea
                  required
                  rows={4}
                  maxLength={5000}
                  value={form.story}
                  onChange={update('story')}
                  placeholder={t.storyPlaceholder}
                />
              </label>

              {/* Honeypot anti-spam: tidak terlihat oleh manusia */}
              <div className="hp-field" aria-hidden="true">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
                </label>
              </div>

              {status === 'error' && (
                <div className="form-error" role="alert">
                  <CircleAlert size={18} />
                  <span>
                    {ERRORS[error]} {t.or} <a href={mailto}>{t.viaEmailApp}</a>.
                  </span>
                </div>
              )}

              <button type="submit" className="btn btn-accent btn-block" disabled={status === 'sending'}>
                {status === 'sending' ? t.sending : apiEnabled ? t.send : t.sendByEmail}
                <Send size={18} />
              </button>
              <p className="form-note">{apiEnabled ? t.noteApi : t.noteMailto}</p>
              {apiEnabled && <p className="form-note privacy-note">{PRIVACY_NOTE}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
