import {ArrowUpRight} from 'lucide-react'
import {Shell,Start,Mark} from '../Shell'
import {ProjectArt} from '../Work'
import {projects,services,processSteps,email} from '../content'
import {profiles,questions} from '../studio'
import Print from './Print'

export const metadata = {title:'Company profile'}

export default function Profile() {
  return <Shell><article className="folio folio-profile">
    <div className="folio-width">
      <div className="folio-index"><span>Company profile</span><span>Dar es Salaam, Tanzania</span></div>
      <div className="folio-hero">
        <div className="folio-intro">
          <span className="folio-label">Software design and engineering</span>
          <h1>KB <em>Softwares</em></h1>
          <p>Founded by Dustan Kibaja, KB Softwares builds custom software, websites and mobile applications. Our creative work covers product design, branding, motion and social media.</p>
          <a className="folio-textlink" href={'mailto:'+email}>{email}<ArrowUpRight size={18} aria-hidden="true"/></a>
          <div className="folio-actions">
            <Start style="folio-action">Start a project<ArrowUpRight size={19} aria-hidden="true"/></Start>
            <Print/>
          </div>
        </div>
        <div className="folio-mark" aria-hidden="true"><Mark/></div>
      </div>
    </div>
    <div className="folio-paper">
      <div className="folio-width">
        <section className="folio-experience">
          <h2>Selected <em>experience</em></h2>
          <div className="folio-trio">{projects.map(p=>
            <a key={p.slug} href={'/work/'+p.slug+'/'}>
              <div className="folio-frame" aria-hidden="true"><ProjectArt name={p.slug}/></div>
              <h3>{p.name}<ArrowUpRight size={22} aria-hidden="true"/></h3>
              <p className="folio-credit">{p.role}</p>
              <p>{p.summary}</p>
            </a>)}
          </div>
        </section>
        <div className="studio-links"><a href="/work/">All case studies <ArrowUpRight size={18}/></a></div>
        <section className="folio-capabilities">
          <h2>Capabilities</h2>
          <div>{services.map(s=>
            <a key={s.slug} href={'/services/'+s.slug+'/'}>
              <h3>{s.title}<ArrowUpRight size={19} aria-hidden="true"/></h3>
              <p>{s.summary}</p>
            </a>)}
          </div>
        </section>
      </div>
    </div>
    <section className="folio-width folio-spread folio-delivery">
      <div className="folio-aside">
        <span className="folio-label">Working with us</span>
        <h2>Delivery &amp; <em>ownership</em></h2>
        <Start style="folio-textlink">Discuss your project<ArrowUpRight size={18} aria-hidden="true"/></Start>
      </div>
      <div className="folio-notes">{processSteps.map(([head,description,output],i)=>
        <section key={head}>
          <span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
          <div><h3>{head}</h3><p>{description}</p><p className="folio-output">{output}</p></div>
        </section>)}
      </div>
    </section>
    <section className="folio-paper">
      <div className="folio-width folio-spread">
        <div className="folio-aside">
          <h2>Before we <em>start</em></h2>
          <p>Find KB Softwares on</p>
          <div className="studio-links">{profiles.map(([name,url])=>
            <a key={name} href={url}>{name} <ArrowUpRight size={16} aria-hidden="true"/></a>
          )}</div>
        </div>
        <div className="folio-notes">{questions.map(([q,a],i)=>
          <section key={q}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><h3>{q}</h3><p>{a}</p></div></section>
        )}</div>
      </div>
    </section>
  </article></Shell>
}
