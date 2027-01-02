import { useState } from 'react'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from '../../hooks/useTranslation'
import Period from '../ui/Period'
import ListIcon from '../pictures/ListIcon'
import JobDialog from './JobDialog'
import { JOBS, type Job, type JobId } from './jobs'
import './Projects.css'
import HudLines from '../../themes/light/HudLines'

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
                    <ListIcon name={icon} index={index} className="timeline-icon" />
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
                    <span className="timeline-period">
                      <Period>{job.period}</Period>
                    </span>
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
