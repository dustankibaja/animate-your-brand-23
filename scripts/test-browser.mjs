import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,readFile} from 'node:fs/promises';
const port=4173,base='http://127.0.0.1:'+port;
const server=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});
let browser;
const issues=[];
try{
 for(let i=0;i<50;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 await mkdir('qa-screenshots',{recursive:true});
 const xml=await readFile("dist/sitemap.xml","utf8");
 const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname).concat('/404.html');
 for(const [label,viewport] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}],['small-mobile',{width:320,height:720}]]){
  const context=await browser.newContext({viewport});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const url of urls){const response=await page.goto(base+url);assert.equal(response.status(),200,url);await page.locator('h1').waitFor();assert.equal(await page.locator('h1').count(),1,url);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);if(overflow)issues.push({label,url,problem:'overflow'});if(label==='desktop'){const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();const severe=a.violations.filter(v=>['critical','serious'].includes(v.impact));for(const v of severe){const issue={url,id:v.id,nodes:v.nodes.map(n=>n.target)};console.error(issue);issues.push(issue)}}}
  await page.goto(base+'/')
  if(label!=='desktop'){
   const menu=page.getByRole('button',{name:'Open menu'})
   await menu.click()
   assert(await page.getByRole('button',{name:'Close menu'}).isVisible())
   await page.keyboard.press('Escape')
   assert.equal(await menu.getAttribute('aria-expanded'),'false')
   await menu.click()
  }
  await page.getByRole('navigation').getByRole('link',{name:'Services',exact:true}).click()
  await page.waitForURL(base+'/#services')
  await page.getByRole('button',{name:'All services'}).click()
  assert.equal(await page.getByRole('dialog').getByRole('link').count(),10)
  await page.keyboard.press('Escape')
  await page.goto(base+'/')
  for(const src of ['/table.jpg','/identity.webp']){
   const image=page.locator('img[src="'+src+'"]').first()
   await image.scrollIntoViewIfNeeded()
   await image.evaluate(el=>el.decode())
   assert(await image.evaluate(el=>el.naturalWidth>0))
  }
  await page.goto(base+'/')
  await page.screenshot({path:'qa-screenshots/home-'+label+'.png'})
  await page.goto(base+'/work/')
  await page.screenshot({path:'qa-screenshots/work-'+label+'.png',fullPage:true})
  await page.route('**/api/leads',route=>route.fulfill({status:200,json:{received:true}}))
  await page.goto(base+'/contact/')
  const dialog=page.getByRole('dialog')
  await dialog.getByRole('button',{name:'Web development'}).click()
  await page.screenshot({path:'qa-screenshots/contact-'+label+'.png'})
  const next=dialog.getByRole('button',{name:'Continue'})
  await next.click()
  await dialog.locator('textarea').fill('Build a website for a regional team.')
  await next.click()
  await dialog.locator('select[name=budget]').selectOption({index:1})
  await dialog.locator('select[name=start]').selectOption({index:1})
  await next.click()
  await dialog.locator('input[name=name]').fill('QA Example')
  await dialog.locator('input[name=email]').fill('qa@example.com')
  await dialog.getByRole('button',{name:'Send project brief'}).click()
  await dialog.getByText('Brief received.').waitFor()
  assert.deepEqual(errors,[]);await context.close()
 }
 const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}})
 await nojs.goto(base+'/contact/')
 assert(await nojs.getByRole('link',{name:'WhatsApp'}).isVisible())
 assert(await nojs.locator('main a[href="mailto:info@kbsoftwares.site"]').isVisible())
 await nojs.close()
 assert.deepEqual(issues,[],'All routes must pass accessibility and width checks');
 console.log('Passed responsive pages, navigation, accessibility checks and intercepted lead submission.')
}finally{await browser?.close();server.kill()}
