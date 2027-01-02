import { defineConfig } from '@playwright/test'

const URL = 'http://localhost:4173'

/** Tests the finished build in a real browser: `npm run build` first. */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    baseURL: URL,
    locale: 'en-US',
    // For a computer that already has a Chromium
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: URL,
    reuseExistingServer: !process.env.CI,
  },
})
