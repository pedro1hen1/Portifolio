import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('timeline compacta preserva identidade, abre por teclado e mantém estado ao traduzir', async ({ page }) => {
  await page.goto('/')
  const entries = page.locator('#experiencia .timeline > li')
  await expect(entries).toHaveCount(4)
  const summaries = entries.locator('summary')
  await expect(summaries).toHaveCount(4)
  for (const [index, organization] of ['SEST SENAT', 'GRAN', 'CONNECTCOM', 'CENTRAL IT'].entries()) {
    await expect(summaries.nth(index)).toContainText(organization)
    await expect(summaries.nth(index)).toBeVisible()
    await expect(entries.nth(index).locator('details')).toHaveJSProperty('open', false)
    await expect(summaries.nth(index)).not.toContainText(/2024|2023|2021|Analista|Técnico/)
  }
  await expect(entries.first()).toContainText('Analista de TI Júnior')
  await expect(entries.first().locator('.timeline-role')).toBeHidden()
  await expect(entries.first().locator('.timeline-period')).toBeHidden()
  await expect(entries.first().locator('.timeline-activity')).toBeHidden()
  await expect(entries.nth(1).locator('.timeline-activity')).toBeHidden()
  await summaries.nth(1).focus()
  await expect(summaries.nth(1)).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(entries.nth(1).locator('.timeline-activity')).toBeVisible()
  await expect(entries.nth(1).locator('.timeline-role')).toBeVisible()
  await expect(entries.nth(1).locator('.timeline-period')).toBeVisible()
  await expect(entries.first().locator('details')).toHaveJSProperty('open', false)
  await page.keyboard.press('Space')
  await expect(entries.nth(1).locator('.timeline-activity')).toBeHidden()
  await summaries.nth(2).click()
  await page.getByRole('button', { name: 'English' }).click()
  await expect(entries.first()).toContainText('Junior IT Analyst')
  await expect(entries.nth(2)).toContainText('July 2023 – June 2024')
  await expect(entries.nth(2).locator('details')).toHaveJSProperty('open', true)
  await expect(entries.nth(2).locator('.timeline-activity')).toContainText('Windows')
})

test('timeline funciona por toque com movimento reduzido nos temas do sistema', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, hasTouch: true, reducedMotion: 'reduce', colorScheme: 'light' })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:4173/')
    const entries = page.locator('#experiencia details')
    await entries.nth(3).locator('summary').tap()
    await expect(entries.nth(3)).toHaveJSProperty('open', true)
    await expect(entries.nth(3).locator('.timeline-activity')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.emulateMedia({ colorScheme: 'dark' })
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(entries.nth(3)).toHaveJSProperty('open', true)
    await entries.nth(3).locator('summary').tap()
    await expect(entries.nth(3)).toHaveJSProperty('open', false)
  } finally { await context.close() }
})

test('mapa leva a capacidades práticas distintas sem perder seus quatro destinos', async ({ page }) => {
  await page.goto('/')
  const areas = await page.locator('.area-link strong').allTextContents()
  const competencies = await page.locator('.competency h3').allTextContents()
  expect(competencies).toHaveLength(4)
  expect(competencies.every(title => !areas.includes(title))).toBe(true)
  await expect(page.locator('#competencias')).toContainText('T-SQL')
  await expect(page.locator('#competencias')).toContainText('SQL Server Agent')
  await expect(page.locator('.area-details')).toHaveCount(0)
  for (let index = 0; index < 4; index++) {
    await expect(page.locator('.area-link').nth(index)).toHaveAttribute('aria-controls', `competency-${index}`)
    await expect(page.locator(`#competency-${index}`)).toBeVisible()
  }
  await expect(page.locator('.hero .actions a')).toHaveCount(2)
  await expect(page.locator('.hero .actions a').last()).toHaveAttribute('href', 'https://www.linkedin.com/in/pedro1hen1/')
  await expect(page.locator('#projetos')).not.toContainText('Sprint 06')
  await expect(page.locator('#projetos')).not.toContainText('Release 09.1')
})

test('identidade sem ponto e estudos sem Power Automate no site', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('header .brand')).toHaveAccessibleName('Pedro Silva SQL Server & Infraestrutura Microsoft')
  await expect(page.locator('footer .brand')).toContainText('Pedro Silva')
  await expect(page.locator('body')).not.toContainText(/Pedro Silva\.|Power\s?Automate|Microsoft Flow/)
  await expect(page.locator('[data-category="study"]')).toHaveCount(2)
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('body')).not.toContainText(/Pedro Silva\.|Power\s?Automate|Microsoft Flow/)
})

test('divulgação progressiva mantém contraste, reflow e conteúdo nos dois idiomas e temas', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('/')
  for (const language of ['pt-BR', 'en-US']) {
    if (language === 'en-US') await page.getByRole('button', { name: 'English' }).click()
    for (const theme of ['dark', 'light']) {
      await page.locator('select').selectOption(theme)
      for (const width of [320, 375, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 1000 })
        await expect(page.locator('#experiencia summary')).toHaveCount(4)
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      }
      for (const summary of await page.locator('#experiencia summary').all()) {
        if (!await summary.evaluate(element => (element.parentElement as HTMLDetailsElement).open)) await summary.click()
      }
      const results = await new AxeBuilder({ page }).include('#experiencia').include('#competencias').include('#servicos').analyze()
      expect(results.violations).toEqual([])
    }
  }
})
