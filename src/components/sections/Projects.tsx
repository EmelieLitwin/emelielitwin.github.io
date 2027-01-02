import { useState } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import ThemeShape from '../ui/ThemeShape'
import JobDialog from './JobDialog'
import { JOBS, type Job, type JobIcon, type JobId } from './jobs'
import './Projects.css'
import HudLines from '../ui/HudLines'

const ICONS: Record<JobIcon, string> = {
  diamond: 'M10 4.35L15.65 10L10 15.65L4.35 10Z',
  circle: 'M4 10A6 6 0 1 0 16 10A6 6 0 1 0 4 10Z',
  cross: 'M4 4L16 16M16 4L4 16',
  triangle: 'M10 4L16 16H4Z',
}

export default function Projects() {
  const { t } = useTranslation()
  const [openJob, setOpenJob] = useState<JobId | null>(null)
  const { hidden } = useTheme()
  const jobs: Record<JobId, Job> = t.work.jobs
  const order = hidden?.oldestJobFirst ? [...JOBS].reverse() : JOBS

  return (
    <section className="projects" id="work" aria-labelledby="work-title">
      <HudLines section="work" />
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
                  {hidden?.JobMark ? (
                    <hidden.JobMark index={index} />
                  ) : (
                    <svg className="timeline-icon" viewBox="0 0 20 20">
                      <ThemeShape index={index} size={20}>
                        <path d={ICONS[icon]} className={`timeline-shape-${icon}`} />
                      </ThemeShape>
                    </svg>
                  )}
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
          color={(order.findIndex(({ id }) => id === openJob) % 3) + 1}
          onClose={() => setOpenJob(null)}
        />
      )}
    </section>
  )
}
