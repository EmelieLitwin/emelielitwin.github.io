import { expect, test, type Page } from '@playwright/test'
import { DESKTOP, HIDDEN_THEMES, visit } from './page'

test.use({ viewport: DESKTOP })

/** Animations that go on for more than five seconds, which WCAG 2.2.2 wants a way to stop. */
const countLongAnimations = (page: Page) =>
  page.evaluate(
    () =>
      document
        .getAnimations()
        .filter((animation) => animation.playState === 'running')
        .filter((animation) => Number(animation.effect?.getComputedTiming().activeDuration) > 5000).length,
  )

async function isStill(page: Page) {
  const before = await page.screenshot()
  await page.waitForTimeout(1200)
  return before.equals(await page.screenshot())
}

for (const theme of ['dark', 'light', ...HIDDEN_THEMES]) {
  test(`${theme}: the choice of less motion stops everything, also after a reload`, async ({ page }) => {
    await visit(page, { theme })
    await page.locator('.footer-sparkles').click()
    await page.getByRole('checkbox', { name: 'Less motion' }).check()
    await page.keyboard.press('Escape')
    await expect.poll(() => countLongAnimations(page)).toBe(0)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))

    for (const reload of [false, true]) {
      if (reload) await page.reload()
      await expect.poll(() => countLongAnimations(page)).toBe(0)
      // Also what is drawn by code: two pictures with time between them are the same.
      // What was already on its way, such as a bat, may fly off first.
      await expect.poll(() => isStill(page), { timeout: 10_000 }).toBe(true)
    }
  })
}

test('the device decides when it asks for less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await visit(page)
  await page.locator('.footer-sparkles').click()
  const choice = page.getByRole('checkbox', { name: 'Less motion' })
  await expect(choice).toBeChecked()
  await expect(choice).toBeDisabled()
})
