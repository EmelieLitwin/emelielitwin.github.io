import './Education.css'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import Period from '../ui/Period'
import ListIcon from '../pictures/ListIcon'
import HudLines from '../../themes/light/HudLines'

/** In the same order as the degrees in src/translations. */
const ICONS = ['code', 'pointer', 'apple'] as const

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
                  <ListIcon name={ICONS[index]} index={index} />
                </div>
              )}
              <h3>{edu.degree}</h3>
              <p className="edu-school">{edu.school}</p>
              <p className="edu-period">
                <Period>{edu.period}</Period>
              </p>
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
