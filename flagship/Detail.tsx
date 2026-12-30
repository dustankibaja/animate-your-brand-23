import {ArrowLeft,ArrowDown,ArrowUpRight} from 'lucide-react'
import {Shell,Start} from './Shell'
import {Demo,ProjectArt} from './Work'
import {projects,services,guides,serviceCards,topics} from './content'

import {serviceDetails,localExamples} from './studio'
import {cases} from './cases'
const examples:Record<string,string>={'mobile-apps':'garilink','online-shops':'ea-luxurious',systems:'payping',motion:'studio-film',websites:'hq-logistics',design:'nummo','custom-software':'learning-platform'}
type Params = {section:string, slug:string}
type Project = typeof projects[number]
const number = (n:number) => String(n).padStart(2,'0')

// Crop the same image sheets used by the service deck and the journal.
function Artwork({section, index}:{section:string, index:number}) {
  if (section==='services' && index===0) return <div className="folio-code" aria-hidden="true"/>
  const isGuide = section==='insights'
  const cell = isGuide ? index : index-1
  const cols = isGuide ? 2 : 3
  const x = .5 + (cell%cols) * 99/(cols-1)
  const y = .5 + Math.floor(cell/cols)*49.5
  return <div className={isGuide?'folio-picture':'folio-symbol'} aria-hidden="true"
    style={{backgroundPosition:x+'% '+y+'%'}}/>
}

function ProjectLink({item, featured=false}:{item:Project, featured?:boolean}) {
  return <a href={'/work/'+item.slug+'/'} className={'folio-project'+(featured?' folio-featured':'')}>
    <div className="folio-frame" aria-hidden="true"><ProjectArt name={item.slug}/></div>
    <div>
      <span className="folio-label">{featured?'Related project':item.tag}</span>
      <h3>{item.name}<ArrowUpRight aria-hidden="true"/></h3>
      {featured && <p>{item.summary}</p>}
    </div>
  </a>
}

function CompanionLinks({section,slug}:Params) {
  const work = section==='work'
  const reading = section==='insights'
  const items = reading ? guides : services
  return <section className="folio-shelf folio-width" aria-labelledby="more-title">
    <h2 id="more-title">More <em>{work?'projects':section}</em></h2>
    {work
      ? <div className="folio-pair">{projects.filter(p=>p.slug!==slug).map(p=><ProjectLink key={p.slug} item={p}/>)}</div>
      : <div className={'folio-list'+(reading?' folio-reading':'')}>
          {items.map((item,i)=>item.slug!==slug && <a key={item.slug} href={'/'+section+'/'+item.slug+'/'}>
            <Artwork section={section} index={i}/>
            <span>{item.title}</span>
            <ArrowUpRight size={19} aria-hidden="true"/>
          </a>)}
        </div>}
  </section>
}

function ProjectMedia({slug}:{slug:string}) {
  if (slug==='winger') return <div id="preview" className="folio-preview"><Demo compact/></div>
  if (slug==='albastini') return <figure className="folio-album">
    <img loading="lazy" src="/albastini.jpg" width="1280" height="853" alt="The Albastini community playing together"/>
    <img loading="lazy" src="/game.png" width="540" height="1170" alt="Original Albastini mobile game home screen"/>
    <figcaption>Albastini in play, at the table and on mobile.</figcaption>
  </figure>
  if (slug==='gemineye') return <figure id="preview" className="folio-film">
    <video controls playsInline preload="none" width="1080" height="1920" src="/gemineye.mp4" poster="/intro.webp" aria-label="Gemineye motion preview"/>
    <img loading="lazy" src="/cards.webp" width="1080" height="1920" alt="Conversation cards storyboard"/>
    <img loading="lazy" src="/quiz.webp" width="1080" height="1920" alt="Compatibility quiz storyboard"/>
    <figcaption>Gemineye opening sequence and storyboard frames. Work in progress.</figcaption>
  </figure>
  return null
}

export default function Detail({section,slug}:Params) {
  const project = section==='work' ? projects.find(p=>p.slug===slug) : undefined
  const service = section==='services' ? services.find(s=>s.slug===slug) : undefined
  const guide = section==='insights' ? guides.find(g=>g.slug===slug) : undefined
  const item = project || service || guide
  if (!item) throw new Error('Unknown route')

  const siblings = project ? projects : service ? services : guides
  const index = siblings.findIndex(s=>s.slug===slug)
  const category = project?.tag || (service ? serviceCards[index][0] : topics[index])
  const title = 'name' in item ? item.name : item.title
  const split = title.lastIndexOf(' ')
  const notes = 'steps' in item ? item.steps : item.body
  const details = service && serviceDetails[slug]
  const local = service && localExamples[slug]
  const example = service && cases.find(p=>p.slug===examples[slug])
  const related = projects.find(p=>p.slug===service?.work)

  return <Shell><article className={'folio folio-'+section}>
    <div className="folio-width">
      <div className="folio-index">
        <a href={'/'+section+'/'}><ArrowLeft size={18} aria-hidden="true"/>All {project?'projects':section}</a>
        {service && slug==='websites'
          ? <a href="/sw/huduma/tovuti/" lang="sw" hrefLang="sw">Kiswahili <ArrowUpRight size={16} aria-hidden="true"/></a>
          : <span aria-hidden="true">{number(index+1)} <i>/</i> {number(siblings.length)}</span>}
      </div>
      <div className="folio-hero">
        <div className="folio-intro">
          <span className="folio-label">{category}</span>
          <h1>{split<0 ? <>{title}<span>.</span></> : <>{title.slice(0,split)} <em>{title.slice(split+1)}</em></>}</h1>
          <p>{details ? details[1] : item.summary}</p>
          {project && <p className="folio-role">{project.role}</p>}
          {service && <Start style="folio-action" service={service.title}>Start a project<ArrowUpRight size={19} aria-hidden="true"/></Start>}
          {project && (slug==='albastini'
            ? <a href="https://albastnicardgame.vercel.app/" target="_blank" rel="noreferrer" className="folio-action">Visit Albastini<ArrowUpRight size={19} aria-hidden="true"/></a>
            : <a className="folio-action" href="#preview">{slug==='winger'?'Try the order flow':'Watch the preview'}<ArrowDown size={18} aria-hidden="true"/></a>)}
        </div>
        <div className="folio-cover">{project ? <ProjectArt name={slug}/> : <Artwork section={section} index={index}/>}</div>
      </div>
    </div>
    <div className="folio-paper">
      <div className="folio-width">
        <div className="folio-spread">
          <div className="folio-aside">
            <span className="folio-label">{service?'Our approach':project?'The project':'KB Softwares'}</span>
            <h2>{project?.headline || service?.question || <>Planning <em>notes</em></>}</h2>
            {service && <p>{service.intro}</p>}
            {!service && <Start style="folio-textlink">{project?'Discuss a similar project':'Talk to our team'}<ArrowUpRight size={18} aria-hidden="true"/></Start>}
          </div>
          <div className="folio-notes">{notes.map(([head,para],i)=>
            <section key={head}>
              <span aria-hidden="true">{number(i+1)}</span>
              <div><h3>{head}</h3><p>{para}</p></div>
            </section>)}
            {details && <section><span aria-hidden="true">{number(notes.length+1)}</span><div>
              <h3>{details[2]}</h3><p>{details[3]}</p>
              {example && example.slug!==local?.work && <a className="folio-textlink" href={'/work/'+example.slug+'/'}>Read the {example.name} case study<ArrowUpRight size={16} aria-hidden="true"/></a>}
            </div></section>}
            {local && <section><span aria-hidden="true">{number(notes.length+2)}</span><div>
              <h3>{local.question}</h3><p>{local.answer}</p>
              <a className="folio-textlink" href={'/work/'+local.work+'/'}>{local.label}<ArrowUpRight size={16} aria-hidden="true"/></a>
            </div></section>}
            {local && slug==='websites' && <section lang="sw"><span aria-hidden="true">{number(notes.length+3)}</span><div>
              <h3>Nahitaji nini ili kupata makadirio ya gharama ya kutengeneza tovuti?</h3>
              <p>Tuambie biashara yako inafanya nini na ungependa wateja wafanye nini kwenye tovuti. Kwa mfano, mteja atatuma ujumbe kupitia WhatsApp, ataweka nafasi au atalipia bidhaa? Tuma pia picha, nembo na maelezo ya huduma ulizonazo. Unaweza kuwasiliana na timu ya KB Softwares ya Dar es Salaam kwa Kiswahili au Kiingereza.</p>
              <a className="folio-textlink" href="/sw/huduma/tovuti/" hrefLang="sw">Soma zaidi kwa Kiswahili<ArrowUpRight size={16} aria-hidden="true"/></a>
            </div></section>}
          </div>
        </div>
        {related && <ProjectLink item={related} featured/>}
        {project && <ProjectMedia slug={slug}/>}
      </div>
    </div>
    {project && <div className="folio-width studio-links">
      {slug==='albastini' && <a href="/services/websites/">Web development in Dar es Salaam <ArrowUpRight size={16}/></a>}
      <a href="/work/">All case studies <ArrowUpRight size={16}/></a>
      {slug==='gemineye' && <a href="https://www.gemineye.app/">Visit Gemineye <ArrowUpRight size={16}/></a>}
    </div>}
    <CompanionLinks section={section} slug={slug}/>
  </article></Shell>
}
