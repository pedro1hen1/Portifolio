import { useTranslation } from 'react-i18next'
import type { EducationEntry } from '../content/education'

export function Education({ entries }: { entries: EducationEntry[] }) {
  const { t } = useTranslation()
  const visible = entries.filter(entry => entry.visibility === 'public' && entry.editorialState !== 'pending')
  function renderEntry(entry: EducationEntry) {
    return <article className="education-entry" data-credential={entry.id} data-category={entry.category} key={entry.id}>
      {entry.category !== 'study' && <p className="education-category">{t(`education.categories.${entry.category}`)}</p>}
      <h4>{entry.title}</h4>
      {entry.institution && <p className="education-institution">{entry.institution}</p>}
      {entry.category !== 'study' && <p>{t(`education.descriptions.${entry.id}`)}</p>}
      {(entry.completion || entry.date) && <p className="education-meta">{entry.completion && <span>{t(`education.completion.${entry.completion}`)}</span>}{entry.date && <span>{entry.date}</span>}</p>}
      {entry.validationUrl && <a className="text-link" href={entry.validationUrl}>{t('education.validate')}</a>}
    </article>
  }
  return <section className="container section" id="formacao" aria-labelledby="education-title">
    <div className="section-label"><span>05 / {t('nav.formacao')}</span><span>{t('education.label')}</span></div>
    <div className="section-heading"><h2 id="education-title">{t('education.title')}</h2><p>{t('education.intro')}</p></div>
    <div className="education-grid">
      <div className="education-academic"><h3>{t('education.academic')}</h3>{visible.filter(entry => entry.category === 'degree' || entry.category === 'postgraduate').map(renderEntry)}</div>
      <div className="education-secondary">
        <div><h3>{t('education.certifications')}</h3>{visible.filter(entry => entry.category === 'certification').map(renderEntry)}</div>
        <div><h3>{t('education.training')}</h3>{visible.filter(entry => entry.category === 'training').map(renderEntry)}</div>
        <div><h3>{t('education.studies')}</h3><p className="education-studies-note">{t('education.categories.study')}</p><div className="education-studies">{visible.filter(entry => entry.category === 'study').map(renderEntry)}</div></div>
      </div>
    </div>
  </section>
}
