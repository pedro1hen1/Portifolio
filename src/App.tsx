import { competencies, experiences, projects, services, publicIdentity, contactChannels } from './content/portfolio'
import { CaseStudy } from './components/CaseStudy'
import { Portrait } from './components/Portrait'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { DataFlowField } from './components/DataFlowField'

export default function App() {
  const name = publicIdentity.name ?? 'Portfólio pessoal'
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" id="inicio">
        <div className="container header-inner">
          <a className="brand" href="#inicio">{publicIdentity.signature && <b className="brand-signature">{publicIdentity.signature} </b>}{name}<span>Dados & Infraestrutura</span></a>
          <nav aria-label="Principal">
            <ul>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#experiencia">Experiência</a></li>
              <li><a href="#competencias">Competências</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a className="nav-contact" href="#contato">Contato <span aria-hidden="true">↗</span></a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className="container hero" aria-labelledby="hero-title" data-dataflow-host="">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true" />Banco de Dados · Infraestrutura · Desenvolvimento</p>
            {publicIdentity.name && <p className="hero-name">{publicIdentity.name}</p>}
            <p className="hero-introduction">SQL Server · Infraestrutura Microsoft · Automação</p>
            <h1 id="hero-title">Banco de Dados<br />e Infraestrutura.<br /><span>Soluções tecnológicas.</span></h1>
            <p className="hero-description">Especialista em Banco de Dados e Infraestrutura, com atuação voltada à automação e ao desenvolvimento de soluções empresariais.</p>
            <div className="actions">
              <a className="button" href="#projetos">Explorar projetos <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href="#experiencia">Conhecer experiência <span aria-hidden="true">↓</span></a>
            </div>
            <div className="dataflow-panel"><p className="dataflow-instruction">DataFlow <span>Mova o mouse nesta apresentação</span></p><DataFlowField /></div>
          </div>
          <Portrait />
        </section>

        <section className="container section about" id="sobre" aria-labelledby="about-title">
          <div className="section-label"><span>01 / SOBRE</span><span>Atuação e evidências</span></div>
          <div className="about-grid"><h2 id="about-title">Dados, ambientes<br />e aplicações.<br /><em>Do escopo à solução.</em></h2><div className="about-copy"><p className="lead">Meu foco está em SQL Server, infraestrutura Microsoft e soluções para empresas.</p><p>Este portfólio reúne as especialidades que apresento e um projeto autoral que pode ser verificado. Em cada caso, você encontra o problema, o que foi desenvolvido e minha participação.</p><p>As tecnologias demonstradas no projeto estão identificadas separadamente das especialidades profissionais.</p></div></div>
        </section>

        <section className="container section" id="experiencia" aria-labelledby="experience-title">
          <div className="section-label"><span>02 / EXPERIÊNCIA</span><span>Participação documentada</span></div>
          <div className="experience"><div><h2 id="experience-title">Experiência<br /><em>em projetos.</em></h2><p>Projeto autoral, com escopo, tecnologias e participação documentados.</p></div><ExperienceTimeline experiences={experiences} /></div>
        </section>

        <section className="section competencies-section" id="competencias" aria-labelledby="competencies-title"><div className="container">
          <div className="section-label"><span>03 / COMPETÊNCIAS</span><span>Tecnologias e contexto</span></div>
          <div className="section-heading"><h2 id="competencies-title">Especialidades<br /><em>e tecnologias.</em></h2><p>Áreas de atuação declaradas e ferramentas utilizadas neste portfólio. A listagem não atribui nível avançado ou experiência corporativa a cada tecnologia.</p></div>
          <div className="competencies-grid">{competencies.map((competency, index) => <article className="competency" key={competency.name}><div className="competency-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div><h3>{competency.name}</h3><p className="competency-focus">{competency.focus}</p><p>{competency.description}</p><p className="competency-detail">{competency.detail}</p></article>)}</div>
        </div></section>

        <section className="container section" id="projetos" aria-labelledby="projects-title">
          <div className="section-label"><span>04 / PROJETOS</span><span>Veja o que foi feito</span></div>
          <div className="section-heading"><h2 id="projects-title">Projetos com<br /><em>evidências.</em></h2><p>Problema, implementação e minha contribuição. A captura mostra uma versão real do projeto, identificada pela etapa de desenvolvimento.</p></div>
          {projects.map(project => <CaseStudy project={project} key={project.id} />)}
        </section>

        <section className="container section" id="servicos" aria-labelledby="services-title">
          <div className="section-label"><span>05 / SERVIÇOS</span><span>Escopos para contratação</span></div>
          <div className="section-heading"><h2 id="services-title">Como posso<br /><em>ajudar seu projeto.</em></h2><p>Frentes para contratação, com prazo, acesso e entregáveis definidos após avaliação técnica.</p></div>
          <div className="services-list">{services.map((service, index) => <article className="service" key={service.title}><span className="service-index">0{index + 1}</span><h3>{service.title}</h3><div><p>{service.description}</p><p className="service-scope">{service.scope}</p></div><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
        </section>

        <section className="container section contact" id="contato" aria-labelledby="contact-title"><div className="section-label"><span>06 / CONTATO</span><span>Recrutamento e projetos</span></div><div className="contact-content"><p className="eyebrow">Contato profissional</p><h2 id="contact-title">Vamos conversar<br /><em>sobre sua necessidade.</em></h2><p>Para recrutamento, informe a oportunidade e a área de atuação. Para um projeto, descreva o problema e o que espera receber.</p>{contactChannels.length > 0 ? <div className="actions">{contactChannels.map(channel => <a className="button secondary" href={channel.url} key={channel.url}>{channel.label}<span aria-hidden="true">↗</span></a>)}</div> : <p className="contact-availability">Os canais diretos de contato ainda não estão disponíveis nesta versão.</p>}</div></section>
      </main>
      <footer className="container footer-inner"><a className="brand footer-brand" href="#inicio">{name}<span>Dados & Infraestrutura</span></a><p>Banco de Dados · Infraestrutura · Soluções Tecnológicas</p><a className="back-top" href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></a></footer>
    </>
  )
}
