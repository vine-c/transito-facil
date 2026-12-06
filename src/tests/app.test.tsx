import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import * as config from '../config/site'
import { questions } from '../data/questions'
import { scenarios } from '../data/scenarios'
import { signs } from '../data/signs'
import { saveResult, readHistory } from '../services/storage'

function open(path: string) {
  const user = userEvent.setup()
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
  return user
}

describe('Atividades e navegação', () => {
  it('abre o menu móvel, devolve o foco com Escape e fecha ao seguir um link', async () => {
    const user = open('/')
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    const menu = screen.getByRole('navigation', { name: 'Menu principal' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(menu).toHaveClass('menu-open')
    within(menu).getByRole('link', { name: 'Placas' }).focus()
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
    await user.click(toggle)
    await user.click(within(menu).getByRole('link', { name: 'Placas' }))
    expect(screen.getByRole('heading', { name: 'Placas de trânsito', level: 1 })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('conclui um simulado com teclado e ponteiro, revisa respostas, grava uma tentativa e reinicia', async () => {
    const user = open('/simulados')
    expect(screen.getByRole('radio', { name: /Simulado geral/ })).toBeChecked()
    await user.click(screen.getByRole('button', { name: 'Começar simulado' }))
    const total = 10
    expect(screen.getByRole('heading', { name: 'Questão 1 de 10' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Confirmar resposta' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Próxima questão' })).toBeDisabled()

    for (let index = 0; index < total; index++) {
      const group = screen.getByRole('group')
      const question = questions.find(({ statement }) => group.textContent?.startsWith(statement))!
      const option = index === 0
        ? question.alternatives.find(({ id }) => id !== question.correctAnswerId)!
        : question.alternatives.find(({ id }) => id === question.correctAnswerId)!
      const radio = within(group).getByRole('radio', { name: option.label })
      if (index === 0) {
        radio.focus()
        await user.keyboard(' ')
      } else {
        await user.click(radio)
      }
      expect(radio).toBeChecked()
      await user.click(screen.getByRole('button', { name: 'Confirmar resposta' }))
      expect(screen.getByRole('heading', { name: index === 0 ? 'Resposta incorreta' : 'Resposta correta' })).toBeVisible()
      expect(screen.getByRole('progressbar')).toHaveValue(index + 1)
      if (index === 1) {
        await user.click(screen.getByRole('button', { name: 'Anterior' }))
        expect(screen.getByRole('heading', { name: 'Resposta incorreta' })).toBeVisible()
        await user.click(screen.getByRole('button', { name: 'Próxima questão' }))
        expect(screen.getByRole('heading', { name: 'Resposta correta' })).toBeVisible()
      }
      await user.click(screen.getByRole('button', { name: index === total - 1 ? 'Ver resultado' : 'Próxima questão' }))
    }

    expect(screen.getByRole('heading', { name: 'Resultado do simulado' })).toHaveFocus()
    expect(screen.getByText('90%')).toBeVisible()
    expect(screen.getByText('Resultado salvo neste navegador.')).toBeVisible()
    expect(readHistory().results).toEqual([expect.objectContaining({ category: 'geral', totalQuestions: 10, correctAnswers: 9, percentage: 90 })])
    const reviewStatus = screen.getByText('Erro', { exact: true })
    const reviewItem = reviewStatus.closest('details')!
    await user.click(reviewStatus)
    expect(within(reviewItem).getByText('Sua resposta:')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Refazer simulado' }))
    expect(screen.getByRole('heading', { name: 'Questão 1 de 10' })).toHaveFocus()
    expect(screen.getByRole('progressbar')).toHaveValue(0)
    expect(readHistory().results).toHaveLength(1)
  })

  it('busca placas sem acentos, filtra por categoria e abre o quiz visual', async () => {
    const user = open('/placas')
    expect(screen.getAllByRole('article')).toHaveLength(12)
    const search = screen.getByRole('searchbox', { name: /Buscar por nome/ })
    await user.type(search, 'transversal')
    expect(screen.getByRole('heading', { name: 'Saliência ou lombada' })).toBeVisible()
    expect(screen.getByRole('status')).toHaveTextContent('1 placa encontrada')
    await user.click(screen.getByRole('radio', { name: 'Indicação' }))
    expect(screen.getByText('Nenhuma placa com esses filtros')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Limpar filtros' }))
    await user.type(search, 'preferencia')
    expect(screen.getByRole('heading', { name: 'Dê a preferência' })).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Treinar no quiz' }))
    await user.click(screen.getByRole('button', { name: 'Começar quiz' }))
    expect(within(screen.getByRole('main')).getByRole('img')).toHaveAccessibleName()
    expect(screen.getAllByRole('radio')).toHaveLength(4)
  })

  it('corrige dez placas, apresenta a pontuação e salva o tipo da tentativa', async () => {
    const user = open('/placas/quiz')
    await user.click(screen.getByRole('button', { name: 'Começar quiz' }))
    const main = within(screen.getByRole('main'))
    for (let index = 0; index < 10; index++) {
      const src = main.getByRole('img').getAttribute('src')
      const sign = signs.find(({ image }) => image.src === src)!
      await user.click(main.getByRole('radio', { name: sign.meaning }))
      await user.click(main.getByRole('button', { name: 'Confirmar resposta' }))
      expect(main.getByRole('heading', { name: 'Resposta correta' })).toBeVisible()
      await user.click(main.getByRole('button', { name: index === 9 ? 'Ver resultado' : 'Próxima questão' }))
    }
    expect(main.getByText('100%')).toBeVisible()
    expect(readHistory().results).toEqual([expect.objectContaining({ category: 'placas', correctAnswers: 10 })])
  })

  it('mantém o feedback de uma situação ao visitar outra e permite refazer', async () => {
    const user = open('/na-pratica')
    await user.click(screen.getByRole('radio', { name: scenarios[0].alternatives[1].label }))
    await user.click(screen.getByRole('button', { name: 'Confirmar resposta' }))
    expect(screen.getByRole('heading', { name: 'Resposta correta' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Próxima situação' }))
    expect(screen.getByRole('heading', { name: scenarios[1].title })).toHaveFocus()
    await user.click(screen.getByRole('button', { name: /Na faixa de pedestres/ }))
    expect(screen.getByRole('heading', { name: 'Resposta correta' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Refazer situação' }))
    expect(screen.getByRole('button', { name: 'Confirmar resposta' })).toBeDisabled()
  })

  it('mostra tentativas, média e melhor resultado e pede confirmação para limpar', async () => {
    saveResult({ id: '1', category: 'geral', date: '2026-11-26T12:00:00.000Z', totalQuestions: 10, correctAnswers: 6, percentage: 60 })
    saveResult({ id: '2', category: 'placas', date: '2026-11-27T12:00:00.000Z', totalQuestions: 10, correctAnswers: 8, percentage: 80 })
    const user = open('/historico')
    expect(screen.getByText('70%')).toBeVisible()
    expect(screen.getByText('80%', { selector: 'dd' })).toBeVisible()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Limpar histórico' }))
    expect(screen.getByRole('alertdialog')).toBeVisible()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(readHistory().results).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Limpar histórico' }))
    await user.click(screen.getByRole('button', { name: 'Apagar resultados' }))
    expect(screen.getByText('Você ainda não tem resultados salvos')).toBeVisible()
    expect(readHistory().results).toHaveLength(0)
  })

  it('abre o formulário de avaliação configurado em uma nova aba', () => {
    open('/')
    const feedback = screen.getByRole('link', { name: /Avaliar a plataforma/ })
    expect(feedback).toHaveAttribute('href', config.siteConfig.feedbackUrl)
    expect(feedback).toHaveAttribute('target', '_blank')
    expect(feedback).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('avisa quando a avaliação ainda está indisponível sem apresentar formulário', async () => {
    vi.spyOn(config, 'getFeedbackUrl').mockReturnValue(null)
    const user = open('/')
    const feedback = screen.getByRole('button', { name: 'Avaliar a plataforma' })
    expect(feedback).toHaveAttribute('aria-expanded', 'false')
    await user.click(feedback)
    expect(feedback).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('O formulário de avaliação ainda não está disponível.')).toBeVisible()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
  })
})
