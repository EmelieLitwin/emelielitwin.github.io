import { expect, test } from '@playwright/test'
import { DESKTOP, visit } from './page'

test.use({ viewport: DESKTOP })

test('the headings make a table of contents without gaps', async ({ page }) => {
  await visit(page)
  const levels = await page
    .getByRole('heading')
    .evaluateAll((headings) => headings.map(({ tagName }) => Number(tagName[1])))
  expect(levels.filter((level) => level === 1)).toHaveLength(1)
  levels.forEach((level, i) => expect(level - (levels[i - 1] ?? 0)).toBeLessThanOrEqual(1))
})

test('a change of theme or language is read out', async ({ page }) => {
  await visit(page)
  const status = page.getByRole('status')
  await expect(status).toBeEmpty()

  await page.getByRole('banner').getByRole('button', { name: 'light' }).click()
  await expect(status).toHaveText('Light mode on.')

  await page.locator('.nav-right').getByRole('button', { name: 'svenska' }).click()
  await expect(status).toHaveText('Sidan är nu på svenska.')
  await expect(page.locator('html')).toHaveAttribute('lang', 'sv')
})

test('the menu tells where on the page you are', async ({ page }) => {
  await visit(page)
  await page.locator('#skills').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }))
  const current = page.locator('.nav-links-desktop [aria-current]')
  await expect(current).toHaveCount(1)
  await expect(current).toHaveText('Skills')
})

test('years are read as "to" instead of "minus"', async ({ page }) => {
  await visit(page)
  await expect(page.locator('#work')).toMatchAriaSnapshot(`- text: /\\d{4} to \\d{4}/`)
})
