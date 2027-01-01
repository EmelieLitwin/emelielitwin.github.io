import './About.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import PeekingFlamingo from '../sunset/PeekingFlamingo'
import profileImageBoba from '../../assets/profile-boba.webp'
import profileImageTrek from '../../assets/profile-trek.webp'
import profileImage from '../../assets/profile-cyberpunk.webp'
import profileImageLight from '../../assets/profile-cyberpunk-light.webp'
import profileImageValentine from '../../assets/profile-valentine.webp'
import profileImageSunset from '../../assets/profile-sunset.webp'

const PROFILE_IMAGES = {
  dark: profileImage,
  light: profileImageLight,
  sunset: profileImageSunset,
  valentine: profileImageValentine,
  boba: profileImageBoba,
  trek: profileImageTrek,
}

export default function About() {
  const { t } = useTranslation()
  const { theme } = useTheme()

  return (
    <section className="about" id="about-me" aria-labelledby="about-title">
      {theme === 'sunset' && <PeekingFlamingo />}
      <div className="about-container">
        <h2 className="about-heading" id="about-title">
          {t.about.title}
        </h2>

        <div className="about-content">
          <div className="about-image-wrapper">
            <div className="about-image-glow"></div>
            <img
              src={PROFILE_IMAGES[theme]}
              alt={t.about.imageAlt}
              width={800}
              height={800}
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
