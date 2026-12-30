import assert from 'node:assert/strict';
import {publicOrigin} from './origin.mjs';
import {notifyChanges} from './indexnow.mjs';
import {cases} from '../flagship/cases.js';
const input=new URL(process.argv[2]||publicOrigin).origin;
const origin=input==='https://kb-softwares.vercel.app'?publicOrigin:input;
if(input!==origin){
 const moved=await fetch(input+'/work/',{redirect:'manual'});
 assert([301,308].includes(moved.status),'Unexpected legacy host status '+moved.status);
 assert.equal(new URL(moved.headers.get('location')).pathname.replace(/\/$/,''),'/work');
 assert.equal(new URL(moved.headers.get('location')).origin,origin);
}
assert(origin.startsWith('https://'),'HTTPS required');
async function get(path,agent='KB-Public-QA/1.0'){const r=await fetch(origin+path,{redirect:'follow',headers:{'User-Agent':agent},signal:AbortSignal.timeout(20000)});assert.equal(r.status,200,path+' HTTP status');assert.equal(new URL(r.url).origin,origin,path+' unexpected origin');assert(!/noindex/i.test(r.headers.get('x-robots-tag')||''),path+' noindex header');return r.text();}
const robots=await get('/robots.txt');assert(robots.includes('User-agent: OAI-SearchBot\nAllow: /'),'OAI-SearchBot not explicitly allowed');assert(!/^Disallow:\s*\/\s*$/m.test(robots),'robots disallows all');assert(robots.includes('Sitemap: '+origin+'/sitemap.xml'));
const bot='Mozilla/5.0 (compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot)';await get('/robots.txt',bot);const botHome=await get('/',bot);assert(botHome.includes('<h1>')&&botHome.includes('KB Softwares'),'crawler-like user agent cannot retrieve homepage');const sitemap=await get('/sitemap.xml');const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);assert(urls.length>=36);for(const item of cases)assert(urls.includes(origin+'/work/'+item.slug+'/'));assert(!urls.some(url=>url.endsWith('/leads/')));assert(botHome.includes('Websites, shops'));assert.equal(new Set(urls).size,urls.length,'duplicate sitemap URL');for(const url of urls){assert.equal(new URL(url).origin,origin);const path=new URL(url).pathname;const h=await get(path);assert(h.includes('<link rel="canonical" href="'+url+'">'),path+' canonical mismatch');assert(!/content="noindex/i.test(h),path+' noindex');assert(h.includes('application/ld+json'));assert(/(info@kbsoftwares\.site|dustankibaja22@gmail\.com)/.test(h));assert(!h.includes('__SITE_URL__'));}
const missing=await fetch(origin+'/kb-nonexistent-test-404-20261112');assert.equal(missing.status,404,'missing route must return 404');console.log('PASS: '+urls.length+' indexable pages, anonymous HTTPS, canonical, robots, sitemap, structured data, 404 and simulated crawler user agent. This does not prove an actual OpenAI crawl.');

if(origin===publicOrigin){
 const languages={en:'/services/websites/',sw:'/sw/huduma/tovuti/'};
 for (const [code,path] of Object.entries(languages)){
   assert(urls.includes(origin+path),path+' not in public release yet')
   const html=await get(path,bot)
   assert(html.includes('<html lang="'+code+'">'),path+' language')
   for(const [alt,route] of Object.entries(languages)){
     assert(html.includes('hreflang="'+alt+'" href="'+origin+route+'"'),path+' missing '+alt)
   }
 }
 for (const [old,slug] of [['web-development','websites'],['mobile-app-development','mobile-apps']]){
  const path='/services/'+old+'/'
  assert(!urls.includes(origin+path),'Old URL in sitemap')
  for(const alias of [path,path.slice(0,-1)]){
   const moved=await fetch(origin+alias+'?ref=check',{redirect:'manual',signal:AbortSignal.timeout(15000)})
   assert([301,308].includes(moved.status),alias+' missing permanent redirect '+moved.status)
   const next=new URL(moved.headers.get('location'),origin)
   assert.equal(next.origin,origin)
   assert.equal(next.pathname.replace(/\/$/,''),'/services/'+slug)
   assert.equal(next.searchParams.get('ref'),'check')
  }
 }
 console.log('PASS: English and Kiswahili alternates and four permanent redirects.')
 // The CI job retries while waiting for a release. Do not resubmit requests on an endpoint error.
 try { await notifyChanges(urls,origin) }
 catch (e) { console.warn('::warning::IndexNow notification not confirmed. '+e.message) }
}
