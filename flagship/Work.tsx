'use client'
import {useState} from 'react'
import {ShoppingBag,Wallet,Store,Users,Check} from 'lucide-react'
const states=[
 {label:'Checkout',user:'Customer',icon:ShoppingBag,action:'Place order',text:'A customer follows an affiliate link and places an order. The system keeps the referral with the order.',screen:'Order summary',note:'Referral attached',status:'Ready to order'},
 {label:'Payment',user:'Customer',icon:Wallet,action:'Confirm payment',text:'The payment request has gone out. Until the provider confirms it, the merchant can see that the sale is pending.',screen:'Mobile money',note:'Awaiting confirmation',status:'Pending'},
 {label:'Fulfilment',user:'Merchant',icon:Store,action:'Mark as fulfilled',text:'The payment confirmation matches the original order. The merchant can now prepare the item for the customer.',screen:'New paid order',note:'Payment received',status:'Ready to fulfil'},
 {label:'Referral',user:'Affiliate',icon:Users,action:'Run again',text:'The completed order appears in the affiliate’s referral history. Everyone sees the same sale from their own side.',screen:'Referred sale',note:'Order completed',status:'Referral recorded'}
]
export function Demo({compact=false}:{compact?:boolean}){
 const [index,change]=useState(0)
 const item=states[index]
 return <div className="demo reveal">
 <div className="demo-copy"><span className="tag">Inside a marketplace</span>
 <h2>One tap.<br/><em>What happens next?</em></h2>
 <div className="tabs" aria-label="Order stage">{states.map((s,i)=><button key={s.user+s.label} aria-pressed={index===i} onClick={()=>change(i)}>{s.label}</button>)}</div>
 <p aria-live="polite">{item.text}</p>
 {!compact&&<a className="read" href="/work/winger">Explore Winger</a>}</div>
 <div className="simulation"><div className="rails" aria-hidden="true">{states.map((s,i)=><span key={s.label} className={i<=index?'on':''}><s.icon size={20}/></span>)}</div>
 <div className="receipt"><div className="linebar"><span className="kicker">{item.user} view</span><span className="small">#KB-024</span></div>
 <div key={index} className="receipt-info"><item.icon size={33} strokeWidth={1.6}/><h3>{item.screen}</h3><p>{item.note}</p></div>
 <div className="total"><span>Order value</span><b>TZS 60,000</b></div><div className="total"><span>Status</span><span>{item.status}</span></div>
 <button className="cta" onClick={()=>change((index+1)%4)}>{item.action}</button>
 </div><span className="caption">Interactive example · No real transaction</span></div>
 </div>
}
export function ProjectArt({name}:{name:string}){
 return name==='winger'?<div className="art wing" aria-hidden="true"><div className="order-sheet">
 <div className="linebar"><span><Store size={20}/>Merchant</span><span>Orders</span></div>
 <span className="tiny">Order value</span><strong>TZS 60,000</strong><div className="chart">{[23,35,21,64,42,76,58,96,65,85,72,97].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div></div>
 <div className="sale"><span><Check size={18}/></span><div><b>Referral recorded</b><small>Order #KB-024</small></div></div><span className="art-note">Illustrative interface</span></div>
 :name==='albastini'?<div className="art alba"><img loading="lazy" src="/table.jpg" alt="A hand of Albastini cards at the table"/>
 <div className="browser-window"><div aria-hidden="true"><i/><i/><i/></div>
 <img loading="lazy" width="1280" height="800" src="/assets/projects/albastini.webp" alt="Albastini website featuring its physical deck and mobile game"/></div></div>
 :<div className="art gem">{['intro','identity','quiz'].map((a,i)=><img key={a} loading="lazy" src={'/'+a+'.webp'} alt={i===1?'Gemineye campaign storyboards':''}/>)}</div>
}
