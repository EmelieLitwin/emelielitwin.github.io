import { useState } from 'react'
import { useTheme, type Theme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import Ingredient from '../boba/Ingredient'
import ThemeShape from '../ui/ThemeShape'
import JobDialog from './JobDialog'
import { JOBS, type Job, type JobIcon, type JobId } from './jobs'
import './Projects.css'

const ICONS: Record<JobIcon, string> = {
  diamond: 'M10 4.35L15.65 10L10 15.65L4.35 10Z',
  circle: 'M4 10A6 6 0 1 0 16 10A6 6 0 1 0 4 10Z',
  cross: 'M4 4L16 16M16 4L4 16',
  triangle: 'M10 4L16 16H4Z',
}

/** The mark beside a job, which the hidden themes have their own versions of. */
function Marker({ theme, index, icon }: { theme: Theme; index: number; icon: JobIcon }) {
  if (theme === 'boba') return <Ingredient index={index} />
  if (theme === 'trek') return `0${index + 1}-${(index + 47) * 1701 + 20000}`
  return (
    <svg className="timeline-icon" viewBox="0 0 20 20">
      <ThemeShape index={index} size={20}>
        <path d={ICONS[icon]} className={`timeline-shape-${icon}`} />
      </ThemeShape>
    </svg>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const [openJob, setOpenJob] = useState<JobId | null>(null)
  const { theme } = useTheme()
  const jobs: Record<JobId, Job> = t.work.jobs
  // The hidden theme drives through life, from the first job to the current one
  const order = theme === 'sunset' ? [...JOBS].reverse() : JOBS

  return (
    <section className="projects" id="work" aria-labelledby="work-title">
      <div className="container">
        <h2 className="section-title" id="work-title">
          {t.work.title}
        </h2>
        <p className="section-intro">{t.work.intro}</p>

        <ol className="timeline" role="list">
          {order.map(({ id, icon }, index) => {
            const job = jobs[id]
            return (
              <li key={id} className="timeline-item">
                <div className="timeline-marker" aria-hidden="true">
                  <Marker theme={theme} index={index} icon={icon} />
                </div>
                {/* The button covers the whole card, but only holds the title. That way the heading
                    works as a heading in screen readers, and the button gets a short name. */}
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div>
                      <h3>
                        <button
                          type="button"
                          id={`job-${id}`}
                          className="timeline-open"
                          aria-haspopup="dialog"
                          aria-labelledby={`job-${id} job-${id}-company`}
                          onClick={() => setOpenJob(id)}
                        >
                          {job.role}
                        </button>
                      </h3>
                      <p className="timeline-company" id={`job-${id}-company`}>
                        {job.company}
                      </p>
                    </div>
                    <span className="timeline-period">{job.period}</span>
                  </div>
                  <p className="timeline-description">{job.description}</p>
                  <span className="view-more" aria-hidden="true">
                    {t.work.readMore} →
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      {openJob && (
        <JobDialog
          job={jobs[openJob]}
          image={JOBS.find(({ id }) => id === openJob)?.image}
          onClose={() => setOpenJob(null)}
        />
      )}
    </section>
  )
}
