import {get,put,list,del} from '@vercel/blob'
import {timingSafeEqual,randomUUID} from 'node:crypto'
import {z} from 'zod'
import {needs,stages,schedules,budgets} from '../flagship/content.js'

const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex'}
const json=(data,status=200)=>Response.json(data,{status,headers})
const fail=(message,status=400)=>json({message},status)
const local=req=>req.headers.get('x-kb-form')==='1'&&req.headers.get('sec-fetch-site')!=='cross-site'
const auth=req=>{
 const key=process.env.KB_INBOX_PASSWORD
 const sent=Buffer.from(req.headers.get('x-kb-owner')||'')
 return Boolean(key&&sent.length===Buffer.byteLength(key)&&timingSafeEqual(sent,Buffer.from(key)))
}
const readOptions={access:'private',useCache:false}
const writeOptions={access:'private',addRandomSuffix:false}
const filename=id=>'enquiries/'+id+'.json'
const readRecord=async path=>{
 const result=await get(path,readOptions)
 return result?.statusCode===200?{row:await new Response(result.stream).json(),etag:result.blob.etag}:null
}

const schema=z.object({
 name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(200),
 phone:z.string().trim().max(30).default(""),company:z.string().trim().max(120),brief:z.string().trim().min(10).max(4000),
 service:z.string().refine(s=>needs.includes(s)),channel:z.enum(['Email','WhatsApp','Phone']),
 start:z.string().refine(s=>schedules.includes(s)),
 budget:z.string().refine(s=>s==='I need guidance'||Object.entries(budgets).some(([k,v])=>v.some(b=>s===k+' '+b))),
 website:z.literal(''),id:z.string().uuid()
}).refine(d=>d.channel==='Email'||/^\+?[0-9 ()-]{7,29}$/.test(d.phone)&&d.phone.replace(/\D/g,'').length>=7)

async function submit(req){
 if(!local(req))return fail('Please submit the form from this website.',403)
 if(Number(req.headers.get('content-length'))>4400000)return fail('Please attach a PDF up to 4 MB.',413)
 const form=await req.formData().catch(()=>null)
 if(!form)return fail('Please check your project details.')
 const parsed=schema.safeParse(Object.fromEntries(form.entries()))
 if(!parsed.success)return fail('Please check your contact information and project details.')
 const {website,...fields}=parsed.data
 const file=form.get('file')
 let attachment=null
 if(file?.size){
  if(file.size>4194304||file.type!=='application/pdf'||await file.slice(0,5).text()!=='%PDF-')return fail('Please attach a PDF up to 4 MB.')
  attachment='attachments/'+randomUUID()+'.pdf'
  await put(attachment,await file.arrayBuffer(),{...writeOptions,contentType:'application/pdf'})
 }
 // Retries preserve the original enquiry, even after a stage change.
 const path=filename(fields.id)
 try{
  const row={...fields,attachment,stage:stages[0],createdAt:Date.now()}
  await put(path,JSON.stringify(row),{...writeOptions,contentType:'application/json',allowOverwrite:false})
 }catch(error){
  const existing=await readRecord(path)
  if(attachment&&existing?.row.attachment!==attachment)await del(attachment)
  if(!existing||existing.row.email!==fields.email||existing.row.brief!==fields.brief)throw error
 }
 return json({received:true})
}

async function inbox(req){
 const id=new URL(req.url).searchParams.get('file')
 if(id!==null){
  if(!z.string().uuid().safeParse(id).success)return fail('File unavailable.',404)
  const entry=await readRecord(filename(id))
  const pdf=entry?.row.attachment&&await get(entry.row.attachment,readOptions)
  if(pdf?.statusCode!==200)return fail('File unavailable.',404)
  return new Response(pdf.stream,{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="kb-project-brief.pdf"','X-Content-Type-Options':'nosniff'}})
 }
 const rows=[]
 let cursor
 do{
  const page=await list({prefix:'enquiries/',cursor,limit:25})
  const records=await Promise.all(page.blobs.map(blob=>readRecord(blob.pathname)))
  for(const record of records)if(record)rows.push({...record.row,attachment:Boolean(record.row.attachment)})
  cursor=page.hasMore?page.cursor:undefined
 }while(cursor)
 return json(rows.sort((a,b)=>b.createdAt-a.createdAt))
}

async function update(req){
 if(!local(req))return fail('Request denied.',403)
 const data=z.object({id:z.string().uuid(),stage:z.string().refine(x=>stages.includes(x))}).safeParse(await req.json().catch(()=>null))
 if(!data.success)return fail('Invalid update.')
 const path=filename(data.data.id)
 const entry=await readRecord(path)
 if(!entry)return fail('Enquiry unavailable.',404)
 await put(path,JSON.stringify({...entry.row,stage:data.data.stage}),{...writeOptions,ifMatch:entry.etag,contentType:'application/json'})
 return json({updated:true})
}

export default {
 async fetch(req){
  try{
   if(req.method==='POST')return await submit(req)
   if(!auth(req))return fail('Owner access required.',403)
   if(req.method==='GET')return await inbox(req)
   if(req.method==='PATCH')return await update(req)
   return fail('Method not allowed.',405)
  }catch{
   return fail(req.method==='POST'?'The brief could not be saved. Please retry or email us.':'The inbox is temporarily unavailable.',503)
  }
 }
}
