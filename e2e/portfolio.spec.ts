import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('apresenta a identidade técnica e permite navegar por teclado', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tecnologia sólida.')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.getByRole('link', { name: 'Explorar projetos' }).click()
  await expect(page).toHaveURL(/#projetos$/)
  await expect(page.locator('#projetos')).toBeInViewport()
  await expect(page.getByRole('article', { name: 'Portfólio profissional' })).toContainText('Em desenvolvimento')
  await expect(page.getByRole('img', { name: /Captura autêntica/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Experiência em contexto' })).toBeVisible()
  await expect(page.getByRole('main')).not.toContainText(/em definição|serão incluídas|Analista de Requisitos|certificado/i)
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('mantém contraste e semântica WCAG A/AA no tema escuro', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 14, 20)')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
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
  await page.getByRole('img', { name: /Captura autêntica/ }).scrollIntoViewIfNeeded()
  await expect(page.getByRole('img', { name: /Captura autêntica/ })).toHaveJSProperty('naturalWidth', 1440)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page).toHaveTitle(/Banco de Dados/)
  expect(requests.every(url => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
  expect(failedRequests).toEqual([])
  const favicon = await request.get('/favicon.svg')
  expect(favicon.ok()).toBe(true)
})
