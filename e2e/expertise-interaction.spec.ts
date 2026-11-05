import { test, expect } from '@playwright/test'

test('mapa conecta ícones e cartões por mouse e teclado', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#atuacao')
  const node = section.locator('.expertise-node').nth(1)
  await node.hover()
  await expect(node).toHaveAttribute('data-lit', 'true')
  await expect(node).toHaveAttribute('aria-pressed', 'false')
  await node.click()
  await expect(node).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Tab')
  await section.locator('.area-link').nth(2).focus()
  await expect(section.locator('.expertise-node').nth(2)).toHaveAttribute('data-lit', 'true')
  await expect(section.locator('.expertise-node').nth(2)).toHaveAttribute('aria-pressed', 'false')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await section.locator('.expertise-node').first().focus()
  await expect(section.locator('.expertise-node').first()).toHaveAttribute('data-lit', 'true')
})

test('ícones do mapa respondem ao toque', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, hasTouch: true })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4173/')
  await page.locator('.expertise-node').nth(3).tap()
  await expect(page.locator('.expertise-node').nth(3)).toHaveAttribute('aria-pressed', 'true')
  await context.close()
})
