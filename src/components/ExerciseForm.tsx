import { CheckCircle2, CircleX } from 'lucide-react'
import { useId, useRef } from 'react'
import type { Exercise } from '../types'
import { ReferenceLink } from './ReferenceLink'
import { Button } from './ui/button'

export function ExerciseForm({ exercise, selected, confirmed, onSelect, onConfirm }: {
  exercise: Exercise
  selected?: string
  confirmed?: string
  onSelect: (id: string) => void
  onConfirm: (id: string) => void
}) {
  const fieldId = useId()
  const feedbackHeading = useRef<HTMLHeadingElement>(null)
  const isCorrect = confirmed === exercise.correctAnswerId
  const correct = exercise.alternatives.find(({ id }) => id === exercise.correctAnswerId)
  const StatusIcon = isCorrect ? CheckCircle2 : CircleX

  return (
    <form onSubmit={(event) => {
      event.preventDefault()
      if (selected && !confirmed) {
        onConfirm(selected)
        requestAnimationFrame(() => feedbackHeading.current?.focus())
      }
    }}>
      {exercise.image && <div className="exercise-image"><img {...exercise.image} width="148" height="148" /></div>}
      <fieldset className="exercise-fieldset" disabled={Boolean(confirmed)}>
        <legend>{exercise.statement}</legend>
        <div className="answer-list">
          {exercise.alternatives.map(({ id, label }, index) => {
            const isAnswer = Boolean(confirmed) && id === exercise.correctAnswerId
            const isIncorrect = Boolean(confirmed) && id === confirmed && !isAnswer
            return (
              <label className="answer-option" data-outcome={isAnswer ? 'correct' : isIncorrect ? 'incorrect' : undefined} key={id}>
                <input className="answer-radio" name={fieldId} type="radio" value={id} checked={selected === id} onChange={() => onSelect(id)} />
                <span className="answer-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
                <span>{label}</span>
                {isAnswer && <CheckCircle2 size={20} className="answer-marker" aria-label="Alternativa correta" role="img" />}
                {isIncorrect && <CircleX size={20} className="answer-marker" aria-label="Alternativa incorreta" role="img" />}
              </label>
            )
          })}
        </div>
      </fieldset>
      {confirmed ? (
        <div className={`answer-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`}>
          <h3 ref={feedbackHeading} tabIndex={-1}><StatusIcon size={21} aria-hidden="true" /> {isCorrect ? 'Resposta correta' : 'Resposta incorreta'}</h3>
          {!isCorrect && <p><strong>Resposta correta:</strong> {correct?.label}</p>}
          <p>{exercise.explanation}</p>
          <ReferenceLink reference={exercise.reference} />
        </div>
      ) : (
        <Button type="submit" disabled={!selected} className="confirm-answer">Confirmar resposta</Button>
      )}
    </form>
  )
}
