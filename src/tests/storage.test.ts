import { describe, expect, it, vi } from 'vitest'
import { getFeedbackUrl } from '../config/site'
import { clearHistory, HISTORY_KEY, readHistory, readPreferredCategory, savePreferredCategory, saveResult } from '../services/storage'
import type { QuizResult } from '../types'

const result: QuizResult = {
  id: 'tentativa-1',
  date: '2026-11-25T12:30:00.000Z',
  category: 'geral',
  totalQuestions: 10,
  correctAnswers: 8,
  percentage: 80,
}

describe('Armazenamento no navegador', () => {
  it('salva, lê em ordem recente e evita duplicação por ID', () => {
    const latest = { ...result, category: 'placas', id: 'tentativa-2', date: '2026-11-26T12:30:00.000Z' } as const
    expect(saveResult(result)).toBe(true)
    expect(saveResult(latest)).toBe(true)
    expect(saveResult(result)).toBe(true)
    expect(readHistory()).toEqual({ results: [latest, result], status: 'ok' })
  })

  it('limpa o histórico e preserva a preferência de estudo', () => {
    savePreferredCategory('legislacao')
    saveResult(result)
    expect(clearHistory()).toBe(true)
    expect(readHistory()).toEqual({ results: [], status: 'ok' })
    expect(readPreferredCategory()).toBe('legislacao')
  })

  it('preserva os registros válidos de um histórico com dados inválidos', () => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify([result, { ...result, id: 'erro', percentage: 101 }, null]))
    expect(readHistory()).toEqual({ results: [result], status: 'invalid' })
    expect(saveResult({ ...result, id: 'nova' })).toBe(true)
    expect(readHistory().status).toBe('ok')
  })

  it('trata JSON inválido e falhas de acesso ao armazenamento', () => {
    localStorage.setItem(HISTORY_KEY, '{{')
    expect(readHistory()).toEqual({ results: [], status: 'invalid' })
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Bloqueado') })
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => { throw new Error('Bloqueado') })
    expect(readHistory()).toEqual({ results: [], status: 'unavailable' })
    expect(saveResult(result)).toBe(false)
    expect(clearHistory()).toBe(false)
    expect(readPreferredCategory()).toBe('geral')
  })

  it('mantém o resultado calculado utilizável quando a gravação falha', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Capacidade excedida') })
    expect(saveResult(result)).toBe(false)
    expect(readHistory().results).toEqual([])
  })
})

describe('Configuração de avaliação', () => {
  it('aceita apenas um endereço HTTPS sem credenciais', () => {
    expect(getFeedbackUrl('https://forms.gle/exemplo')).toBe('https://forms.gle/exemplo')
    expect(getFeedbackUrl('')).toBeNull()
    expect(getFeedbackUrl('javascript:alert(1)')).toBeNull()
    expect(getFeedbackUrl('http://example.com')).toBeNull()
    expect(getFeedbackUrl('https://usuario:senha@example.com')).toBeNull()
  })
})
