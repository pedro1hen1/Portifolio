import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

test('apresenta a identidade técnica e permite navegar por teclado', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Banco de Dados')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.getByRole('link', { name: 'Explorar projetos' }).click()
  await expect(page).toHaveURL(/#projetos$/)
  await expect(page.locator('#projetos')).toBeInViewport()
  await page.locator('.carousel-controls button').last().click()
  await page.locator('.carousel-controls button').last().click()
  await expect(page.getByRole('article', { name: 'Portfólio profissional' })).toContainText('Publicado / em evolução')
  const caseStudy = page.getByRole('article', { name: 'Portfólio profissional' })
  await caseStudy.locator('summary').click()
  await expect(caseStudy.getByRole('heading', { name: 'Problema' })).toBeVisible()
  await expect(caseStudy.getByRole('heading', { name: 'O que foi desenvolvido', exact: true })).toBeVisible()
  await expect(caseStudy.getByRole('heading', { name: 'Minha contribuição' })).toBeVisible()
  await expect(caseStudy).toContainText('Definição do posicionamento')
  await expect(page.getByRole('img', { name: /Captura autêntica/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Experiência.*e contexto/ })).toBeVisible()
  await page.locator('.authorial-experience summary').click()
  await expect(page.locator('.timeline')).toContainText('Projeto autoral')
  await expect(page.locator('.timeline').getByRole('list', { name: 'Tecnologias da experiência' })).toContainText('TypeScript')
  await expect(page.getByRole('figure', { name: 'Retrato profissional oficial' })).toBeVisible()
  await expect(page.getByRole('main')).not.toContainText(/em definição|serão incluídas|Analista de Requisitos|certificado/i)
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('mantém contraste e semântica WCAG A/AA no tema escuro', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 14, 20)')
  await page.evaluate(() => document.fonts.ready)
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('adapta o layout e a navegação nas cinco resoluções', async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Contato' }).click()
    await expect(page).toHaveURL(/#contato$/)
    await expect(page.locator('#contato')).toBeInViewport()
    expect(await page.locator('a[href^="#"]').evaluateAll(links => links.every(link => document.getElementById((link as HTMLAnchorElement).hash.slice(1))))).toBe(true)
  }
})

test('respeita movimento reduzido e mantém foco visível', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', { name: 'Pular para o conteúdo' })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toHaveCSS('outline-style', 'solid')
})

test('serve assets compilados e preserva metadados sem recursos externos', async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const requests: string[] = []
  const failedRequests: string[] = []
  const headersFile = await request.get('/_headers')
  const csp = (await headersFile.text()).match(/^\s*Content-Security-Policy:\s*(.+)$/m)?.[1]
  expect(csp).toContain("default-src 'self'")
  // O preview Vite não aplica _headers; injeta a política gerada para verificar sua compatibilidade.
  await page.route('http://127.0.0.1:4173/', async route => {
    const response = await route.fetch()
    await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': csp! } })
  })
  page.on('request', req => requests.push(req.url()))
  page.on('requestfailed', req => failedRequests.push(req.url()))
  page.on('response', response => { if (response.status() >= 400) failedRequests.push(response.url()) })
  page.on('console', message => { if (message.type() === 'error') failedRequests.push(message.text()) })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const hero = (await page.locator('.hero').boundingBox())!
  await page.mouse.move(hero.x + hero.width * .8, hero.y + hero.height * .7)
  await expect(page.locator('[data-flow-motion]')).not.toHaveCSS('transform', 'none')
  const projectImage = page.locator('.project-slide[aria-hidden="false"] img')
  await projectImage.scrollIntoViewIfNeeded()
  await expect(page.locator('.portrait img')).toHaveJSProperty('complete', true)
  expect(await page.locator('.portrait img').evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await expect(projectImage).toHaveJSProperty('naturalWidth', 1440)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page).toHaveTitle(/SQL Server/)
  expect(requests.every(url => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
  expect(failedRequests).toEqual([])
  const favicon = await request.get('/favicon.svg')
  expect(favicon.ok()).toBe(true)
})

test('preserva o original e carrega variantes do retrato sem distorção', async ({ page, request, browser }) => {
  const manifest = JSON.parse(readFileSync('assets/originals/portrait-manifest.json', 'utf8'))
  const original = readFileSync(manifest.original.path)
  expect(createHash('sha256').update(original).digest('hex')).toBe(manifest.original.sha256)
  for (const variant of manifest.variants) {
    const response = await request.get(`/images/portrait/${variant.file}`)
    expect(response.ok()).toBe(true)
    expect((await response.body()).length).toBe(variant.bytes)
  }
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const photo = page.locator('.portrait img')
    await photo.evaluate(image => (image as HTMLImageElement).decode())
    await expect(photo).toHaveAttribute('loading', 'eager')
    await expect(photo).toHaveAttribute('fetchpriority', 'high')
    await expect(photo).toHaveCSS('object-fit', 'cover')
    const rect = await photo.boundingBox()
    expect(rect!.width / rect!.height).toBeCloseTo(4 / 5, 2)
    expect(await photo.evaluate(image => (image as HTMLImageElement).currentSrc)).toMatch(/portrait-\d+\.webp$/)
  }
  await page.goto('/images/portrait/portrait-fallback.jpg')
  await expect(page.locator('img')).toHaveJSProperty('naturalWidth', 768)
  await expect(page.locator('img')).toHaveJSProperty('naturalHeight', 960)
  const highDensity = await browser.newContext({ viewport: { width: 375, height: 900 }, deviceScaleFactor: 2 })
  try {
    const highDensityPage = await highDensity.newPage()
    await highDensityPage.goto('http://127.0.0.1:4173/')
    await expect(highDensityPage.locator('.portrait img')).toHaveJSProperty('currentSrc', 'http://127.0.0.1:4173/images/portrait/portrait-640.webp')
  } finally { await highDensity.close() }
})
