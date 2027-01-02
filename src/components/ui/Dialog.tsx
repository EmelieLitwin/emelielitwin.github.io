import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import './Dialog.css'

interface DialogProps {
  /** The id of the heading inside it. */
  labelledBy: string
  className?: string
  onClose: () => void
  children: ReactNode
}

/** A window on top of the page. A click outside, Escape or the cross closes it. */
export default function Dialog({ labelledBy, className = '', onClose, children }: DialogProps) {
  const { t } = useTranslation()
  const [opener] = useState(() => document.activeElement)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    // showModal keeps focus inside the dialog and makes the page behind it inert
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [opener])

  return (
    // A click beside the window is an extra way out. The keyboard has Escape and the cross.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onClose={onClose}
      aria-labelledby={labelledBy}
    >
      <div className={`modal-content ${className}`}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t.a11y.closeDialog}
        ></button>
        {children}
      </div>
    </dialog>
  )
}
