export const categories = {
  legislacao: 'Legislação e normas',
  sinalizacao: 'Sinalização',
  defensiva: 'Direção defensiva',
  socorros: 'Primeiros socorros',
  mecanica: 'Mecânica básica',
} as const

export type Category = keyof typeof categories
export type QuizCategory = Category | 'geral' | 'placas'
export const quizLabels: Record<QuizCategory, string> = {
  geral: 'Simulado geral',
  ...categories,
  placas: 'Quiz de placas',
}

export interface Reference {
  label: string
  url: string
}

export interface Alternative {
  id: string
  label: string
}

export interface Exercise {
  id: string
  statement: string
  alternatives: readonly Alternative[]
  correctAnswerId: string
  explanation: string
  reference: Reference
  image?: { src: string; alt: string }
}

export interface Question extends Exercise {
  category: Category
}

export const signCategories = {
  regulamentacao: 'Regulamentação',
  advertencia: 'Advertência',
  indicacao: 'Indicação',
} as const

export interface TrafficSign {
  id: string
  name: string
  category: keyof typeof signCategories
  meaning: string
  description: string
  image: NonNullable<Exercise['image']>
  reference: Reference
}

export interface PracticalScenario extends Exercise {
  title: string
  description: string
}

export interface QuizResult {
  id: string
  date: string
  category: QuizCategory
  totalQuestions: number
  correctAnswers: number
  percentage: number
}
