import { BadgeCheck, BookOpen, ClipboardList, Compass, GraduationCap, History, MapPin, SignpostBig, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { questions } from '../data/questions'
import { signs } from '../data/signs'
import { scenarios } from '../data/scenarios'

const activities = [
  { href: '/simulados', icon: ClipboardList, tone: 'blue', title: 'Simulados', description: 'Responda a 10 questões por rodada e entenda cada resposta com a correção comentada.', label: 'Praticar simulados' },
  { href: '/placas', icon: SignpostBig, tone: 'amber', title: 'Placas de trânsito', description: 'Explore a sinalização brasileira e treine seu reconhecimento no quiz visual.', label: 'Explorar placas' },
  { href: '/na-pratica', icon: Compass, tone: 'green', title: 'Trânsito na prática', description: 'Tome decisões em situações do dia a dia e descubra como agir com segurança.', label: 'Ver situações' },
  { href: '/mecanica', icon: Wrench, tone: 'purple', title: 'Mecânica básica', description: 'Aprenda os cuidados essenciais com pneus, freios e outros itens do veículo.', label: 'Ler orientações' },
  { href: '/historico', icon: History, tone: 'blue', title: 'Seu desempenho', description: 'Veja suas tentativas, acompanhe sua média e compare os resultados salvos neste navegador.', label: 'Abrir histórico' },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-content">
            <span className="eyebrow"><GraduationCap size={18} aria-hidden="true" /> Educação para o trânsito</span>
            <h1>Seu caminho para <em>a primeira CNH.</em></h1>
            <p>Estude para a prova teórica, aprenda a reconhecer placas e pratique decisões para um trânsito mais seguro.</p>
            <div className="actions">
              <Button asChild variant="amber"><Link to="/simulados"><ClipboardList size={19} aria-hidden="true" /> Iniciar simulado</Link></Button>
              <Button asChild variant="onDark"><a href="#estudar"><BookOpen size={19} aria-hidden="true" /> Explorar conteúdos</a></Button>
            </div>
            <p className="hero-access"><BadgeCheck size={18} aria-hidden="true" /> Gratuito e sem cadastro</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="art-road"><div /></div>
            <span className="art-point point-one" /><span className="art-point point-two" />
            <div className="art-sign art-stop"><img src="/placas/r-1.svg" alt="" width="156" height="156" /></div>
            <div className="art-sign art-curve"><img src="/placas/a-1a.svg" alt="" width="124" height="124" /></div>
            <div className="art-sign art-speed"><img src="/placas/r-19.svg" alt="" width="106" height="106" /></div>
            <span className="art-plus">+</span><span className="art-plus art-plus-end">+</span>
          </div>
        </div>
      </section>
      <section className="shell study-section" id="estudar" tabIndex={-1} aria-labelledby="study-heading">
        <div className="study-counts" aria-label="Conteúdos disponíveis">
          <span><ClipboardList size={20} aria-hidden="true" /><strong>{questions.length}</strong> questões</span>
          <span><SignpostBig size={20} aria-hidden="true" /><strong>{signs.length}</strong> placas brasileiras</span>
          <span><Compass size={20} aria-hidden="true" /><strong>{scenarios.length}</strong> situações práticas</span>
        </div>
        <div className="section-heading">
          <h2 id="study-heading">Por onde você quer começar?</h2>
          <p>Escolha um conteúdo e avance no seu ritmo.</p>
        </div>
        <div className="activity-grid">
          {activities.map(({ href, icon: Icon, tone, title, description, label }) => (
            <article className="activity-card" key={href}>
              <span className={`feature-icon tone-${tone}`}><Icon size={24} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="card-link" to={href}>{label}</Link>
            </article>
          ))}
          <article className="activity-card project-card">
            <span className="feature-icon tone-navy"><MapPin size={24} aria-hidden="true" /></span>
            <h3>Aprendizado para a comunidade</h3>
            <p>Projeto acadêmico da UNINTER voltado a candidatos à habilitação e instrutores de Ribeirão Preto.</p>
            <Link className="card-link" to="/sobre">Conhecer o projeto</Link>
          </article>
        </div>
      </section>
    </>
  )
}
