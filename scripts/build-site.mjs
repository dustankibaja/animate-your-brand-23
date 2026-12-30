import {existsSync} from 'node:fs'
import {cp,readFile,writeFile,mkdir,rm,readdir} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {projects,services,guides,email} from '../flagship/content.js'

// The existing validation workflow calls this script from a fresh checkout.
if(!existsSync('node_modules/esbuild/package.json')){
 execFileSync('npm',['ci','--no-audit','--no-fund'],{stdio:'inherit'})
}
const {build,transform}=await import('esbuild')
// Retain previously indexed service, article and portfolio URLs.
await import('./build-archive.mjs')
// Retire duplicate service pages after preserving the useful content and redirecting both paths.
const aliases={'web-development':'websites','mobile-app-development':'mobile-apps'}
for (const slug of Object.keys(aliases)) await rm('dist/services/'+slug,{recursive:true,force:true})
import {origin,preview,publicOrigin} from './origin.mjs'
import {cases} from '../flagship/cases.js'
import {serviceDetails,localExamples} from '../flagship/studio.js'
import {markup} from './discovery.mjs'
await cp('media','dist',{recursive:true})
const opts={bundle:true,jsx:'automatic',format:'esm',logLevel:'error',target:'es2020'}
const output=await build({...opts,entryPoints:['flagship/client.tsx'],platform:'browser',minify:true,outdir:'dist/assets',entryNames:'kb-[hash]',metafile:true,define:{'process.env.NODE_ENV':'"production"'}})
const js=Object.keys(output.metafile.outputs).find(k=>k.endsWith('.js')).slice(4)
const sourceCSS=(await Promise.all(['globals','flagship','editorial','details','listings','archive'].map(file=>readFile('flagship/'+file+'.css','utf8')))).join('\n')
const {code:styles}=await transform(sourceCSS,{loader:'css',minify:true,target:'es2020'})
const css='/assets/kb-'+createHash('sha256').update(styles).digest('hex').slice(0,12)+'.css'
await writeFile('dist'+css,styles)
const server='node_modules/.kb-render.mjs'
await build({...opts,entryPoints:['flagship/render.tsx'],outfile:server,platform:'node',packages:'external'})
const {render}=await import('../'+server)
const about='Custom business systems, mobile apps, websites and brand design from Dar es Salaam, Tanzania. Explore our work and start a project with KB Softwares.'
const webEN='/services/websites/'
const webSW='/sw/huduma/tovuti/'
const pages=[
 [webSW,'Kutengeneza tovuti za biashara Dar es Salaam, Tanzania','KB Softwares inatengeneza tovuti na maduka ya mtandaoni kwa biashara za Dar es Salaam na maeneo mengine ya Tanzania. Omba makadirio ya bei kwa WhatsApp.'],
 ['/','KB Softwares | Software development in Dar es Salaam, Tanzania',about],
 ['/profile/','Company profile and project FAQs','KB Softwares services, project experience, delivery process and ownership.'],
 ['/contact/','Start a project','Send a project brief to KB Softwares or contact the studio directly.'],
 ['/privacy/','Privacy','How KB Softwares processes project enquiries and attachments.'],
 ['/leads/','Private enquiry inbox','Owner access only.']
]
const sections={
 services:['Software and design services in Tanzania','Explore website development, e-commerce, custom systems, mobile app development, branding, animation and digital marketing from KB Softwares.'],
 work:['Portfolio and case studies','Explore KB Softwares client projects and founder contributions, including Albastini, Winger, Gemineye, GariLink and Footmo.'],
 insights:['Software, design and marketing insights','Practical guides to planning a website, building a first product, improving local search visibility and reaching customers.']
}
for(const [section,items] of Object.entries({services,work:[...projects,...cases],insights:guides})){
 pages.push(['/'+section+'/',...sections[section]])
 for(const item of items){
  const detail=serviceDetails[item.slug]
  const location=localExamples[item.slug]?'Dar es Salaam, Tanzania':'Tanzania'
  const name=section==='work' ? item.name+' case study' : detail ? detail[0]+' in '+location : item.title
  pages.push(['/'+section+'/'+item.slug+'/',name,detail?.[1]||item.summary])
 }
}
const escape=str=>str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for(const [route,name,description] of pages){
 const title=route==='/'?name:name+' · KB Softwares'
 const canonical=origin+route
 const verification = route==='/' && !preview && origin===publicOrigin
   ? '<meta name="google-site-verification" content="yr-l8fluUCmfI96xLGvoJcLFpW-WYpxh9-hBYiLFCtc" />' : ''
 const shareType = /^\/(work|insights)\/[^/]+\/$/.test(route) ? 'article' : 'website'
 const languages = (route===webEN||route===webSW)
   ? [['en',webEN],['sw',webSW],['x-default',webEN]].map(([lang,path])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+path+'">').join('')
   : ''
 const html='<!doctype html><html lang="'+(route===webSW?'sw':'en')+'"><head><meta charset="utf-8"><meta name="theme-color" content="#050a10"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+'</title>'+
  '<meta name="description" content="'+escape(description)+'"><meta name="robots" content="'+(preview||route==='/leads/'?'noindex, nofollow':'index, follow')+'">'+
  '<link rel="canonical" href="'+canonical+'"><link rel="icon" href="/favicon.svg"><meta property="og:site_name" content="KB Softwares"><meta property="og:type" content="'+shareType+'"><meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+origin+'/prism.webp">'+
  (route==='/'?'<link rel="preload" href="/prism.webp" as="image" fetchpriority="high"><link rel="preload" href="/editorial.woff2" as="font" type="font/woff2" crossorigin>':'')+
  '<link rel="preload" href="/Inter_400Regular.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="'+css+'">'+
  languages+verification+markup(route,title,description)+'</head><body><div id="root" data-route="'+route+'">'+render(route)+'</div><script type="module" src="'+js+'"></script></body></html>'
 await mkdir('dist'+route,{recursive:true})
 await writeFile('dist'+route+'index.html',html)
}
// Keep the copy, routes and structured data of earlier indexed pages while
// serving them with the same navigation, project enquiry and typography.
for(const file of (await readdir('dist',{recursive:true})).filter(f=>f.endsWith('.html'))){
 const raw=await readFile('dist/'+file,'utf8')
 if(raw.includes('data-route='))continue
 const body=raw.match(/<main id="main">([\s\S]+?)<\/main>/)?.[1]
 if(!body)throw new Error('Missing main content in '+file)
 let content=body.replace(/<section class="wrap cta">[\s\S]*?<\/section>/g,'')
 for(const [old,replacement] of Object.entries(aliases)){
   content=content.replaceAll('/services/'+old+'/','/services/'+replacement+'/')
 }
 const route='/'+file.replace(/index\.html$/,'')
 const decode=value=>value.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"')
 const name=decode(raw.match(/<title>(.*?)<\/title>/s)[1])
 const summary=decode(raw.match(/<meta name="description" content="([^"]*)"/)[1])
 const head=raw.slice(0,raw.indexOf('</head>'))
  .replace('<script type="module" src="/assets/site.js"></script>','')
  .replace('/assets/site.css',css)
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'')
  .concat(markup(route,name,summary))
  .replace('#0b1114','#050a10')
 const html=head+'</head><body><div id="root" data-route="'+route+'">'+render(route,content)+'</div><script type="module" src="'+js+'"></script></body></html>'
 await writeFile('dist/'+file,html)
}
await rm(server,{force:true})
const routes=(await readdir('dist',{recursive:true})).filter(p=>p.endsWith('index.html')&&p!=='leads/index.html').map(p=>'/'+p.slice(0,-10)).sort()
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log('Rendered '+routes.length+' indexable routes plus the owner inbox.')
