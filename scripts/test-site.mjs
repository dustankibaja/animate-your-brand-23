import {readdir,readFile,stat} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {services,projects,guides} from '../flagship/content.js'
import {origin,preview,publicOrigin} from './origin.mjs'
import {cases} from '../flagship/cases.js'
import {profiles,serviceDetails,localExamples} from '../flagship/studio.js'
const xml=await readFile('dist/sitemap.xml','utf8')
const robot=await readFile('dist/robots.txt','utf8')
if(preview)assert(robot.includes('Disallow: /'))
else {
assert(robot.includes('User-agent: OAI-SearchBot\nAllow: /'))
assert(robot.includes('Sitemap: '+origin+'/sitemap.xml'))
}
const pages=(await readdir('dist',{recursive:true})).filter(file=>file.endsWith('.html'))
const titles=new Set()
const indexed=new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
assert.equal(indexed.size,pages.length-2)
assert(indexed.size>=36)
const portfolio=await readFile('dist/work/index.html','utf8')
for(const item of [...projects,...cases]) {
  const route='/work/'+item.slug+'/'
  assert(portfolio.includes('href="'+route+'"'),route)
  assert(indexed.has(origin+route),route)
}
for(const file of pages){
 const html=await readFile('dist/'+file,'utf8')
 assert(!html.includes('__SITE_URL__'),file)
 assert.equal(html.match(/<h1[ >]/g)?.length,1,file)
 const title=html.match(/<title>(.*?)<\/title>/)?.[1]
 assert(title&&!titles.has(title),file+' duplicate title')
 titles.add(title)
 const expected=origin+'/'+file.replace(/index.html$/,'')
 if(file==='404.html'||file==='leads/index.html'){
  assert(!indexed.has(expected))
  assert(html.includes('noindex'))
 }else{
  assert(html.includes('<link rel="canonical" href="'+expected+'">'),file+' canonical')
  assert(indexed.has(expected),file+' sitemap')
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
  const org=graph.find(n=>n['@type']==='Organization')
  assert.equal(org.telephone,'+255759340243')
  assert.equal(org.founder.name,'Dustan Kibaja')
  assert.equal(org.email,'info@kbsoftwares.site')
  assert.equal(org.url,origin+'/')
  assert(!html.includes('kb-softwares.vercel.app'),file+' old host')
  assert.deepEqual(org.sameAs,profiles.map(([,url])=>url))
  assert(graph.some(n=>n['@type']==='WebSite' && n.url===origin+'/'))
  assert(graph.some(n=>n.url===expected && n.isPartOf))
  assert(html.includes(preview?'noindex, nofollow':'index, follow'))
  if(/^services\/[^/]+\//.test(file))assert(graph.some(n=>n['@type']==='Service' && n.provider['@id']===org['@id']),file)
  if(/^work\/[^/]+\//.test(file))assert(graph.some(n=>n['@type']==='Article' && n.url===expected),file)
  assert(html.includes('mailto:'+org.email))
 }
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)){
  const target='dist'+match[1]
  const obj=await stat(target)
  assert((obj.isDirectory()?await stat(target+'/index.html'):obj).isFile(),file+' '+target)
 }
}
for(const [slug,example] of Object.entries(localExamples)){
 const html=await readFile('dist/services/'+slug+'/index.html','utf8')
 const route='/work/'+example.work+'/'
 const nodes=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
 const service=nodes.find(n=>n['@type']==='Service')
 assert.equal(service.subjectOf['@id'],origin+route+'#main')
 assert(service.areaServed.some(area=>area.name==='Dar es Salaam'))
 assert(html.includes('href="'+route+'"') && indexed.has(origin+route),slug)
 assert(html.includes(example.question),slug)
 assert(html.includes('in Dar es Salaam, Tanzania · KB Softwares</title>'),slug)
 if(slug==='websites')assert(html.includes('lang="sw"'))
}
const webPaths={en:'/services/websites/',sw:'/sw/huduma/tovuti/'}
for (const [language,path] of Object.entries(webPaths)){
 const html=await readFile('dist'+path+'index.html','utf8')
 assert(indexed.has(origin+path))
 assert(html.includes('<html lang="'+language+'">'))
 for(const [code,route] of Object.entries(webPaths)){
   assert(html.includes('<link rel="alternate" hreflang="'+code+'" href="'+origin+route+'">'),route)
   if(route!==path)assert(html.includes('href="'+route+'"'),path+' missing switch')
 }
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
 assert(graph.some(e=>e['@type']==='WebPage' && e.inLanguage===language))
 assert(graph.some(e=>e['@type']==='Service' && e.url===origin+path))
}
for(const slug of ['web-development','mobile-app-development']){
 assert(!indexed.has(origin+'/services/'+slug+'/'))
}
const home=await readFile('dist/index.html','utf8')
for(const item of [...services,...projects,...guides])assert(home.includes('/'+item.slug+'/"'),item.slug)
assert.equal(home.includes('google-site-verification'),!preview && origin===publicOrigin)
for(const s of services)assert((await readFile('dist/services/'+s.slug+'/index.html','utf8')).includes(serviceDetails[s.slug][2]),s.slug)
for(const media of ['film.mp4','gemineye.mp4','development.webp','services.webp','insights.webp','table.jpg','assets/projects/albastini.webp','assets/projects/football-intelligence.webp'])assert((await stat('dist/'+media)).size>10000,media)
assert(home.includes('fetchpriority="high"'))
assert(home.includes('Websites, shops')&&home.includes('Our services')&&home.includes('Write to us'))
assert((await readFile('dist/privacy/index.html','utf8')).includes('private storage'))
const contact=await readFile('dist/contact/index.html','utf8')
assert(contact.includes('https://wa.me/255759340243')&&contact.includes('mailto:info@kbsoftwares.site'))
console.log('Passed static route, metadata, asset, contact and link checks on '+pages.length+' pages.')
