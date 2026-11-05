export type EducationCategory = 'degree' | 'postgraduate' | 'certification' | 'training' | 'study'

export interface EducationEntry {
  id: string
  category: EducationCategory
  title: string
  institution?: string
  completion?: 'completed' | 'inProgress' | 'planned'
  date?: string
  validationUrl?: `https://${string}`
  visibility: 'public' | 'draft'
  editorialState: 'confirmed' | 'partial' | 'pending'
  pendingFields: ('institution' | 'completion' | 'dates' | 'officialTitle' | 'validation')[]
}

// Only confirmed fields belong here; unapproved details stay in the editorial document.
export const education: EducationEntry[] = [
  { id: 'ads', category: 'degree', title: 'Análise e Desenvolvimento de Sistemas', institution: 'Faculdade Projeção', completion: 'completed', date: '2021', visibility: 'public', editorialState: 'partial', pendingFields: ['validation'] },
  { id: 'data-science', category: 'postgraduate', title: 'Ciência de Dados', institution: 'Gran Faculdade', completion: 'completed', date: '2025', visibility: 'public', editorialState: 'partial', pendingFields: ['validation'] },
  { id: 'itil', category: 'certification', title: 'ITIL 4 Foundation', institution: 'PeopleCert', visibility: 'public', editorialState: 'partial', pendingFields: ['dates', 'validation'] },
  { id: 'azure', category: 'training', title: 'Microsoft Azure — AZ-104', visibility: 'public', editorialState: 'partial', pendingFields: ['completion', 'dates', 'validation'] },
  { id: 'sql-server', category: 'training', title: 'SQL Server', institution: 'Alura', visibility: 'public', editorialState: 'partial', pendingFields: ['officialTitle', 'completion', 'dates', 'validation'] },
  { id: 'postgresql', category: 'study', title: 'PostgreSQL', visibility: 'public', editorialState: 'confirmed', pendingFields: [] },
  { id: 'oracle', category: 'study', title: 'Oracle Database', visibility: 'public', editorialState: 'confirmed', pendingFields: [] },
  { id: 'power-automate', category: 'study', title: 'Power Automate', visibility: 'public', editorialState: 'confirmed', pendingFields: [] },
]
