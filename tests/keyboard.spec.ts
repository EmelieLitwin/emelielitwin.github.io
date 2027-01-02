import { expect, test } from '@playwright/test'
import { DESKTOP, focused, PHONE, visit } from './page'

test.use({ viewport: DESKTOP, contextOptions: { reducedMotion: 'reduce' } })

for (const theme of ['dark', 'light']) {
  test(`${theme}: Tab goes through the page, and what has focus can be seen`, async ({ page }) => {
    await visit(page, { theme })
    const seen = new Set<string>()

    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab')
      const stop = await page.evaluate(async () => {
        const element = document.activeElement
        if (!element || element === document.body) return null
        // The link that skips the menu slides in
        await Promise.allSettled(element.getAnimations().map(({ finished }) => finished))
        // A job shows the ring around its whole card
        const ringed = element.closest('.timeline-content') ?? element
        const { outlineStyle, outlineWidth } = getComputedStyle(ringed)
        const { top, bottom } = element.getBoundingClientRect()
        return {
          name: `${element.tagName} ${element.className} ${element.textContent}`,
          hasRing: outlineStyle !== 'none' && parseFloat(outlineWidth) >= 2,
          isOnScreen: bottom > 0 && top < innerHeight,
        }
      })
      if (!stop) break
      expect.soft(stop, stop.name).toMatchObject({ hasRing: true, isOnScreen: true })
      seen.add(stop.name)
    }

    const stops = await page.locator('a[href]:visible, button:visible').count()
    expect(seen.size).toBeGreaterThanOrEqual(stops - 1)
  })
}

test('the first stop skips the menu', async ({ page }) => {
  await visit(page)
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})

test('the window about a job keeps focus, and gives it back', async ({ page }) => {
  await visit(page)
  const job = page.locator('.timeline-open').first()
  await job.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()

  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab')
    const isOutside = await page.evaluate(
      () => document.activeElement !== document.body && !document.activeElement?.closest('dialog'),
    )
    expect(isOutside).toBe(false)
  }

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(job).toBeFocused()
})

test('the menu on a phone opens and closes', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await visit(page)
  const button = page.locator('.hamburger')
  await button.focus()
  await page.keyboard.press('Enter')
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  expect(await focused(page)).toBe('Open menu')
})

test('the labels on the unicorn explain themselves, and Escape hides that', async ({ page }) => {
  await visit(page)
  const label = page.locator('.hud-callout-accessibility')
  await label.getByRole('button').focus()
  await expect(label.locator('p')).toHaveCSS('opacity', '1')
  await page.keyboard.press('Escape')
  await expect(label.locator('p')).toHaveCSS('opacity', '0')
})
