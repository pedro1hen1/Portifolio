import assert from 'node:assert/strict'
import fs from 'node:fs'
import { chromium } from '@playwright/test'

const rows = []
const browser = await chromium.launch()
try {
  for (const [viewport, width, height] of [['desktop', 1440, 1000], ['mobile', 375, 900]]) {
    for (let run = 1; run <= 3; run++) {
      const order = run === 2 ? ['candidate', 'control'] : ['control', 'candidate']
      for (const variant of order) {
        const context = await browser.newContext({ viewport: { width, height }, colorScheme: 'dark', hasTouch: viewport === 'mobile' })
        const page = await context.newPage()
        const cdp = await context.newCDPSession(page)
        await cdp.send('Network.enable')
        await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
        await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 100000 })
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
        await cdp.send('Performance.enable')
        await page.addInitScript(() => {
          window.__load = { lcpMs: 0, cls: 0 }
          new PerformanceObserver(list => { const entry = list.getEntries().at(-1); window.__load.lcpMs = entry.startTime; window.__load.element = entry.element?.tagName }).observe({ type: 'largest-contentful-paint', buffered: true })
          new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__load.cls += entry.value }).observe({ type: 'layout-shift', buffered: true })
        })
        const response = await page.goto(`http://127.0.0.1:${variant === 'control' ? 5174 : 5173}/`, { waitUntil: 'networkidle' })
        assert.equal(response.status(), 200)
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(1000)
        const metrics = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(item => [item.name, item.value]))
        const load = await page.evaluate(() => window.__load)
        assert.ok(load.lcpMs > 0)
        rows.push({ variant, viewport, run, ...load, scriptMs: metrics.ScriptDuration * 1000 })
        await context.close()
      }
    }
  }
} finally { await browser.close() }
assert.equal(rows.length, 12)
const median = values => [...values].sort((a, b) => a - b)[1]
const summary = ['desktop', 'mobile'].flatMap(viewport => ['control', 'candidate'].map(variant => {
  const subset = rows.filter(row => row.viewport === viewport && row.variant === variant)
  return { viewport, variant, medianLcpMs: median(subset.map(row => row.lcpMs)), medianScriptMs: median(subset.map(row => row.scriptMs)), maxCls: Math.max(...subset.map(row => row.cls)) }
}))
fs.writeFileSync('docs/performance-sprint08/paired-load.json', JSON.stringify({ measuredAt: new Date().toISOString(), controlCommit: '19b1641d838eda263606114860d829b6b77ebf45', conditions: 'Sequential alternating builds, fresh contexts, Chromium Windows, 150ms RTT, 200000 bytes/s download, CPU 4x, cache disabled. Control port 5174 archived Sprint 07; candidate port 5173. Same browser and machine; 3 pairs per viewport. Not field data.', rows, summary }, null, 2))
console.log(JSON.stringify(summary))
