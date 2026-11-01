import type { ReactNode } from 'react'

export function InteractiveProjectCard({ titleId, children, inactive = false }: { titleId: string; children: ReactNode; inactive?: boolean }) {
  return <article className="case-study interactive-project-card" aria-labelledby={titleId} inert={inactive}>{children}</article>
}
