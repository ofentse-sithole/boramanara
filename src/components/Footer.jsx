import Icon from './Icons'
import { contactDetails, navLinks } from '../data/siteData'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a className="brand footer-brand-link" href="#top" aria-label="Boramanara home">
            <svg viewBox="0 0 40 40" className="brand-mark" aria-hidden="true">
              <rect x="2" y="2" width="36" height="36" rx="11" />
              <path d="M12 29V11h8.2a6.1 6.1 0 0 1 0 12.2H12" />
              <path d="M12 23.2h8.2" />
            </svg>
            <span className="brand-word">boramanara</span>
          </a>
          <p>
            Mining, construction and rehabilitation delivered with discipline, accountability and
            respect for the land.
          </p>
          <a className="footer-email" href={`mailto:${contactDetails.email}`}>
            <Icon name="mail" size={16} />
            {contactDetails.email}
          </a>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <ul>
            <li>
              <a href="#services">Open-cast mining</a>
            </li>
            <li>
              <a href="#services">Loading &amp; hauling</a>
            </li>
            <li>
              <a href="#services">Ore transportation</a>
            </li>
            <li>
              <a href="#services">Plant hire</a>
            </li>
            <li>
              <a href="#services">Conveyor maintenance</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li>{contactDetails.headOffice[0]}</li>
            <li>{contactDetails.headOffice[1]}</li>
            <li>
              <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
            </li>
            <li>
              <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {currentYear} Boramanara. Built for the long haul.</p>
        <p className="footer-credit">
          Developed by{' '}
          <a
            href="https://www.erencedevelopers.co.za"
            target="_blank"
            rel="noreferrer"
          >
            Erence Developers
          </a>
        </p>
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top
          <span aria-hidden="true">
            <Icon name="arrowUpRight" size={16} />
          </span>
        </button>
      </div>
    </footer>
  )
}
