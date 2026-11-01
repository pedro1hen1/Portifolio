import { competencies, experiences, projects, services } from './content/portfolio'
import { CaseStudy } from './components/CaseStudy'
import { PortraitPlaceholder } from './components/PortraitPlaceholder'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" id="inicio">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Portfólio pessoal — início">Portfólio pessoal<span>Dados & Infraestrutura</span></a>
          <nav aria-label="Principal">
            <ul>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#competencias">Competências</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a className="nav-contact" href="#contato">Contato <span aria-hidden="true">↗</span></a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true" />Banco de Dados · Infraestrutura · Desenvolvimento</p>
            <p className="hero-introduction">Um olhar integrado para desafios de tecnologia.</p>
            <h1 id="hero-title">Tecnologia sólida.<br /><span>Soluções que</span><br /><span className="hero-outline">conectam.</span></h1>
            <p className="hero-description">Especialista em Banco de Dados e Infraestrutura | Desenvolvimento de Soluções Tecnológicas</p>
            <div className="actions">
              <a className="button" href="#projetos">Explorar projetos <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href="#experiencia">Conhecer experiência <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-footnote">SQL Server <span aria-hidden="true">/</span> Microsoft <span aria-hidden="true">/</span> Automação <span aria-hidden="true">/</span> Web</p>
          </div>
          <PortraitPlaceholder />
        </section>

        <div className="principles-bar"><div className="container"><p>Uma visão.<br /><strong>Camadas conectadas.</strong></p><span>01 <b>Dados</b></span><span>02 <b>Infraestrutura</b></span><span>03 <b>Aplicações</b></span><a href="#sobre" aria-label="Conhecer a abordagem">Conhecer a abordagem <span aria-hidden="true">↓</span></a></div></div>

        <section className="container section about" id="sobre" aria-labelledby="about-title">
          <div className="section-label"><span>01 / SOBRE</span><span>Contexto antes da solução</span></div>
          <div className="about-grid"><h2 id="about-title">A tecnologia faz<br />mais sentido quando<br /><em>as partes conversam.</em></h2><div className="about-copy"><p className="lead">Dados bem compreendidos. Infraestrutura conectada. Aplicações com propósito.</p><p>Este é o ponto de encontro entre SQL Server, o ecossistema Microsoft e o desenvolvimento de soluções empresariais. Uma atuação que considera a necessidade do negócio e as conexões entre cada camada técnica.</p><p>A automação e as aplicações web completam essa perspectiva: transformar necessidades concretas em soluções tecnológicas.</p></div></div>
          <div className="experience" id="experiencia"><div><p className="eyebrow">Percurso técnico</p><h3>Experiência em contexto</h3><p>Prática apresentada com contexto, escopo e contribuição.</p></div><ol className="timeline">{experiences.map(experience => <li key={experience.title}><p className="timeline-period">{experience.period}</p><h4>{experience.title}</h4><p className="timeline-context">{experience.context}</p><p>{experience.description}</p></li>)}</ol></div>
        </section>

        <section className="section competencies-section" id="competencias" aria-labelledby="competencies-title"><div className="container">
          <div className="section-label"><span>02 / COMPETÊNCIAS</span><span>Profundidade & conexão</span></div>
          <div className="section-heading"><h2 id="competencies-title">Especialidades que<br /><em>trabalham juntas.</em></h2><p>Da informação à interface, uma perspectiva que conecta a base técnica às necessidades de cada solução.</p></div>
          <div className="competencies-grid">{competencies.map((competency, index) => <article className="competency" key={competency.name}><div className="competency-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div><h3>{competency.name}</h3><p className="competency-focus">{competency.focus}</p><p>{competency.description}</p><p className="competency-detail">{competency.detail}</p></article>)}</div>
        </div></section>

        <section className="container section" id="projetos" aria-labelledby="projects-title">
          <div className="section-label"><span>03 / PROJETOS</span><span>Construção em prática</span></div>
          <div className="section-heading"><h2 id="projects-title">Da ideia<br /><em>à implementação.</em></h2><p>Estudos de caso com objetivo, decisões técnicas e status real. O primeiro é a experiência que você está explorando.</p></div>
          {projects.map(project => <CaseStudy project={project} key={project.id} />)}
        </section>

        <section className="container section" id="servicos" aria-labelledby="services-title">
          <div className="section-label"><span>04 / SERVIÇOS</span><span>Necessidade → escopo → solução</span></div>
          <div className="section-heading"><h2 id="services-title">Sua necessidade.<br /><em>Um escopo claro.</em></h2><p>Frentes de serviço para projetos tecnológicos. Prazo, entregáveis e responsabilidades são definidos antes da execução.</p></div>
          <div className="services-list">{services.map((service, index) => <article className="service" key={service.title}><span className="service-index">0{index + 1}</span><h3>{service.title}</h3><div><p>{service.description}</p><p className="service-scope">{service.scope}</p></div><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div>
        </section>

        <section className="container section contact" id="contato" aria-labelledby="contact-title"><div className="section-label"><span>05 / CONTATO</span><span>O próximo passo</span></div><div className="contact-content"><p className="eyebrow">Conversas com contexto</p><h2 id="contact-title">Toda boa solução<br />começa com uma<br /><em>boa pergunta.</em></h2><p>Uma oportunidade em tecnologia ou um desafio de negócio?<br />O ponto de partida é entender o que precisa ser resolvido.</p><a className="text-link" href="#servicos">Conhecer os escopos de serviço <span aria-hidden="true">↗</span></a></div><span className="contact-orbit" aria-hidden="true" /></section>
      </main>
      <footer className="container footer-inner"><a className="brand footer-brand" href="#inicio">Portfólio pessoal<span>Dados & Infraestrutura</span></a><p>Banco de Dados · Infraestrutura · Soluções Tecnológicas</p><a className="back-top" href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></a></footer>
    </>
  )
}
