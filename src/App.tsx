import { competencies, services } from './content/portfolio'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" id="inicio">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Portfólio — início">
            <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
            <span className="brand-name">Portfólio<small>Dados & Infraestrutura</small></span>
          </a>
          <nav aria-label="Principal">
            <ul>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#competencias">Competências</a></li>
              <li><a href="#servicos">Serviços</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="container hero" aria-labelledby="apresentacao-titulo">
          <div>
            <p className="eyebrow">Tecnologia a serviço do negócio</p>
            <h1 id="apresentacao-titulo">Banco de Dados.<br />Infraestrutura.<br /><span>Soluções.</span></h1>
            <p className="hero-description">Especialista em Banco de Dados e Infraestrutura | Desenvolvimento de Soluções Tecnológicas.</p>
            <div className="actions">
              <a className="button" href="#competencias">Explorar competências <span aria-hidden="true">↗</span></a>
              <a className="button secondary" href="#contato">Contato <span aria-hidden="true">→</span></a>
            </div>
            <p className="draft-note">Versão inicial · Conteúdo profissional em preparação.</p>
          </div>
          <aside className="system-panel" aria-label="Visão das áreas de atuação">
            <div className="panel-top"><span className="panel-label">ARQUITETURA DE SOLUÇÕES</span><span aria-hidden="true">[ / ]</span></div>
            <div className="architecture">
              <div className="architecture-row"><span className="node-number">01</span><div><strong>Dados</strong><small>SQL Server</small></div><span className="node-symbol" aria-hidden="true">[≡]</span></div>
              <div className="architecture-row"><span className="node-number">02</span><div><strong>Infraestrutura</strong><small>Ecossistema Microsoft</small></div><span className="node-symbol" aria-hidden="true">[⌘]</span></div>
              <div className="architecture-row"><span className="node-number">03</span><div><strong>Aplicações</strong><small>Web & Automação</small></div><span className="node-symbol" aria-hidden="true">&lt;/&gt;</span></div>
            </div>
            <p className="panel-footer">Dados + infraestrutura + desenvolvimento</p>
          </aside>
        </section>

        <div className="skills-strip" aria-hidden="true"><div className="container"><span>SQL SERVER</span><span>MICROSOFT</span><span>AUTOMAÇÃO</span><span>APLICAÇÕES WEB</span><span>SOLUÇÕES EMPRESARIAIS</span></div></div>

        <section className="container section" id="sobre" aria-labelledby="sobre-titulo">
          <div className="section-heading"><div><p className="section-number">01 / SOBRE</p><h2 id="sobre-titulo">Uma visão integrada<br />da tecnologia.</h2></div><p className="section-intro">Banco de dados, infraestrutura e desenvolvimento reunidos em um mesmo posicionamento profissional.</p></div>
          <div className="about-grid">
            <p className="about-lead">Desenvolvimento de soluções tecnológicas com foco em SQL Server, Infraestrutura Microsoft, Automação, Aplicações Web e Soluções Empresariais.</p>
            <div className="editorial-note"><h3>Trajetória profissional</h3><p>Biografia, experiências, formação e certificações serão incluídas após confirmação das informações e autorização para divulgação.</p></div>
          </div>
        </section>

        <section className="container section" id="competencias" aria-labelledby="competencias-titulo">
          <div className="section-heading"><div><p className="section-number">02 / COMPETÊNCIAS</p><h2 id="competencias-titulo">Da base de dados<br />à aplicação.</h2></div><p className="section-intro">Cinco áreas que orientam este portfólio e o desenvolvimento de soluções tecnológicas.</p></div>
          <ul className="competency-list">
            {competencies.map(item => <li key={item.name}><span className="competency-area">{item.area}</span><span className="competency-name">{item.name}</span><p>{item.description}</p></li>)}
          </ul>
        </section>

        <section className="container section" id="servicos" aria-labelledby="servicos-titulo">
          <div className="section-heading"><div><p className="section-number">03 / SERVIÇOS</p><h2 id="servicos-titulo">Áreas de solução.</h2></div><p className="section-intro">Frentes propostas para atuação em projetos. O escopo de cada serviço será definido conforme a necessidade e a disponibilidade.</p></div>
          <div className="services-grid">
            {services.map(service => <article className="service" key={service.title}><h3>{service.title}</h3><p>{service.description}</p><ul className="tag-list" aria-label={`Tecnologias e temas de ${service.title}`}>{service.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></article>)}
          </div>
        </section>

        <section className="container section" id="projetos" aria-labelledby="projetos-titulo">
          <div className="section-heading"><div><p className="section-number">04 / PORTFÓLIO</p><h2 id="projetos-titulo">Projetos em preparação</h2></div><p className="section-intro">O espaço para conhecer os problemas, as decisões técnicas e as contribuições de cada projeto.</p></div>
          <div className="empty-projects"><span className="project-mark" aria-hidden="true">{'{ }'}</span><div><h3>Casos reais, contexto e contribuição.</h3><p>Os projetos serão apresentados após seleção e autorização para divulgação. Nenhum caso, cliente ou resultado profissional foi incluído nesta versão.</p></div></div>
        </section>

        <section className="container section contact" id="contato" aria-labelledby="contato-titulo">
          <div><p className="section-number">05 / CONTATO</p><h2 id="contato-titulo">O próximo passo<br />começa com uma conversa.</h2><p className="section-intro">Oportunidades em tecnologia e projetos de soluções empresariais.</p></div>
          <div className="contact-note"><strong>Canal de contato em definição.</strong><p>Os links profissionais e o canal de atendimento serão disponibilizados após confirmação dos dados públicos.</p></div>
        </section>
      </main>
      <footer><div className="container footer-inner"><p>Portfólio profissional · Banco de Dados & Infraestrutura</p><a href="#inicio">Voltar ao início ↑</a></div></footer>
    </>
  )
}
