import type { Experience } from '../content/portfolio'
import { useTranslation } from 'react-i18next'

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  const { t } = useTranslation()
  return (
    <ol className="timeline">
      {experiences.filter(experience => experience.approved && experience.visibility === 'public').map(experience => (
        <li key={experience.id} data-current={experience.current || undefined}>
          <details className="timeline-entry" open={experience.current}>
            <summary className="timeline-summary">
              <h3>
                <span className="timeline-heading">
                  <span className="timeline-period">{experience.period}</span>
                  <span className="timeline-context">{experience.organization}</span>
                  <span>{experience.role}</span>
                </span>
                <span className="timeline-toggle" aria-hidden="true" />
              </h3>
            </summary>
            <div className="timeline-body">
              <p className="timeline-activity">{experience.activity}</p>
              {experience.area && <p>{experience.area}</p>}
              {experience.responsibilities?.map(item => <p key={item}>{item}</p>)}
              {experience.challenges?.map(item => <p key={item}>{item}</p>)}
              <ul className="tags" aria-label={t('experienceTech')}>
                {experience.technologies.map(technology => <li key={technology}>{technology}</li>)}
              </ul>
              {experience.contributions?.map(contribution => <p className="timeline-contribution" key={contribution}>{contribution}</p>)}
            </div>
          </details>
        </li>
      ))}
    </ol>
  )
}
