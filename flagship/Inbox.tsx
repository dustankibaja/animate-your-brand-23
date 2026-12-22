'use client'
import {useState} from 'react'
import {stages} from './content'
type RecordRow={id:string,name:string,email:string,phone:string,company:string,channel:string,service:string,brief:string,stage:string,createdAt:number,budget:string,start:string,attachment:string|null}
export default function Leads(){
 const [token,unlock]=useState('')
 const [rows,set]=useState<RecordRow[]>([]), [message,msg]=useState(''), [filter,choose]=useState('All stages'), [busy,wait]=useState(false)
 async function load(key=token){
  wait(true)
  try{const r=await fetch('/api/leads',{cache:'no-store',headers:{'x-kb-owner':key}})
   if(!r.ok){msg(r.status===403?'Only the site owner can view enquiries.':'Could not load enquiries. Please try again.');return}
   set(await r.json());unlock(key);msg('')
  }catch{msg('Could not load enquiries. Please try again.')}finally{wait(false)}
 }
 async function download(id:string){
   try {
    const r=await fetch('/api/leads?file='+id,{headers:{'x-kb-owner':token},cache:'no-store'})
    if(!r.ok)throw new Error()
    const a=document.createElement('a')
    a.href=URL.createObjectURL(await r.blob());a.download='kb-project-brief.pdf';a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
   } catch {msg('Could not download the attachment.')}
 }
 async function update(id:string,stage:string){
   wait(true)
   try{const r=await fetch('/api/leads',{method:'PATCH',headers:{'Content-Type':'application/json','x-kb-form':'1','x-kb-owner':token},body:JSON.stringify({id,stage})})
   if(!r.ok)throw new Error()
   set(prev=>prev.map(row=>row.id===id?{...row,stage}:row));msg('')}
   catch{msg('The change could not be saved. Please retry.')}finally{wait(false)}
 }
 if(!token)return <main className="wrap inbox"><a href="/">KB Softwares</a><h1>Enquiries</h1><form className="brief" onSubmit={e=>{e.preventDefault();void load(String(new FormData(e.currentTarget).get('key')))}}><label>Inbox password<input required type="password" autoComplete="current-password" name="key"/></label><p role="status">{message}</p><button className="cta" disabled={busy}>{busy?'Signing in…':'Open inbox'}</button></form></main>
 const visible=rows.filter(r=>filter==='All stages'||r.stage===filter)
 return <main className="wrap inbox"><a href="/">KB Softwares</a><h1>Enquiries</h1>
 <div className="linebar"><select aria-label="Filter enquiries" value={filter} onChange={e=>choose(e.target.value)}>{['All stages',...stages].map(s=><option key={s}>{s}</option>)}</select><button className="outline" onClick={()=>load()} disabled={busy}>Refresh</button><button className="outline" onClick={()=>{unlock('');set([]);msg('')}} disabled={busy}>Sign out</button></div>
 <p role="status">{message||(!visible.length?'No enquiries here yet.':visible.length+' enquiries')}</p>
 {visible.map(r=><article key={r.id}><div className="linebar"><h3>{r.name} {r.company&&' / '+r.company}</h3><select disabled={busy} value={r.stage} aria-label="Lead stage" onChange={e=>update(r.id,e.target.value)}>{stages.map(s=><option key={s}>{s}</option>)}</select></div>
 <p>{new Date(r.createdAt).toLocaleString('en-GB',{timeZone:'Africa/Dar_es_Salaam'})} EAT · {r.service} · {r.budget} · {r.start}</p><p style={{whiteSpace:'pre-wrap'}}>{r.brief}</p>
 <div className="linebar"><span>Prefers {r.channel}</span><a href={'mailto:'+r.email}>{r.email}</a>{r.phone&&<a href={'tel:'+r.phone}>{r.phone}</a>}{r.attachment&&<button onClick={()=>download(r.id)}>Download PDF</button>}</div></article>)}</main>
}
