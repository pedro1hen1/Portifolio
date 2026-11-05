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
    { id: 'sest', current: true, kind: 'professional', visibility: 'public', approved: true, organization: 'SEST SENAT', role: 'Analista de TI Júnior', period: 'setembro de 2024 – atual', activity: 'Sustentação de SQL Server, backup e restauração, rotinas operacionais, T-SQL, permissões, monitoramento e infraestrutura Microsoft.', technologies: ['SQL Server', 'T-SQL', 'SQL Server Agent', 'Microsoft'] },
    { id: 'gran', kind: 'professional', visibility: 'public', approved: true, organization: 'GRAN Tecnologia e Educação', role: 'Técnico de Operações e Serviço', period: '2024', activity: 'Suporte remoto a usuários de plataforma educacional, diagnóstico e acompanhamento de atendimentos pelo Salesforce.', technologies: ['Salesforce'] },
    { id: 'connectcom', kind: 'professional', visibility: 'public', approved: true, organization: 'CONNECTCOM Teleinformática', role: 'Técnico de Operações e Serviço N2', period: 'julho de 2023 – junho de 2024', activity: 'Suporte especializado a ambientes Windows, aplicações, equipamentos e conectividade corporativa.', technologies: ['Windows', 'Redes'] },
    { id: 'central', kind: 'professional', visibility: 'public', approved: true, organization: 'CENTRAL IT', role: 'Técnico de Operações e Serviço N1/N2', period: 'agosto de 2021 – agosto de 2023', activity: 'Atendimento técnico, diagnóstico de incidentes e manutenção de estações, com atuação em N1 e N2.', technologies: ['Hardware', 'Redes'] },
  ],
  'en-US': [
    { id: 'sest', current: true, kind: 'professional', visibility: 'public', approved: true, organization: 'SEST SENAT', role: 'Junior IT Analyst', period: 'September 2024 – present', activity: 'SQL Server operations, backup and restore, operational routines, T-SQL, permissions, monitoring and Microsoft infrastructure.', technologies: ['SQL Server', 'T-SQL', 'SQL Server Agent', 'Microsoft'] },
    { id: 'gran', kind: 'professional', visibility: 'public', approved: true, organization: 'GRAN Tecnologia e Educação', role: 'Operations and Service Technician', period: '2024', activity: 'Remote support for an educational platform, diagnosis and request tracking in Salesforce.', technologies: ['Salesforce'] },
    { id: 'connectcom', kind: 'professional', visibility: 'public', approved: true, organization: 'CONNECTCOM Teleinformática', role: 'Level 2 Operations and Service Technician', period: 'July 2023 – June 2024', activity: 'Specialized support for Windows environments, applications, equipment and corporate connectivity.', technologies: ['Windows', 'Networking'] },
    { id: 'central', kind: 'professional', visibility: 'public', approved: true, organization: 'CENTRAL IT', role: 'Level 1/2 Operations and Service Technician', period: 'August 2021 – August 2023', activity: 'Technical support, incident diagnosis and workstation maintenance across levels 1 and 2.', technologies: ['Hardware', 'Networking'] },
  ],
}
