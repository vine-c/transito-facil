import type { Exercise, Reference } from '../types'

type Choices = readonly [string, string, string, string]
type AnswerIndex = 0 | 1 | 2 | 3

export function exercise(
  id: string,
  statement: string,
  choices: Choices,
  correctIndex: AnswerIndex,
  explanation: string,
  reference: Reference,
): Exercise {
  const alternatives = choices.map((label, index) => ({ id: `${id}-${index + 1}`, label }))
  return { id, statement, alternatives, correctAnswerId: alternatives[correctIndex].id, explanation, reference }
}
