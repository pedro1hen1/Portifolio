import type { CaseStudy as CaseStudyContent } from '../content/portfolio'
import { InteractiveProjectCard } from './InteractiveProjectCard'
import { useTranslation } from 'react-i18next'

export function CaseStudy({ project, inactive = false, loadImage = true }: { project: CaseStudyContent; inactive?: boolean; loadImage?: boolean }) {
  const { t } = useTranslation()
  return (
    <InteractiveProjectCard titleId={`${project.id}-title`} inactive={inactive}>
      <figure className="case-visual">
        {project.image ? <div className="case-image-window">
          <div className="parallax-layer"><img src={loadImage ? project.image.src : undefined} alt={project.image.alt} width={project.image.width} height={project.image.height} loading={loadImage ? 'eager' : 'lazy'} decoding="async" /></div>
        </div> : <div className="project-concept" role="img" aria-label={`${t('project.concept')}: Jarvis Desktop`}><span className="concept-symbol" aria-hidden="true">◇</span><strong>Jarvis Desktop</strong><span>{t('project.future')}</span></div>}
        <figcaption>{project.image?.caption ?? t('project.concept')}</figcaption>
      </figure>
      <div className="case-content">
        <p className="status"><span aria-hidden="true" />{t(`status.${project.status}`)}</p>
        <h4 id={`${project.id}-title`}>{project.name}</h4>
        <p className="project-summary">{project.summary}</p>
        <ul className="tags" aria-label={t('project.technologies')}>
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        {project.image && <a className="text-link project-action" href={project.image.src}>{t('project.capture')} <span aria-hidden="true">↗</span></a>}
        {project.links?.map(link => <a className="text-link" key={link.url} href={link.url}>{t(`project.${link.label}`)} <span aria-hidden="true">↗</span></a>)}
        <details className="case-details">
          <summary>{t('project.details')}</summary>
          <div className="case-detail"><h5>{t('project.problem')}</h5><p>{project.context}</p></div>
          <div className="case-detail"><h5>{t(project.status === 'prototype' ? 'project.goal' : 'project.solution')}</h5><p>{project.solution}</p></div>
          {project.contribution && <div className="case-detail"><h5>{t('project.contribution')}</h5><p>{project.contribution}</p></div>}
        </details>
      </div>
    </InteractiveProjectCard>
  )
}
