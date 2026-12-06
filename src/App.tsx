import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Button } from './components/ui/button'
import { Layout } from './layouts/Layout'
import { About } from './pages/About'
import { History } from './pages/History'
import { Home } from './pages/Home'
import { Mechanics } from './pages/Mechanics'
import { Practice } from './pages/Practice'
import { Quizzes } from './pages/Quizzes'
import { Signs } from './pages/Signs'

const pages = {
  '/': '',
  '/simulados': 'Simulados',
  '/placas': 'Placas de trânsito',
  '/placas/quiz': 'Quiz de placas',
  '/na-pratica': 'Trânsito na prática',
  '/mecanica': 'Mecânica básica',
  '/historico': 'Histórico de resultados',
  '/sobre': 'Sobre o projeto',
}

export function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const title = pages[path as keyof typeof pages]
    document.title = title === '' ? 'Trânsito Fácil' : `${title ?? 'Página não encontrada'} | Trânsito Fácil`
  }, [pathname])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="simulados" element={<Quizzes key="simulados" />} />
        <Route path="placas" element={<Signs />} />
        <Route path="placas/quiz" element={<Quizzes key="placas" signMode />} />
        <Route path="na-pratica" element={<Practice />} />
        <Route path="mecanica" element={<Mechanics />} />
        <Route path="historico" element={<History />} />
        <Route path="sobre" element={<About />} />
        <Route path="*" element={<div className="shell page-shell"><h1>Página não encontrada</h1><p>Esta página pode ter mudado de endereço.</p><Button asChild><Link to="/">Voltar ao início</Link></Button></div>} />
      </Route>
    </Routes>
  )
}
