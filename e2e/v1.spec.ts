import { test, expect } from '@playwright/test'

test('Modern Tech é o tema claro normal, sem parâmetros ou marcadores experimentais', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(243, 247, 252)')
  await expect(page.locator('html')).not.toHaveAttribute('data-experiment')
  await expect(page.locator('#motion-lab-root')).toHaveCount(0)
  await page.goto('/?palette=pearl&micro=1&reveal=1&depth=1')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(243, 247, 252)')
  await expect(page.locator('html')).not.toHaveAttribute('data-light-palette')
  await expect(page.locator('body')).not.toContainText(/Motion Lab|Sprint 06|Release 09|discriminada|not been specified/)
})

test('superfície introdutória cobre a viewport sem recorte lateral por container', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 })
    const surface = page.locator('.intro-surface')
    await expect(surface).toHaveCSS('overflow-x', 'visible')
    expect(Math.abs((await surface.boundingBox())!.width - width)).toBeLessThan(1)
    await expect(page.locator('.hero')).toHaveCSS('background-image', 'none')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('ícone, especialidade e ferramenta compartilham seleção e foco sem duplicação', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#atuacao .competency')).toHaveCount(4)
  await expect(page.locator('.competency')).toHaveCount(4)
  await expect(page.locator('.area-details')).toHaveCount(0)
  await page.locator('.area-link').nth(2).click()
  await page.mouse.move(0, 0)
  await expect(page.locator('#competency-2')).toHaveAttribute('data-lit', 'true')
  await expect(page.locator('.expertise-node').nth(2)).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.area-link').nth(2)).toHaveAttribute('aria-controls', 'competency-2')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('#competency-2')).toHaveAttribute('data-lit', 'true')
  await page.getByRole('button', { name: 'Clear selections' }).click()
  await expect(page.locator('.expertise-node[aria-pressed="true"]')).toHaveCount(0)
})

test('destaque de teclado permanece ao retirar o ponteiro do mapa', async ({ page }) => {
  await page.goto('/')
  const node = page.locator('.expertise-node').nth(1)
  await node.focus()
  await expect(page.locator('#competency-1')).toHaveAttribute('data-lit', 'true')
  await page.locator('.expertise-node').nth(3).hover()
  await page.mouse.move(0, 0)
  await expect(node).toBeFocused()
  await expect(node).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('#competency-1')).toHaveAttribute('data-lit', 'true')
})

test('foco no controle de limpeza não mantém outra área em destaque', async ({ page }) => {
  await page.goto('/')
  await page.locator('.expertise-node').first().click()
  await page.keyboard.press('Tab')
  await page.locator('.area-link').last().focus()
  await expect(page.locator('#competency-3')).toHaveAttribute('data-lit', 'true')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Limpar seleções' })).toBeFocused()
  await expect(page.locator('#competency-3')).toHaveAttribute('data-lit', 'false')
  await expect(page.locator('#competency-0')).toHaveAttribute('data-lit', 'true')
})

test('limpeza reserva espaço e só aparece quando há seleção', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const clear = page.locator('.area-clear')
  await expect(clear).toBeHidden()
  const before = await page.locator('.areas-footer').boundingBox()
  await page.locator('.expertise-node').first().click()
  await expect(clear).toBeVisible()
  const after = await page.locator('.areas-footer').boundingBox()
  expect(after!.height).toBe(before!.height)
  await clear.click()
  await expect(clear).toBeHidden()
  await expect(page.locator('.area-link').last()).toBeFocused()
})

test('limpar no celular mantém o foco próximo ao controle, sem voltar ao topo do mapa', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, hasTouch: true, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:4173/')
    await page.locator('.area-link').last().tap()
    const clear = page.locator('.area-clear')
    await clear.scrollIntoViewIfNeeded()
    const before = await page.evaluate(() => scrollY)
    await clear.tap()
    await expect(page.locator('.area-link').last()).toBeFocused()
    expect(Math.abs(await page.evaluate(() => scrollY) - before)).toBeLessThan(900)
  } finally { await context.close() }
})

test('layout mantém os pares próximos e o cache geométrico acompanha resize e idioma', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  for (const width of [1440, 768, 375, 1920]) {
    await page.setViewportSize({ width, height: 1000 })
    await page.locator('#competency-1').scrollIntoViewIfNeeded()
    await page.mouse.move(0, 0)
    await page.locator('.area-link').nth(1).hover()
    await expect(page.locator('#competency-1')).toHaveAttribute('data-lit', 'true')
    const area = (await page.locator('.area-link').nth(1).boundingBox())!
    const tools = (await page.locator('#competency-1').boundingBox())!
    expect(Math.abs(area.x - tools.x)).toBeLessThan(1)
    expect(tools.y).toBeGreaterThanOrEqual(area.y + area.height)
  }
  await page.getByRole('button', { name: 'English' }).click()
  await page.locator('#competency-3').hover()
  await expect(page.locator('.expertise-node').nth(3)).toHaveAttribute('data-lit', 'true')
})
