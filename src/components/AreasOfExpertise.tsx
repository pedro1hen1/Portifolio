import { useTranslation } from 'react-i18next'
import type pt from '../locales/pt-BR.json'
import { DataFlowField } from './DataFlowField'

export function AreasOfExpertise() {
  const { t, i18n } = useTranslation()
  const areas = (i18n.getResourceBundle(i18n.resolvedLanguage ?? 'pt-BR', 'translation') as typeof pt).page.areasList
  return <section className="areas-of-expertise" id="atuacao" aria-labelledby="areas-title">
    <div className="areas-heading"><div><h2 id="areas-title">{t('page.areas')}</h2><p>{t('page.areasIntro')}</p></div>
      <div className="expertise-map" aria-hidden="true"><DataFlowField /><span>{t('page.central')}</span></div>
    </div>
    <div className="areas-grid">{areas.map((area, index) => <a className="area-link" key={area.name} href={`#competency-${index}`}><span className="area-dot" aria-hidden="true" /><strong>{area.name}</strong><p>{area.description}</p></a>)}</div>
  </section>
}
