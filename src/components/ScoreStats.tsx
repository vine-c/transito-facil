import { CheckCircle2, CircleX, Target, Trophy, ClipboardList } from 'lucide-react'

const icons = { correct: CheckCircle2, incorrect: CircleX, target: Target, trophy: Trophy, count: ClipboardList }
type ScoreStat = { icon: keyof typeof icons; label: string; value: string | number }

export function ScoreStats({ stats }: { stats: ScoreStat[] }) {
  return (
    <dl className="score-grid">
      {stats.map(({ icon, label, value }) => {
        const Icon = icons[icon]
        return <div className={`score-stat stat-${icon}`} key={label}><dt><Icon size={19} aria-hidden="true" />{label}</dt><dd>{value}</dd></div>
      })}
    </dl>
  )
}
