import assert from 'node:assert/strict'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { chromium } from '@playwright/test'

const directory = 'screenshots/sprint06-1'
fs.mkdirSync(directory, { recursive: true })
const sourceCommit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const browser = await chromium.launch()
const captures = []
try {
  for (const language of ['pt-BR', 'en-US']) for (const theme of ['dark', 'light']) for (const device of ['desktop', 'mobile']) {
    const viewport = device === 'desktop' ? { width: 1440, height: 1000 } : { width: 375, height: 900 }
    const context = await browser.newContext({ viewport, colorScheme: theme, hasTouch: device === 'mobile', reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:5173/')
    if (language === 'en-US') await page.getByRole('button', { name: 'English' }).click()
    await page.locator('select').selectOption(theme)
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.portrait img').evaluate(image => image.decode())
    const name = `${language}-${theme}-${device}`
    await page.screenshot({ path: `${directory}/${name}-hero.png` })
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => document.querySelector('.project-slide[aria-hidden="false"] img')?.naturalWidth > 0)
    await page.locator('.project-slide[aria-hidden="false"] img').evaluate(image => image.decode())
    await page.locator('.project-carousel').screenshot({ path: `${directory}/${name}-carousel.png` })
    if (language === 'pt-BR' && theme === 'dark' && device === 'desktop') {
      for (let index = 1; index <= 3; index++) {
        await page.locator('.project-carousel').screenshot({ path: `${directory}/project-0${index}.png` })
        if (index < 3) {
          await page.locator('.carousel-controls button').last().click()
          await page.waitForFunction(index => document.querySelector('[role="status"]').textContent === `0${index + 1} / 03`, index)
        }
      }
    }
    captures.push({ language, theme, device, viewport, files: [`${name}-hero.png`, `${name}-carousel.png`] })
    await context.close()
  }
  for (const touch of [false, true]) {
    const viewport = touch ? { width: 375, height: 900 } : { width: 1440, height: 1000 }
    const context = await browser.newContext({ viewport, hasTouch: touch, isMobile: touch, colorScheme: 'dark', reducedMotion: 'no-preference', recordVideo: { dir: 'test-results/refinement-video', size: viewport } })
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:5173/')
    await page.waitForTimeout(600)
    if (!touch) {
      await page.getByRole('button', { name: 'English' }).click()
      await page.locator('select').selectOption('light')
      await page.mouse.move(400, 360)
      await page.mouse.move(700, 500, { steps: 25 })
      await page.mouse.move(10, 10)
    }
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => document.querySelector('.project-slide[aria-hidden="false"] img')?.naturalWidth > 0)
    await page.locator('.project-slide[aria-hidden="false"] img').evaluate(image => image.decode())
    await page.waitForTimeout(700)
    if (touch) {
      const bounds = await page.locator('.carousel-viewport').boundingBox()
      const y = Math.max(60, Math.min(bounds.y + 100, 750))
      const cdp = await context.newCDPSession(page)
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 310, y }] })
      for (let step = 1; step <= 15; step++) {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 310 - step * 17, y }] })
        await page.waitForTimeout(16)
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      await page.waitForFunction(() => document.querySelector('[role="status"]').textContent === '02 / 03')
      await page.locator('.carousel-controls button').last().tap()
      await page.waitForFunction(() => document.querySelector('[role="status"]').textContent === '03 / 03')
      await page.locator('.carousel-controls button').first().tap()
      await cdp.detach()
    } else {
      for (let index = 1; index <= 2; index++) {
        await page.locator('.carousel-controls button').last().click()
        await page.waitForTimeout(850)
      }
      await page.locator('.carousel-controls button').first().focus()
      await page.keyboard.press('Enter')
      await page.waitForTimeout(850)
      await page.locator('.project-slide[aria-hidden="false"] summary').focus()
      await page.keyboard.press('Enter')
    }
    await page.waitForTimeout(1200)
    const video = page.video()
    await context.close()
    await video.saveAs(`${directory}/${touch ? 'touch-navigation' : 'carousel-navigation'}.webm`)
  }
} finally { await browser.close() }
assert.equal(captures.length, 8)
fs.writeFileSync(`${directory}/metadata.json`, JSON.stringify({ sourceCommit, capturedAt: new Date().toISOString(), environment: 'Windows, Node 24, Playwright Chromium, Vite compiled preview 5173', originalScreenshot: 'Sprint 06 / 6c2a6e2b7ef5050efa3b2feaf02b25ea83e47dac', captures, touchEvidence: 'Chromium emulation via CDP; not a physical device test' }, null, 2))
