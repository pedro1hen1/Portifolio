import './i18n'
import { useTranslation } from 'react-i18next'
import { publicIdentity, contactChannels, type PortfolioContent } from './content/portfolio'
import type pt from './locales/pt-BR.json'
import { Header } from './components/Header'
import { Button } from './components/Button'
import { Portrait } from './components/Portrait'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { AreasOfExpertise } from './components/AreasOfExpertise'
import { ProjectCarousel } from './components/ProjectCarousel'
import { Education } from './components/Education'
import { education } from './content/education'
import { professionalExperiences } from './content/experience'
import { technicalProjects } from './content/technicalProjects'
import { TechnicalProjects } from './components/TechnicalProjects'

export default function App() {
  const { t, i18n } = useTranslation()
  const copy = i18n.getResourceBundle(i18n.resolvedLanguage ?? 'pt-BR', 'translation') as typeof pt
  const page = copy.page
  const content = copy.content as PortfolioContent
  const name = publicIdentity.name ?? t('brand')
  const contacts = contactChannels.filter(channel => channel.approved && (!channel.locale || channel.locale === i18n.resolvedLanguage))
  const professional = professionalExperiences.filter(entry => entry.kind === 'professional' && entry.approved && entry.visibility === 'public')
  return <>
    <a className="skip-link" href="#conteudo">{t('skip')}</a>
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <section className="container hero" aria-labelledby="hero-title" data-dataflow-host="">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" />{page.intro}</p>
          {publicIdentity.name && <p className="hero-name">{publicIdentity.name}</p>}
          <h1 id="hero-title">{page.title}<br /><span>{page.titleSecond}</span></h1>
          <p className="hero-description">{page.description}</p>
          <div className="actions"><Button href="#atuacao">{page.experienceAction}<span aria-hidden="true">↓</span></Button><Button className="secondary" href="#projetos">{page.projectsAction}<span aria-hidden="true">↗</span></Button></div>
        </div>
        <Portrait />
        <AreasOfExpertise />
      </section>
      <section className="container section about" id="sobre" aria-labelledby="about-title">
        <div className="section-label"><span>01 / {t('nav.sobre')}</span><span>{page.aboutLabel}</span></div>
        <div className="about-grid"><h2 id="about-title">{page.aboutTitle}<br /><em>{page.aboutAccent}</em></h2><div className="about-copy"><p className="lead">{page.aboutLead}</p>{page.aboutParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div>
      </section>
      <section className="section competencies-section" id="competencias" aria-labelledby="competencies-title"><div className="container">
        <div className="section-label"><span>02 / {t('nav.competencias')}</span><span>{page.competenciesLabel}</span></div>
        <div className="section-heading"><h2 id="competencies-title">{page.competenciesTitle}<br /><em>{page.competenciesAccent}</em></h2><p>{page.competenciesDescription}</p></div>
        <div className="competencies-grid">{content.competencies.map((competency, index) => <article className="competency" id={`competency-${index}`} key={competency.name}><div className="competency-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div><h3>{competency.name}</h3><p className="competency-focus">{competency.focus}</p><p>{competency.description}</p><p className="competency-detail">{competency.detail}</p></article>)}</div>
      </div></section>
      <section className="container section" id="experiencia" aria-labelledby="experience-title">
        <div className="section-label"><span>03 / {t('nav.experiencia')}</span><span>{page.experienceLabel}</span></div>
        <div className="experience"><div><h2 id="experience-title">{page.experienceTitle}<br /><em>{page.experienceAccent}</em></h2><p>{page.experienceDescription}</p></div><div>{professional.length ? <ExperienceTimeline experiences={professional} /> : <p className="experience-unavailable">{page.experienceUnavailable}</p>}<details className="authorial-experience"><summary>{page.experienceAuthorial}</summary><ExperienceTimeline experiences={content.experiences} /></details></div></div>
      </section>
      <section className="container section" id="projetos" aria-labelledby="projects-title">
        <div className="section-label"><span>04 / {t('nav.projetos')}</span><span>{page.projectsLabel}</span></div>
        <div className="section-heading"><h2 id="projects-title">{page.projectsTitle}<br /><em>{page.projectsAccent}</em></h2><p>{page.projectsDescription}</p></div>
        <TechnicalProjects studies={technicalProjects} />
        <div className="authorial-heading"><h3>{t('technical.authorial')}</h3><p>{t('technical.authorialIntro')}</p></div>
        <ProjectCarousel projects={content.projects} />
      </section>
      <Education entries={education} />
      <section className="container section" id="servicos" aria-labelledby="services-title">
        <div className="section-label"><span>06 / {t('nav.servicos')}</span><span>{page.servicesLabel}</span></div>
        <div className="section-heading"><h2 id="services-title">{page.servicesTitle}<br /><em>{page.servicesAccent}</em></h2><p>{page.servicesDescription}</p></div>
        <div className="services-list">{content.services.map((service, index) => <article className="service" key={service.title}><span className="service-index">0{index + 1}</span><h3>{service.title}</h3><div><p>{service.description}</p><p className="service-scope">{service.scope}</p></div><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
      </section>
      <section className="container section contact" id="contato" aria-labelledby="contact-title"><div className="section-label"><span>07 / {t('nav.contato')}</span><span>{page.contactLabel}</span></div><div className="contact-content"><p className="eyebrow">{page.contactEyebrow}</p><h2 id="contact-title">{page.contactTitle}<br /><em>{page.contactAccent}</em></h2><p>{page.contactDescription}</p>{contacts.length ? <div className="actions">{contacts.map(channel => <Button className="secondary" href={channel.url} key={channel.url}>{channel.label}<span aria-hidden="true">↗</span></Button>)}</div> : <p className="contact-availability">{page.contactUnavailable}</p>}</div></section>
    </main>
    <footer className="container footer-inner"><a className="brand footer-brand" href="#inicio">{name}<span>{t('brandSub')}</span></a><p>{page.footer}</p><a className="back-top" href="#inicio">{page.backTop}<span aria-hidden="true">↑</span></a></footer>
  </>
}
