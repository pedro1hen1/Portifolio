export interface TechnicalCaseStudy {
  id: string
  category: 'backup-recovery' | 'health-check' | 'performance' | 'infrastructure'
  title: string
  status: 'planned' | 'development' | 'implemented' | 'lab-validated' | 'published'
  visibility: 'draft' | 'public'
  approved: boolean
  context?: string
  problem?: string
  environment?: string
  objective?: string
  tools: string[]
  diagnosis?: string
  procedure?: string[]
  evidence: { id: string; label: string; url: `https://${string}` | `/${string}`; kind: 'source' | 'execution' | 'documentation' }[]
  results: { label: string; value: number; unit: string; evidenceId: string }[]
  limitations?: string[]
  lessons?: string[]
  security?: string[]
  documentation?: string
  source?: `https://${string}` | `/${string}`
  validation?: { executedAt: string; environment: string; procedure: string; evidenceIds: string[]; checksPassed: boolean }
}

export const technicalProjects: TechnicalCaseStudy[] = [
  { id: 'backup-recovery', category: 'backup-recovery', title: 'SQL Server Backup & Recovery Lab', status: 'planned', visibility: 'draft', approved: false, tools: [], evidence: [], results: [] },
  { id: 'health-check', category: 'health-check', title: 'SQL Server Health Check Toolkit', status: 'planned', visibility: 'draft', approved: false, tools: [], evidence: [], results: [] },
  { id: 'performance', category: 'performance', title: 'SQL Server Performance Lab', status: 'planned', visibility: 'draft', approved: false, tools: [], evidence: [], results: [] },
  { id: 'infrastructure', category: 'infrastructure', title: 'Microsoft Infrastructure Lab', status: 'planned', visibility: 'draft', approved: false, tools: [], evidence: [], results: [] },
]

export function isPublicTechnicalCase(study: TechnicalCaseStudy) {
  // Este filtro controla exibição, não sigilo: dados privados não podem entrar em módulos distribuídos.
  if (!study.approved || study.visibility !== 'public' || study.status === 'planned' || !study.source || !study.evidence.length) return false
  const executionIds = study.evidence.filter(item => item.kind === 'execution').map(item => item.id)
  const validated = !!study.validation?.checksPassed && !!study.validation.executedAt && !!study.validation.environment && !!study.validation.procedure && !!study.validation.evidenceIds.length && study.validation.evidenceIds.every(id => executionIds.includes(id))
  if ((study.status === 'lab-validated' || study.results.length > 0) && !validated) return false
  return study.results.every(result => Number.isFinite(result.value) && !!result.unit && executionIds.includes(result.evidenceId))
}
