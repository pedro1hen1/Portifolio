import assert from 'node:assert/strict'
import fs from 'node:fs'
import { gzipSync } from 'node:zlib'
import { chromium } from 'playwright'

const browser = await chromium.launch()
const samples = []
const output = process.argv[2] || 'docs/performance-sprint06'
assert.ok(['docs/performance-sprint06', 'docs/performance-sprint06-1'].includes(output))
try {
  for (let run = 1; run <= 3; run++) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: 'dark' })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const cdp = await context.newCDPSession(page)
    await cdp.send('Performance.enable')
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const initialResources = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => ({ path: new URL(entry.name).pathname, bytes: entry.transferSize })))
    const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(metric => [metric.name, metric.value]))
    const measure = async (name, action) => {
      const before = await metrics()
      await action()
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      const after = await metrics()
      const sample = { run, name, scriptMs: (after.ScriptDuration - before.ScriptDuration) * 1000, taskMs: (after.TaskDuration - before.TaskDuration) * 1000 }
      assert.ok(sample.scriptMs >= 0 && sample.taskMs >= 0)
      samples.push(sample)
    }
    await measure('language-pt-to-en', async () => {
      await page.getByRole('button', { name: 'English' }).click()
      assert.equal(await page.locator('html').getAttribute('lang'), 'en-US')
    })
    await measure('theme-dark-to-light', async () => {
      await page.getByLabel('Theme', { exact: true }).selectOption('light')
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light')
    })
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    await page.locator('.carousel-controls button').last().waitFor({ state: 'visible' })
    await page.waitForFunction(() => !document.querySelector('.carousel-controls button:last-child').disabled)
    await measure('carousel-first-to-second', async () => {
      await page.getByRole('button', { name: 'Next project' }).click()
      await page.waitForFunction(() => document.querySelector('.carousel-controls [role="status"]').textContent === '02 / 03')
    })
    assert.deepEqual(errors, [])
    assert.ok(initialResources.some(resource => resource.path === '/preferences.js'))
    samples.push({ run, name: 'initial-network', resources: initialResources })
    await context.close()
  }
} finally { await browser.close() }

const resources = ['pt-BR', 'en-US'].map(locale => {
  const data = fs.readFileSync(`src/locales/${locale}.json`)
  return { locale, sourceBytes: data.length, sourceGzipBytes: gzipSync(data).length }
})
fs.writeFileSync(`${output}/feature-costs.json`, JSON.stringify({ measuredAt: new Date().toISOString(), conditions: 'Chromium, native CPU/network, 3 fresh contexts. Script/task costs include automation overhead and rendering; not INP. JSON source gzip is not an isolated production bundle contribution.', samples, resources }, null, 2))
console.log(JSON.stringify(samples.filter(sample => sample.scriptMs !== undefined)))
