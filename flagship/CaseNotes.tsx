import {ArrowLeft,ArrowUpRight} from 'lucide-react'
import {cases} from './cases'
import {services} from './content'
import {Shell, Start} from './Shell'

export function ProjectIndex(){
  return <section className="more-cases">
    <h2>More case studies</h2>
    <div>{cases.map(p=>
      <a href={'/work/'+p.slug+'/'} key={p.slug}>
        <span className="index-caption">{p.role}</span>
        <h3>{p.name} <ArrowUpRight aria-hidden="true"/></h3>
        <p>{p.summary}</p>
      </a>
    )}</div>
  </section>
}

export function CaseNote({entry}:{entry:typeof cases[number]}){
  const service=services.find(s=>s.slug===entry.service)!
  const next=cases[(cases.indexOf(entry)+1)%cases.length]
  return <Shell><article className="folio case-note">
    <div className="folio-width">
      <div className="folio-index">
        <a href="/work/"><ArrowLeft size={18} aria-hidden="true"/>All projects</a>
        <span>{entry.role}</span>
      </div>
      <header className="folio-hero">
        <h1>{entry.name}<span>.</span></h1>
        <div className="folio-intro"><p>{entry.summary}</p>
          {entry.link && <a className="folio-action" href={entry.link[1]}>{entry.link[0]} <ArrowUpRight size={18}/></a>}
        </div>
      </header>
    </div>
    <div className="folio-paper"><div className="folio-width folio-spread">
      <div className="folio-aside">
        <a className="folio-label" href={'/services/'+service.slug+'/'}>{service.title}<ArrowUpRight size={16}/></a>
        <h2>Inside the <em>project</em></h2>
        <Start service={service.title} style="folio-textlink">Discuss a similar project <ArrowUpRight size={18}/></Start>
      </div>
      <div className="folio-notes">{entry.body.map(([head,body])=>
        <section key={head}><div><h3>{head}</h3><p>{body}</p></div></section>
      )}</div>
    </div></div>
    <div className="folio-width case-next">
      <span className="folio-label">Next project</span>
      <a href={'/work/'+next.slug+'/'}>{next.name}<ArrowUpRight aria-hidden="true"/></a>
    </div>
  </article></Shell>
}
