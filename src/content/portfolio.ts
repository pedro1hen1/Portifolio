export const competencies = [
  { name: 'SQL Server', area: 'Banco de Dados', description: 'Dados como fundamento das soluções empresariais.' },
  { name: 'Infraestrutura Microsoft', area: 'Infraestrutura', description: 'Ambientes que sustentam as operações de tecnologia.' },
  { name: 'Automação', area: 'Processos', description: 'Tecnologia aplicada às rotinas e aos fluxos de trabalho.' },
  { name: 'Aplicações Web', area: 'Desenvolvimento', description: 'Interfaces e aplicações para necessidades do negócio.' },
  { name: 'Soluções Empresariais', area: 'Integração', description: 'Conexão entre dados, infraestrutura e aplicações.' },
] satisfies { name: string; area: string; description: string }[]

export const services = [
  { title: 'Banco de Dados', description: 'Soluções com foco em SQL Server e nas necessidades de informação do negócio.', tags: ['SQL Server', 'Dados'] },
  { title: 'Infraestrutura & Automação', description: 'Soluções para ambientes Microsoft e automação de processos tecnológicos.', tags: ['Microsoft', 'Automação'] },
  { title: 'Desenvolvimento Web', description: 'Aplicações web e soluções empresariais orientadas a necessidades concretas.', tags: ['Web', 'Soluções empresariais'] },
] satisfies { title: string; description: string; tags: string[] }[]
