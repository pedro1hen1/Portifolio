import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { chromium } from '@playwright/test'

const directory = 'screenshots/sprint08'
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
    await page.locator('#projetos').screenshot({ path: `${directory}/${name}-projects.png` })
    if (language === 'pt-BR' && device === 'desktop') {
      await page.locator('#atuacao').screenshot({ path: `${directory}/${name}-areas.png` })
      await page.locator('.authorial-experience summary').click()
      await page.locator('#experiencia').screenshot({ path: `${directory}/${name}-experience.png` })
      await page.locator('.authorial-experience summary').click()
      await page.locator('#formacao').screenshot({ path: `${directory}/${name}-education.png` })
    }
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: `${directory}/${name}-homepage.png`, fullPage: true })
    captures.push({ language, theme, device, viewport })
    await context.close()
  }
  const viewport = { width: 1440, height: 1000 }
  const context = await browser.newContext({ viewport, colorScheme: 'dark', reducedMotion: 'no-preference', recordVideo: { dir: 'test-results/dba-video', size: viewport } })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:5173/')
  await page.waitForTimeout(800)
  await page.locator('.hero .actions a').first().click()
  await page.waitForTimeout(900)
  await page.getByRole('navigation').getByRole('link', { name: 'Experiência', exact: true }).click()
  await page.locator('.authorial-experience summary').click()
  await page.waitForTimeout(900)
  await page.getByRole('navigation').getByRole('link', { name: 'Projetos', exact: true }).click()
  await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
  for (let slide = 1; slide < 3; slide++) {
    await page.locator('.carousel-controls button').last().click()
    await page.waitForTimeout(1000)
  }
  await page.locator('.carousel-controls button').first().focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(700)
  await page.getByRole('button', { name: 'English' }).click()
  await page.locator('select').selectOption('light')
  await page.evaluate(() => scrollTo(0, 0))
  await page.waitForTimeout(1200)
  const video = page.video()
  await context.close()
  await video.saveAs(`${directory}/dba-navigation.webm`)
} finally { await browser.close() }
assert.equal(captures.length, 8)
fs.writeFileSync(`${directory}/metadata.json`, JSON.stringify({ sourceCommit, capturedAt: new Date().toISOString(), node: process.version, environment: 'Windows, Playwright Chromium 1.64.1, Vite compiled preview 5173', staticMotion: 'reduce', videoMotion: 'no-preference', captures }, null, 2))
