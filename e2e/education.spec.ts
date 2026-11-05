import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import '../src/i18n'
import { Education } from '../src/components/Education'
import { education } from '../src/content/education'

test('formação é encontrada por teclado e distingue as credenciais', async ({ page }) => {
  await page.goto('/')
  const link = page.getByRole('navigation').getByRole('link', { name: 'Formação', exact: true })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#formacao$/)
  const section = page.locator('#formacao')
  await expect(section).toBeInViewport()
  await expect(section.getByRole('heading', { name: 'Formação acadêmica' })).toBeVisible()
  await expect(section.locator('[data-credential="ads"]')).toContainText('Concluída')
  await expect(section.locator('[data-credential="data-science"]')).toContainText('Concluída')
  await expect(section.locator('[data-credential="data-science"]')).toContainText('2025')
  await expect(section.locator('[data-category="certification"]')).toContainText('ITIL 4 Foundation')
  await expect(section.locator('[data-category="training"]')).toHaveCount(2)
  for (const item of await section.locator('[data-category="training"]').all()) await expect(item).not.toContainText(/Administrator Associate|Certificação profissional/)
  await expect(section).not.toContainText(/lato sensu|\bID:/)
  await expect(section.locator('a')).toHaveCount(0)
})

test('formação PT/EN é acessível nos temas e seis resoluções', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('/')
  for (const language of ['pt-BR', 'en-US']) {
    if (language === 'en-US') await page.getByRole('button', { name: 'English' }).click()
    const section = page.locator('#formacao')
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(language === 'pt-BR' ? 'Formação e especialização' : 'Education & Professional Development')
    await expect(section).toContainText('Análise e Desenvolvimento de Sistemas')
    await expect(section).toContainText('ITIL 4 Foundation')
    await expect(page.getByRole('navigation').getByRole('link', { name: language === 'pt-BR' ? 'Formação' : 'Education', exact: true })).toHaveAttribute('href', '#formacao')
    for (const theme of ['dark', 'light']) {
      await page.locator('select').selectOption(theme)
      for (const width of [320, 375, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 1000 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
        const links = page.getByRole('navigation').getByRole('link')
        await expect(links).toHaveCount(5)
        for (const link of await links.all()) expect((await link.boundingBox())!.width).toBeGreaterThan(0)
        const nav = (await page.getByRole('navigation').boundingBox())!
        const controls = (await page.locator('.header-controls').boundingBox())!
        expect(nav.x + nav.width <= controls.x || controls.x + controls.width <= nav.x || nav.y + nav.height <= controls.y || controls.y + controls.height <= nav.y).toBe(true)
      }
      await section.scrollIntoViewIfNeeded()
      const results = await new AxeBuilder({ page }).include('#formacao').analyze()
      expect(results.violations).toEqual([])
    }
  }
})

test('rascunhos e credenciais pendentes não entram no HTML público', () => {
  const base = education[0]
  const html = renderToStaticMarkup(createElement(Education, { entries: [
    ...education,
    { ...base, id: 'draft', title: 'Hidden draft qualification', visibility: 'draft' },
    { ...base, id: 'pending', title: 'Unapproved qualification', editorialState: 'pending' },
  ] }))
  expect(html).not.toContain('Hidden draft qualification')
  expect(html).not.toContain('Unapproved qualification')
  expect(html).toContain('Faculdade Projeção')
  expect(html).toContain('Gran Faculdade')
  expect(education.filter(entry => entry.completion)).toEqual([expect.objectContaining({ id: 'ads', completion: 'completed' }), expect.objectContaining({ id: 'data-science', completion: 'completed' })])
})

