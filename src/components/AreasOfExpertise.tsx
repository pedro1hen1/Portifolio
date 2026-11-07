import { useTranslation } from 'react-i18next'
import { useRef, useState, type PointerEvent } from 'react'
import type pt from '../locales/pt-BR.json'

export function AreasOfExpertise() {
  const { t, i18n } = useTranslation()
  const origin = useRef<number | null>(null)
  const [preview, setPreview] = useState<[number, number] | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const [selected, setSelected] = useState<number[]>([])
  const areas = (i18n.getResourceBundle(i18n.resolvedLanguage ?? 'pt-BR', 'translation') as typeof pt).page.areasList
  // Preview e foco apenas iluminam; aria-pressed deve refletir somente uma ativação persistente.
  const isLit = (index: number) => selected.includes(index) || focused === index || !!(preview && index >= Math.min(...preview) && index <= Math.max(...preview))
  function toggle(index: number) {
    setSelected(current => current.includes(index) ? current.filter(value => value !== index) : [...current, index])
  }
  function clearPreview() {
    origin.current = null
    setPreview(null)
    setFocused(null)
  }
  function sweep(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    let nearest = 0
    let distance = Infinity
    // Movimentos rápidos podem saltar pointerenter; os retângulos preservam o intervalo mesmo com cards em várias linhas.
    for (const field of event.currentTarget.querySelectorAll<HTMLElement>('[data-map-field]')) {
      const rect = field.getBoundingClientRect()
      const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right)
      const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom)
      const next = dx * dx + dy * dy
      if (next < distance) { distance = next; nearest = Number(field.dataset.mapField) }
    }
    origin.current ??= nearest
    const start = origin.current
    setFocused(null)
    setPreview(current => current?.[0] === start && current[1] === nearest ? current : [start, nearest])
  }
  return <section className="areas-of-expertise" id="atuacao" aria-labelledby="areas-title" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null) }}>
    <div className="areas-heading"><div><h2 id="areas-title">{t('page.areas')}</h2><p>{t('page.areasIntro')}</p></div>
    </div>
    <div className="expertise-explorer" onPointerMove={sweep} onPointerLeave={clearPreview}>
    <div className="expertise-interactive" role="group" aria-label={t('page.areas')}>
      <svg className="expertise-lines" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">{[100, 300, 500].map((x, index) => <path key={`edge-${x}`} data-lit={isLit(index) && isLit(index + 1)} d={`M${x} 45 H${x + 200}`} />)}{[100, 300, 500, 700].map((x, index) => <path key={x} data-lit={isLit(index)} d={`M${x} 45 V90`} />)}</svg>
      {areas.map((area, index) => <button className="expertise-node" data-map-field={index} data-lit={isLit(index)} type="button" key={index} aria-label={area.name} aria-pressed={selected.includes(index)} onFocus={event => setFocused(event.currentTarget.matches(':focus-visible') ? index : null)} onClick={() => toggle(index)}><svg viewBox="0 0 24 24" aria-hidden="true">{[<><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v7c0 4 14 4 14 0V5M5 12v7c0 4 14 4 14 0v-7"/></>,<><rect x="4" y="3" width="16" height="7" rx="1"/><rect x="4" y="14" width="16" height="7" rx="1"/><path d="M7 6h2M7 17h2"/></>,<><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.5 5.5l2 2m9 9 2 2m0-13-2 2m-9 9-2 2"/><circle cx="12" cy="12" r="5"/></>,<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-8-2 10"/></>][index]}</svg></button>)}
    </div>
    <div className="areas-grid">{areas.map((area, index) => <div className="area-card" key={index}><button type="button" className="area-link" data-map-field={index} data-lit={isLit(index)} aria-pressed={selected.includes(index)} onClick={() => toggle(index)} onFocus={event => setFocused(event.currentTarget.matches(':focus-visible') ? index : null)}><span className="area-dot" aria-hidden="true" /><strong>{area.name}</strong><span className="area-description">{area.description}</span></button><a className="area-details" href={`#competency-${index}`} aria-label={`${t('page.areaTools')}: ${area.name}`}>{t('page.areaTools')} <span aria-hidden="true">↗</span></a></div>)}</div>
    </div>
    <div className="areas-footer"><p>{t('page.areasHint')}</p><button type="button" className="area-clear" disabled={selected.length === 0} onClick={() => { setSelected([]); clearPreview() }}>{t('page.clearAreas')}</button></div>
  </section>
}
