import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { goToSection } from '../lib/jump'

const links = [
  ['#terminal', 'Terminal'],
  ['#experience', 'Experience'],
  ['#work', 'Work'],
  ['#skills', 'Skills'],
  ['#arena', 'Arena'],
  ['#contact', 'Contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  function onNavClick(event, id) {
    goToSection(event, id)
    setMenuOpen(false)
  }

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <a className="nav-brand" href="#top" onClick={(event) => onNavClick(event, 'top')}>
        <span className="brand-mark">SK</span>
        <span className="brand-name">{profile.shortName}</span>
      </a>
      <button
        type="button"
        className="nav-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={(event) => onNavClick(event, href.slice(1))}>
            {label}
          </a>
        ))}
      </nav>
      <a className="nav-resume" href={profile.resume} download>
        Resume
      </a>
    </header>
  )
}
