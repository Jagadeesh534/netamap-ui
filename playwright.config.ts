import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 45000,
  expect: { timeout: 10000 },
  use: { baseURL: 'http://localhost:5173', viewport: { width: 1366, height: 850 } },
  webServer: {
    command: 'npm run dev -- --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
})
