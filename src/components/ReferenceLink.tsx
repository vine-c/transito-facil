import { ExternalLink } from 'lucide-react'
import type { Reference } from '../types'

export function ReferenceLink({ reference }: { reference: Reference }) {
  return (
    <a className="source-link" href={reference.url} target="_blank" rel="noopener noreferrer">
      {reference.label} <ExternalLink size={14} aria-hidden="true" />
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
