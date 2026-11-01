import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { chromium } from '@playwright/test'

const directory = 'screenshots/sprint07'
fs.mkdirSync(directory, { recursive: true })
const sourceCommit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const browser = await chromium.launch()
const captures = []
try {
  for (const language of ['pt-BR', 'en-US']) for (const theme of ['dark', 'light']) for (const device of ['desktop', 'mobile']) {
    const viewport = device === 'desktop' ? { width: 1440, height: 1000 } : { width: 375, height: 900 }
    const context = await browser.newContext({ viewport, hasTouch: device === 'mobile', colorScheme: theme, reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:5173/')
    if (language === 'en-US') await page.getByRole('button', { name: 'English' }).click()
    await page.locator('select').selectOption(theme)
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.portrait img').evaluate(image => image.decode())
    const name = `${language}-${theme}-${device}`
    await page.screenshot({ path: `${directory}/${name}-hero.png` })
    await page.locator('#formacao').scrollIntoViewIfNeeded()
    await page.locator('#formacao').screenshot({ path: `${directory}/${name}-education.png` })
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => document.querySelector('.project-slide[aria-hidden="false"] img')?.naturalWidth > 0)
    await page.locator('.project-slide[aria-hidden="false"] img').evaluate(image => image.decode())
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: `${directory}/${name}-homepage.png`, fullPage: true })
    captures.push({ language, theme, device, viewport, files: [`${name}-hero.png`, `${name}-education.png`, `${name}-homepage.png`] })
    await context.close()
  }
} finally { await browser.close() }
assert.equal(captures.length, 8)
fs.writeFileSync(`${directory}/metadata.json`, JSON.stringify({ sourceCommit, capturedAt: new Date().toISOString(), node: process.version, browser: 'Playwright Chromium 1.64.1', environment: 'Windows, Vite compiled preview, localhost:5173; reduced motion for static evidence', tests: 'npm ci, lint, build and Playwright; results in docs/sprint07.md', captures }, null, 2))
