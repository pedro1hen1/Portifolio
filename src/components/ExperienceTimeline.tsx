import type { Experience } from '../content/portfolio'
import { useTranslation } from 'react-i18next'

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  const { t } = useTranslation()
  return (
    <ol className="timeline">
      {experiences.map(experience => (
        <li key={`${experience.organization}-${experience.role}-${experience.period}`}>
          <p className="timeline-period">{experience.period}</p>
          <h3>{experience.role}</h3>
          <p className="timeline-context">{experience.organization}</p>
          <p className="timeline-activity">{experience.activity}</p>
          <ul className="tags" aria-label={t('experienceTech')}>
            {experience.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
          {experience.contributions?.map(contribution => <p className="timeline-contribution" key={contribution}>{contribution}</p>)}
        </li>
      ))}
    </ol>
  )
}
