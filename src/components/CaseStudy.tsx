import type { CaseStudy as CaseStudyContent } from '../content/portfolio'
import { InteractiveProjectCard } from './InteractiveProjectCard'

export function CaseStudy({ project }: { project: CaseStudyContent }) {
  return (
    <InteractiveProjectCard titleId={`${project.id}-title`}>
      <figure className="case-visual">
        <div className="case-image-window">
          <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" decoding="async" />
        </div>
        <figcaption>{project.image.caption}</figcaption>
      </figure>
      <div className="case-content">
        <p className="status"><span aria-hidden="true" />{project.status}</p>
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <div className="case-detail"><h4>Problema</h4><p>{project.context}</p></div>
        <div className="case-detail"><h4>O que foi desenvolvido</h4><p>{project.solution}</p></div>
        <div className="case-detail"><h4>Minha contribuição</h4><p>{project.contribution}</p></div>
        <ul className="tags" aria-label="Tecnologias do projeto">
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        <a className="text-link project-action" href={project.image.src}>Ver captura da interface <span aria-hidden="true">↗</span></a>
        {project.links?.map(link => <a className="text-link" key={link.url} href={link.url}>{link.label} <span aria-hidden="true">↗</span></a>)}
      </div>
    </InteractiveProjectCard>
  )
}
