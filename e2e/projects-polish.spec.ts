import { test, expect } from '@playwright/test'

test('projetos apresentam uma introdução única e títulos hierárquicos', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#projetos')
  await expect(section.locator('.authorial-heading')).toHaveCount(0)
  await expect(section.locator('.section-heading p')).toContainText('Aplicações e ferramentas')
  await expect(section.locator('.project-slide').first().locator('h3')).toHaveText('Obsidian')
})

test('arrastar sobre texto não seleciona conteúdo e detalhes continuam acessíveis', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
  await expect(page.locator('.project-selector button').first()).toBeEnabled()
  const summary = page.locator('.project-slide[aria-hidden="false"] .project-summary')
  const box = (await summary.boundingBox())!
  await page.mouse.move(box.x + box.width - 10, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + 10, box.y + box.height / 2, { steps: 20 })
  await page.mouse.up()
  await expect(page.getByRole('status')).toHaveText('02 / 03')
  expect(await page.evaluate(() => String(getSelection()))).toBe('')
  const details = page.locator('.project-slide[aria-hidden="false"] details')
  await details.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(details).toHaveAttribute('open', '')
  await page.keyboard.press('Enter')
  await expect(details).not.toHaveAttribute('open', '')
})

test('fundo visual acompanha os cantos do Spotlight nos três projetos', async ({ page }) => {
  for (const width of [375, 1440]) for (const theme of ['light', 'dark']) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.locator('.theme-switcher select').selectOption(theme)
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    await expect(page.locator('.project-selector button').first()).toBeEnabled()
    for (let index = 0; index < 3; index++) {
      await page.locator('.project-selector button').nth(index).click()
      const card = page.locator('.project-slide[aria-hidden="false"] .case-study')
      const visual = card.locator('.case-visual')
      await expect(card).toHaveCSS('border-top-left-radius', '16px')
      await expect(card).toHaveCSS('border-top-right-radius', '16px')
      await expect(visual).toHaveCSS('border-top-left-radius', '15px')
      await expect(visual).toHaveCSS('border-top-right-radius', width < 1024 ? '15px' : '0px')
      await expect(page.locator('.carousel-toolbar')).toHaveCSS('border-bottom-left-radius', '16px')
      await expect(page.locator('.carousel-toolbar')).toHaveCSS('border-bottom-right-radius', '16px')
      await expect(visual).toHaveCSS('overflow', 'visible')
    }
  }
})
