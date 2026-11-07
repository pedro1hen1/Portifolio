import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readdirSync, readFileSync } from 'node:fs'

for (const palette of ['pearl', 'tech']) test(`paleta ${palette}: contraste, temas, foco e reflow PT/EN`, async ({ page }) => {
  test.setTimeout(60000)
  await page.goto(`/?palette=${palette}&micro=1&depth=1&reveal=1`)
  await expect(page.locator('html')).toHaveAttribute('data-light-palette', palette)
  await page.locator('.motion-lab summary').click()
  await page.locator('.motion-lab select').focus()
  await expect(page.locator('.motion-lab select')).toHaveCSS('outline-style', 'solid')
  for (const language of ['pt', 'en']) {
    if (language === 'en') await page.getByRole('button', { name: 'English', exact: false }).click()
    for (const width of [375, 768, 1440]) {
      await page.setViewportSize({ width, height: 1000 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    }
    await page.locator('.expertise-node').nth(2).click()
    await page.locator('#experiencia summary').first().click()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await page.locator('.theme-switcher select').selectOption('dark')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 14, 20)')
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await page.locator('.theme-switcher select').selectOption('light')
  }
})

test('controles restauram URL e reduced motion desliga os movimentos opcionais', async ({ page }) => {
  await page.goto('/?palette=pearl&micro=1&reveal=1&depth=1')
  await expect(page.locator('html')).toHaveAttribute('data-lab-reveal', 'true')
  await page.locator('.motion-lab summary').click()
  await page.locator('.motion-lab select').selectOption('tech')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-light-palette', 'tech')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.hero h1')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.portrait')).toHaveCSS('animation-name', 'none')
  await page.locator('.hero .button').first().hover()
  await expect(page.locator('.hero .button').first()).toHaveCSS('transform', 'none')
  await expect(page.locator('.hero .button').first()).toHaveCSS('transition-duration', '0s')
  await page.locator('#experiencia summary').first().click()
  await expect(page.locator('.timeline-body').first()).toHaveCSS('animation-name', 'none')
})

test('Lab permite desligar efeitos promovidos e Pearl não recebe gradiente azul', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/?palette=pearl&micro=0&reveal=0&depth=0')
  await expect(page.locator('html')).toHaveAttribute('data-light-palette', 'pearl')
  await expect(page.locator('.intro-surface')).toHaveCSS('background-image', 'none')
  await page.locator('.hero .button').first().hover()
  await expect(page.locator('.hero .button').first()).toHaveCSS('transform', 'none')
  await expect(page.locator('.hero .button').first()).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('.education-academic')).toHaveCSS('box-shadow', 'none')
  await expect(page.locator('.hero h1')).toHaveCSS('animation-name', 'none')
  await page.locator('#experiencia summary').first().click()
  await expect(page.locator('.timeline-body').first()).toHaveCSS('animation-name', 'none')
})

test('build normal exclui o laboratório e propostas não aprovadas', () => {
  const files = readdirSync('dist/assets')
  expect(files.some(file => /MotionLab|motion-lab/.test(file))).toBe(false)
  const assets = files.filter(file => /\.(js|css)$/.test(file)).map(file => readFileSync(`dist/assets/${file}`, 'utf8')).join('\n')
  expect(assets).not.toMatch(/Editorial Pearl|Modern Tech|lab-hero-photo|motion-lab-controls/)
  expect(assets).not.toMatch(/Power Automate|PowerAutomate|Microsoft Flow/)
})

test('painel carregado sob demanda não desloca o Hero', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  let release = () => {}
  const ready = new Promise<void>(resolve => { release = resolve })
  await page.route('**/assets/MotionLab-*.js', async route => { await ready; await route.continue() })
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => document.fonts.ready)
    const before = (await page.locator('.hero').boundingBox())!
    release()
    await expect(page.locator('.motion-lab summary')).toBeVisible()
    const after = (await page.locator('.hero').boundingBox())!
    expect(Math.abs(after.y - before.y)).toBeLessThan(1)
  } finally { release() }
})
