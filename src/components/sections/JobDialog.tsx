import { useEffect, useRef, useState } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import type { Job } from './jobs'

interface JobDialogProps {
  job: Job
  image?: string
  onClose: () => void
}

/** Everything about one job. A click outside, Escape or the cross closes it. */
export default function JobDialog({ job, image, onClose }: JobDialogProps) {
  const { t } = useTranslation()
  const [opener] = useState(() => document.activeElement)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    // showModal keeps focus inside the dialog and makes the page behind it inert
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [opener])

  return (
    <dialog
      ref={dialogRef}
      className="modal-overlay"
      onClick={onClose}
      onClose={onClose}
      aria-labelledby="modal-title"
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t.work.closeDialog}
        ></button>

        <div className="modal-header">
          <h2 id="modal-title">{job.role}</h2>
          <p className="modal-company">{job.company}</p>
          <span className="modal-period">{job.period}</span>
        </div>

        <div className="modal-body" tabIndex={0} role="group" aria-labelledby="modal-title">
          {image && (
            <section className="modal-section modal-images">
              <div className="modal-image-grid">
                <figure className="modal-image-item">
                  <img src={image} alt={job.imageAlt} loading="lazy" />
                  <figcaption>{job.imageCaption}</figcaption>
                </figure>
              </div>
            </section>
          )}

          <section className="modal-section">
            <h3>{t.work.myRole}</h3>
            <p>{job.myRole}</p>
          </section>

          <section className="modal-section">
            <h3>{t.work.achievements}</h3>
            <ul>
              {job.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </section>

          <section className="modal-section">
            <h3>{t.work.process}</h3>
            <ul>
              {job.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </section>

          <section className="modal-section">
            <h3>{t.work.tools}</h3>
            <ul className="modal-tools" role="list">
              {job.tools.map((tool) => (
                <li key={tool} className="tool-tag">
                  {tool}
                </li>
              ))}
            </ul>
          </section>

          {job.links && (
            <section className="modal-section">
              <h3>{t.work.links}</h3>
              <div className="modal-links">
                {job.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {link.label}
                    <span className="visually-hidden">{t.a11y.newTab}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 8.66667V12.6667C12 13.0203 11.8595 13.3594 11.6095 13.6095C11.3594 13.8595 11.0203 14 10.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V5.33333C2 4.97971 2.14048 4.64057 2.39052 4.39052C2.64057 4.14048 2.97971 4 3.33333 4H7.33333M10 2H14M14 2V6M14 2L6.66667 9.33333"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </dialog>
  )
}
