import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems } from '../data/portfolio'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="wordmark"
          href="#top"
          title="Back to top"
          onClick={() => setMenuOpen(false)}
        >
          <span className="wordmark__name">Hana Mohamed</span>
          <span className="wordmark__slash" aria-hidden="true">
            /
          </span>
          <span className="wordmark__role">Personal portfolio</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
          <a
            className="site-nav__mail"
            href="mailto:hm4189734@gmail.com"
            aria-label="Email Hana Mohamed"
          >
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="mobile-nav__link"
            onClick={() => setMenuOpen(false)}
          >
            <span className="mobile-nav__number">{item.number}</span>
            {item.label}
          </a>
        ))}
        <a
          className="mobile-nav__mail"
          href="mailto:hm4189734@gmail.com"
          onClick={() => setMenuOpen(false)}
        >
          hm4189734@gmail.com
        </a>
      </nav>
    </header>
  )
}
