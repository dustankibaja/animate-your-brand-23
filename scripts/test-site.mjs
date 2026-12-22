import {readdir,readFile,stat} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {services,projects,guides} from '../flagship/content.js'
const origin=new URL(process.env.SITE_URL||'https://kb-softwares.vercel.app').origin
const xml=await readFile('dist/sitemap.xml','utf8')
const robot=await readFile('dist/robots.txt','utf8')
assert(robot.includes('User-agent: OAI-SearchBot\nAllow: /'))
assert(robot.includes('Sitemap: '+origin+'/sitemap.xml'))
const pages=(await readdir('dist',{recursive:true})).filter(file=>file.endsWith('.html'))
const titles=new Set()
const indexed=new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
assert.equal(indexed.size,36)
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
  assert(['info@kbsoftwares.site','dustankibaja22@gmail.com'].includes(org.email))
  assert(html.includes('mailto:'+org.email))
 }
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)){
  const target='dist'+match[1]
  const obj=await stat(target)
  assert((obj.isDirectory()?await stat(target+'/index.html'):obj).isFile(),file+' '+target)
 }
}
const home=await readFile('dist/index.html','utf8')
for(const item of [...services,...projects,...guides])assert(home.includes('/'+item.slug+'"'),item.slug)
for(const media of ['film.mp4','gemineye.mp4','development.webp','services.webp','insights.webp','table.jpg','assets/projects/albastini.webp','assets/projects/football-intelligence.webp'])assert((await stat('dist/'+media)).size>10000,media)
assert(home.includes('fetchpriority="high"'))
assert(home.includes('Websites, shops')&&home.includes('Our services')&&home.includes('Write to us'))
assert((await readFile('dist/privacy/index.html','utf8')).includes('private storage'))
const contact=await readFile('dist/contact/index.html','utf8')
assert(contact.includes('https://wa.me/255759340243')&&contact.includes('mailto:info@kbsoftwares.site'))
console.log('Passed static route, metadata, asset, contact and link checks on '+pages.length+' pages.')
