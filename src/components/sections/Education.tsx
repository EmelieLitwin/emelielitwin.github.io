import './Education.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import ThemeShape from '../ui/ThemeShape'
import HudLines from '../ui/HudLines'

export default function Education() {
  const { t } = useTranslation()
  const { hidden } = useTheme()
  // Most hidden themes have pictures here instead, in their styles
  const hasShapes = !hidden || Boolean(hidden.shape)

  return (
    <section className="education" id="education" aria-labelledby="education-title">
      <HudLines section="education" />
      <div className="container">
        <h2 className="section-title" id="education-title">
          {t.education.title}
        </h2>

        <ul className="education-grid" role="list">
          {t.education.degrees.map((edu, index) => (
            <li key={edu.degree} className="education-card">
              {hasShapes && (
                <div className="edu-icon" aria-hidden="true">
                  <svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <ThemeShape index={index} size={48}>
                      {index === 0 && <rect x="12" y="12" width="24" height="24" fill="currentColor" />}
                      {index === 1 && <polygon points="24,12 36,36 12,36" fill="currentColor" />}
                      {index === 2 && <circle cx="24" cy="24" r="12" fill="currentColor" />}
                    </ThemeShape>
                  </svg>
                </div>
              )}
              <h3>{edu.degree}</h3>
              <p className="edu-school">{edu.school}</p>
              <p className="edu-period">{edu.period}</p>
              <p className="edu-description">{edu.description}</p>
            </li>
          ))}
        </ul>

        <div className="courses-section">
          <h3 className="courses-title">
            {hasShapes && (
              <span className="courses-mark" aria-hidden="true">
                ◆{' '}
              </span>
            )}
            {t.education.additionalCourses}
          </h3>
          <ul className="courses-list" role="list">
            {t.education.courses.map((course) => (
              <li key={course} className="course-item">
                <span className="course-bullet" aria-hidden="true">
                  ▸
                </span>
                {course}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
