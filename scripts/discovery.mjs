import {email, projects, services, guides} from '../flagship/content.js'
import {profiles, serviceDetails, moreServices, localExamples} from '../flagship/studio.js'
import {cases} from '../flagship/cases.js'
import {origin} from './origin.mjs'

const org = {'@id': origin + '/#organization'}
const site = {'@id': origin + '/#website'}
const phone = '+255759340243'
const markets = [{'@type':'City',name:'Dar es Salaam'},{'@type':'Country',name:'Tanzania'},'Worldwide']
const studio = {
  '@type':'Organization', ...org, name:'KB Softwares', url:origin+'/',
  description:'Software development and design studio in Dar es Salaam, Tanzania. We build websites, mobile apps, online shops and business systems, and produce branding, motion graphics and social media content.',
  logo:origin+'/assets/kb-logo.webp', telephone:phone, email,
  founder:{'@type':'Person',name:'Dustan Kibaja',url:origin+'/profile/'},
  address:{'@type':'PostalAddress',addressLocality:'Dar es Salaam',addressCountry:'TZ'},
  sameAs:profiles.map(([,url])=>url), areaServed:markets,
  contactPoint:{'@type':'ContactPoint',contactType:'sales',telephone:phone,email,url:origin+'/contact/',availableLanguage:['English','Swahili']}
}
const website = {'@type':'WebSite',...site,name:studio.name,url:studio.url,publisher:org,inLanguage:'en'}
const collections = {work:'Projects',services:'Services',insights:'Insights'}
const types = {profile:'AboutPage',about:'AboutPage',contact:'ContactPage'}
const catalogs = {
  services:[...services,...moreServices.map(([slug,title])=>({slug,title}))],
  work:[...projects,...cases],insights:guides
}

export function graphFor(route, title, description) {
  const [,section,slug] = route.split('/')
  const sw=route==='/sw/huduma/tovuti/'
  const url=origin+route
  const label=collections[section]
  const name=catalogs[section]?.find(x=>x.slug===slug)
  const heading=name?.name||name?.title||title.split(/ [|·] KB Softwares/)[0]
  const page={'@type':types[section] || (label && !slug ? 'CollectionPage':'WebPage'),
    '@id':url+'#webpage',url,name:title,description,inLanguage:sw?'sw':'en',isPartOf:site,publisher:org}
  const graph=[studio,website,page]
  const entity = value=>{
    page.mainEntity={'@id':url+'#main'}
    graph.push({...page.mainEntity,...value})
  }
  if(sw){
    page.translationOfWork={'@id':origin+'/services/websites/#webpage'}
    entity({'@type':'Service',name:'Utengenezaji wa tovuti',serviceType:'Utengenezaji wa tovuti za biashara',url,description,provider:org,areaServed:markets,subjectOf:{'@id':origin+'/work/albastini/#main'}})
  }
  if(route==='/services/websites/')page.workTranslation={'@id':origin+'/sw/huduma/tovuti/#webpage'}
  if(route==='/' || types[section]) page.about=org
  if(label && !slug){
    entity({'@type':'ItemList',name:label,itemListElement:catalogs[section].map((item,i)=>({
      '@type':'ListItem',position:i+1,name:item.name||item.title,url:url+item.slug+'/'
    }))})
  }
  if(label && slug){
    const crumbs=[['KB Softwares',origin+'/'],[label,origin+'/'+section+'/'],[heading,url]]
    page.breadcrumb={'@id':url+'#breadcrumb'}
    graph.push({'@type':'BreadcrumbList',...page.breadcrumb,itemListElement:crumbs.map(([name,item],i)=>({
      '@type':'ListItem',position:i+1,name,item
    }))})
    if(section==='services'){
      const service=serviceDetails[slug]?.[0]||heading
      const example=localExamples[slug]
      const subjectOf=example ? {'@id':origin+'/work/'+example.work+'/#main'} : undefined
      entity({'@type':'Service',name:service,serviceType:service,url,description,provider:org,areaServed:markets,subjectOf})
    }else{
      // The authored work is the article, not ownership of the product it describes.
      entity({'@type':'Article',name:heading,headline:heading,url,description,mainEntityOfPage:{'@id':page['@id']},
        articleSection:section==='work'?'Case studies':'Insights',author:org,publisher:org,inLanguage:'en'})
    }
  }
  return {'@context':'https://schema.org','@graph':graph}
}

export function markup(route,title,description) {
  return '<script type="application/ld+json">'+JSON.stringify(graphFor(route,title,description)).replaceAll('<','\\u003c')+'</script>'
}
