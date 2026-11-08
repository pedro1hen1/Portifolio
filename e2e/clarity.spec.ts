import { test, expect } from '@playwright/test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import App from '../src/App'
import { publicIdentity, contactChannels } from '../src/content/portfolio'

test('encontra especialidades, evidências e experiência pela navegação', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Banco de Dados')
  await expect(page.locator('.hero')).toContainText('SQL Server')
  const navigation = page.getByRole('navigation', { name: 'Principal' })
  await navigation.getByRole('link', { name: 'Experiência', exact: true }).click()
  await expect(page).toHaveURL(/#experiencia$/)
  await expect(page.locator('#experiencia .authorial-experience')).toHaveCount(0)
  await navigation.getByRole('link', { name: 'Atuação' }).click()
  await expect(page.locator('#competencias')).toContainText('React · TypeScript · Dashboards')
  await expect(page.locator('#competencias')).toContainText('SQL Server · T-SQL · Query Tuning · Backup & Recovery')
  await expect(page.locator('#competencias')).toContainText('Active Directory · Entra ID · Intune')
  await navigation.getByRole('link', { name: 'Contato' }).click()
  await expect(page.locator('#contato a[href="#servicos"]')).toHaveCount(0)
  await expect(page.locator('#contato a')).toHaveCount(2)
  await expect(page.locator('#contato').getByRole('link', { name: 'Conversar pelo LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/pedro1hen1/')
  await expect(page.locator('.hero-name')).toHaveCount(0)
  await expect(page.locator('header .brand')).toHaveAccessibleName('Pedro Silva SQL Server & Infraestrutura Microsoft')
  const levels = await page.locator('h1, h2, h3, h4, h5').evaluateAll(headings => headings.map(heading => Number(heading.tagName.slice(1))))
  expect(levels.every((level, index) => index === 0 || level <= levels[index - 1] + 1)).toBe(true)
})

test('prepara identidade e contatos sem publicar dados de teste no site', async ({ page }) => {
  const original = { ...publicIdentity }
  try {
    publicIdentity.name = 'Nome de teste'
    publicIdentity.signature = 'NT.'
    contactChannels.push({ label: 'Canal de teste', url: 'https://example.test/perfil', kind: 'github', approved: true })
    await page.setContent(renderToStaticMarkup(createElement(App)))
    await expect(page.locator('header .brand')).toContainText('Nome de teste')
    await expect(page.locator('.brand-signature')).toHaveText('NT.')
    const action = page.locator('#contato').getByRole('link', { name: 'Canal de teste' })
    await expect(action).toHaveAttribute('href', 'https://example.test/perfil')
    await expect(action).not.toHaveAttribute('target', '_blank')
    await expect(page.locator('.contact-availability')).toHaveCount(0)
  } finally {
    Object.assign(publicIdentity, original)
    contactChannels.pop()
  }
})

test('em movimento reduzido o reveal do projeto permanece estático com foco visível', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const card = page.locator('.project-slide[aria-hidden="false"] .interactive-project-card')
  await card.hover()
  await expect(card.locator('img')).toHaveCSS('transform', 'none')
  const action = card.getByRole('link', { name: 'Ver captura da interface' })
  await action.focus()
  await expect(action).toHaveCSS('outline-style', 'solid')
  await expect(card.locator('img')).toHaveCSS('transform', 'none')
})

test('oferece LinkedIn e currículo disponível nos dois idiomas', async ({ page, request }) => {
  await page.goto('/')
  const contact = page.locator('#contato')
  await expect(contact.getByRole('link', { name: 'Conversar pelo LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/pedro1hen1/')
  await expect(contact).toContainText('Novas conexões, novos projetos.')
  const resume = contact.getByRole('link', { name: 'Baixar currículo (PDF)' })
  await expect(resume).toHaveAttribute('download', '')
  const response = await request.get('/curriculo/pedro-henrique-silva-dba-sql-server.pdf')
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(contact.getByRole('link', { name: 'Connect on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/pedro1hen1/')
  await expect(contact).toContainText('New connections, new projects.')
  await expect(contact.getByRole('link', { name: 'Download résumé (PDF)' })).toHaveAttribute('download', '')
  await expect(contact.getByRole('link')).toHaveCount(2)
})
