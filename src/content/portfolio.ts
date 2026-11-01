import pt from '../locales/pt-BR.json' with { type: 'json' }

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

export interface CaseStudy {
  id: string
  name: string
  context: string
  solution: string
  contribution: string
  technologies: string[]
  summary: string
  status: 'published' | 'development' | 'prototype' | 'planned'
  image?: { src: string; alt: string; caption: string; width: number; height: number }
  links?: { label: string; url: `https://${string}` }[]
}


export const competencies = pt.content.competencies
export const experiences: Experience[] = pt.content.experiences
export const projects = pt.content.projects as CaseStudy[]
export const services = pt.content.services
export interface PortfolioContent {
  competencies: typeof competencies
  experiences: Experience[]
  projects: CaseStudy[]
  services: typeof services
}
