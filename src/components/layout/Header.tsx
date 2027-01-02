import './Header.css'
import ThemeToggle from '../ui/ThemeToggle'
import RandomThemeButton from '../ui/RandomThemeButton'
import LanguageToggle from '../ui/LanguageToggle'
import Mascot from '../pictures/Mascot'
import { useEffect, useRef, useState } from 'react'
import { useCurrentSection } from '../../hooks/useCurrentSection'
import { useScrolledDown } from '../../hooks/useScrolledDown'
import { useTranslation } from '../../hooks/useTranslation'

const LINKS = [
  ['#work', 'work'],
  ['#skills', 'skills'],
  ['#education', 'education'],
  ['#about-me', 'about'],
  ['#contact', 'contact'],
] as const

/** For screen readers: marks the link to the section that is on the screen. */
const isCurrent = (href: string, section: string) => (href === `#${section}` ? 'location' : undefined)

/** Navigation with the logo, the links and the language and theme buttons. A slide-in menu on phones. */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useTranslation()
  const currentSection = useCurrentSection()
  const scrolledDown = useScrolledDown(60)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (mobileMenuOpen) menuRef.current?.querySelector('a')?.focus()
  }, [mobileMenuOpen])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && mobileMenuOpen) {
      closeMobileMenu()
      hamburgerRef.current?.focus()
    }
  }

  // Close the menu when keyboard focus moves on to the page behind it
  const handleMenuBlur = (e: React.FocusEvent) => {
    if (e.relatedTarget && !e.currentTarget.closest('header')?.contains(e.relatedTarget)) {
      closeMobileMenu()
    }
  }

  return (
    // Only listens for Escape on its way up from the buttons and links inside
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <header
      className={`header ${scrolledDown && !mobileMenuOpen ? 'header-away' : ''}`}
      onKeyDown={handleKeyDown}
    >
      <a href="#main" className="skip-link">
        {t.a11y.skip}
      </a>
      <nav className="nav" aria-label={t.a11y.mainNav}>
        {/* Mobile hamburger button - replaces logo on mobile */}
        <button
          ref={hamburgerRef}
          type="button"
          className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Desktop logo - hidden on mobile */}
        <a
          href="#hero"
          className="logo logo-desktop"
          aria-label={`Emelie Litwin, ${t.nav.home}`}
          onClick={closeMobileMenu}
        >
          <Mascot size="logo" unicornClass="logo-svg" />
        </a>

        <div className="nav-right">
          <ul className="nav-links nav-links-desktop">
            {LINKS.map(([href, name]) => (
              <li key={href}>
                <a href={href} aria-current={isCurrent(href, currentSection)}>
                  {t.nav[name]}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile unicorn - only visible on mobile */}
          <a href="#hero" className="mobile-unicorn" aria-label={t.a11y.backToTop} onClick={closeMobileMenu}>
            <Mascot size="logo" unicornClass="mobile-unicorn-svg" />
          </a>

          <LanguageToggle />
          <RandomThemeButton />
          <ThemeToggle />
        </div>
      </nav>

      <nav
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}
        aria-label={t.a11y.mobileNav}
        onBlur={handleMenuBlur}
      >
        <ul className="mobile-menu-links">
          <li>
            <a href="#hero" aria-current={isCurrent('#hero', currentSection)} onClick={closeMobileMenu}>
              {t.nav.home}
            </a>
          </li>
          {LINKS.map(([href, name]) => (
            <li key={href}>
              <a href={href} aria-current={isCurrent(href, currentSection)} onClick={closeMobileMenu}>
                {t.nav[name]}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-footer">
          <LanguageToggle />
          <RandomThemeButton />
          <ThemeToggle />
        </div>
      </nav>

      {mobileMenuOpen && <div className="mobile-menu-overlay" onClick={closeMobileMenu} aria-hidden="true" />}
    </header>
  )
}
