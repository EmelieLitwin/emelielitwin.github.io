import { readdirSync } from 'node:fs'
import type { Page } from '@playwright/test'

export const DESKTOP = { width: 1440, height: 900 }
export const PHONE = { width: 390, height: 844 }

export const HIDDEN_THEMES = readdirSync('src/themes/hidden', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

interface Visit {
  theme?: string
  language?: 'en' | 'sv'
}

/** Opens the page with a choice already made, and waits for the sections that load later. */
export async function visit(page: Page, { theme = 'dark', language = 'en' }: Visit = {}) {
  await page.addInitScript(
    ([theme, language]) => {
      localStorage.setItem('theme', theme)
      localStorage.setItem('language', language)
    },
    [theme, language],
  )
  await page.goto('/')
  await page.locator('#contact').waitFor()
  await page.locator(`html[data-theme='${theme}']`).waitFor()
}

/** The visible text and name of what has focus. */
export const focused = (page: Page) =>
  page.evaluate(() => {
    const element = document.activeElement
    return element?.getAttribute('aria-label') ?? element?.textContent?.trim() ?? ''
  })
