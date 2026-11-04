import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('conteúdo ativo mantém opacidade e contraste nas trocas', async ({ page }) => {
  test.setTimeout(90000)
  for (const theme of ['dark', 'light']) for (const motion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion: motion })
    await page.goto('/')
    await page.locator('select').selectOption(theme)
    await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
    for (const index of [1, 2, 0, 2, 1]) {
      await page.locator('.project-selector button').nth(index).click()
      await expect(page.getByRole('status')).toHaveText(`0${index + 1} / 03`)
      for (const delay of [0, 50, 150]) {
        if (delay) await page.waitForTimeout(delay)
        const slide = page.locator('.project-slide[aria-hidden="false"]')
        await expect(slide).toHaveCSS('opacity', '1')
        const violations = (await new AxeBuilder({page}).include('.project-carousel').withTags(['wcag2a','wcag2aa']).analyze()).violations
        expect(violations).toEqual([])
      }
      await expect(page.locator('.project-slide[aria-hidden="true"] article[inert]')).toHaveCount(2)
    }
  }
})
