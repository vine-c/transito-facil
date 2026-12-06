import { quizLabels } from '../types'
import type { QuizCategory, QuizResult } from '../types'
import { percentage } from '../utils/quiz'

export const HISTORY_KEY = 'transito-facil:history:v1'
const PREFERENCE_KEY = 'transito-facil:preferred-quiz:v1'

function isCategory(value: unknown): value is QuizCategory {
  return typeof value === 'string' && Object.hasOwn(quizLabels, value)
}

function isResult(value: unknown): value is QuizResult {
  if (typeof value !== 'object' || value === null) return false
  const { id, date, category, totalQuestions, correctAnswers, percentage: recordedPercentage } = value as Partial<QuizResult>
  return typeof id === 'string' && id.trim().length > 0 &&
    typeof date === 'string' && Number.isFinite(Date.parse(date)) &&
    isCategory(category) &&
    typeof totalQuestions === 'number' && Number.isInteger(totalQuestions) && totalQuestions > 0 &&
    typeof correctAnswers === 'number' && Number.isInteger(correctAnswers) && correctAnswers >= 0 &&
    correctAnswers <= totalQuestions && recordedPercentage === percentage(correctAnswers, totalQuestions)
}

export function readHistory(): { results: QuizResult[]; status: 'ok' | 'invalid' | 'unavailable' } {
  let raw: string | null
  try {
    raw = window.localStorage.getItem(HISTORY_KEY)
  } catch {
    return { results: [], status: 'unavailable' }
  }
  if (raw === null) return { results: [], status: 'ok' }
  try {
    const history: unknown = JSON.parse(raw)
    if (!Array.isArray(history)) return { results: [], status: 'invalid' }
    const unique = new Map<string, QuizResult>()
    for (const item of history) {
      if (isResult(item) && !unique.has(item.id)) unique.set(item.id, item)
    }
    const results = [...unique.values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    return { results, status: results.length === history.length ? 'ok' : 'invalid' }
  } catch {
    return { results: [], status: 'invalid' }
  }
}

export function saveResult(result: QuizResult): boolean {
  if (!isResult(result)) return false
  const history = readHistory()
  if (history.status === 'unavailable') return false
  try {
    const results = [result, ...history.results.filter(({ id }) => id !== result.id)]
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(results))
    return true
  } catch {
    return false
  }
}

export function clearHistory(): boolean {
  try {
    window.localStorage.removeItem(HISTORY_KEY)
    return true
  } catch {
    return false
  }
}

export function readPreferredCategory(): Exclude<QuizCategory, 'placas'> {
  try {
    const category = window.localStorage.getItem(PREFERENCE_KEY)
    return isCategory(category) && category !== 'placas' ? category : 'geral'
  } catch {
    return 'geral'
  }
}

export function savePreferredCategory(category: Exclude<QuizCategory, 'placas'>) {
  try {
    window.localStorage.setItem(PREFERENCE_KEY, category)
  } catch {
    // The selected category is still available in the current session.
  }
}
