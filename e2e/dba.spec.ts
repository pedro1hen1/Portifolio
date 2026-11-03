import { test, expect } from '@playwright/test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import '../src/i18n'
import { technicalProjects, isPublicTechnicalCase, type TechnicalCaseStudy } from '../src/content/technicalProjects'
import { TechnicalProjects } from '../src/components/TechnicalProjects'
import { ExperienceTimeline } from '../src/components/ExperienceTimeline'
import { publicIdentity, contactChannels } from '../src/content/portfolio'
import App from '../src/App'

test('DBA vem primeiro sem promover planos a evidências ou cargo', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Banco de Dados SQL Servere Infraestrutura Microsoft.')
  await expect(page.locator('.hero .eyebrow')).toContainText('Foco técnico')
  await expect(page.locator('.area-link strong')).toHaveText(['Administração SQL Server', 'Infraestrutura Microsoft', 'Automação de Operações', 'Desenvolvimento de Soluções'])
  await page.getByRole('link', { name: 'Conhecer minha atuação' }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#atuacao$/)
  const main = page.getByRole('main')
  await expect(main).not.toContainText(/DBA Sênior|Arquiteto SQL Server|Microsoft Certified|99\.9%|servidores gerenciados/)
  await expect(page.locator('.technical-projects')).toContainText('Laboratórios em preparação')
  await expect(page.locator('.technical-case')).toHaveCount(0)
  for (const draft of technicalProjects) await expect(main).not.toContainText(draft.title)
  await expect(page.locator('#experiencia')).toContainText('após aprovação')
  await page.locator('.authorial-experience summary').click()
  await expect(page.locator('.timeline')).toContainText('Projeto autoral')
  await page.locator('.carousel-viewport').scrollIntoViewIfNeeded()
  await expect(page.locator('.project-slide[aria-hidden="false"] h4')).toHaveText('Obsidian Chess Lab')
  await expect(page.locator('a[href=""], a[href="#"]')).toHaveCount(0)
})

test('README não valida laboratório nem autoriza resultados medidos', () => {
  const execution = { id: 'run', label: 'Test execution', url: '/test-evidence.txt' as const, kind: 'execution' as const }
  const study: TechnicalCaseStudy = { ...technicalProjects[0], visibility: 'public', approved: true, status: 'lab-validated', source: '/test-source.txt', evidence: [{ id: 'readme', label: 'README', url: '/readme.txt', kind: 'documentation' }], results: [] }
  expect(isPublicTechnicalCase(study)).toBe(false)
  expect(isPublicTechnicalCase({ ...study, status: 'planned', evidence: [execution] })).toBe(false)
  const validated: TechnicalCaseStudy = { ...study, evidence: [execution], validation: { executedAt: '2026-11-02', environment: 'Synthetic test fixture', procedure: 'Fixture validation', evidenceIds: ['run'], checksPassed: true }, results: [{ label: 'Fixture duration', value: 1, unit: 'ms', evidenceId: 'run' }] }
  expect(isPublicTechnicalCase(validated)).toBe(true)
  expect(isPublicTechnicalCase({ ...validated, approved: false })).toBe(false)
  expect(isPublicTechnicalCase({ ...validated, results: [{ ...validated.results[0], evidenceId: 'missing' }] })).toBe(false)
  expect(isPublicTechnicalCase({ ...validated, results: [{ ...validated.results[0], value: NaN }] })).toBe(false)
  expect(renderToStaticMarkup(createElement(TechnicalProjects, { studies: technicalProjects }))).not.toContain('SQL Server Backup &amp; Recovery Lab')
  expect(renderToStaticMarkup(createElement(TechnicalProjects, { studies: [] }))).toContain('Laboratórios em preparação')
  expect(renderToStaticMarkup(createElement(ExperienceTimeline, { experiences: [] }))).not.toContain('<li')
})

test('dados corporativos e contatos não aprovados ficam fora do HTML', () => {
  const html = renderToStaticMarkup(createElement(ExperienceTimeline, { experiences: [{ id: 'private', kind: 'professional', visibility: 'draft', approved: false, organization: 'PRIVATE ORG', role: 'PRIVATE ROLE', period: 'PRIVATE PERIOD', activity: 'PRIVATE ACTIVITY', technologies: [] }] }))
  expect(html).not.toContain('PRIVATE')
  try {
    contactChannels.push({ label: 'UNAPPROVED CONTACT', url: 'https://example.test', kind: 'github', approved: false }, { label: 'EN CV FIXTURE', url: '/test-cv-en.pdf', kind: 'resume', approved: true, locale: 'en-US' })
    const app = renderToStaticMarkup(createElement(App))
    expect(app).not.toContain('UNAPPROVED CONTACT')
    expect(app).not.toContain('EN CV FIXTURE')
    expect(publicIdentity.name).toBeNull()
  } finally { contactChannels.length = 0 }
})

test('Hero mantém título equilibrado com foto e símbolos legíveis', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  expect((await page.locator('.hero h1').boundingBox())!.height).toBeLessThan(200)
  const portrait = (await page.locator('.portrait').boundingBox())!
  expect(portrait.y + portrait.height).toBeLessThan(1000)
  await expect(page.locator('.hero .actions a').last().locator('span')).toHaveText('↗')
})
