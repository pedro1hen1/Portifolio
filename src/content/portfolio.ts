export const competencies = [
  { name: 'Banco de Dados', focus: 'SQL Server', description: 'Banco de dados para aplicações e processos empresariais.', detail: 'Especialidade declarada' },
  { name: 'Infraestrutura Microsoft', focus: 'Ambientes Microsoft', description: 'Infraestrutura que dá suporte aos sistemas utilizados pelas empresas.', detail: 'Especialidade declarada' },
  { name: 'Automação e Integrações', focus: 'Rotinas e sistemas', description: 'Automação de processos e conexão entre aplicações.', detail: 'Especialidade declarada' },
  { name: 'Desenvolvimento', focus: 'React · TypeScript · Vite', description: 'Aplicações web com interfaces responsivas e testes de acessibilidade.', detail: 'Tecnologias neste projeto: React, TypeScript, Vite, Playwright e axe. Veja a implementação na seção Projetos.' },
]

export const publicIdentity: { name: string | null; signature: string | null } = { name: null, signature: null }

export const contactChannels: { label: string; url: `https://${string}` | `mailto:${string}` | `/${string}` }[] = []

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
    context: 'Apresentar especialidades e projetos a recrutadores e clientes, com informações que possam ser verificadas.',
    solution: 'Um site em React e TypeScript com fotografia oficial, navegação por seções, estudos de caso e testes automatizados de acessibilidade e responsividade.',
    contribution: 'Definição do posicionamento e do escopo; acompanhamento da implementação e revisão das entregas.',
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
  { title: 'Banco de Dados', description: 'Precisa organizar dados ou conectá-los a uma aplicação? O ponto de partida é avaliar a estrutura e a necessidade com SQL Server.', scope: 'Escopo: estrutura de dados e integração com aplicações. Atividades e acessos são definidos antes da contratação.' },
  { title: 'Infraestrutura & Automação', description: 'Sua equipe depende de tarefas repetitivas ou de sistemas desconectados? Podemos avaliar o ambiente Microsoft e as rotinas envolvidas.', scope: 'Escopo: levantamento do ambiente e proposta de automação. A execução depende da avaliação técnica e das permissões necessárias.' },
  { title: 'Aplicações Web', description: 'Precisa de uma interface para um processo da empresa? A proposta começa pelas funcionalidades e pelos usuários que vão utilizá-la.', scope: 'Escopo: interface, integrações e critérios de aceite. Prazos e entregáveis são acordados para cada projeto.' },
]
