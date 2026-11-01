import type { Experience } from '../content/portfolio'

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <ol className="timeline">
      {experiences.map(experience => (
        <li key={`${experience.organization}-${experience.role}-${experience.period}`}>
          <p className="timeline-period">{experience.period}</p>
          <h4>{experience.role}</h4>
          <p className="timeline-context">{experience.organization}</p>
          <p className="timeline-activity">{experience.activity}</p>
          <ul className="tags" aria-label="Tecnologias da experiência">
            {experience.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
          {experience.contributions?.map(contribution => <p className="timeline-contribution" key={contribution}>{contribution}</p>)}
        </li>
      ))}
    </ol>
  )
}
