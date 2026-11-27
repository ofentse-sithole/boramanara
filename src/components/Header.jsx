import { useEffect, useState } from 'react'
import Icon from './Icons'
import { navLinks } from '../data/siteData'

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="brand-mark" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="11" />
      <path d="M12 29V11h8.2a6.1 6.1 0 0 1 0 12.2H12" />
      <path d="M12 23.2h8.2" />
    </svg>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollTop > 24)
      setProgress(scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = menuOpen ? 'hidden' : previousOverflow

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Boramanara home">
            <BrandMark />
            <span className="brand-word">boramanara</span>
            <span className="brand-dot" aria-hidden="true" />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="header-cta" href="#contact">
            Start a project
            <Icon name="arrowUpRight" size={16} />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <p className="mobile-nav-label">Navigate</p>
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              style={{ '--delay': `${80 + index * 55}ms` }}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-nav-number">0{index + 1}</span>
              {link.label}
              <Icon name="arrowUpRight" size={20} />
            </a>
          ))}
          <a
            className="mobile-nav-contact"
            href="mailto:office@boramanara.co.za"
            tabIndex={menuOpen ? 0 : -1}
          >
            office@boramanara.co.za
          </a>
        </nav>
      </div>
    </>
  )
}
