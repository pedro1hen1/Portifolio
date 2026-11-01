import { test, expect, type ElementHandle } from '@playwright/test'
import { attachDataFlowMotion } from '../src/components/attachDataFlowMotion'

test('move a constelação com amplitude limitada e retorna ao repouso', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  const field = page.locator('.dataflow-field')
  await expect(field).toBeVisible()
  await expect(field).toHaveAttribute('aria-hidden', 'true')
  const motion = field
  const hero = (await page.locator('.hero').boundingBox())!
  await page.mouse.move(hero.x + hero.width * .9, hero.y + hero.height * .8)
  await expect(motion).not.toHaveCSS('transform', 'none')
  const offset = await motion.evaluate(element => {
    const matrix = new DOMMatrixReadOnly(getComputedStyle(element).transform)
    return [matrix.m41, matrix.m42]
  })
  expect(Math.abs(offset[0])).toBeLessThanOrEqual(20)
  expect(Math.abs(offset[1])).toBeLessThanOrEqual(10)
  await expect.poll(() => motion.evaluate(element => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41)).toBeGreaterThan(12)
  await page.mouse.move(0, 0)
  await expect(motion).toHaveCSS('transform', 'none')
  await page.setViewportSize({ width: 375, height: 900 })
  await expect(field).toBeVisible()
  await expect(motion).toHaveCSS('transform', 'none')
})

test('cancela frames e remove listeners no cleanup após desmontagem', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setContent('<section data-dataflow-host style="width:800px;height:400px"><svg width="520" height="112"><g data-flow-motion transform="translate(0 0)"><circle cx="40" cy="40" r="3" /></g></svg></section>')
  const probe = await page.evaluateHandle(() => {
    const state = { pending: new Set<number>(), boundsReads: 0 }
    const request = requestAnimationFrame.bind(window)
    const cancel = cancelAnimationFrame.bind(window)
    window.requestAnimationFrame = callback => {
      const id = request(time => { state.pending.delete(id); callback(time) })
      state.pending.add(id)
      return id
    }
    window.cancelAnimationFrame = id => { state.pending.delete(id); cancel(id) }
    const host = document.querySelector('section')!
    const getBounds = host.getBoundingClientRect.bind(host)
    host.getBoundingClientRect = () => { state.boundsReads++; return getBounds() }
    return state
  })
  const field = (await page.$('svg')) as ElementHandle<SVGSVGElement>
  const cleanup = await field.evaluateHandle(attachDataFlowMotion)
  const cdp = await page.context().newCDPSession(page)
  const { result } = await cdp.send('Runtime.evaluate', { expression: 'document.querySelector("section")' })
  const listeners = async () => (await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId! })).listeners.filter(listener => listener.type.startsWith('pointer'))
  expect(await listeners()).toHaveLength(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(async () => (await listeners()).length).toBe(3)
  await page.evaluate(() => {
    const host = document.querySelector('section')!
    for (let index = 0; index < 100; index++) host.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: 700 + index, clientY: 300 }))
  })
  expect(await probe.evaluate(state => state.pending.size)).toBeLessThanOrEqual(1)
  expect(await probe.evaluate(state => state.boundsReads)).toBeLessThan(4)
  await expect.poll(() => probe.evaluate(state => state.pending.size)).toBe(0)
  await page.evaluate(() => document.querySelector('section')!.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: 20, clientY: 20 })))
  await field.evaluate(svg => svg.remove())
  await cleanup.evaluate(dispose => dispose())
  expect(await listeners()).toHaveLength(0)
  expect(await probe.evaluate(state => state.pending.size)).toBe(0)
  expect(await field.evaluate(svg => svg.style.transform)).toBe('')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  expect(await listeners()).toHaveLength(0)
  expect(await probe.evaluate(state => state.pending.size)).toBe(0)
})

test('respeita mudanças de movimento reduzido durante a sessão', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const motion = page.locator('[data-flow-motion]')
  const hero = (await page.locator('.hero').boundingBox())!
  await page.mouse.move(hero.x + hero.width * .9, hero.y + hero.height * .7)
  await expect(motion).not.toHaveCSS('transform', 'none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(motion).toHaveCSS('transform', 'none')
  await expect(page.locator('.dataflow-field')).toBeVisible()
  await page.mouse.move(hero.x + 5, hero.y + 5)
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
  await expect(motion).toHaveCSS('transform', 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.mouse.move(hero.x + hero.width * .85, hero.y + hero.height * .75)
  await expect(motion).not.toHaveCSS('transform', 'none')
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 })
  await expect(page.locator('.dataflow-field')).toBeVisible()
  await expect(motion).toHaveCSS('transform', 'none')
})

test('oculta a decoração em touch sem remover conteúdo ou navegação', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 900 }, hasTouch: true, isMobile: true })
  try {
    const page = await context.newPage()
    await page.goto('http://127.0.0.1:4173/')
    await expect(page.locator('.dataflow-field')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('.portrait img')).toHaveJSProperty('complete', true)
    await page.getByRole('link', { name: 'Explorar projetos' }).tap()
    await expect(page).toHaveURL(/#projetos$/)
  } finally { await context.close() }
})

test('destaca o projeto por hover e foco com ação real e alvo estável', async ({ page, request }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const card = page.locator('.project-slide[aria-hidden="false"] .interactive-project-card')
  const action = card.getByRole('link', { name: 'Ver captura da interface' })
  await card.scrollIntoViewIfNeeded()
  await expect(page.locator('.carousel-controls button').last()).toBeEnabled()
  await expect(action).toBeVisible()
  const position = await action.evaluate(link => [(link as HTMLAnchorElement).offsetLeft, (link as HTMLAnchorElement).offsetTop])
  await card.hover()
  await expect(card).toHaveCSS('border-top-color', 'rgb(84, 198, 192)')
  await expect(card.locator('img')).not.toHaveCSS('transform', 'none')
  expect(await action.evaluate(link => [(link as HTMLAnchorElement).offsetLeft, (link as HTMLAnchorElement).offsetTop])).toEqual(position)
  await page.mouse.move(0, 0)
  await action.focus()
  await expect(card).toHaveCSS('border-top-color', 'rgb(84, 198, 192)')
  await expect(action).toHaveCSS('outline-style', 'solid')
  await expect(card.locator('img')).not.toHaveCSS('transform', 'none')
  const destination = (await action.getAttribute('href'))!
  expect((await request.get(destination)).ok()).toBe(true)
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(new RegExp(destination.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'))
})
