export const competencies = [
  { name: 'Banco de Dados', focus: 'SQL Server', description: 'A informação como base para decisões e aplicações empresariais.', detail: 'Estrutura, organização e uso dos dados.' },
  { name: 'Infraestrutura', focus: 'Ecossistema Microsoft', description: 'A camada que sustenta as aplicações e a operação de tecnologia.', detail: 'Ambientes Microsoft e suas conexões.' },
  { name: 'Desenvolvimento', focus: 'Aplicações Web', description: 'Soluções digitais que aproximam a tecnologia das necessidades do negócio.', detail: 'Interfaces e soluções empresariais.' },
  { name: 'Automação e Integrações', focus: 'Processos conectados', description: 'Conexões entre dados, infraestrutura e aplicações para apoiar rotinas.', detail: 'Automação aplicada aos processos.' },
]

export interface Experience {
  organization: string
  role: string
  period: string
  activity: string
  technologies: string[]
  contributions?: string[]
}

export const experiences: Experience[] = [
  {
    organization: 'Projeto autoral · Portfólio profissional',
    role: 'Concepção e coordenação do portfólio',
    period: '2026 — atual',
    activity: 'Definição do posicionamento, das especialidades e dos critérios de aceite; acompanhamento da implementação desta aplicação.',
    technologies: ['React', 'TypeScript', 'Vite', 'Playwright'],
    contributions: ['Escopo e critérios de acessibilidade, responsividade e preparação para publicação documentados no projeto.'],
  },
]

export interface CaseStudy {
  id: string
  name: string
  context: string
  solution: string
  contribution: string
  technologies: string[]
  status: 'Em desenvolvimento' | 'Planejado' | 'Concluído'
  image: { src: string; alt: string; caption: string; width: number; height: number }
  links?: { label: string; url: `https://${string}` }[]
}

export const projects: CaseStudy[] = [
  {
    id: 'portfolio-profissional',
    name: 'Portfólio profissional',
    context: 'Reunir competências de Banco de Dados, Infraestrutura e Desenvolvimento em uma apresentação voltada a recrutadores e potenciais clientes.',
    solution: 'Aplicação estática React e TypeScript, com design system Tech Editorial Premium, conteúdo tipado, fontes locais e testes de navegação e acessibilidade em navegador.',
    contribution: 'Definição do posicionamento, das especialidades e do escopo; acompanhamento da implementação e dos critérios de aceite do portfólio.',
    technologies: ['React', 'TypeScript', 'Vite', 'Playwright'],
    status: 'Em desenvolvimento',
    image: {
      src: '/images/portfolio-foundation.png',
      alt: 'Captura autêntica da versão inicial deste portfólio em desktop',
      caption: 'Fundação do projeto · Sprint 01 · Captura real da interface',
      width: 1440,
      height: 3108,
    },
  },
]

export const services = [
  { title: 'Banco de Dados', description: 'Entendimento da necessidade e definição de uma solução com SQL Server.', scope: 'Escopo a combinar: estrutura dos dados e integração com aplicações.' },
  { title: 'Infraestrutura & Automação', description: 'Soluções para ambientes Microsoft e rotinas tecnológicas.', scope: 'Escopo a combinar: ambiente, processos envolvidos e limites de acesso.' },
  { title: 'Aplicações Web', description: 'Desenvolvimento de interfaces e soluções para necessidades empresariais.', scope: 'Escopo a combinar: funcionalidades, integrações e critérios de aceite.' },
]
