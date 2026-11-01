import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('permite navegar por teclado e encontrar as áreas profissionais', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Banco de Dados')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Competências' }).click()
  await expect(page).toHaveURL(/#competencias$/)
  await expect(page.locator('#competencias')).toBeInViewport()
  await expect(page.locator('#competencias').getByText('SQL Server', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Projetos em preparação' })).toBeVisible()
  await expect(page.getByText('Canal de contato em definição.')).toBeVisible()
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('não apresenta violações automatizadas WCAG A/AA', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  expect(results.violations).toEqual([])
})

test('mantém navegação e conteúdo utilizáveis em diferentes larguras', async ({ page }) => {
  for (const width of [320, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Contato' }).click()
    await expect(page).toHaveURL(/#contato$/)
    await expect(page.locator('#contato')).toBeInViewport()
  }
})
