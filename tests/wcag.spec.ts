import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { DESKTOP, HIDDEN_THEMES, PHONE, visit } from './page'

const RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
/** What is wrong and where, short enough to read in a log. */
async function findProblems(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(RULES).analyze()
  return violations.flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id}: ${target.join(' ')}`))
}

// Things that fade in are see-through for a moment, which axe takes for poor contrast
test.use({ contextOptions: { reducedMotion: 'reduce' } })

for (const theme of ['dark', 'light']) {
  for (const language of ['en', 'sv'] as const) {
    for (const [device, viewport] of Object.entries({ DESKTOP, PHONE })) {
      test(`${theme}, ${language}, ${device.toLowerCase()} follows WCAG 2.2 AA`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await visit(page, { theme, language })
        expect(await findProblems(page)).toEqual([])
      })
    }
  }

  test(`${theme}: the menu on a phone and the windows follow WCAG 2.2 AA`, async ({ page }) => {
    await page.setViewportSize(PHONE)
    await visit(page, { theme })
    await page.getByRole('button', { name: 'Open menu' }).click()
    expect(await findProblems(page)).toEqual([])
    await page.keyboard.press('Escape')

    await page.locator('.timeline-open').first().click()
    await expect(page.getByRole('dialog')).toBeVisible()
    expect(await findProblems(page)).toEqual([])
    await page.keyboard.press('Escape')

    await page.locator('.footer-sparkles').click()
    await expect(page.getByRole('dialog')).toBeVisible()
    expect(await findProblems(page)).toEqual([])
  })

  test(`${theme}: fits a window of 320 px, which is the same as 400 % zoom`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await visit(page, { theme })
    const tooWide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(tooWide).toBeLessThanOrEqual(0)
  })
}

for (const theme of HIDDEN_THEMES) {
  test(`hidden theme ${theme} follows WCAG 2.2 AA`, async ({ page }) => {
    await page.setViewportSize(PHONE)
    await visit(page, { theme })
    expect(await findProblems(page)).toEqual([])
  })
}

for (const theme of ['dark', 'light', ...HIDDEN_THEMES]) {
  test(`${theme}: screen readers skip every picture`, async ({ page }) => {
    await page.setViewportSize(DESKTOP)
    await visit(page, { theme })
    await expect(page.getByRole('img')).toHaveCount(0)
    await expect(page.locator('svg:not([aria-hidden=true] *, [aria-hidden=true])')).toHaveCount(0)
  })
}
