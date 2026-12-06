import { ClipboardList, ExternalLink, Menu, MessageSquareText, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { getFeedbackUrl, siteConfig } from '../config/site'

const navigation = [
  { href: '/', label: 'Início' },
  { href: '/simulados', label: 'Simulados' },
  { href: '/placas', label: 'Placas' },
  { href: '/na-pratica', label: 'Na prática' },
  { href: '/mecanica', label: 'Mecânica' },
]

function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="/marca.svg" width="36" height="36" alt="" />
      <span>Trânsito <strong>Fácil</strong></span>
    </Link>
  )
}

function Header({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const Icon = open ? X : Menu

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="shell header-row">
        <Brand />
        <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={open}
          aria-controls="menu-principal" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}>
          <Icon size={23} aria-hidden="true" />
        </button>
        <nav id="menu-principal" aria-label="Menu principal" className={open ? 'site-nav menu-open' : 'site-nav'}>
          {navigation.map(({ href, label }) => (
            <NavLink key={href} to={href} end={href === '/'} onClick={() => {
              setOpen(false)
              if (open && pathname === href) document.getElementById('conteudo')?.focus()
            }}>{label}</NavLink>
          ))}
          <NavLink className="history-link" to="/historico" onClick={() => {
            setOpen(false)
            if (open && pathname === '/historico') document.getElementById('conteudo')?.focus()
          }}>
            <ClipboardList size={17} aria-hidden="true" /> Histórico
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  const url = getFeedbackUrl(siteConfig.feedbackUrl)
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Brand />
          <p>Educação para o trânsito.<br />Um projeto da Atividade Extensionista II.</p>
        </div>
        <nav className="footer-links" aria-label="Informações do projeto">
          <Link to="/sobre">Sobre o projeto</Link>
          <Link to="/sobre#referencias">Referências</Link>
          <Link to="/sobre#acessibilidade">Acessibilidade e privacidade</Link>
        </nav>
        <div className="footer-feedback">
          {url ? (
            <Button asChild variant="onDark">
              <a href={url} target="_blank" rel="noopener noreferrer">
                <MessageSquareText size={16} aria-hidden="true" /> Avaliar a plataforma
                <ExternalLink size={14} aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </Button>
          ) : (
            <>
              <Button variant="onDark" aria-expanded={feedbackOpen} aria-controls="feedback-status"
                onClick={() => setFeedbackOpen(!feedbackOpen)}>
                <MessageSquareText size={16} aria-hidden="true" /> Avaliar a plataforma
              </Button>
              <p id="feedback-status" hidden={!feedbackOpen}>O formulário de avaliação ainda não está disponível.</p>
            </>
          )}
        </div>
      </div>
      <div className="shell footer-meta">Ribeirão Preto · SP <span>Projeto acadêmico independente · UNINTER</span></div>
    </footer>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  const previousRoute = useRef(pathname)

  useEffect(() => {
    const fragment = hash.slice(1)
    const section = fragment ? document.getElementById(fragment) : null
    if (section) {
      section.scrollIntoView()
      section.focus({ preventScroll: true })
    } else if (previousRoute.current !== pathname || hash) {
      window.scrollTo(0, 0)
      document.getElementById('conteudo')?.focus({ preventScroll: true })
    }
    previousRoute.current = pathname
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header key={pathname} pathname={pathname} />
      <main id="conteudo" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  )
}
