import { test, expect, type Page } from '@playwright/test'

async function center(page: Page, index: number) {
  const box = (await page.locator('.expertise-node').nth(index).boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}
async function move(page: Page, index: number) {
  const point = await center(page, index)
  await page.mouse.move(point.x, point.y)
}
async function lit(page: Page, indices: number[]) {
  for (let index = 0; index < 4; index++) {
    await expect(page.locator('.expertise-node').nth(index)).toHaveAttribute('data-lit', String(indices.includes(index)))
    await expect(page.locator('.area-link').nth(index)).toHaveAttribute('data-lit', String(indices.includes(index)))
  }
}

for (const origin of [0, 3]) test(`varredura geométrica reversível com origem ${origin}`, async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await page.locator('.expertise-interactive').scrollIntoViewIfNeeded()
  await page.mouse.move(0, 0)
  await move(page, origin)
  await lit(page, [origin])
  // One pointer event jumps across intermediate fields: no dependency on mouseenter order.
  await move(page, 3 - origin)
  await lit(page, [0, 1, 2, 3])
  const returning = origin === 3 ? [1, 2, 3] : [2, 1, 0]
  for (const index of returning) {
    await move(page, index)
    await lit(page, [0, 1, 2, 3].filter(value => value >= Math.min(origin, index) && value <= Math.max(origin, index)))
  }
  await expect(page.locator('.expertise-node[aria-pressed="true"]')).toHaveCount(0)
  await page.mouse.move(0, 0)
  await lit(page, [])
})

test('seleções se acumulam, sincronizam cards, persistem após hover e podem ser limpas', async ({ page }) => {
  await page.goto('/')
  const nodes = page.locator('.expertise-node')
  await nodes.nth(0).click()
  await page.locator('.area-link').nth(2).click()
  await expect(nodes.nth(0)).toHaveAttribute('aria-pressed', 'true')
  await expect(nodes.nth(2)).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.area-link').nth(2)).toHaveAttribute('aria-pressed', 'true')
  await page.mouse.move(0, 0)
  await lit(page, [0, 2])
  await nodes.nth(0).click()
  await page.mouse.move(0, 0)
  await lit(page, [2])
  await page.getByRole('button', { name: 'Limpar seleções' }).click()
  await lit(page, [])
  await expect(page.locator('.expertise-node[aria-pressed="true"]')).toHaveCount(0)
  await nodes.nth(1).focus()
  await expect(nodes.nth(1)).toHaveAttribute('aria-pressed', 'false')
  await page.keyboard.press('Space')
  await nodes.nth(3).focus()
  await page.keyboard.press('Enter')
  await expect(nodes.nth(1)).toHaveAttribute('aria-pressed', 'true')
  await expect(nodes.nth(3)).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(nodes.nth(1)).toHaveAttribute('aria-pressed', 'true')
})

test('toque acumula e desmarca sem hover em movimento reduzido', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, hasTouch: true, reducedMotion: 'reduce' })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:4173/')
    await page.locator('.area-link').nth(0).tap()
    await page.locator('.area-link').nth(3).tap()
    await expect(page.locator('.expertise-node[aria-pressed="true"]')).toHaveCount(2)
    await page.locator('.area-link').nth(0).tap()
    await expect(page.locator('.expertise-node[aria-pressed="true"]')).toHaveCount(1)
    await expect(page.locator('.expertise-node').nth(3)).toHaveCSS('transition-duration', '0s')
    await page.getByRole('button', { name: 'Limpar seleções' }).tap()
    await lit(page, [])
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  } finally { await context.close() }
})
