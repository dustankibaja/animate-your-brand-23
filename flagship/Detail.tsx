import {Shell,Start} from './Shell'
import {Demo,ProjectArt} from './Work'
import {projects,services,guides} from './content'
type Params={section:string,slug:string}
function find(section:string,slug:string){
 const project=section==='work'?projects.find(p=>p.slug===slug):undefined
 const service=section==='services'?services.find(s=>s.slug===slug):undefined
 const guide=section==='insights'?guides.find(g=>g.slug===slug):undefined
 if(!project&&!service&&!guide)throw new Error('Unknown route')
 const title=project?.name||service?.title||guide?.title
 return {project,service,guide,title,description:(project||service||guide)?.summary}
}
export default function Detail({section,slug}:Params){
 const {project,service,guide,title}=find(section,slug)
 const related=projects.find(p=>p.slug===service?.work)
 return <Shell><article className="wrap detail">
 <a className="tag" href={'/#'+section}>All {section}</a>
 <h1>{title}<em>.</em></h1><p className="lead">{project?.role||service?.summary||guide?.summary}</p>
 {service&&<Start service={service.title}/>}
 {project&&project.slug!=='winger'&&<ProjectArt name={slug}/>}
 {project?.slug==='winger'&&<Demo compact/>}
 <div className="split detail-columns"><div className="heading">
 {project&&<h2>{project.headline}</h2>}
 {service&&<><h2>{service.question}</h2><p>{service.intro}</p></>}
 {guide&&<h2>Planning notes</h2>}
 </div>
 <div className="prose">{(service?.steps||project?.body||guide?.body)?.map(([head,para])=><section key={head}><h3>{head}</h3><p>{para}</p></section>)}
 {slug==='albastini'&&<a className="outline" href="https://albastnicardgame.vercel.app/" target="_blank" rel="noreferrer">Visit Albastini</a>}
 {related&&<a className="read" href={'/work/'+related.slug}>Explore the {related.name} project</a>}</div></div>
 {slug==='albastini'&&<div className="albagallery"><img src="/albastini.jpg" alt="The Albastini community playing together"/><img src="/game.png" alt="Original Albastini mobile game home screen"/></div>}
 {slug==='gemineye'&&<div className="filmgrid"><video controls playsInline preload="none" src="/gemineye.mp4" poster="/intro.webp" aria-label="Gemineye motion preview"/><img src="/cards.webp" alt="Conversation cards storyboard"/><img src="/quiz.webp" alt="Compatibility quiz storyboard"/></div>}
 <div className="linebar more">{(project?projects:service?services:guides).filter(a=>a.slug!==slug).map(a=><a key={a.slug} href={'/'+section+'/'+a.slug}>{'name' in a?a.name:a.title}</a>)}</div>
 </article></Shell>
}
