import type { ReactNode } from 'react'

export function InteractiveProjectCard({ titleId, children }: { titleId: string; children: ReactNode }) {
  return <article className="case-study interactive-project-card" aria-labelledby={titleId}>{children}</article>
}
