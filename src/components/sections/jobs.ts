import arbetsformedlingenImage from '../../assets/arbetsformedlingen.webp'
import frisqImage from '../../assets/frisq.webp'
import scaniaImage from '../../assets/scania.webp'
import type { Translation } from '../../translations'
import type { FoldedIconName } from '../ui/foldedIcons'

export type JobId = keyof Translation['work']['jobs']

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
export const JOBS: { id: JobId; icon: FoldedIconName; image?: string }[] = [
  { id: 'svea', icon: 'component' },
  { id: 'scania', icon: 'truck', image: scaniaImage },
  { id: 'arbetsformedlingen', icon: 'briefcase', image: arbetsformedlingenImage },
  { id: 'frisq', icon: 'care', image: frisqImage },
  { id: 'bluemedia', icon: 'letterB' },
  { id: 'knitwear', icon: 'yarn' },
]
