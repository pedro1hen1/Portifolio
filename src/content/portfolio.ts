export const competencies = [
  { name: 'Banco de Dados', focus: 'SQL Server', description: 'A informação como base para decisões e aplicações empresariais.', detail: 'Estrutura, organização e uso dos dados.' },
  { name: 'Infraestrutura', focus: 'Ecossistema Microsoft', description: 'A camada que sustenta as aplicações e a operação de tecnologia.', detail: 'Ambientes Microsoft e suas conexões.' },
  { name: 'Desenvolvimento', focus: 'Aplicações Web', description: 'Soluções digitais que aproximam a tecnologia das necessidades do negócio.', detail: 'Interfaces e soluções empresariais.' },
  { name: 'Automação e Integrações', focus: 'Processos conectados', description: 'Conexões entre dados, infraestrutura e aplicações para apoiar rotinas.', detail: 'Automação aplicada aos processos.' },
]

export const experiences = [
  {
    period: '2026 — atual',
    title: 'Desenvolvimento deste portfólio',
    context: 'Projeto autoral · Em desenvolvimento',
    description: 'Uma aplicação React e TypeScript com design system próprio, verificação de acessibilidade e testes de navegação em navegador real.',
  },
]

export interface CaseStudy {
  id: string
  name: string
  objective: string
  description: string
  technologies: string[]
  status: 'Em desenvolvimento' | 'Planejado' | 'Concluído'
  image: { src: string; alt: string; caption: string }
  links?: { label: string; url: string }[]
}

export const projects: CaseStudy[] = [
  {
    id: 'portfolio-profissional',
    name: 'Portfólio profissional',
    objective: 'Apresentar competências técnicas a recrutadores e potenciais clientes em uma experiência acessível e responsiva.',
    description: 'Da fundação funcional à direção Tech Editorial Premium: uma aplicação estática com conteúdo tipado, CSS nativo e testes automatizados em navegador.',
    technologies: ['React', 'TypeScript', 'Vite', 'Playwright'],
    status: 'Em desenvolvimento',
    image: {
      src: '/images/portfolio-foundation.png',
      alt: 'Captura autêntica da versão inicial deste portfólio em desktop',
      caption: 'Fundação do projeto · Sprint 01 · Captura real da interface',
    },
  },
]

export const services = [
  { title: 'Banco de Dados', description: 'Entendimento da necessidade e definição de uma solução com SQL Server.', scope: 'Escopo a combinar: estrutura dos dados e integração com aplicações.' },
  { title: 'Infraestrutura & Automação', description: 'Soluções para ambientes Microsoft e rotinas tecnológicas.', scope: 'Escopo a combinar: ambiente, processos envolvidos e limites de acesso.' },
  { title: 'Aplicações Web', description: 'Desenvolvimento de interfaces e soluções para necessidades empresariais.', scope: 'Escopo a combinar: funcionalidades, integrações e critérios de aceite.' },
]
