import { useEffect, useState } from 'react'

/** The sections of the page, in order. The ids are also what the links in the menu lead to. */
export const SECTION_IDS = ['hero', 'work', 'skills', 'education', 'about-me', 'contact'] as const

export type SectionId = (typeof SECTION_IDS)[number]

/** The section in the middle of the window, so that the menu can tell a screen reader where you are. */
export function useCurrentSection(): SectionId {
  const [current, setCurrent] = useState<SectionId>('hero')

  useEffect(() => {
    // A line across the middle: the section that it crosses is the current one
    const middle = new IntersectionObserver(
      (entries) => {
        const crossed = entries.find((entry) => entry.isIntersecting)
        if (crossed) setCurrent(crossed.target.id as SectionId)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    // All but the first section load later
    const observeSections = () => {
      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id)
        if (section) middle.observe(section)
      })
    }
    const resize = new ResizeObserver(observeSections)
    resize.observe(document.body)

    return () => {
      resize.disconnect()
      middle.disconnect()
    }
  }, [])

  return current
}
