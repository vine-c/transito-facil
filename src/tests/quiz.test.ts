import { describe, expect, it } from 'vitest'
import { mechanics } from '../data/mechanics'
import { questions } from '../data/questions'
import { scenarios } from '../data/scenarios'
import { signs } from '../data/signs'
import { categories, signCategories } from '../types'
import type { Category } from '../types'
import { getScore, isExerciseComplete, makeQuiz, percentage, QUIZ_LENGTH, shuffle } from '../utils/quiz'

const topics = Object.keys(categories) as Category[]

describe('Montagem e correção de simulados', () => {
  it('calcula a pontuação por identificador e conta respostas ausentes ou incorretas', () => {
    const [first, second, third] = questions
    expect(getScore([first, second, third], {
      [first.id]: first.correctAnswerId,
      [second.id]: 'resposta-desconhecida',
    })).toEqual({ correct: 1, incorrect: 2, percentage: 33 })
  })

  it('arredonda o aproveitamento e trata uma rodada vazia', () => {
    expect(percentage(2, 3)).toBe(67)
    expect(percentage(10, 10)).toBe(100)
    expect(percentage(0, 0)).toBe(0)
  })

  it('embaralha sem alterar o conjunto original', () => {
    const original = ['a', 'b', 'c']
    expect(shuffle(original, () => 0)).toEqual(['b', 'c', 'a'])
    expect(original).toEqual(['a', 'b', 'c'])
  })

  it('mantém o gabarito depois de mudar a ordem das alternativas', () => {
    const selected = makeQuiz('legislacao', () => 0)
    const original = questions.find(({ id }) => id === selected[0].id)!
    expect(selected[0].alternatives).not.toEqual(original.alternatives)
    const answers = Object.fromEntries(selected.map(({ id }) => [id, questions.find((item) => item.id === id)?.correctAnswerId]))
    expect(getScore(selected, answers)).toEqual({ correct: QUIZ_LENGTH, incorrect: 0, percentage: 100 })
  })

  it.each(topics)('seleciona dez perguntas distintas do tema %s', (topic) => {
    const selected = makeQuiz(topic)
    expect(new Set(selected.map(({ id }) => id)).size).toBe(QUIZ_LENGTH)
    expect(selected.every(({ id }) => questions.find((question) => question.id === id)?.category === topic)).toBe(true)
  })

  it('distribui duas questões de cada tema no simulado geral e evita repetição', () => {
    const selected = makeQuiz('geral')
    expect(new Set(selected.map(({ id }) => id)).size).toBe(QUIZ_LENGTH)
    for (const topic of topics) {
      expect(selected.filter(({ id }) => questions.find((question) => question.id === id)?.category === topic)).toHaveLength(2)
    }
  })

  it('gera quiz com dez placas distintas, quatro significados e gabarito do catálogo', () => {
    const selected = makeQuiz('placas', () => 0)
    expect(new Set(selected.map(({ id }) => id)).size).toBe(QUIZ_LENGTH)
    for (const item of selected) {
      const sign = signs.find(({ id }) => id === item.id)
      expect(item.image).toEqual(sign?.image)
      expect(item.alternatives.find(({ id }) => id === item.correctAnswerId)?.label).toBe(sign?.meaning)
      expect(isExerciseComplete(item)).toBe(true)
    }
  })
})

describe('Base de conteúdo', () => {
  it('contém exercícios com IDs únicos, quatro alternativas e referências HTTPS', () => {
    expect(questions.length).toBeGreaterThanOrEqual(24)
    expect(scenarios.length).toBeGreaterThanOrEqual(8)
    const exercises = [...questions, ...scenarios]
    expect(new Set(exercises.map(({ id }) => id)).size).toBe(exercises.length)
    for (const item of exercises) expect(isExerciseComplete(item), item.id).toBe(true)
    for (const scenario of scenarios) expect(scenario.title.trim() && scenario.description.trim()).toBeTruthy()
  })

  it('rejeita conteúdo com gabarito ausente ou alternativas repetidas', () => {
    expect(isExerciseComplete({ ...questions[0], correctAnswerId: 'ausente' })).toBe(false)
    expect(isExerciseComplete({ ...questions[0], alternatives: Array(4).fill(questions[0].alternatives[0]) })).toBe(false)
  })

  it('contém placas descritas nas três categorias e fichas completas de mecânica', () => {
    expect(signs.length).toBeGreaterThanOrEqual(12)
    expect(new Set(signs.map(({ id }) => id)).size).toBe(signs.length)
    expect(new Set(signs.map(({ category }) => category))).toEqual(new Set(Object.keys(signCategories)))
    for (const item of signs) {
      expect(item.image.src).toMatch(/^\/placas\/.+\.svg$/)
      expect(item.name && item.meaning && item.description && item.image.alt).toBeTruthy()
      expect(item.reference.url).toMatch(/^https:/)
    }
    expect(mechanics).toHaveLength(8)
    expect(mechanics.every((item) => item.title && item.description && item.reference.url.startsWith('https://'))).toBe(true)
  })
})
