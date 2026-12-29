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
const origin=new URL(process.env.SITE_URL||'https://kb-softwares.vercel.app').origin
const preview=process.env.VERCEL_ENV==='preview'||process.env.SITE_PREVIEW==='1'||(process.env.CF_PAGES_BRANCH&&process.env.CF_PAGES_BRANCH!==(process.env.SITE_PRODUCTION_BRANCH||'main'))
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
const pages=[
 ['/','KB Softwares — Software design & engineering in Tanzania',about],
 ['/profile/','Company profile','KB Softwares services, project experience, delivery process and ownership.'],
 ['/contact/','Start a project','Send a project brief to KB Softwares or contact the studio directly.'],
 ['/privacy/','Privacy','How KB Softwares processes project enquiries and attachments.'],
 ['/leads/','Private enquiry inbox','Owner access only.']
]
for(const [section,items] of Object.entries({services,work:projects,insights:guides})){
 pages.push(['/'+section+'/','Our '+(section==='work'?'projects':section),about])
 for(const item of items)pages.push(['/'+section+'/'+item.slug+'/',item.title||item.name,item.summary])
}
const escape=str=>str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for(const [route,name,description] of pages){
 const title=route==='/'?name:name+' · KB Softwares'
 const canonical=origin+route
 const structured={'@context':'https://schema.org','@graph':[
  {'@type':'Organization','@id':origin+'/#organization',name:'KB Softwares',url:origin+'/',logo:origin+'/assets/kb-logo.webp',email,telephone:'+255759340243',sameAs:['https://www.instagram.com/kbsoftwareshq/'],founder:{'@type':'Person',name:'Dustan Kibaja'},address:{'@type':'PostalAddress',addressLocality:'Dar es Salaam',addressCountry:'TZ'}},
  {'@type':route.startsWith('/insights/')&&route!='/insights/'?'Article':'WebPage',name:title,description,url:canonical,publisher:{'@id':origin+'/#organization'}}
 ]}
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="theme-color" content="#050a10"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+'</title>'+
  '<meta name="description" content="'+escape(description)+'"><meta name="robots" content="'+(preview||route==='/leads/'?'noindex, nofollow':'index, follow')+'">'+
  '<link rel="canonical" href="'+canonical+'"><link rel="icon" href="/favicon.svg"><meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+origin+'/prism.webp">'+
  (route==='/'?'<link rel="preload" href="/prism.webp" as="image" fetchpriority="high"><link rel="preload" href="/editorial.woff2" as="font" type="font/woff2" crossorigin>':'')+
  '<link rel="preload" href="/Inter_400Regular.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="'+css+'">'+
  '<script type="application/ld+json">'+JSON.stringify(structured).replaceAll('<','\\u003c')+'</script></head><body><div id="root" data-route="'+route+'">'+render(route)+'</div><script type="module" src="'+js+'"></script></body></html>'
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
 const content=body.replace(/<section class="wrap cta">[\s\S]*?<\/section>/g,'')
 const route='/'+file.replace(/index\.html$/,'')
 const head=raw.slice(0,raw.indexOf('</head>'))
  .replace('<script type="module" src="/assets/site.js"></script>','')
  .replace('/assets/site.css',css)
  .replaceAll('dustankibaja22@gmail.com',email)
  .replaceAll('kbsoftwares.hq/','kbsoftwareshq/')
  .replace('#0b1114','#050a10')
 const html=head+'</head><body><div id="root" data-route="'+route+'">'+render(route,content)+'</div><script type="module" src="'+js+'"></script></body></html>'
 await writeFile('dist/'+file,html)
}
await rm(server,{force:true})
const routes=(await readdir('dist',{recursive:true})).filter(p=>p.endsWith('index.html')&&p!=='leads/index.html').map(p=>'/'+p.slice(0,-10)).sort()
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log('Rendered '+routes.length+' indexable routes plus the owner inbox.')

