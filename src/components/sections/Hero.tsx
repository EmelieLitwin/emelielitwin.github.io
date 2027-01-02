import './Hero.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import Mascot from '../pictures/Mascot'
import NeonRain from '../../themes/dark/NeonRain'
import TypingAnimation from '../ui/TypingAnimation'
import WaveIcon from '../pictures/WaveIcon'
import HudCallouts from '../ui/HudCallouts'
import HudLines from '../../themes/light/HudLines'

/**
 * Set to true to type out "A developer", "A designer" and "A design technologist" on phones and tablets.
 * Otherwise the title stands still everywhere.
 */
const TYPE_TITLE_ON_MOBILE: boolean = false

export default function Hero() {
  const { t } = useTranslation()
  const { theme, hidden } = useTheme()

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <HudLines section="hero" />
      {theme === 'dark' && <NeonRain />}
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">
            <WaveIcon />
            {t.hero.greeting}
          </p>

          <h1 className="hero-title" id="hero-title">
            {TYPE_TITLE_ON_MOBILE ? (
              <>
                <span className="hero-title-desktop">{t.hero.title}</span>
                <span className="hero-title-mobile">
                  <TypingAnimation
                    prefix={t.hero.titlePrefix}
                    words={t.hero.animatedTitles}
                    typingSpeed={150}
                    deletingSpeed={75}
                    delayBetweenWords={3000}
                  />
                </span>
              </>
            ) : (
              t.hero.title
            )}
          </h1>

          <p className="hero-subtitle">{t.hero.subtitle}</p>

          <p className="hero-description">
            {t.hero.description.before} <strong>{t.hero.description.role}</strong> {t.hero.description.after}
          </p>

          <div className="hero-cta">
            <a href="#work" className="btn-primary">
              {t.hero.cta.work}
            </a>
            <a href="#contact" className="btn-secondary">
              {t.hero.cta.contact}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-mascot" aria-hidden="true">
            <div className="unicorn-glow"></div>
            <Mascot size="hero" unicornClass="origami-svg" />
          </div>
          {!hidden && <HudCallouts />}
        </div>
      </div>
    </section>
  )
}
