import { BookOpen, ClipboardList, HeartPulse, ShieldCheck, SignpostBig, Wrench, FileCheck2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { QuizSession } from '../components/QuizSession'
import { Button } from '../components/ui/button'
import { readPreferredCategory, savePreferredCategory } from '../services/storage'
import { quizLabels } from '../types'
import type { Exercise, QuizCategory } from '../types'
import { QUIZ_LENGTH, makeQuiz, shuffle } from '../utils/quiz'

type Topic = Exclude<QuizCategory, 'placas'>
const topics = [
  { id: 'geral', icon: ClipboardList, text: 'Uma combinação dos cinco temas.' },
  { id: 'legislacao', icon: BookOpen, text: 'Preferência, circulação e regras de trânsito.' },
  { id: 'sinalizacao', icon: SignpostBig, text: 'Placas e orientações da via.' },
  { id: 'defensiva', icon: ShieldCheck, text: 'Antecipação de riscos e condução segura.' },
  { id: 'socorros', icon: HeartPulse, text: 'Como agir diante de um sinistro.' },
  { id: 'mecanica', icon: Wrench, text: 'Cuidados e verificações no veículo.' },
] satisfies { id: Topic; icon: typeof ClipboardList; text: string }[]

export function Quizzes({ signMode = false }: { signMode?: boolean }) {
  const [topic, setTopic] = useState(readPreferredCategory)
  const [session, setSession] = useState<{ exercises: Exercise[]; version: number } | null>(null)
  const [error, setError] = useState(false)
  const startHeading = useRef<HTMLHeadingElement>(null)
  const returnFocus = useRef(false)
  const category = signMode ? 'placas' : topic

  useEffect(() => {
    if (!session && returnFocus.current) {
      returnFocus.current = false
      startHeading.current?.focus()
    }
  }, [session])

  function start() {
    const exercises = makeQuiz(category)
    setError(exercises.length !== QUIZ_LENGTH)
    if (exercises.length === QUIZ_LENGTH) setSession({ exercises, version: 0 })
  }

  return (
    <div className={`shell page-shell ${session ? 'narrow' : ''}`}>
      {session ? (
        <>
          <PageIntro icon={signMode ? SignpostBig : ClipboardList} label="Treine no seu ritmo" title={signMode ? 'Quiz de placas' : 'Simulados'}>
            {signMode ? 'Observe os sinais e escolha o significado.' : 'Responda uma questão por vez e confira a explicação.'}
          </PageIntro>
          <QuizSession key={session.version} exercises={session.exercises} category={category}
            onRestart={() => setSession({
              exercises: shuffle(session.exercises).map((item) => ({ ...item, alternatives: shuffle(item.alternatives) })),
              version: session.version + 1,
            })}
            onExit={() => {
              returnFocus.current = true
              setSession(null)
            }} />
        </>
      ) : (
        <>
          <PageIntro icon={signMode ? SignpostBig : ClipboardList} label="Treine no seu ritmo" title={signMode ? 'Quiz de placas' : 'Simulados'}>
            {signMode ? 'Reconheça placas brasileiras a partir da forma, das cores e dos símbolos.' : 'Pratique com 10 questões por rodada e confira a correção comentada.'}
          </PageIntro>
          <section className="surface setup-panel" aria-labelledby="setup-heading">
            <div className="section-heading">
              <h2 id="setup-heading" ref={startHeading} tabIndex={-1}>{signMode ? 'Reconheça o sinal' : 'Escolha um tema'}</h2>
              <p>{signMode ? 'Você verá 10 placas, com quatro alternativas e uma explicação após cada resposta.' : 'O simulado geral inclui questões de todos os temas.'}</p>
            </div>
            {!signMode && (
              <fieldset className="topic-grid" aria-labelledby="setup-heading">
                {topics.map(({ id, icon: Icon, text }) => (
                  <label key={id} className="topic-option">
                    <input type="radio" name="quiz-topic" value={id} checked={topic === id} onChange={() => {
                      setTopic(id)
                      savePreferredCategory(id)
                    }} />
                    <span className="feature-icon tone-blue"><Icon size={22} aria-hidden="true" /></span>
                    <span className="topic-copy"><strong>{quizLabels[id]}</strong><span>{text}</span></span>
                  </label>
                ))}
              </fieldset>
            )}
            <div className="actions setup-actions">
              <Button onClick={start}><FileCheck2 size={18} aria-hidden="true" /> {signMode ? 'Começar quiz' : 'Começar simulado'}</Button>
              {signMode ? <Button asChild variant="secondary"><Link to="/placas">Abrir catálogo</Link></Button>
                : <span className="muted">Questões autorais para estudo.</span>}
            </div>
            {error && <p className="notice" role="alert">O conteúdo desta atividade está indisponível no momento.</p>}
          </section>
        </>
      )}
    </div>
  )
}
