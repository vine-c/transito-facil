import { questions } from '../data/questions'
import { signs } from '../data/signs'
import { categories } from '../types'
import type { Category, Exercise, QuizCategory } from '../types'

export const QUIZ_LENGTH = 10
export type Answers = Readonly<Record<string, string | undefined>>

export function shuffle<T>(items: readonly T[], random = Math.random): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    const item = copy[index]
    copy[index] = copy[other]
    copy[other] = item
  }
  return copy
}

export function isExerciseComplete(item: Exercise): boolean {
  return Boolean(item.id.trim() && item.statement.trim() && item.explanation.trim() && item.reference.label.trim()) &&
    item.reference.url.startsWith('https://') &&
    item.alternatives.length === 4 &&
    new Set(item.alternatives.map(({ id }) => id)).size === 4 &&
    new Set(item.alternatives.map(({ label }) => label.trim())).size === 4 &&
    item.alternatives.every(({ id, label }) => id.trim() && label.trim()) &&
    item.alternatives.some(({ id }) => id === item.correctAnswerId)
}

export function makeQuiz(category: QuizCategory, random = Math.random): Exercise[] {
  if (category === 'placas') {
    return shuffle(signs, random).slice(0, QUIZ_LENGTH).map((sign) => {
      const related = shuffle(signs.filter((other) => other.id !== sign.id && other.category === sign.category), random)
      const unrelated = shuffle(signs.filter((other) => other.category !== sign.category), random)
      const choices = [sign, ...[...related, ...unrelated].slice(0, 3)]
      return {
        id: sign.id,
        statement: 'O que esta placa indica?',
        alternatives: shuffle(choices, random).map(({ id, meaning }) => ({ id, label: meaning })),
        correctAnswerId: sign.id,
        explanation: `${sign.name}. ${sign.description}`,
        reference: sign.reference,
        image: sign.image,
      }
    })
  }

  const valid = questions.filter(isExerciseComplete)
  const topics = Object.keys(categories) as Category[]
  const selected = category === 'geral'
    ? shuffle(topics.flatMap((topic) =>
      shuffle(valid.filter((question) => question.category === topic), random).slice(0, QUIZ_LENGTH / topics.length),
    ), random)
    : shuffle(valid.filter((question) => question.category === category), random).slice(0, QUIZ_LENGTH)

  return selected.map((question) => ({ ...question, alternatives: shuffle(question.alternatives, random) }))
}

export function percentage(correct: number, total: number): number {
  return total > 0 ? Math.round((correct / total) * 100) : 0
}

export function getScore(items: readonly Exercise[], answers: Answers) {
  const correct = items.filter((item) => answers[item.id] === item.correctAnswerId).length
  return { correct, incorrect: items.length - correct, percentage: percentage(correct, items.length) }
}
