import { useTranslation } from 'react-i18next'
import { isPublicTechnicalCase, type TechnicalCaseStudy } from '../content/technicalProjects'

export function TechnicalProjects({ studies }: { studies: TechnicalCaseStudy[] }) {
  const { t } = useTranslation()
  const visible = studies.filter(isPublicTechnicalCase)
  return <div className="technical-projects" aria-labelledby="technical-title">
    <h3 id="technical-title">{t('technical.title')}</h3>
    <p className="technical-intro">{t('technical.intro')}</p>
    {visible.length ? visible.map(study => <article className="technical-case" key={study.id}>
      <p className="eyebrow">{t(`technical.status.${study.status}`)}</p><h4>{study.title}</h4>
      {study.context && <p>{study.context}</p>}
      <ul className="tags">{study.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
      {study.results.length > 0 && <ul>{study.results.map(result => <li key={result.label}>{result.label}: {result.value} {result.unit}</li>)}</ul>}
      <a className="text-link" href={study.source}>{t('technical.source')}</a>
      <ul>{study.evidence.map(item => <li key={item.id}><a href={item.url}>{item.label}</a></li>)}</ul>
    </article>) : <div className="technical-empty"><p className="eyebrow">{t('technical.preparing')}</p><p>{t('technical.empty')}</p></div>}
  </div>
}
