import { Fragment } from 'react'
import './Footer.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import { HIDDEN_THEME_NAMES, HIDDEN_THEMES } from '../../themes/registry'

/** One line about how the page was made. The emojis are ways in to the hidden themes, see useThemeUnlock. */
export default function Footer() {
  const { t } = useTranslation()
  const { hidden } = useTheme()
  const last = HIDDEN_THEME_NAMES.length - 1

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          {t.footer.madeWith}{' '}
          {HIDDEN_THEME_NAMES.map((name, i) => (
            <Fragment key={name}>
              {i === last && `${t.footer.and} `}
              <span data-unlocks={name} role="img" aria-label={t.themes[name].emoji}>
                {HIDDEN_THEMES[name].emoji}
              </span>
              {i < last - 1 ? ', ' : ' '}
            </Fragment>
          ))}
          {t.footer.by} Emelie Litwin © {new Date().getFullYear()}
        </p>
      </div>
      {hidden?.FooterExtra && <hidden.FooterExtra />}
    </footer>
  )
}
