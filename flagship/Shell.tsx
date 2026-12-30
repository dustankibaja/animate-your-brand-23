'use client'
import {useState,useRef,useEffect,ReactNode} from 'react'
import {Menu,X,ArrowUp,ArrowUpRight,Play} from 'lucide-react'
import Enquiry from './Enquiry'
import {email,services} from './content'
export function Brand(){
 return <a className="brand" aria-label="KB Softwares home" href="/"><Mark/>Softwares</a>
}
export function Start({service='',children='Start a project',style='cta'}:{service?:string,children?:ReactNode,style?:string}){
 return <button className={style} onClick={()=>window.dispatchEvent(new CustomEvent('enquire',{detail:service}))}>{children}</button>
}
const links=[['services','Services'],['about','About us'],['work','Projects'],['insights','Insights']]
export function Shell({children}:{children:ReactNode}){
 const [open,toggle]=useState(false), [panel,set]=useState<string|null>(null)
 const dialog=useRef<HTMLDialogElement>(null)
 const header=useRef<HTMLElement>(null)
 const threshold=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const sticky=new IntersectionObserver(([entry])=>header.current?.toggleAttribute('data-docked',!entry.isIntersecting))
  sticky.observe(threshold.current!)
  const enquiry=(e:Event)=>{toggle(false);set((e as CustomEvent).detail||'')}
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape')toggle(false)}
  window.addEventListener('enquire',enquiry);window.addEventListener('keydown',key)
  const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'})
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
  return ()=>{observer.disconnect();sticky.disconnect();window.removeEventListener('enquire',enquiry);window.removeEventListener('keydown',key)}
 },[])
 useEffect(()=>{if(panel!==null){dialog.current?.showModal()}else dialog.current?.close()},[panel])
 const close=()=>set(null)
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <div className="threshold" ref={threshold} aria-hidden="true"/>
 <header ref={header} className={'floating'+(open?' open':'')}>
 <div className="bar"><Brand/><nav aria-label="Main" id="menu">{links.map(([id,label])=><a key={id} href={'/#'+id} onClick={()=>toggle(false)}>{label}</a>)}</nav>
 <div className="actions"><Start style="talk">Let's talk <ArrowUpRight size={17}/></Start><button className="icon hamburger" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="menu" onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></div></div></header>
 {open&&<button className="scrim" aria-label="Dismiss navigation" onClick={()=>toggle(false)}/>}
 <main id="main">{children}</main>
 <footer className="ending" id="contact">
 <div className="invitation"><div className="flare"/><Mark/><div className="invite-copy">
 <h2>What do you want<br/>to <em>build next?</em></h2>
 <div className="invite-actions"><Start style="write">Write to us <ArrowUpRight size={22}/></Start><a href={'mailto:'+email}>{email}</a></div></div></div>
 <div className="footmain"><div className="foottop"><div className="location"><Brand/><p>Dar es Salaam, Tanzania</p><a href="https://wa.me/255759340243" target="_blank" rel="noreferrer">+255 759 340 243 <ArrowUpRight size={14}/></a></div>
 <div className="footservices"><h3>Our services</h3><div>{services.map(s=><a key={s.slug} href={'/services/'+s.slug+'/'}>{s.title}</a>)}</div></div>
 <div><h3>Studio</h3>{links.map(([id,label])=><a key={id} href={'/'+id+'/'}>{label}</a>)}<a href="/profile/">Company profile</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a></div>
 <div><h3>Connect</h3><a href="https://www.instagram.com/kbsoftwares.hq/" target="_blank" rel="noreferrer">Instagram</a><button onClick={()=>set('film')}>Watch our film <Play size={12} fill="currentColor"/></button><Start style="footwrite">Write to us</Start></div></div>
 <div className="linebar bottom"><span>© {new Date().getFullYear()} KB Softwares</span><a href="#main">Back to top <ArrowUp size={15}/></a></div></div>
 </footer>
 <dialog ref={dialog} aria-label={panel==='film'?'KB Softwares brand film':'Start a project'} className={panel==='film'?'film':'formpanel'} onClose={()=>set(null)} onClick={e=>{if(e.target===dialog.current)close()}}>
 {panel==='film'?<div className="screen"><video controls autoPlay playsInline src="/film.mp4" aria-label="Build what matters, a KB Softwares film"/><button className="icon" aria-label="Close film" onClick={close}><X/></button></div>:panel!==null?<Enquiry initial={panel} close={close}/>:null}</dialog></>
}

export function Mark(){
 return <svg viewBox="0 0 618 400" className="monogram" fill="currentColor" aria-hidden="true">
 <path d="M1 0h117v103L1 216zM1 249 256 0h207c139 0 161 156 64 194 123 24 128 206-54 206H258l-117-123 67-66 100 111h135c77 0 78-82 6-82H328v-76h110c62 0 59-82-2-82H314L118 268v132H1Z"/>
 <path fill="#ffae73" d="M524 0h92l-18 98Q591 25 524 0"/>
 </svg>
}
