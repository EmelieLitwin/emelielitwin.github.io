import { lazy, Suspense, useState } from 'react'
import './Footer.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'

const ThemePicker = lazy(() => import('../ui/ThemePicker'))

/** One line about how the page was made. The sparkles open the theme picker. */
export default function Footer() {
  const { t } = useTranslation()
  const { hidden } = useTheme()
  const [picking, setPicking] = useState(false)

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          {t.footer.madeWith}{' '}
          <span role="img" aria-label={t.footer.coffee}>
            ☕
          </span>{' '}
          {t.footer.and}{' '}
          <button
            type="button"
            className="footer-sparkles"
            aria-haspopup="dialog"
            aria-label={t.themePicker.title}
            title={t.themePicker.title}
            onClick={() => setPicking(true)}
          >
            ✨
          </button>{' '}
          {t.footer.by} Emelie Litwin © {new Date().getFullYear()}
        </p>
      </div>
      {hidden?.FooterExtra && <hidden.FooterExtra />}
      {picking && (
        <Suspense fallback={null}>
          <ThemePicker onClose={() => setPicking(false)} />
        </Suspense>
      )}
    </footer>
  )
}
