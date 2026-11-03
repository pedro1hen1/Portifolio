export interface Experience {
  id: string
  kind: 'professional' | 'authorial' | 'lab' | 'training'
  visibility: 'draft' | 'public'
  approved: boolean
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

// No corporate experience is published without the owner's individual approval.
export const professionalExperiences: Experience[] = []
