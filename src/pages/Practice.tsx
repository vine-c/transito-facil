import { CheckCircle2, ChevronDown, Compass, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ExerciseForm } from '../components/ExerciseForm'
import { PageIntro } from '../components/PageIntro'
import { Button } from '../components/ui/button'
import { scenarios } from '../data/scenarios'
import type { Answers } from '../utils/quiz'

export function Practice() {
  const [index, setIndex] = useState(0)
  const [drafts, setDrafts] = useState<Answers>({})
  const [answers, setAnswers] = useState<Answers>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const moveFocus = useRef(false)
  const current = scenarios[index]
  const answered = Object.values(answers).filter(Boolean).length

  useEffect(() => {
    if (moveFocus.current) {
      moveFocus.current = false
      heading.current?.focus()
    }
  }, [index])

  function changeScenario(next: number) {
    if (next === index) return
    moveFocus.current = true
    setIndex(next)
  }

  return (
    <div className="shell page-shell">
      <PageIntro icon={Compass} label="Decisões no dia a dia" title="Trânsito na prática">
        Escolha como agir em cada situação e descubra por que uma conduta é mais segura.
      </PageIntro>
      <div className="practice-layout">
        <aside className="surface practice-menu" aria-labelledby="practice-menu-title">
          <h2 id="practice-menu-title">Situações</h2>
          <p>{answered} de {scenarios.length} respondidas</p>
          <nav aria-label="Escolher situação">
            {scenarios.map(({ id, title }, position) => (
              <button className="scenario-select" type="button" key={id} aria-current={index === position ? 'true' : undefined}
                onClick={() => changeScenario(position)}>
                <span>{title}</span>
                {answers[id] && <CheckCircle2 size={17} aria-label="Respondida" role="img" />}
              </button>
            ))}
          </nav>
          <div className="practice-select">
            <label htmlFor="practical-scenario">Escolha uma situação</label>
            <div className="select-wrap">
              <select id="practical-scenario" value={index} onChange={(event) => setIndex(Number(event.target.value))}>
                {scenarios.map(({ id, title }, position) => <option key={id} value={position}>{title}</option>)}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
          </div>
        </aside>
        <section className="surface scenario-panel" aria-labelledby="scenario-heading">
          <span className="scenario-count">Situação {index + 1} de {scenarios.length}</span>
          <h2 id="scenario-heading" ref={heading} tabIndex={-1}>{current.title}</h2>
          <p className="scenario-description">{current.description}</p>
          <ExerciseForm key={current.id} exercise={current} selected={drafts[current.id]} confirmed={answers[current.id]}
            onSelect={(id) => setDrafts((previous) => ({ ...previous, [current.id]: id }))}
            onConfirm={(id) => setAnswers((previous) => ({ ...previous, [current.id]: id }))} />
          <div className="quiz-navigation">
            {answers[current.id] ? (
              <Button variant="secondary" onClick={() => {
                setAnswers((previous) => ({ ...previous, [current.id]: undefined }))
                setDrafts((previous) => ({ ...previous, [current.id]: undefined }))
                heading.current?.focus()
              }}><RotateCcw size={16} aria-hidden="true" /> Refazer situação</Button>
            ) : <span />}
            {index < scenarios.length - 1 && <Button variant="secondary" onClick={() => changeScenario(index + 1)}>Próxima situação</Button>}
          </div>
        </section>
      </div>
    </div>
  )
}
