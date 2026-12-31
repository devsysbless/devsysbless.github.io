import { SITE } from '../data/content.js'
import { useContent } from '../i18n.jsx'
import { Logo } from './shared.jsx'

export default function Footer() {
  const { NAV, UI } = useContent()
  const t = UI.footer
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand">
            <Logo size={28} />
            <span>{SITE.name}</span>
          </a>
          <p>{t.tagline}</p>
        </div>

        <nav className="footer-links" aria-label={t.label}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href="#kontak">{t.contact}</a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {SITE.name}. {t.madeWith}
        </span>
      </div>
    </footer>
  )
}
