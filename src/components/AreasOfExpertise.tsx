import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import type pt from '../locales/pt-BR.json'

export function AreasOfExpertise() {
  const { t, i18n } = useTranslation()
  const [active, setActive] = useState<number | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const areas = (i18n.getResourceBundle(i18n.resolvedLanguage ?? 'pt-BR', 'translation') as typeof pt).page.areasList
  return <section className="areas-of-expertise" id="atuacao" aria-labelledby="areas-title" data-active-area={active ?? selected ?? undefined} onPointerLeave={() => setActive(null)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null) }}>
    <div className="areas-heading"><div><h2 id="areas-title">{t('page.areas')}</h2><p>{t('page.areasIntro')}</p></div>
    </div>
    <div className="expertise-interactive" role="group" aria-label={t('page.areas')}>
      <svg className="expertise-lines" viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true"><path className="expertise-backbone" d="M100 45 H700" />{[100, 300, 500, 700].map((x, index) => <path key={x} data-area={index} d={`M${x} 45 V90`} />)}</svg>
      {areas.map((area, index) => <button className="expertise-node" data-area={index} type="button" key={area.name} aria-label={area.name} aria-pressed={selected === index} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setSelected(selected === index ? null : index)}><svg viewBox="0 0 24 24" aria-hidden="true">{[<><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v7c0 4 14 4 14 0V5M5 12v7c0 4 14 4 14 0v-7"/></>,<><rect x="4" y="3" width="16" height="7" rx="1"/><rect x="4" y="14" width="16" height="7" rx="1"/><path d="M7 6h2M7 17h2"/></>,<><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.5 5.5l2 2m9 9 2 2m0-13-2 2m-9 9-2 2"/><circle cx="12" cy="12" r="5"/></>,<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-8-2 10"/></>][index]}</svg></button>)}
    </div>
    <div className="areas-grid">{areas.map((area, index) => <a className="area-link" data-area={index} key={area.name} href={`#competency-${index}`} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onTouchStart={() => setActive(index)}><span className="area-dot" aria-hidden="true" /><strong>{area.name}</strong><p>{area.description}</p></a>)}</div>
  </section>
}
