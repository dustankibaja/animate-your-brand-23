'use client'
import {useEffect,useRef,ReactNode,CSSProperties} from 'react'
import {Plus, ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Globe, LayoutGrid, X} from 'lucide-react'
import {guides,projects,serviceCards,services,topics} from './content'
import {Start,Mark} from './Shell'
import {ProjectArt} from './Work'

const cap=(v:number)=>Math.max(0,Math.min(1,v))
const ease=(v:number)=>{const t=cap(v);return t*t*(3-2*t)}
const length=services.length
const number=(i:number)=>String(i).padStart(2,'0')
const mod=(i:number)=>((i%length)+length)%length
const prefers=()=>matchMedia('(prefers-reduced-motion: reduce), (max-height: 550px), (max-width: 740px) and (max-height: 680px)').matches
const anchor=(el:HTMLElement,top:number)=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+top,behavior:'smooth'})
function useScene(draw:(root:HTMLElement,scroll:number,duration:number,w:number,h:number)=>void){
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
   const el=root.current!
   let frame=0, lastRegion='', visible=true
   // Repaint off-screen scenes only as they enter or leave the viewport.
   const refresh=()=>{
    frame=0
    const bounds=el.getBoundingClientRect()
    const viewport=el.querySelector<HTMLElement>('.pinned')!
    const h=viewport.offsetHeight
    if(prefers()){
      if(el.classList.contains('animated')){
        el.classList.remove('animated')
        delete viewport.dataset.index
        el.querySelectorAll<HTMLElement>('[inert]').forEach(node=>node.inert=false)
        el.querySelectorAll<HTMLElement>('.feature,.specimen').forEach(node=>{
          node.removeAttribute('aria-hidden')
          node.removeAttribute('tabindex')
        })
      }
      lastRegion=''
      return
    }
    const region=bounds.top>innerHeight?'below':bounds.bottom<0?'above':''
    const stamp=region+':'+el.clientWidth+':'+h
    if(region&&lastRegion===stamp)return
    lastRegion=stamp
    el.classList.add('animated')
    draw(el,Math.max(0,-bounds.top),Math.max(1,bounds.height-h),el.clientWidth,h)
   }
   const request=()=>{if(!frame)frame=requestAnimationFrame(refresh)}
   const onScroll=()=>{if(visible)request()}
   const visibility=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    request()
   },{rootMargin:'110px 0px'})
   visibility.observe(el)
   const observer=new ResizeObserver(request)
   observer.observe(el)
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   motion.addEventListener('change',request)
   refresh()
   window.addEventListener('scroll',onScroll,{passive:true})
   window.addEventListener('resize',request)
   window.addEventListener('pageshow',request)
   return ()=>{cancelAnimationFrame(frame);visibility.disconnect();observer.disconnect();motion.removeEventListener('change',request);window.removeEventListener('pageshow',request);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',request)}
 },[draw])
 return root
}
function PanelList({label,title,children}:{label:string,title:string,children:ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null)
 return <><button className="browse" onClick={()=>dialog.current?.showModal()}>{label}<LayoutGrid size={16}/></button>
 <dialog ref={dialog} className="directory" aria-label={title} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 <div><div className="linebar"><h2>{title}</h2><button className="icon" aria-label="Close list" onClick={()=>dialog.current?.close()}><X/></button></div>
 {children}</div></dialog></>
}
function Controls({name,step}:{name:string,step:(dir:number)=>void}){
 return <div className="rotors"><button aria-label={'Previous '+name} onClick={()=>step(-1)}><ArrowLeft size={20}/></button><button aria-label={'Next '+name} onClick={()=>step(1)}><ArrowRight size={20}/></button></div>
}
function useSwipe(step:(d:number)=>void){
 const start=useRef<number[]>([])
 return {onTouchStart:(e:React.TouchEvent)=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]},
 onTouchEnd:(e:React.TouchEvent)=>{const [x,y]=start.current,dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx>0?-1:1)}}
}
function LocalTime(){
 const time=useRef<HTMLTimeElement>(null)
 useEffect(()=>{
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Dar_es_Salaam',hour:'2-digit',minute:'2-digit'})
  const tick=()=>{if(time.current)time.current.textContent=clock.format(new Date())}
  tick()
  const timer=setInterval(tick,10000)
  return ()=>clearInterval(timer)
 },[])
 return <span className="local"><Globe size={16} strokeWidth={1.45}/>Dar es Salaam, TZ <time ref={time}/></span>
}
function Orbit(){
 return <div className="orbit" aria-hidden="true">
  <div className="trajectory"><i/><i/></div><div className="trajectory"><i/></div>
  <div className="azimuth"/>
 </div>
}
function illustration(i:number):CSSProperties{
 if(!i)return {backgroundImage:'url(/prism.webp)',backgroundSize:'contain',backgroundPosition:'center',backgroundRepeat:'no-repeat',backgroundColor:'#000'}
 return {backgroundImage:'url(/services.webp)',backgroundSize:'303% 303%',backgroundPosition:((i-1)%3*49.5+.5)+'% '+(Math.floor((i-1)/3)*49.5+.5)+'%'}
}
// Keep the hero's geometry out of the scroll handler. The browser moves the
// card group as one layer, and only visible cards change during the carousel.
function useDeck(){
 const el=useRef<HTMLElement>(null)
 const onStep=useRef<(dir:number)=>void>(()=>{})
 useEffect(()=>{
  const root=el.current!
  const get=(selector:string)=>root.querySelector<HTMLElement>(selector)!
  const stage=get('.pinned'), slot=get('.origin'), marker=get('.service-jump')
  const introCopy=get('.introcopy'), serviceIndex=get('.service-index')
  const title=get('.service-index>h2'), directory=get('.all-services'), counter=get('.position'), progress=get('.progressfill')
  const running=get('.running'), cards=Array.from(root.querySelectorAll<HTMLAnchorElement>('.specimen'))
  const featured=get('.service-name') as HTMLAnchorElement
  const caption=get('.service-name span')
  const native=CSS.supports('animation-timeline:scroll(root block)')&&CSS.supports('animation-range:0px 100px')
  const media=matchMedia('(prefers-reduced-motion: reduce), (max-height: 550px), (max-width: 740px) and (max-height: 680px)')
  let start=0, distance=1, step=1, mobile=false, frame=0, manualFrame=0
  let first=0, manual=0, active=-1, lastPosition=NaN, lastFlight=NaN
  let linked:Animation[]=[]
  const shown=new Set<number>()
  const reset=()=>{
   cancelAnimationFrame(manualFrame)
   manualFrame=0
   first=manual=0
   active=-1
   root.classList.remove('animated')
   introCopy.inert=serviceIndex.inert=false
   cards.forEach((card,i)=>{
    card.classList.remove('adjacent')
    card.removeAttribute('style')
    card.removeAttribute('aria-hidden')
    card.tabIndex=i===0?0:-1
   })
   shown.clear()
   stage.dataset.scene='intro'
   stage.style.removeProperty('--mid')
   stage.style.removeProperty('--scale')
   linked=[]
  }
  const paint=()=>{
   frame=0
   if(media.matches)return
   const scroll=window.scrollY-start
   const flight=cap(scroll/distance)
   const scene=flight>.54?'services':'intro'
   if(stage.dataset.scene!==scene||active<0){
    if(scene==='services')clearTilt()
    stage.dataset.scene=scene
    introCopy.inert=scene==='services'
    serviceIndex.inert=scene==='intro'
   }
   const value=cap((scroll-distance)/(step*(length-1)))*(length-1)
   const pos=Math.floor(value)+ease((value%1-.055)/.89)
   const hand=manualFrame!==0
   const position=hand?manual:first+pos
   // The native timeline handles the entire opening transition, including
   // the neighbouring card. No repeated style or attribute writes here.
   if(position!==lastPosition||hand){
    const selected=mod(Math.round(position))
    if(active!==selected){
     if(active>=0){clearTilt();cards[active].tabIndex=-1;cards[active].setAttribute('aria-hidden','true')}
     cards[selected].tabIndex=0
     cards[selected].removeAttribute('aria-hidden')
     counter.textContent=number(selected+1)
     caption.textContent=services[selected].title
     featured.href='/services/'+services[selected].slug+'/'
     progress.style.transform='scaleX('+((selected+1)/length)+')'
     active=selected
    }
    running.style.transform='translate3d('+(-pos*18)+'vw,-50%,0)'
    const visible=new Set<number>()
    const center=Math.floor(position)
    for(let k=center-1;k<=center+2;k++){
     if(!hand&&(k<first||k>=first+length))continue
     const rel=k-position, dist=Math.abs(rel)
     const alpha=hand?cap(1-dist):cap((1.75-dist)*1.7)
     if(!alpha)continue
     const i=mod(k), card=cards[i]
     visible.add(i)
     if(!shown.has(i)){
      card.style.visibility='visible'
      if(i!==selected)card.setAttribute('aria-hidden','true')
     }
     const neighbour=!hand&&pos===0&&rel===1
     card.classList.toggle('adjacent',neighbour)
     card.style.opacity=String(alpha)
     card.style.zIndex=String(12-Math.round(dist*4))
     card.style.pointerEvents=neighbour?'':(i===active||(!hand&&alpha>.6)?'auto':'none')
     const x=rel*(hand?66:mobile?94:115)
     const y=Math.min(1,dist)*4.7
     card.style.transform='translate3d('+x+'%,'+y+'%,0) perspective(1400px) rotateY('+(-rel*(mobile?31:42))+'deg) rotateZ('+(rel*2)+'deg) scale('+(1-.17*Math.min(dist,1))+')'
    }
    shown.forEach(i=>{
     if(visible.has(i))return
     cards[i].style.visibility='hidden'
     cards[i].classList.remove('adjacent')
     shown.delete(i)
    })
    visible.forEach(i=>shown.add(i))
    if(!native&&(!Number.isFinite(lastPosition)||pos===0||hand)){
     linked=stage.getAnimations({subtree:true}).filter(a=>a instanceof CSSAnimation&&
       ['dock-card','leave-hero','clear-stage','show-services','move-controls','shape-art','form-card'].includes(a.animationName))
     lastFlight=NaN
    }
    lastPosition=hand?NaN:position
   }
   if(!native&&lastFlight!==flight){
    for(const animation of linked)animation.currentTime=flight*1000
    lastFlight=flight
   }
  }
  const request=()=>{if(!frame&&!media.matches)frame=requestAnimationFrame(paint)}
  const measure=()=>{
   if(media.matches){reset();return}
   const bounds=root.getBoundingClientRect()
   const h=stage.offsetHeight,w=stage.clientWidth,cw=slot.offsetWidth,ch=slot.offsetHeight
   start=bounds.top+window.scrollY
   distance=marker.offsetTop
   step=(bounds.height-h-distance)/(length-1)
   mobile=matchMedia('(max-width:740px)').matches
   // Reserve the actual text block even when phone aspect ratio, text
   // scaling or loaded fonts change. Measure only on resize.
   if(mobile){
    const pitch=get('.pitch')
    const head=pitch.offsetTop+pitch.offsetHeight
    const foot=h-get('.intro-rail').offsetHeight
    const space=foot-head
    stage.style.setProperty('--mid',(head+space/2)+'px')
    stage.style.setProperty('--scale',String(Math.min(1.69,Math.max(.5,(space-14)/cw))))
   }else{
    stage.style.removeProperty('--mid')
    stage.style.removeProperty('--scale')
   }
   const top=title.offsetTop+title.offsetHeight+Math.max(15,h*.022)
   const bottom=directory.offsetTop-Math.max(15,h*.022)
   const zoom=Math.min(h*(mobile?.54:.585)/ch,(mobile?.69:.34)*w/cw,(bottom-top)/ch,2.3)
   const cy=Math.max(top+ch*zoom/2,Math.min(h*.535,bottom-ch*zoom/2))
   const dx=w/2-slot.offsetLeft-cw/2,dy=cy-slot.offsetTop-ch/2
   slot.style.setProperty('--dx',dx+'px')
   slot.style.setProperty('--dy',dy+'px')
   slot.style.setProperty('--arc',(mobile?-.012:.058)*h+'px')
   slot.style.setProperty('--zoom',String(zoom))
   root.classList.add('animated')
   lastPosition=NaN
   request()
  }
  onStep.current=dir=>{
   if(media.matches)return
   const scroll=window.scrollY-start
   if(scroll>=distance*.54){
    const index=Math.max(0,Math.round((scroll-distance)/step))
    window.scrollTo({top:start+distance+mod(index+dir)*step,behavior:'smooth'})
    return
   }
   const from=manual,to=Math.round(from)+dir,begin=performance.now()
   cancelAnimationFrame(manualFrame)
   const run=(now:number)=>{
    const p=cap((now-begin)/370)
    manual=from+(to-from)*ease(p)
    if(p===1){
     manualFrame=0
     manual=first=mod(to)
     lastPosition=NaN
    }else manualFrame=requestAnimationFrame(run)
    request()
   }
   manualFrame=requestAnimationFrame(run)
  }
  // Tilt only the featured artwork, on fine pointers. No geometry reads
  // or pointer updates enter the scroll work.
  const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
  let tilt:HTMLElement|null=null
  const clearTilt=()=>{
   tilt?.style.removeProperty('--rx')
   tilt?.style.removeProperty('--ry')
   tilt=null
  }
  const point=(event:PointerEvent)=>{
   if(!fine.matches||stage.dataset.scene!=='intro'||active<0||mobile)return
   const art=cards[active].querySelector<HTMLElement>('.artwork')!
   if(tilt!==art){clearTilt();tilt=art}
   art.style.setProperty('--rx',(0.5-event.clientY/innerHeight)*18+'deg')
   art.style.setProperty('--ry',(event.clientX/innerWidth-.75)*38+'deg')
  }
  slot.addEventListener('pointermove',point,{passive:true})
  slot.addEventListener('pointerleave',clearTilt)
  const observer=new ResizeObserver(measure)
  for(const elem of [root,stage,slot,title,get('.pitch'),get('.introtext')])observer.observe(elem)
  media.addEventListener('change',measure)
  window.addEventListener('pageshow',measure)
  window.addEventListener('scroll',request,{passive:true})
  measure()
  return ()=>{
   observer.disconnect()
   slot.removeEventListener('pointermove',point)
   slot.removeEventListener('pointerleave',clearTilt)
   cancelAnimationFrame(frame)
   cancelAnimationFrame(manualFrame)
   window.removeEventListener('scroll',request)
   window.removeEventListener('pageshow',measure)
   media.removeEventListener('change',measure)
  }
 },[])
 return {el,shift:(dir:number)=>onStep.current(dir)}
}
function Studio(){
 const {el,shift}=useDeck()

 const swipe=useSwipe(shift)
 const list=<PanelList title="Our services" label="All services">{services.map((item,i)=><a href={'/services/'+item.slug+'/'} key={item.slug}><i style={illustration(i)}/>{item.title}<Plus size={20}/></a>)}</PanelList>
 return <section className="studio" ref={el}>
  <div className="pinned" data-scene="intro">
   <div className="aura"><Orbit/></div>
   <div className="introcopy">
    <div className="introtext">
     <div className="special"><i/>Design <b/> Engineering <b/> Growth</div>
     <h1><span>Websites, shops</span><br/><span>and the software</span><br/><em>behind them.</em></h1>
    </div>
    <div className="pitch">
     <p>KB Softwares builds websites, mobile apps and business systems in Dar es Salaam, Tanzania. We also design brands and motion graphics.</p>
     <div className="pitch-actions"><Start style="white-ink">Start a project <ArrowUpRight size={19}/></Start><a href="#work">View projects <ArrowDown size={18}/></a></div>
    </div>
    <div className="intro-rail">
     <a className="explore" href="#services"><span><ArrowDown size={16}/></span>Scroll to explore</a>
     <LocalTime/>
    </div>
   </div>
   <div className="service-index"><div className="running" aria-hidden="true">Design · Development · Growth · Automation · Marketing · Creative · Digital strategy</div>
   <h2>Our <em>services.</em></h2><div className="all-services">{list}</div></div>
   <div className="origin" {...swipe}>
   {services.map((item,i)=><a className="specimen" href={'/services/'+item.slug+'/'} key={item.slug} tabIndex={i? -1:0}>
    <div className="mount"/><div className="sculpture"><div className="artwork" style={illustration(i)}/></div><div className="card-info"><div className="card-top"><span>{serviceCards[i][0]}</span><span><Plus strokeWidth={1.8}/></span></div>
    <div><h3>{item.title}</h3><p>{serviceCards[i][1]}</p></div></div></a>)}
   </div>
   <div className="deckbar"><span className="tracker"><span className="position">01</span><i><b className="progressfill"/></i>{length}</span>
    <a className="service-name" aria-live="polite" href={'/services/'+services[0].slug+'/'}><span>{services[0].title}</span><ArrowUpRight size={16}/></a>
    <Controls name="service" step={shift}/></div>
  </div>
  <div id="services" className="service-jump"/>
  <div className="all-static"><h2>Our services</h2>{services.map((item,i)=><a href={'/services/'+item.slug+'/'} key={item.slug}><i style={illustration(i)}/><span>{item.title}</span><Plus size={20}/></a>)}</div>
 </section>
}


function drawStandard(el:HTMLElement,scroll:number,duration:number){
 const p=cap(scroll/duration)
 el.style.setProperty('--fade',String(ease((p-.24)/.55)))
 el.style.setProperty('--expand',String(ease((p-.68)/.32)))
 el.style.setProperty('--logo',String(.35+ease(p/.58)*.8+Math.pow(cap((p-.58)/.42),3)*11))
}
function Standard(){
 const ref=useScene(drawStandard)
 return <section ref={ref} className="standard" id="about"><div className="pinned">
 <div className="statement"><h2><span>The <em>optimum</em></span> <span>is just<br/>good enough.</span></h2>
 <div className="principle"><p>We measure our work by what changes for you. Can customers check out faster? Can your team process an order without entering it twice?</p><a href="/profile/">About KB Softwares <ArrowUpRight size={16}/></a></div></div>
 <div className="bloom"><Orbit/><Mark/></div>
 </div></section>
}
function drawWork(el:HTMLElement,s:number,d:number,w:number){
 const row=el.querySelector<HTMLElement>('.gallery')!
 const pin=el.querySelector<HTMLElement>('.pinned')!
 const cards=Array.from(row.querySelectorAll<HTMLElement>('a'))
 const first=cards[0],last=cards[cards.length-1]
 const start=first.offsetLeft+first.offsetWidth/2
 const end=last.offsetLeft+last.offsetWidth/2
 const part=cap(s/d)*(cards.length-1)
 const v=Math.floor(part)+ease((part%1-.07)/.86)
 const dist=start+v/(cards.length-1)*(end-start)
 row.style.transform='translate3d('+(w*.5-dist)+'px,0,0)'
 const index=String(Math.round(v))
 if(pin.dataset.index!==index){
  pin.dataset.index=index
  const counter=el.querySelector<HTMLElement>('.which')!
  counter.textContent=number(Math.round(v)+1)+' / '+number(cards.length)
  cards.forEach((card,i)=>{card.tabIndex=i===Math.round(v)?0:-1})
 }
 cards.forEach((c,i)=>{
   const edge=cap(Math.abs(i-v))
   c.style.transform='scale('+(1-edge*.125)+')'
   c.style.setProperty('--edge',String(edge))

 })
}
function WorkReel(){
 const reel=useScene(drawWork)
 const shift=(step:number)=>{
  if(prefers())return
  const root=reel.current!,pin=root.querySelector<HTMLElement>('.pinned')!
  const slide=(Number(pin.dataset.index||0)+step+projects.length)%projects.length
  anchor(root,(root.offsetHeight-pin.offsetHeight)*slide/(projects.length-1))
 }
 const swipe=useSwipe(shift)
 return <section className="workreel" ref={reel} id="work"><div className="pinned">
 <div className="reelhead"><h2><a href="/work/" aria-label="View all projects">Our <em>projects.</em><ArrowUpRight aria-hidden="true"/></a></h2><div><span className="which">01 / 03</span><Controls name="project" step={shift}/></div></div>
 <div className="gallery" {...swipe}>{[projects[1],projects[0],projects[2]].map(p=><a className={'feature '+p.slug} href={'/work/'+p.slug+'/'} key={p.slug}>
 <ProjectArt name={p.slug}/><div className="feature-text"><span>{p.slug==='winger'?'Co-founded venture · Engineering':p.tag}</span><div><div><h3>{p.name}</h3><p>{p.headline}</p></div><span aria-label="View project"><ArrowUpRight/></span></div></div>
 </a>)}</div></div></section>
}
function drawInsights(el:HTMLElement,s:number,d:number,w:number,h:number){
 const p=cap((h-el.getBoundingClientRect().top)/(2*h+d))
 el.style.setProperty('--drift',String((p-.5)*2))
}
function journalImage(i:number){
 return {backgroundPosition:((i%2)*99+.5)+'% '+(Math.floor(i/2)*49.5+.5)+'%'}
}
function Journal(){
 const ref=useScene(drawInsights)
 return <section id="insights" className="journal" ref={ref}><div className="pinned">
 <div className="journalcopy"><h2>Our <em>insights.</em></h2><p>Field notes on software, design and finding your next customer.</p>
 <PanelList label="All insights" title="Our insights">{guides.map((g,i)=><a key={g.slug} href={'/insights/'+g.slug+'/'}><i className="thumb" style={journalImage(i)}/>{g.title}<Plus size={18}/></a>)}</PanelList>
 </div><div className="panels">
 {guides.map((g,i)=><a key={g.slug} className={'tile tile'+i} href={'/insights/'+g.slug+'/'}><div className="thumb" style={journalImage(i)}/><span>{topics[i]}</span>{' '}<strong>{g.title}</strong></a>)}</div>
 </div></section>
}
export function HomeBody(){
 return <div className="homepage"><Studio/><div className="night"><Standard/><WorkReel/><Journal/></div></div>
}
