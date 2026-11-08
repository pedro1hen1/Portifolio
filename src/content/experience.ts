export interface Experience {
  id: string
  kind: 'professional' | 'authorial' | 'lab' | 'training'
  visibility: 'draft' | 'public'
  approved: boolean
  current?: boolean
  organization: string
  role: string
  period: string
  area?: string
  activity: string
  responsibilities?: string[]
  technologies: string[]
  challenges?: string[]
  contributions?: string[]
}

export const professionalExperiences: Record<'pt-BR' | 'en-US', Experience[]> = {
  'pt-BR': [
    { id: 'sest', current: true, kind: 'professional', visibility: 'public', approved: true, organization: 'SEST SENAT', role: 'Analista de TI Júnior', period: 'setembro de 2024 – atual', activity: 'Administração operacional e sustentação de bancos SQL Server em produção e homologação. Backups e restores, automação de Jobs, gestão de acessos e Linked Servers. Diagnóstico de bloqueios, otimização pontual de consultas T-SQL e restauração de bases em migrações entre versões.', technologies: ['SQL Server DBA / Sustentação', 'T-SQL & Query Tuning', 'Backup & Recovery', 'Automação Operacional', 'Troubleshooting'] },
    { id: 'gran', kind: 'professional', visibility: 'public', approved: true, organization: 'GRAN Tecnologia e Educação', role: 'Técnico de Operações e Serviço', period: '2024', activity: 'Suporte técnico a plataformas educacionais, com diagnóstico de incidentes, atendimento remoto e acompanhamento de solicitações no Salesforce.', technologies: ['Salesforce'] },
    { id: 'connectcom', kind: 'professional', visibility: 'public', approved: true, organization: 'CONNECTCOM Teleinformática', role: 'Técnico de Operações e Serviço N2', period: 'julho de 2023 – junho de 2024', activity: 'Suporte especializado N2 em ambientes corporativos, com diagnóstico e resolução de incidentes em sistemas Windows, aplicações, redes e dispositivos.', technologies: ['Windows', 'Redes'] },
    { id: 'central', kind: 'professional', visibility: 'public', approved: true, organization: 'CENTRAL IT', role: 'Técnico de Operações e Serviço N1/N2', period: 'agosto de 2021 – agosto de 2023', activity: 'Suporte N1 e N2, com investigação de incidentes, manutenção de estações de trabalho e sustentação de sistemas e conectividade corporativa.', technologies: ['Hardware', 'Redes'] },
  ],
  'en-US': [
    { id: 'sest', current: true, kind: 'professional', visibility: 'public', approved: true, organization: 'SEST SENAT', role: 'Junior IT Analyst', period: 'September 2024 – present', activity: 'Operational administration and support of SQL Server databases in production and test environments. Backups and restores, job automation, access management and Linked Servers. Blocking diagnosis, targeted T-SQL query tuning and database restores during version migrations.', technologies: ['SQL Server Operations', 'T-SQL & Query Tuning', 'Backup & Recovery', 'Operations Automation', 'Troubleshooting'] },
    { id: 'gran', kind: 'professional', visibility: 'public', approved: true, organization: 'GRAN Tecnologia e Educação', role: 'Operations and Service Technician', period: '2024', activity: 'Technical support for educational platforms, including incident diagnosis, remote assistance and request tracking in Salesforce.', technologies: ['Salesforce'] },
    { id: 'connectcom', kind: 'professional', visibility: 'public', approved: true, organization: 'CONNECTCOM Teleinformática', role: 'Level 2 Operations and Service Technician', period: 'July 2023 – June 2024', activity: 'Level 2 support in corporate environments, diagnosing and resolving incidents involving Windows systems, applications, networks and devices.', technologies: ['Windows', 'Networking'] },
    { id: 'central', kind: 'professional', visibility: 'public', approved: true, organization: 'CENTRAL IT', role: 'Level 1/2 Operations and Service Technician', period: 'August 2021 – August 2023', activity: 'Level 1 and 2 support, investigating incidents, maintaining workstations and supporting corporate systems and connectivity.', technologies: ['Hardware', 'Networking'] },
  ],
}
