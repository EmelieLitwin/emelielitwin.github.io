import './About.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import profileImage from '../../assets/profile-cyberpunk.webp'
import profileImageLight from '../../assets/profile-cyberpunk-light.webp'

/** Cut out, so that they can step out of their frames in dark.css and light-frames.css. 800 wide. */
const DARK = { src: profileImage, height: 830 }
const LIGHT = { src: profileImageLight, height: 705 }

export default function About() {
  const { t } = useTranslation()
  const { theme, hidden } = useTheme()
  const portrait = hidden ? { src: hidden.portrait, height: 800 } : theme === 'light' ? LIGHT : DARK

  return (
    <section className="about" id="about-me" aria-labelledby="about-title">
      {hidden?.AboutExtra && <hidden.AboutExtra />}
      <div className="about-container">
        <h2 className="about-heading" id="about-title">
          {t.about.title}
        </h2>

        <div className="about-content">
          <div className="about-image-wrapper">
            <div className="about-image-glow"></div>
            <img
              src={portrait.src}
              alt={t.about.imageAlt}
              width={800}
              height={portrait.height}
              loading="lazy"
              className="about-image"
            />
          </div>

          <div className="about-text">
            <p className="about-intro about-intro-full">{t.about.introFull}</p>

            <p className="about-intro about-intro-mobile">{t.about.introMobile}</p>

            <p className="about-paragraph-full">{t.about.paragraph1Full}</p>

            <p className="about-paragraph-mobile">{t.about.paragraph1Mobile}</p>

            <p className="about-paragraph-full">{t.about.paragraph2Full}</p>

            <p className="about-paragraph-mobile">{t.about.paragraph2Mobile}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
