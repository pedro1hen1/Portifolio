import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/motion-lab.spec.ts',
  outputDir: './test-results-lab',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4174', browserName: 'chromium', colorScheme: 'light', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run preview:lab -- --port 4174 --strictPort',
    url: 'http://127.0.0.1:4174',
    reuseExistingServer: false,
  },
})
