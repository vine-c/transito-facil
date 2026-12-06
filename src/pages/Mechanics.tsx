import { Info, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { ReferenceLink } from '../components/ReferenceLink'
import { Button } from '../components/ui/button'
import { mechanics } from '../data/mechanics'

export function Mechanics() {
  return (
    <div className="shell page-shell">
      <PageIntro icon={Wrench} label="Conheça seu veículo" title="Mecânica básica">
        Saiba o que observar no veículo e quando buscar avaliação profissional.
      </PageIntro>
      <div className="notice mechanics-notice"><Info size={22} aria-hidden="true" /><p><strong>Consulte o manual do fabricante.</strong> Pressões, procedimentos e prazos variam conforme o modelo e as condições de uso.</p></div>
      <div className="mechanics-grid">
        {mechanics.map(({ id, title, description, icon: Icon, reference }) => (
          <article key={id} className="surface mechanic-card">
            <span className="feature-icon tone-blue"><Icon size={23} aria-hidden="true" /></span>
            <h2>{title}</h2>
            <p>{description}</p>
            <ReferenceLink reference={reference} />
          </article>
        ))}
      </div>
      <div className="actions content-actions"><Button asChild><Link to="/simulados">Praticar nos simulados</Link></Button></div>
    </div>
  )
}
