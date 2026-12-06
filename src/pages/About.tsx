import { GraduationCap, HeartPulse, BookOpen, Equal, Info } from 'lucide-react'
import { PageIntro } from '../components/PageIntro'
import { ReferenceLink } from '../components/ReferenceLink'
import { references } from '../data/references'

const goals = [
  { id: 4, title: 'Educação de Qualidade', description: 'Ampliar o acesso a materiais de estudo e exercícios com explicações.', icon: BookOpen, tone: 'blue' },
  { id: 3, title: 'Saúde e Bem-Estar', description: 'Incentivar a prevenção de sinistros e o cuidado com outras pessoas na via.', icon: HeartPulse, tone: 'green' },
  { id: 10, title: 'Redução das Desigualdades', description: 'Oferecer acesso gratuito, com navegação por teclado e foco no uso pelo celular.', icon: Equal, tone: 'purple' },
]

export function About() {
  return (
    <div className="shell page-shell narrow">
      <PageIntro icon={GraduationCap} label="Atividade Extensionista II · UNINTER" title="Sobre o Trânsito Fácil">
        Uma plataforma educativa para apoiar quem estuda para a primeira habilitação em Ribeirão Preto, São Paulo.
      </PageIntro>
      <div className="about-stack">
        <section className="surface about-panel">
          <h2>Proposta do projeto</h2>
          <p>O Trânsito Fácil reúne questões, sinalização brasileira e cenários do cotidiano para ajudar estudantes a praticar, revisar dúvidas e reconhecer decisões seguras no trânsito.</p>
          <p>O projeto foi desenvolvido para o curso de Análise e Desenvolvimento de Sistemas da UNINTER. O público previsto inclui candidatos à primeira habilitação e instrutores de autoescolas. A aplicação com participantes da comunidade ainda está prevista.</p>
          <div className="notice"><Info size={21} aria-hidden="true" /><p>Projeto acadêmico independente. A plataforma não é um serviço oficial de órgão de trânsito e as questões são autorais.</p></div>
        </section>
        <section className="surface about-panel">
          <h2>Objetivos de Desenvolvimento Sustentável</h2>
          <p>O projeto tem relação com as seguintes metas de educação, segurança e inclusão. Os benefícios serão avaliados após a aplicação na comunidade.</p>
          <div className="ods-grid">
            {goals.map(({ id, title, description, icon: Icon, tone }) => (
              <article key={id}>
                <span className={`feature-icon tone-${tone}`}><Icon size={22} aria-hidden="true" /></span>
                <h3>ODS {id} · {title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="surface about-panel" id="acessibilidade" tabIndex={-1}>
          <h2>Acessibilidade e privacidade</h2>
          <p>Você pode navegar pelo teclado, pular o menu e identificar acertos e erros pelo texto. As placas têm descrições para leitores de tela e a interface respeita a preferência por movimento reduzido.</p>
          <p>O acesso é gratuito e dispensamos cadastro e dados pessoais. A categoria escolhida e os resultados ficam no armazenamento local do navegador (LocalStorage). Você pode excluir as tentativas pela página de histórico.</p>
          <p>O botão de avaliação só abre um formulário externo quando seu link estiver configurado. Responder é voluntário.</p>
        </section>
        <section className="surface about-panel" id="referencias" tabIndex={-1}>
          <h2>Referências educativas</h2>
          <p>As atividades e fichas ligam às fontes de consulta. Os desenhos de placas são ilustrações didáticas baseadas nos manuais brasileiros.</p>
          <ul className="reference-list">{references.map((reference) => <li key={reference.label}><ReferenceLink reference={reference} /></li>)}</ul>
        </section>
      </div>
    </div>
  )
}
