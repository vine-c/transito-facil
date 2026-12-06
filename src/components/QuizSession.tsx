import { CheckCircle2, ChevronDown, RotateCcw, Trophy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { saveResult } from '../services/storage'
import { quizLabels } from '../types'
import type { Exercise, QuizCategory } from '../types'
import { getScore } from '../utils/quiz'
import type { Answers } from '../utils/quiz'
import { ExerciseForm } from './ExerciseForm'
import { ReferenceLink } from './ReferenceLink'
import { ScoreStats } from './ScoreStats'
import { Button } from './ui/button'

export function QuizSession({ exercises, category, onRestart, onExit }: {
  exercises: Exercise[]
  category: QuizCategory
  onRestart: () => void
  onExit: () => void
}) {
  const [index, setIndex] = useState(0)
  const [drafts, setDrafts] = useState<Answers>({})
  const [answers, setAnswers] = useState<Answers>({})
  const [result, setResult] = useState<{ saved: boolean } | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const submitted = useRef(false)
  const current = exercises[index]
  const total = exercises.length
  const answered = Object.keys(answers).length

  useEffect(() => {
    heading.current?.focus()
  }, [index, result])

  function finish() {
    if (answered !== total || submitted.current) return
    submitted.current = true
    const score = getScore(exercises, answers)
    const saved = saveResult({
      id: globalThis.crypto.randomUUID?.() ?? Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4))).join('-'),
      date: new Date().toISOString(),
      category,
      totalQuestions: total,
      correctAnswers: score.correct,
      percentage: score.percentage,
    })
    setResult({ saved })
  }

  if (result) {
    const score = getScore(exercises, answers)
    return (
      <section className="result-stack" aria-labelledby="result-heading">
        <div className="surface result-summary">
          <span className="feature-icon tone-amber"><Trophy size={27} aria-hidden="true" /></span>
          <h2 id="result-heading" ref={heading} tabIndex={-1}>Resultado do simulado</h2>
          <p>{quizLabels[category]} · {total} questões</p>
          <ScoreStats stats={[
            { icon: 'correct', label: 'Acertos', value: score.correct },
            { icon: 'incorrect', label: 'Erros', value: score.incorrect },
            { icon: 'target', label: 'Aproveitamento', value: `${score.percentage}%` },
          ]} />
          <p className={result.saved ? 'muted' : 'notice'}>{result.saved ? 'Resultado salvo neste navegador.' : 'O navegador não conseguiu salvar este resultado no histórico.'}</p>
          <div className="actions result-actions">
            <Button onClick={onRestart}><RotateCcw size={17} aria-hidden="true" /> Refazer simulado</Button>
            <Button variant="secondary" onClick={onExit}>{category === 'placas' ? 'Voltar ao início do quiz' : 'Iniciar outro simulado'}</Button>
            {result.saved && <Button asChild variant="quiet"><Link to="/historico">Ver histórico</Link></Button>}
          </div>
        </div>
        <section className="surface review" aria-labelledby="review-heading">
          <h2 id="review-heading">Revisão das respostas</h2>
          {exercises.map((exercise, itemIndex) => {
            const chosen = exercise.alternatives.find(({ id }) => id === answers[exercise.id])
            const correct = exercise.alternatives.find(({ id }) => id === exercise.correctAnswerId)
            const isCorrect = chosen?.id === correct?.id
            return (
              <details className="review-item" key={exercise.id}>
                <summary>
                  <span className={isCorrect ? 'review-correct' : 'review-incorrect'}>{isCorrect ? 'Acerto' : 'Erro'}</span>
                  <span>{itemIndex + 1}. {exercise.statement}</span>
                  <ChevronDown className="review-chevron" size={18} aria-hidden="true" />
                </summary>
                <div className="review-body">
                  {exercise.image && <img {...exercise.image} width="72" height="72" />}
                  <p><strong>Sua resposta:</strong> {chosen?.label}</p>
                  {!isCorrect && <p><strong>Resposta correta:</strong> {correct?.label}</p>}
                  <p>{exercise.explanation}</p>
                  <ReferenceLink reference={exercise.reference} />
                </div>
              </details>
            )
          })}
        </section>
      </section>
    )
  }

  return (
    <section className="surface quiz-session" aria-labelledby="question-heading">
      <div className="quiz-status">
        <span>{quizLabels[category]}</span>
        <span><CheckCircle2 size={17} aria-hidden="true" /> {answered} de {total} respondidas</span>
      </div>
      <progress className="quiz-progress" aria-label="Questões respondidas" value={answered} max={total} />
      <h2 id="question-heading" className="question-heading" ref={heading} tabIndex={-1}>Questão {index + 1} de {total}</h2>
      <ExerciseForm key={current.id} exercise={current} selected={drafts[current.id]} confirmed={answers[current.id]}
        onSelect={(id) => setDrafts((previous) => ({ ...previous, [current.id]: id }))}
        onConfirm={(id) => setAnswers((previous) => ({ ...previous, [current.id]: id }))} />
      <div className="quiz-navigation">
        <Button variant="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>Anterior</Button>
        {index === total - 1 ? (
          <Button disabled={answered !== total} onClick={finish}>Ver resultado</Button>
        ) : (
          <Button disabled={!answers[current.id]} onClick={() => setIndex(index + 1)}>Próxima questão</Button>
        )}
      </div>
    </section>
  )
}
