import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import pt from '../src/locales/pt-BR.json' with { type: 'json' }
import en from '../src/locales/en-US.json' with { type: 'json' }

test('catálogos têm as mesmas chaves e estados de projeto válidos', () => {
  const keys = (value: unknown, path = ''): string[] => value && typeof value === 'object' ? Object.entries(value).flatMap(([key, child]) => keys(child, `${path}.${key}`)) : [path]
  expect(keys(en).sort()).toEqual(keys(pt).sort())
  for (const locale of [pt, en]) {
    expect(new Set(locale.content.projects.map(project => project.id)).size).toBe(3)
    for (const project of locale.content.projects) expect(Object.keys(locale.status)).toContain(project.status)
    expect(locale.content.projects[0].links?.[0].url).toBe('https://obsidian-chess-lab.pitterller.workers.dev/')
    expect(locale.content.projects[1].status).toBe('prototype')
  }
})

test('idioma muda sem reload, traduz projetos e persiste', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
  await expect(page.getByRole('heading', { name: 'Areas of Expertise' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toContainText('Experience')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Database')
  await expect(page.locator('.project-carousel')).toContainText('Published / evolving')
  await expect(page).toHaveTitle(/SQL Server/)
  await expect(page.locator('main')).not.toContainText(/Minha atuação|Especialidade declarada|Publicado \/ em evolução/)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
  await page.getByRole('button', { name: 'Português brasileiro' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
})

test('tema segue sistema, respeita escolha manual e persiste', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  const selector = page.getByLabel('Tema')
  await selector.selectOption('dark')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await selector.selectOption('system')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('carrossel chega aos três projetos sem autoplay ou foco em slides inativos', async ({ page }) => {
  await page.goto('/')
  const carousel = page.locator('.project-carousel')
  await carousel.scrollIntoViewIfNeeded()
  await expect(carousel.getByRole('status')).toHaveText('01 / 03')
  await expect(carousel.getByRole('button', { name: 'Projeto anterior' })).toHaveAttribute('aria-disabled', 'true')
  const next = carousel.getByRole('button', { name: 'Próximo projeto' })
  await expect(carousel.getByRole('link', { name: 'Acessar aplicação' })).toHaveAttribute('href', 'https://obsidian-chess-lab.pitterller.workers.dev/')
  await next.click()
  await expect(carousel.getByRole('status')).toHaveText('02 / 03')
  await expect(carousel.locator('.project-slide[aria-hidden="true"] article[inert]')).toHaveCount(2)
  await carousel.locator('.carousel-track').focus()
  await page.keyboard.press('ArrowRight')
  await expect(carousel.getByRole('status')).toHaveText('03 / 03')
  await expect(next).toHaveAttribute('aria-disabled', 'true')
  await expect(carousel.getByRole('heading', { name: 'Portfólio Profissional' })).toBeVisible()
  await carousel.getByRole('button', { name: 'Projeto anterior' }).click()
  await expect(carousel.getByRole('status')).toHaveText('02 / 03')
  await page.waitForTimeout(900)
  await expect(carousel.getByRole('status')).toHaveText('02 / 03')
})

test('quatro combinações de idioma e tema preservam acessibilidade e layout', async ({ page }) => {
  test.setTimeout(60000)
  for (const language of ['pt-BR', 'en-US']) for (const theme of ['dark', 'light']) {
    await page.goto('/')
    if (language === 'en-US') await page.getByRole('button', { name: 'English' }).click()
    await page.locator('select').selectOption(theme)
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    for (let slide = 0; slide < 3; slide++) {
      const result = await new AxeBuilder({ page }).analyze()
      expect(result.violations).toEqual([])
      if (slide < 2) {
        await page.locator('.carousel-controls button').last().click()
        await expect(page.locator('.carousel-controls [role="status"]')).toHaveText(`0${slide + 2} / 03`)
      }
    }
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    }
  }
})

test('preferências indisponíveis não impedem navegação e tradução', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Storage blocked', 'SecurityError') } }))
  await page.goto('/')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
  await page.getByLabel('Theme', { exact: true }).selectOption('light')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
})

test('bootstrap aplica tema antes do React e funciona com CSP sem inline', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.route('**/assets/*.js', route => route.abort())
  await page.goto('/')
  await expect(page.locator('#root')).toBeEmpty()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(243, 247, 252)')
})

test('carrossel responde a gesto touch preservando atuação estática', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:4173/')
    await expect(page.getByRole('heading', { name: 'Minha atuação' })).toBeVisible()
    await expect(page.locator('.areas-grid .area-link')).toHaveCount(4)
    await expect(page.locator('.expertise-lines')).toBeVisible()
    await page.locator('.carousel-toolbar').scrollIntoViewIfNeeded()
    await page.locator('.carousel-controls button').last().tap()
    await expect(page.locator('.carousel-controls [role="status"]')).toHaveText('02 / 03')
    await page.locator('.carousel-controls button').first().tap()
    await expect(page.locator('.carousel-controls [role="status"]')).toHaveText('01 / 03')
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    const bounds = (await page.locator('.carousel-viewport').boundingBox())!
    const y = Math.min(bounds.y + 100, 750)
    const cdp = await context.newCDPSession(page)
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 310, y }] })
    for (let step = 1; step <= 15; step++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 310 - step * 17, y }] })
      await page.waitForTimeout(16)
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(page.locator('.carousel-controls [role="status"]')).toHaveText('02 / 03')
    await expect.poll(() => page.locator('.carousel-viewport').evaluate(viewport => Math.abs(viewport.children[0].children[1].getBoundingClientRect().left - viewport.getBoundingClientRect().left))).toBeLessThan(1)
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    await cdp.detach()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.locator('.carousel-controls button').last().tap()
    await expect(page.locator('.carousel-controls [role="status"]')).toHaveText('03 / 03')
    await page.locator('.carousel-controls button').first().tap()
    await expect(page.locator('.carousel-controls [role="status"]')).toHaveText('02 / 03')
    await page.locator('.carousel-controls button').first().tap()
    await expect(page.locator('.carousel-controls [role="status"]')).toHaveText('01 / 03')
    await page.route('https://obsidian-chess-lab.pitterller.workers.dev/', route => route.fulfill({ body: '<h1>Demo navigation target</h1>' }))
    await page.locator('.project-slide[aria-hidden="false"]').getByRole('link', { name: 'Acessar aplicação' }).tap()
    await expect(page).toHaveURL('https://obsidian-chess-lab.pitterller.workers.dev/')
  } finally { await context.close() }
})

test('sem JavaScript apresenta fallback honesto dos três projetos', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:4173/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('SQL Server')
    await expect(page.getByRole('link', { name: 'Obsidian', exact: true })).toHaveAttribute('href', 'https://obsidian-chess-lab.pitterller.workers.dev/')
    await expect(page.getByText(/Jarvis Desktop — protótipo local/)).toBeVisible()
  } finally { await context.close() }
})

test('capturas dos projetos não disputam o carregamento inicial do Hero', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  const captures: string[] = []
  page.on('request', request => { if (/portfolio-experience|obsidian-chess-lab\.png/.test(request.url())) captures.push(request.url()) })
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(captures).toEqual([])
  await page.locator('.carousel-toolbar').scrollIntoViewIfNeeded()
  await expect(page.locator('.project-slide[aria-hidden="false"] img')).toHaveJSProperty('naturalWidth', 1440)
  expect(captures.some(url => url.includes('portfolio-experience'))).toBe(false)
  await page.locator('.project-selector button').last().click()
  await expect(page.locator('.project-slide[aria-hidden="false"] img')).toHaveJSProperty('complete', true)
  await expect.poll(() => captures.filter(url => url.includes('portfolio-experience')).length).toBe(1)
})
