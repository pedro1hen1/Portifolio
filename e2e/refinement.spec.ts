import { test, expect } from '@playwright/test'

test('seleção direta mostra um projeto completo sem exibir o próximo', async ({ page }) => {
  await page.goto('/')
  await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
  await expect(page.locator('.project-selector button').first()).toBeEnabled()
  const before = await page.locator('.carousel-viewport').boundingBox()
  await page.locator('.project-selector button').last().click()
  await expect(page.getByRole('status')).toHaveText('03 / 03')
  await expect(page.locator('.project-selector button').last()).toHaveAttribute('aria-pressed', 'true')
  const sizes = await page.locator('.carousel-viewport').evaluate(viewport => ({ viewport: viewport.getBoundingClientRect().width, slide: viewport.querySelector('.project-slide')!.getBoundingClientRect().width }))
  expect(Math.abs(sizes.viewport - sizes.slide)).toBeLessThan(1)
  const after = await page.locator('.carousel-viewport').boundingBox()
  expect(Math.abs(before!.height - after!.height)).toBeLessThan(1)
  await expect(page.locator('.project-slide[aria-hidden="true"] article[inert]')).toHaveCount(2)
})

test('apresentação editorial recorta slides e preserva detalhes acessíveis', async ({ page }) => {
  await page.goto('/')
  const viewport = page.locator('.carousel-viewport')
  await expect(viewport).toHaveCSS('overflow-x', 'hidden')
  const card = page.locator('.project-slide[aria-hidden="false"]')
  await expect(card.locator('details')).not.toHaveAttribute('open', '')
  await card.locator('summary').click()
  await expect(card.locator('details')).toHaveAttribute('open', '')
  await expect(card.getByRole('heading', { name: 'Problema' })).toBeVisible()
  await expect(card.getByRole('heading', { name: 'O que foi desenvolvido' })).toBeVisible()
  await expect(card.getByRole('heading', { name: 'Minha contribuição' })).toHaveCount(0)
  await page.locator('.carousel-controls button').last().click()
  await expect(page.getByRole('status')).toHaveText('02 / 03')
  await page.getByRole('button', { name: 'English' }).click()
  await page.locator('select').selectOption('light')
  await expect(page.getByRole('status')).toHaveText('02 / 03')
  await expect(page.locator('.project-slide[aria-hidden="false"] h4')).toHaveText('Jarvis Desktop')
})

test('retrato não recebe camada inferior em nenhum tema', async ({ page }) => {
  await page.goto('/')
  for (const theme of ['light', 'dark']) {
    await page.locator('select').selectOption(theme)
    expect(await page.locator('.portrait').evaluate(element => getComputedStyle(element, '::after').content)).toBe('none')
  }
})

test('mouse arrasta e setas enquadram um slide completo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
  await expect(page.locator('.project-selector button').first()).toBeEnabled()
  const bounds = (await page.locator('.carousel-viewport').boundingBox())!
  await page.mouse.move(bounds.x + bounds.width - 40, bounds.y + 60)
  await page.mouse.down()
  await page.mouse.move(bounds.x + 40, bounds.y + 60, { steps: 15 })
  await page.mouse.up()
  await expect(page.getByRole('status')).toHaveText('02 / 03')
  await page.locator('.carousel-controls button').first().click()
  await expect(page.getByRole('status')).toHaveText('01 / 03')
  const next = page.locator('.carousel-controls button').last()
  await next.focus()
  for (let index = 1; index <= 2; index++) {
    await page.keyboard.press('Enter')
    await expect(page.getByRole('status')).toHaveText(`0${index + 1} / 03`)
    await expect(next).toBeFocused()
    await expect.poll(() => page.locator('.carousel-viewport').evaluate(viewport => Math.abs(viewport.querySelector('[aria-hidden="false"]')!.getBoundingClientRect().left - viewport.getBoundingClientRect().left))).toBeLessThan(1)
  }
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('03 / 03')
})

test('falha no chunk do carrossel preserva os três projetos como lista', async ({ page }) => {
  await page.route('**/assets/embla-carousel*.js', route => route.abort())
  await page.goto('/')
  await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
  await expect(page.locator('.project-carousel')).toHaveClass(/is-static/)
  await expect(page.locator('.project-slide[aria-hidden="false"]')).toHaveCount(3)
  await expect(page.locator('.carousel-toolbar')).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Jarvis Desktop' })).toBeVisible()
})
