import type { ComponentType } from 'react'

/**
 * What a hidden theme puts in place of the ordinary parts of the page. Everything here is decoration
 * and hidden from screen readers. Colors and layout are in the CSS file that each theme imports.
 */
export interface HiddenTheme {
  /** The drawing in the hero, instead of the unicorn. */
  Hero: ComponentType
  /** The logo, if it is not the unicorn. */
  Logo?: ComponentType
  /** The portrait in the about section, 800 x 800. */
  portrait: string
  /** The icon in the browser tab, as SVG. */
  icon: string
  /** Things around the page, such as a moving background. */
  Effects?: ComponentType
  /** The mark beside each job. */
  JobMark?: ComponentType<{ index: number }>
  /** A shape for the lists of jobs and degrees, as a path on 48 x 48. */
  shape?: (index: number) => string
  /** Something extra in the about section. */
  AboutExtra?: ComponentType
  /** Something extra in the footer. */
  FooterExtra?: ComponentType
  /** Turns the list of jobs around, from the first to the current one. */
  oldestJobFirst?: boolean
}
