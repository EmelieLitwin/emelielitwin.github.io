import FooterTea from '../boba/FooterTea'
import './Footer.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'

/** One line about how the page was made. The emojis are ways in to the hidden themes, see useSecretTheme. */
export default function Footer() {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          {t.footer.madeWith}{' '}
          <span className="footer-coffee" role="img" aria-label={t.footer.coffee}>
            ☕
          </span>
          {', '}
          <span className="footer-boba" role="img" aria-label={t.footer.boba}>
            🧋
          </span>
          {', '}
          <span className="footer-trek" role="img" aria-label={t.footer.trek}>
            🖖
          </span>{' '}
          {t.footer.and}{' '}
          <span className="footer-sparkles" role="img" aria-label={t.footer.sparkles}>
            ✨
          </span>{' '}
          {t.footer.by} Emelie Litwin © {currentYear}
        </p>
      </div>
      {theme === 'boba' && <FooterTea />}
    </footer>
  )
}
