import {useEffect} from 'react'
import {ArrowUpRight, Mail, MessageCircle} from 'lucide-react'
import {Shell,Start} from './Shell'
import {ProjectArt} from './Work'
import {ProjectIndex,CaseNote} from './CaseNotes'
import {cases} from './cases'
import {moreServices} from './studio'
import Home from './page'
import Detail from './Detail'
import SwahiliWeb from './SwahiliWeb'
import Profile from './profile/page'
import Leads from './Inbox'
import {email,guides,services,projects,topics} from './content'

function Contact(){
 useEffect(()=>{window.dispatchEvent(new CustomEvent('enquire'))},[])
 return <Shell><article className="kb-index kb-contact"><div className="wrap">
  <div className="index-intro">
   <h1>Start a <em>project.</em></h1>
   <div><p>Tell us who you’re building for, what needs to change and when you’d like to launch.</p>
    <Start>Write to us <ArrowUpRight size={19}/></Start>
   </div>
  </div>
  <div className="index-reach">
   <a href={'mailto:'+email}><Mail/>{email}<ArrowUpRight/></a>
   <a href="https://wa.me/255759340243"><MessageCircle/>WhatsApp<ArrowUpRight/></a>
  </div>
 </div></article></Shell>
}

function Privacy(){
 return <Shell><article className="kb-index"><div className="wrap">
  <div className="index-intro"><h1>Privacy <em>notice.</em></h1>
   <p>How KB Softwares handles information you share when you contact the studio.</p>
  </div>
  <div className="index-privacy">
   <section><h2>Project enquiries</h2><p>KB Softwares uses the details you submit to review your project, contact you and follow up on the proposal. We store your contact details, project brief, budget, timing and any PDF you attach in private storage hosted by Vercel. Access to our enquiry inbox is restricted.</p></section>
   <section><h2>What to include</h2><p>Please leave passwords, payment credentials, personal records and confidential documents out of your brief. You can also contact us directly by email.</p></section>
   <section><h2>Hosting and links</h2><p>Our hosting provider processes technical request data to operate the website. Other services you choose to use, including Instagram, WhatsApp and email, have their own privacy practices.</p></section>
   <section><h2>Contact and removal</h2><p>To correct or remove an enquiry, contact <a href={'mailto:'+email}>{email}</a> from the email address you used.</p></section>
  </div>
 </div></article></Shell>
}

// The service artwork is a three-column sheet after the standalone code
// sculpture. The six journal covers are packed in two columns.
function spritePosition(i:number,columns:number){
 return (.5+i%columns*(99/(columns-1)))+'% '+(.5+Math.floor(i/columns)*49.5)+'%'
}

function Services(){
 return <div className="index-services">{services.map((item,i)=>
  <a key={item.slug} href={'/services/'+item.slug+'/'}>
   <span className="index-caption" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
   <div className="index-symbol" aria-hidden="true" style={i?{backgroundPosition:spritePosition(i-1,3)}:undefined}/>
   <h2>{item.title}</h2>
   <p>{item.summary}</p>
   <ArrowUpRight aria-hidden="true"/>
  </a>
 )}</div>
}

function Projects(){
 return <><div className="index-projects">{projects.map(item=>
  <a href={'/work/'+item.slug+'/'} key={item.slug}>
   <ProjectArt name={item.slug}/>
   <div className="index-project-info">
    <span className="index-caption">{item.role}</span>
    <h2>{item.name}</h2>
    <p>{item.summary}</p>
    <span className="index-read">View project <ArrowUpRight size={19}/></span>
   </div>
  </a>
 )}</div><ProjectIndex/></>
}

function Insights(){
 return <div className="index-insights">{guides.map((item,i)=>
  <a href={'/insights/'+item.slug+'/'} key={item.slug}>
   <div className="index-cover" aria-hidden="true"><div style={{backgroundPosition:spritePosition(i,2)}}/></div>
   <span className="index-caption">{topics[i]}<ArrowUpRight size={23}/></span>
   <h2>{item.title}</h2>
   <p>{item.summary}</p>
  </a>
 )}</div>
}

const collections={
 services:{title:'services',intro:'From a first storefront to the software that manages orders, payments and delivery.',List:Services},
 work:{title:'projects',intro:'Explore client work, ventures, prototypes and independent research by KB Softwares and our founder, Dustan Kibaja.',List:Projects},
 insights:{title:'insights',intro:'Practical notes on building software, reaching customers and making it easier for them to respond.',List:Insights}
}
export default function App({path,archive}:{path:string,archive?:string}){
 // Archive content is built exclusively from the checked-in site/ pages.
 if(archive)return <Shell><div className="archive" dangerouslySetInnerHTML={{__html:archive}}/></Shell>
 if(path==='/sw/huduma/tovuti/')return <SwahiliWeb/>
 if(path==='/')return <Home/>
 const [,section,slug]=path.split('/')
 if(section==='profile'||section==='about')return <Profile/>
 if(section==='leads')return <Leads/>
 if(section==='contact')return <Contact/>
 if(section==='privacy')return <Privacy/>
 const entry=section==='work' && cases.find(item=>item.slug===slug)
 if(entry)return <CaseNote entry={entry}/>
 if(slug)return <Detail section={section} slug={slug}/>
 const {title,intro,List}=collections[section as keyof typeof collections]
 return <Shell><article className="kb-index"><div className="wrap">
  <div className="index-intro"><h1>Our <em>{title}.</em></h1><p>{intro}</p></div>
  <List/>
  {section==='services' && <div className="studio-links"><a href="/sw/huduma/tovuti/" lang="sw" hrefLang="sw">Tovuti za biashara <ArrowUpRight size={16}/></a>{moreServices.map(([slug,title])=>
    <a href={'/services/'+slug+'/'} key={slug}>{title} <ArrowUpRight size={16}/></a>
  )}</div>}
  {section==='insights' && <div className="studio-links">
    <a href="/insights/planning-your-mvp/">Planning your MVP</a>
    <a href="/insights/website-project-checklist/">Website project checklist</a>
  </div>}
 </div></article></Shell>
}
