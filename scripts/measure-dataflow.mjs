import assert from 'node:assert/strict'
import fs from 'node:fs'
import { gzipSync } from 'node:zlib'
import { execFileSync } from 'node:child_process'
import { chromium } from '@playwright/test'

const phase = process.argv[2]
assert.ok(['before', 'after'].includes(phase), 'Use: node scripts/measure-dataflow.mjs before|after')
const directory = process.argv[3] || 'docs/performance-sprint04'
assert.ok(['docs/performance-sprint04', 'docs/performance-sprint05', 'docs/performance-sprint06', 'docs/performance-sprint06-1', 'docs/performance-sprint07', 'docs/performance-sprint08'].includes(directory), 'Use a sprint performance directory')
fs.mkdirSync(directory, { recursive: true })
const browser = await chromium.launch()
const rows = []
const interactions = []
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]

try {
  for (const [viewport, width, height] of [['desktop', 1440, 1000], ['mobile', 375, 900]]) {
    for (let run = 1; run <= 3; run++) {
      const context = await browser.newContext({ colorScheme: 'dark', viewport: { width, height }, hasTouch: viewport === 'mobile' })
      const page = await context.newPage()
      const cdp = await context.newCDPSession(page)
      await cdp.send('Network.enable')
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 100000 })
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
      await cdp.send('Performance.enable')
      await page.addInitScript(() => {
        window.__loadMetrics = { lcpMs: 0, cls: 0 }
        new PerformanceObserver(list => {
          const entry = list.getEntries().at(-1)
          window.__loadMetrics.lcpMs = entry.startTime
          window.__loadMetrics.lcpElement = entry.element?.tagName
          window.__loadMetrics.lcpUrl = entry.url
        }).observe({ type: 'largest-contentful-paint', buffered: true })
        new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__loadMetrics.cls += entry.value }).observe({ type: 'layout-shift', buffered: true })
      })
      const response = await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
      assert.equal(response.status(), 200)
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(1000)
      const metrics = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(metric => [metric.name, metric.value]))
      const result = await page.evaluate(() => ({ ...window.__loadMetrics, resources: performance.getEntriesByType('resource').map(entry => ({ path: new URL(entry.name).pathname, startMs: entry.startTime, endMs: entry.responseEnd, bytes: entry.transferSize })) }))
      assert.ok(result.lcpMs > 0)
      rows.push({ viewport, run, ...result, scriptMs: metrics.ScriptDuration * 1000, taskMs: metrics.TaskDuration * 1000 })
      await context.close()
    }
  }

  for (let run = 1; run <= 3; run++) {
    const context = await browser.newContext({ colorScheme: 'dark', viewport: { width: 1440, height: 1000 } })
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    const browserCdp = await browser.newBrowserCDPSession()
    await cdp.send('Performance.enable')
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const metricsBefore = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(metric => [metric.name, metric.value]))
    const cpuBefore = new Map((await browserCdp.send('SystemInfo.getProcessInfo')).processInfo.map(process => [process.id, process.cpuTime]))
    if (run === 1) await cdp.send('Tracing.start', { categories: 'devtools.timeline,disabled-by-default-devtools.timeline.frame,blink.user_timing', transferMode: 'ReturnAsStream' })
    const sample = await page.evaluate(async () => {
      const hero = document.querySelector('.hero')
      const rect = hero.getBoundingClientRect()
      const intervals = []
      const longTasks = []
      const observer = new PerformanceObserver(list => longTasks.push(...list.getEntries().map(entry => entry.duration)))
      observer.observe({ type: 'longtask' })
      const start = performance.now()
      let last = start
      hero.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }))
      await new Promise(resolve => {
        function frame(now) {
          intervals.push(now - last)
          last = now
          const elapsed = now - start
          hero.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: rect.left + rect.width * (.5 + .4 * Math.sin(elapsed / 500)), clientY: rect.top + rect.height * (.5 + .4 * Math.cos(elapsed / 650)) }))
          if (elapsed < 5000) requestAnimationFrame(frame)
          else resolve()
        }
        requestAnimationFrame(frame)
      })
      hero.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }))
      await new Promise(resolve => setTimeout(resolve, 100))
      observer.disconnect()
      const sorted = [...intervals].sort((a, b) => a - b)
      return { elapsedMs: performance.now() - start, frames: intervals.length, rafHz: 1000 / (intervals.reduce((sum, value) => sum + value, 0) / intervals.length), p95FrameMs: sorted[Math.floor(sorted.length * .95)], estimatedMissed60HzSlots: intervals.reduce((sum, value) => sum + Math.max(0, Math.round(value / (1000 / 60)) - 1), 0), longTasks }
    })
    const metricsAfter = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(metric => [metric.name, metric.value]))
    const cpuSeconds = (await browserCdp.send('SystemInfo.getProcessInfo')).processInfo.reduce((sum, process) => sum + (cpuBefore.has(process.id) ? Math.max(0, process.cpuTime - cpuBefore.get(process.id)) : 0), 0)
    const sampleResult = { run, ...sample, scriptMs: (metricsAfter.ScriptDuration - metricsBefore.ScriptDuration) * 1000, layoutMs: (metricsAfter.LayoutDuration - metricsBefore.LayoutDuration) * 1000, styleMs: (metricsAfter.RecalcStyleDuration - metricsBefore.RecalcStyleDuration) * 1000, browserCpuCorePercent: cpuSeconds / (sample.elapsedMs / 1000) * 100 }
    if (run === 1) {
      const complete = new Promise(resolve => cdp.once('Tracing.tracingComplete', resolve))
      await cdp.send('Tracing.end')
      const { stream } = await complete
      let trace = ''
      while (true) {
        const chunk = await cdp.send('IO.read', { handle: stream })
        trace += chunk.base64Encoded ? Buffer.from(chunk.data, 'base64').toString() : chunk.data
        if (chunk.eof) break
      }
      await cdp.send('IO.close', { handle: stream })
      const events = JSON.parse(trace).traceEvents
      sampleResult.trace = Object.fromEntries(['DrawFrame', 'DroppedFrame', 'Paint', 'Layout', 'UpdateLayoutTree'].map(name => [name, events.filter(event => event.name === name).length]))
      fs.writeFileSync(`${directory}/${phase}-interaction-trace.json.gz`, gzipSync(trace))
    }
    assert.ok(sample.frames > 0)
    interactions.push(sampleResult)
    await context.close()
  }
} finally { await browser.close() }

const assets = fs.readdirSync('dist/assets').filter(file => /\.(js|css)$/.test(file)).map(file => {
  const bytes = fs.readFileSync(`dist/assets/${file}`)
  return { file, bytes: bytes.length, gzipBytes: gzipSync(bytes).length }
})
const summary = {
  load: ['desktop', 'mobile'].map(viewport => ({ viewport, medianLcpMs: median(rows.filter(row => row.viewport === viewport).map(row => row.lcpMs)), maxCls: Math.max(...rows.filter(row => row.viewport === viewport).map(row => row.cls)), medianScriptMs: median(rows.filter(row => row.viewport === viewport).map(row => row.scriptMs)) })),
  interaction: { medianRafHz: median(interactions.map(sample => sample.rafHz)), medianScriptMs: median(interactions.map(sample => sample.scriptMs)), medianBrowserCpuCorePercent: median(interactions.map(sample => sample.browserCpuCorePercent)), maxLongTasks: Math.max(...interactions.map(sample => sample.longTasks.length)) },
}
fs.writeFileSync(`${directory}/${phase}.json`, JSON.stringify({ phase, measuredAt: new Date().toISOString(), gitHeadAtMeasurement: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), browser: 'Chromium / Playwright 1.64.1 / Windows x64', conditions: { load: '150ms RTT, 200000 bytes/s download, CPU 4x, cache disabled, 3 fresh contexts per viewport', interaction: '3 x 5s, native CPU/network, synthetic pointer events on rAF; timing includes benchmark overhead', caveats: 'rAF cadence is not presented-frame FPS. Missed 60Hz slots are estimates. CPU sums matching processes of this isolated browser, as percent of one core; not total device utilization. Trace counts do not guarantee compositor delivery or GPU acceleration.' }, assets, rows, interactions, summary }, null, 2) + '\n')
console.log(JSON.stringify({ phase, summary, assets }))
