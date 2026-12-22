import {useEffect} from 'react'
import {Shell,Start} from './Shell'
import Home from './page'
import Detail from './Detail'
import Profile from './profile/page'
import Leads from './Inbox'
import {email,guides,services,projects} from './content'

function Contact(){
 useEffect(()=>{window.dispatchEvent(new CustomEvent('enquire'))},[])
 return <Shell><article className="wrap detail"><h1>Start a project<em>.</em></h1>
 <p className="lead">Tell us what you want to build and how we can reach you.</p><Start>Write to us</Start>
 <div className="linebar more"><a href={'mailto:'+email}>{email}</a><a href="https://wa.me/255759340243">WhatsApp</a></div></article></Shell>
}
function Privacy(){
 return <Shell><article className="wrap detail"><h1>Privacy<em>.</em></h1>
 <div className="prose">
 <section><h3>Project enquiries</h3><p>KB Softwares uses the details you submit to review your project, contact you and follow up on the proposal. We store your contact details, project brief, budget, timing and any PDF you attach in private storage hosted by Vercel. Access to our enquiry inbox is restricted.</p></section>
 <section><h3>What to include</h3><p>Please leave passwords, payment credentials, personal records and confidential documents out of your brief. You can also contact us directly by email.</p></section>
 <section><h3>Hosting and links</h3><p>Our hosting provider processes technical request data to operate the website. Other services you choose to use, including Instagram, WhatsApp and email, have their own privacy practices.</p></section>
 <section><h3>Contact and removal</h3><p>To correct or remove an enquiry, contact <a href={'mailto:'+email}>{email}</a> from the email address you used.</p></section>
 </div></article></Shell>
}
const groups={services,work:projects,insights:guides}
export default function App({path}:{path:string}){
 if(path==='/')return <Home/>
 const [,section,slug]=path.split('/')
 if(section==='profile'||section==='about')return <Profile/>
 if(section==='leads')return <Leads/>
 if(section==='contact')return <Contact/>
 if(section==='privacy')return <Privacy/>
 if(slug)return <Detail section={section} slug={slug}/>
 const items=groups[section as keyof typeof groups]
 return <Shell><article className="wrap detail"><h1>Our {section==='work'?'projects':section}<em>.</em></h1>
 <div className="prose">{items.map(item=><section key={item.slug}><a href={'/'+section+'/'+item.slug+'/'}><h3>{'name' in item?item.name:item.title}</h3><p>{item.summary}</p></a></section>)}</div></article></Shell>
}
