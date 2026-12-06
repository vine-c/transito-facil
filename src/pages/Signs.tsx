import { Search, SignpostBig, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { ReferenceLink } from '../components/ReferenceLink'
import { Button } from '../components/ui/button'
import { signs } from '../data/signs'
import { signCategories } from '../types'
import type { TrafficSign } from '../types'

type Filter = 'todas' | TrafficSign['category']
const filters = [['todas', 'Todas'], ...Object.entries(signCategories)] as [Filter, string][]

function normalize(text: string) {
  return text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

export function Signs() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Filter>('todas')
  const terms = normalize(query.trim()).split(/\s+/)
  const visible = signs.filter((sign) => {
    const searchable = normalize([sign.id, sign.name, sign.meaning, sign.description].join(' '))
    return (category === 'todas' || sign.category === category) && terms.every((term) => searchable.includes(term))
  })

  return (
    <div className="shell page-shell">
      <PageIntro icon={SignpostBig} label="Sinalização brasileira" title="Placas de trânsito">
        Consulte o catálogo para entender o que os sinais orientam, alertam ou indicam.
      </PageIntro>
      <section className="surface signs-banner" aria-labelledby="signs-quiz-heading">
        <div className="banner-copy">
          <span className="feature-icon tone-amber"><Sparkles size={23} aria-hidden="true" /></span>
          <div><h2 id="signs-quiz-heading">Pratique o reconhecimento</h2><p>Identifique 10 placas e confira as explicações.</p></div>
        </div>
        <Button asChild><Link to="/placas/quiz">Treinar no quiz</Link></Button>
      </section>
      <section className="catalog" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">Catálogo de placas</h2>
        <div className="catalog-toolbar">
          <div className="search-field">
            <label htmlFor="sign-search">Buscar por nome, código ou significado</label>
            <div className="search-input"><Search size={19} aria-hidden="true" /><input id="sign-search" type="search"
              placeholder="Ex.: lombada, R-1" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
          </div>
          <fieldset className="filter-set">
            <legend>Categoria</legend>
            <div className="filter-options">
              {filters.map(([id, label]) => (
                <label className="filter-option" key={id}>
                  <input type="radio" name="sign-category" checked={category === id} onChange={() => setCategory(id)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="catalog-count" role="status">{visible.length} {visible.length === 1 ? 'placa encontrada' : 'placas encontradas'}</p>
        {!visible.length && (
          <div className="surface empty-state">
            <h3>Nenhuma placa com esses filtros</h3>
            <p>Busque por outro termo ou veja o catálogo completo.</p>
            <Button variant="secondary" onClick={() => { setQuery(''); setCategory('todas'); document.getElementById('sign-search')?.focus() }}>Limpar filtros</Button>
          </div>
        )}
        <div className="sign-grid">
          {visible.map((sign) => (
            <article className="surface sign-card" key={sign.id}>
              <div className={`sign-picture sign-${sign.category}`}>
                <img {...sign.image} width="110" height="110" loading="lazy" />
              </div>
              <div className="sign-copy">
                <p className="sign-meta"><span>{sign.id}</span> {signCategories[sign.category]}</p>
                <h3>{sign.name}</h3>
                <p className="sign-meaning">{sign.meaning}</p>
                <p>{sign.description}</p>
                <ReferenceLink reference={sign.reference} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
