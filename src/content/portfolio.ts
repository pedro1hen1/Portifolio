import pt from '../locales/pt-BR.json' with { type: 'json' }
import type { Experience } from './experience'
export type { Experience } from './experience'

export const publicIdentity: { name: string | null; signature: string | null } = { name: 'Pedro Silva.', signature: null }

export const contactChannels: { label: string; url: `https://${string}` | `mailto:${string}` | `/${string}`; kind: 'linkedin' | 'github' | 'email' | 'resume'; locale?: 'pt-BR' | 'en-US'; approved: boolean }[] = [
  { label: 'Conversar pelo LinkedIn', url: 'https://www.linkedin.com/in/pedro1hen1/', kind: 'linkedin', locale: 'pt-BR', approved: true },
  { label: 'Connect on LinkedIn', url: 'https://www.linkedin.com/in/pedro1hen1/', kind: 'linkedin', locale: 'en-US', approved: true },
  { label: 'Baixar currículo (PDF)', url: '/curriculo/pedro-henrique-silva-dba-sql-server.pdf', kind: 'resume', locale: 'pt-BR', approved: true },
  { label: 'Download résumé (PDF)', url: '/curriculo/pedro-henrique-silva-dba-sql-server.pdf', kind: 'resume', locale: 'en-US', approved: true },
]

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
export const experiences = pt.content.experiences as Experience[]
export const projects = pt.content.projects as CaseStudy[]
export const services = pt.content.services
export interface PortfolioContent {
  competencies: typeof competencies
  experiences: Experience[]
  projects: CaseStudy[]
  services: typeof services
}
