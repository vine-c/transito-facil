import { ClipboardList, History as HistoryIcon, Info, Trash2 } from 'lucide-react'
import { AlertDialog } from 'radix-ui'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { ScoreStats } from '../components/ScoreStats'
import { Button } from '../components/ui/button'
import { clearHistory, HISTORY_KEY, readHistory } from '../services/storage'
import { quizLabels } from '../types'

const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })

export function History() {
  const [history, setHistory] = useState(readHistory)
  const [message, setMessage] = useState('')
  const [clearFailed, setClearFailed] = useState(false)
  const listHeading = useRef<HTMLHeadingElement>(null)
  const cleared = useRef(false)
  const { results, status } = history
  const average = results.length ? Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / results.length) : 0
  const best = results.reduce((max, result) => Math.max(max, result.percentage), 0)

  useEffect(() => {
    function refresh(event: StorageEvent) {
      if (event.key === HISTORY_KEY || event.key === null) setHistory(readHistory())
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  function removeResults() {
    if (clearHistory()) {
      cleared.current = true
      setHistory(readHistory())
      setClearFailed(false)
      setMessage('Histórico apagado.')
    } else {
      setMessage('')
      setClearFailed(true)
    }
  }

  return (
    <div className="shell page-shell narrow">
      <PageIntro icon={HistoryIcon} label="Acompanhe seu estudo" title="Histórico de resultados">
        Consulte seus simulados concluídos e compare o desempenho de cada tentativa.
      </PageIntro>
      <div className="notice"><Info size={22} aria-hidden="true" /><p>O histórico fica salvo somente neste navegador. Limpar os dados do site pode apagar seus resultados.</p></div>
      {status === 'unavailable' && <p className="notice" role="alert">O histórico está indisponível porque o navegador bloqueou o armazenamento local.</p>}
      {status === 'invalid' && <p className="notice" role="alert">Alguns dados do histórico não puderam ser lidos. Os registros válidos são exibidos abaixo.</p>}
      <p className="sr-only" role="status">{message}</p>
      <ScoreStats stats={[
        { icon: 'count', label: 'Tentativas', value: results.length },
        { icon: 'trophy', label: 'Melhor resultado', value: results.length ? `${best}%` : '—' },
        { icon: 'target', label: 'Média de aproveitamento', value: results.length ? `${average}%` : '—' },
      ]} />
      <section className="surface history-panel" aria-labelledby="history-heading">
        <div className="history-heading">
          <h2 id="history-heading" ref={listHeading} tabIndex={-1}>Tentativas recentes</h2>
          {(results.length > 0 || status === 'invalid') && (
            <AlertDialog.Root>
              <AlertDialog.Trigger asChild><Button variant="quiet"><Trash2 size={17} aria-hidden="true" /> Limpar histórico</Button></AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Overlay className="dialog-overlay" />
                <AlertDialog.Content className="dialog-content" onCloseAutoFocus={(event) => {
                  if (cleared.current) {
                    event.preventDefault()
                    cleared.current = false
                    listHeading.current?.focus()
                  }
                }}>
                  <AlertDialog.Title>Apagar o histórico?</AlertDialog.Title>
                  <AlertDialog.Description>Todos os resultados salvos neste navegador serão excluídos. A exclusão é permanente.</AlertDialog.Description>
                  <div className="actions dialog-actions">
                    <AlertDialog.Cancel asChild><Button variant="secondary">Cancelar</Button></AlertDialog.Cancel>
                    <AlertDialog.Action asChild><Button variant="danger" onClick={removeResults}>Apagar resultados</Button></AlertDialog.Action>
                  </div>
                </AlertDialog.Content>
              </AlertDialog.Portal>
            </AlertDialog.Root>
          )}
        </div>
        {clearFailed && <p className="notice" role="alert">O navegador não conseguiu apagar o histórico. Tente novamente.</p>}
        {results.length ? (
          <ol className="attempt-list">
            {results.map((attempt) => (
              <li key={attempt.id} className="attempt">
                <span className="feature-icon tone-blue"><ClipboardList size={21} aria-hidden="true" /></span>
                <div><h3>{quizLabels[attempt.category]}</h3><time dateTime={attempt.date}>{dateFormat.format(new Date(attempt.date))}</time></div>
                <div className="attempt-score"><strong>{attempt.percentage}%</strong><span>{attempt.correctAnswers} de {attempt.totalQuestions} acertos</span></div>
                <progress className="quiz-progress" aria-label={`Aproveitamento em ${quizLabels[attempt.category]}`} value={attempt.percentage} max={100} />
              </li>
            ))}
          </ol>
        ) : (
          <div className="empty-state">
            <span className="feature-icon tone-blue"><ClipboardList size={25} aria-hidden="true" /></span>
            <h3>{status === 'unavailable' ? 'Nenhum resultado disponível' : 'Você ainda não tem resultados salvos'}</h3>
            <p>Conclua um simulado ou um quiz de placas para registrar sua pontuação.</p>
            <Button asChild><Link to="/simulados">Ir para simulados</Link></Button>
          </div>
        )}
      </section>
    </div>
  )
}
