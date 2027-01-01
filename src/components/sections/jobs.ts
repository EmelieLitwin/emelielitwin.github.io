import arbetsformedlingenImage from '../../assets/arbetsformedlingen.webp'
import frisqImage from '../../assets/frisq.webp'
import scaniaImage from '../../assets/scania.webp'
import type { Translation } from '../../translations'

export type JobId = keyof Translation['work']['jobs']
export type JobIcon = 'diamond' | 'circle' | 'cross' | 'triangle'

/** The text for one job, see src/translations. */
export interface Job {
  role: string
  company: string
  period: string
  description: string
  myRole: string
  achievements: string[]
  process: string[]
  tools: string[]
  imageAlt?: string
  imageCaption?: string
  links?: { url: string; label: string }[]
}

/** The jobs in the order they are shown, newest first. */
export const JOBS: { id: JobId; icon: JobIcon; image?: string }[] = [
  { id: 'svea', icon: 'diamond' },
  { id: 'scania', icon: 'circle', image: scaniaImage },
  { id: 'arbetsformedlingen', icon: 'cross', image: arbetsformedlingenImage },
  { id: 'frisq', icon: 'triangle', image: frisqImage },
  { id: 'bluemedia', icon: 'diamond' },
  { id: 'knitwear', icon: 'circle' },
]
