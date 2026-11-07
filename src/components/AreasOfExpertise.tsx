import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type pt from '../locales/pt-BR.json'

export function AreasOfExpertise() {
  const { t, i18n } = useTranslation()
  const explorer = useRef<HTMLDivElement>(null)
  const pointer = useRef<{ origin: number; destination: number } | null>(null)
  const geometry = useRef<{ left: number; right: number; top: number; bottom: number; index: number }[] | null>(null)
  const [preview, setPreview] = useState<[number, number] | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [selected, setSelected] = useState<number[]>([])
  const copy = i18n.getResourceBundle(i18n.resolvedLanguage ?? 'pt-BR', 'translation') as typeof pt
  const areas = copy.page.areasList
  const competencies = copy.content.competencies
  useEffect(() => {
    geometry.current = null
    if (typeof ResizeObserver === 'undefined') return
    const region = explorer.current!
    const observer = new ResizeObserver(() => { geometry.current = null })
    observer.observe(region)
    region.querySelectorAll('[data-map-field]').forEach(field => observer.observe(field))
    return () => observer.disconnect()
  }, [i18n.resolvedLanguage])
  // Preview e foco apenas iluminam; aria-pressed deve refletir somente uma ativação persistente.
  const isLit = (index: number) => selected.includes(index) || focused === index || !!(preview && index >= Math.min(...preview) && index <= Math.max(...preview))
  function toggle(index: number) {
    setSelected(current => current.includes(index) ? current.filter(value => value !== index) : [...current, index])
  }
  function clearPreview() {
    pointer.current = null
    geometry.current = null
    setPreview(null)
  }
  function sweep(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const region = event.currentTarget.getBoundingClientRect()
    // Coordenadas relativas acompanham scroll; resize e tradução invalidam a geometria sem reler todos os campos a cada pixel.
    if (!geometry.current || typeof ResizeObserver === 'undefined') {
      geometry.current = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[data-map-field]'), field => {
        const rect = field.getBoundingClientRect()
        return { left: rect.left - region.left, right: rect.right - region.left, top: rect.top - region.top, bottom: rect.bottom - region.top, index: Number(field.dataset.mapField) }
      })
    }
    const x = event.clientX - region.left
    const y = event.clientY - region.top
    let nearest = 0
    let distance = Infinity
    // Movimentos rápidos podem saltar pointerenter; os retângulos preservam o intervalo mesmo com cards em várias linhas.
    for (const field of geometry.current) {
      const dx = Math.max(field.left - x, 0, x - field.right)
      const dy = Math.max(field.top - y, 0, y - field.bottom)
      const next = dx * dx + dy * dy
      if (next < distance) { distance = next; nearest = field.index }
    }
    if (pointer.current?.destination === nearest) return
    const start = pointer.current?.origin ?? nearest
    pointer.current = { origin: start, destination: nearest }
    setPreview([start, nearest])
  }
  function focus(index: number, element: HTMLElement) {
    if (element.matches(':focus-visible')) {
      pointer.current = null
      setPreview(null)
      setFocused(index)
    } else setFocused(null)
  }
  return <section className="container section areas-of-expertise" id="atuacao" aria-labelledby="areas-title" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null) }}>
    <div className="section-label"><span>02 / {t('nav.competencias')}</span><span>{t('page.competenciesLabel')}</span></div>
    <div className="areas-heading"><div><h2 id="areas-title">{t('page.areas')}</h2><p>{t('page.areasIntro')}</p></div>
    </div>
    <div className="expertise-explorer" id="competencias" ref={explorer} onPointerMove={sweep} onPointerLeave={clearPreview}>
    <div className="expertise-interactive" role="group" aria-label={t('page.areas')}>
      <svg className="expertise-lines" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">{[100, 300, 500].map((x, index) => <path key={`edge-${x}`} data-lit={isLit(index) && isLit(index + 1)} d={`M${x} 45 H${x + 200}`} />)}{[100, 300, 500, 700].map((x, index) => <path key={x} data-lit={isLit(index)} d={`M${x} 45 V90`} />)}</svg>
      {areas.map((area, index) => <button className="expertise-node" data-map-field={index} data-lit={isLit(index)} type="button" key={index} aria-label={area.name} aria-controls={`competency-${index}`} aria-pressed={selected.includes(index)} onFocus={event => focus(index, event.currentTarget)} onClick={() => toggle(index)}><svg viewBox="0 0 24 24" aria-hidden="true">{[<><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v7c0 4 14 4 14 0V5M5 12v7c0 4 14 4 14 0v-7"/></>,<><rect x="4" y="3" width="16" height="7" rx="1"/><rect x="4" y="14" width="16" height="7" rx="1"/><path d="M7 6h2M7 17h2"/></>,<><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.5 5.5l2 2m9 9 2 2m0-13-2 2m-9 9-2 2"/><circle cx="12" cy="12" r="5"/></>,<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-8-2 10"/></>][index]}</svg></button>)}
    </div>
    <div className="areas-grid">{areas.map((area, index) => <div className="area-card" key={index}>
      <button type="button" className="area-link" data-map-field={index} data-lit={isLit(index)} aria-controls={`competency-${index}`} aria-pressed={selected.includes(index)} onClick={() => toggle(index)} onFocus={event => focus(index, event.currentTarget)}><span className="area-dot" aria-hidden="true" /><strong>{area.name}</strong></button>
      <article className="competency" id={`competency-${index}`} data-map-field={index} data-lit={isLit(index)} aria-labelledby={`competency-title-${index}`}>
        <h3 id={`competency-title-${index}`}>{competencies[index].name}</h3><p className="competency-focus">{competencies[index].focus}</p><p>{competencies[index].description}</p>
      </article>
    </div>)}</div>
    </div>
    <div className="areas-footer"><p>{t('page.areasHint')}</p><button type="button" className="area-clear" disabled={selected.length === 0} onFocus={() => { clearPreview(); setFocused(null) }} onClick={() => { setSelected([]); clearPreview(); explorer.current?.querySelector<HTMLButtonElement>('.area-card:last-child .area-link')?.focus() }}>{t('page.clearAreas')}</button></div>
  </section>
}
