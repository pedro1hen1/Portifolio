import type { CaseStudy as CaseStudyContent } from '../content/portfolio'

export function CaseStudy({ project }: { project: CaseStudyContent }) {
  return (
    <article className="case-study" aria-labelledby={`${project.id}-title`}>
      <figure className="case-visual">
        <div className="case-image-window">
          <img src={project.image.src} alt={project.image.alt} width="1440" height="3108" loading="lazy" />
        </div>
        <figcaption>{project.image.caption}</figcaption>
      </figure>
      <div className="case-content">
        <p className="status"><span aria-hidden="true" />{project.status}</p>
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <p className="case-objective">{project.objective}</p>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Tecnologias do projeto">
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        {project.links?.map(link => <a className="text-link" key={link.url} href={link.url}>{link.label} <span aria-hidden="true">↗</span></a>)}
      </div>
    </article>
  )
}
