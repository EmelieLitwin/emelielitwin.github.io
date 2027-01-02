import { useTranslation } from '../../hooks/useTranslation'
import './Skills.css'
import HudLines from '../../themes/light/HudLines'

export default function Skills() {
  const { t } = useTranslation()

  const skillCategories = [
    {
      title: t.skills.categories.design,
      color: 'cyan',
      skills: t.skills.designSkills,
    },
    {
      title: t.skills.categories.code,
      color: 'blue',
      skills: t.skills.codeSkills,
    },
    {
      title: t.skills.categories.process,
      color: 'magenta',
      skills: t.skills.processSkills,
    },
  ]

  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <HudLines section="skills" />
      <div className="container">
        <h2 className="section-title" id="skills-title">
          {t.skills.title}
        </h2>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-category">
              <div className="card-shine"></div>
              <h3 className={`category-title ${category.color}`}>{category.title}</h3>
              <ul className="skills-tags" role="list">
                {category.skills.map((skill) => (
                  <li key={skill} className={`skill-tag ${category.color}`}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
