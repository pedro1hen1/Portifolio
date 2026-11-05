import { test, expect } from '@playwright/test'

test('technical studies are clearly separate from professional certification', async ({ page }) => {
  await page.goto('/')
  const education = page.locator('#formacao')
  await expect(education.getByText('PostgreSQL', { exact: true })).toBeVisible()
  await expect(education.getByText('Oracle Database', { exact: true })).toBeVisible()
  await expect(education.getByText('Áreas de estudo', { exact: true })).toBeVisible()
  await expect(page.locator('#experiencia')).toContainText('SEST SENAT')
  await expect(page.getByRole('banner')).toContainText('Pedro Silva.')
  await expect(page.getByRole('navigation', { name: 'Principal' }).locator('a')).toHaveCount(5)
})

test('trajetória profissional pública permanece disponível nos dois idiomas', async ({ page }) => {
  await page.goto('/')
  const entries = page.locator('#experiencia .timeline > li')
  await expect(entries).toHaveCount(4)
  await expect(entries.nth(0)).toContainText('SEST SENAT')
  await expect(entries.nth(0)).toContainText('Analista de TI Júnior')
  await expect(entries.nth(1)).toContainText('GRAN')
  await expect(entries.nth(2)).toContainText('CONNECTCOM')
  await expect(entries.nth(3)).toContainText('CENTRAL IT')
  await expect(page.locator('#experiencia')).not.toContainText('em revisão')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(entries.nth(0)).toContainText('Junior IT Analyst')
  await expect(entries.nth(0)).toContainText('September 2024')
})
