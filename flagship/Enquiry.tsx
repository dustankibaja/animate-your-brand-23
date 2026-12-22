'use client'
import {useState, useRef, FormEvent} from 'react'
import {Check, Paperclip, X} from 'lucide-react'
import {budgets,needs,schedules,email} from './content'
const titles=['What are you building?','Tell us about the project.','Budget & timing','Where can we reach you?']
export default function Enquiry({initial,close}:{initial:string,close:()=>void}){
 const [step,go]=useState(initial?1:0), [error,show]=useState(''), [saving,busy]=useState(false)
 const [service,pick]=useState(initial), [unit,change]=useState<'TZS'|'USD'>('TZS'),[channel,contact]=useState('Email'),[file,attach]=useState('')
 const id=useRef(''), form=useRef<HTMLFormElement>(null)
 function next(n:number){
  show('');go(n);form.current?.parentElement?.scrollTo(0,0)
  requestAnimationFrame(()=>form.current?.querySelector<HTMLElement>('h2')?.focus({preventScroll:true}))
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(saving)return
  const data=new FormData(e.currentTarget)
  if(!service){show('Choose the closest option.');return}
  if(step===1&&String(data.get('brief')).trim().length<10){show('Please add a little more detail.');return}
  if(step<3){next(step+1);return}
  if(channel!=='Email'&&(String(data.get('phone')).replace(/\D/g,'').length<7)){show('Enter a phone number including your country code.');return}
  busy(true);show('')
  try{
   if(!id.current) id.current=crypto.randomUUID()
   data.set('id',id.current)
   const r=await fetch('/api/leads',{method:'POST',headers:{'x-kb-form':'1'},body:data})
   const result=await r.json() as {received?:boolean,message?:string}
   if(!r.ok||!result.received)throw new Error(result.message||'Unable to save your enquiry.')
   next(4)
  }catch(err){show(err instanceof Error && err.message.length<120 && !err.message.includes('JSON') ?err.message:'Could not save the brief. Please retry or email us.')}
  finally{busy(false)}
 }
 return <form ref={form} onSubmit={submit} className="brief">
 <div className="linebar"><span className="tag">Project enquiry</span><button className="icon" aria-label="Close enquiry" type="button" onClick={close} disabled={saving}><X/></button></div>
 {step===4?<div className="received"><Check size={46}/><h2 tabIndex={-1}>Brief received.</h2><p>Thank you for getting in touch. We’ll review your project and follow up by {channel.toLowerCase()}. If you have anything to add, email <a href={'mailto:'+email}>{email}</a>.</p><button className="cta" type="button" onClick={close}>Done</button></div>:<>
 <div className="progress"><i style={{width:((step+1)*25)+'%'}}/></div>
 <span className="small">Step {step+1} of 4</span><h2 tabIndex={-1}>{titles[step]}</h2>
 <div hidden={step!==0}><div className="choices">{needs.map(s=><button key={s} type="button" aria-pressed={s===service} onClick={()=>{pick(s);show('')}}>{s}{s===service&&<Check size={17}/>}</button>)}</div></div>
 <input type="hidden" name="service" value={service}/><input name="website" hidden aria-hidden="true" tabIndex={-1} autoComplete="off"/>
 <div hidden={step!==1}>
 <label>What would you like to change or achieve?<textarea name="brief" autoFocus={!!initial} required={step===1} minLength={10} maxLength={4000} rows={5} placeholder="What happens today, who is involved, and what could work better?"/></label>
 <label className="upload"><Paperclip size={18}/>{file||'Attach a project brief (optional PDF, up to 4 MB)'}<input name="file" type="file" accept="application/pdf,.pdf" onChange={e=>{const f=e.target.files?.[0];if(f&&(f.size>4194304||f.type!=='application/pdf')){e.target.value='';attach('');show('Choose a PDF up to 4 MB.');return}attach(f?.name||'');show('')}}/></label>
 {file&&<button type="button" className="minor" onClick={()=>{const input=form.current?.querySelector<HTMLInputElement>('input[type=file]');if(input)input.value='';attach('')}}>Remove attachment</button>}
 <p className="small">Please leave out passwords, personal records and confidential documents.</p></div>
 <div hidden={step!==2}>
 <div className="linebar"><span>Estimated investment</span><div className="switch">{(['TZS','USD'] as const).map(c=><button key={c} type="button" aria-pressed={c===unit} onClick={()=>change(c)}>{c}</button>)}</div></div>
 <label><select key={unit} aria-label="Budget" name="budget" required={step===2} defaultValue=""><option value="" disabled>Choose a range</option>{budgets[unit].map(b=><option key={b}>{unit+' '+b}</option>)}<option>I need guidance</option></select></label>
 <label>When would you like to begin?<select name="start" required={step===2} defaultValue=""><option disabled value="">Select a timeline</option>{schedules.map(s=><option key={s}>{s}</option>)}</select></label></div>
 <div hidden={step!==3}>
 <div className="twocol"><label>Full name<input name="name" autoComplete="name" required={step===3} maxLength={100} minLength={2}/></label><label>Company (optional)<input name="company" autoComplete="organization" maxLength={120}/></label></div>
 <label>Email address<input name="email" type="email" required={step===3} autoComplete="email" maxLength={200}/></label>
 <label>Preferred contact method<select name="channel" value={channel} onChange={e=>contact(e.target.value)}><option>Email</option><option>WhatsApp</option><option>Phone</option></select></label>
 {channel!=='Email'&&<label>Phone with country code<input name="phone" type="tel" maxLength={30} required autoComplete="tel" placeholder="+255"/></label>}
 <p className="small">KB Softwares will store these details to review and respond to your enquiry. Email {email} to request removal.</p></div>
 {error&&<p className="error" role="alert">{error}</p>}
 <div className="linebar controls">{step>0?<button type="button" className="minor" disabled={saving} onClick={()=>next(step-1)}>Back</button>:<a className="minor" href={'mailto:'+email}>Email us instead</a>}
 <button type="submit" className="cta" disabled={saving}>{saving?'Sending…':step===3?'Send project brief':'Continue'}</button></div></>}
 </form>
}
