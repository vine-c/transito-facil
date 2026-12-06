import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function PageIntro({ icon: Icon, label, title, children }: {
  icon: LucideIcon
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <header className="page-intro">
      <span className="eyebrow"><Icon size={17} aria-hidden="true" />{label}</span>
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  )
}
