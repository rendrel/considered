#!/usr/bin/env node
// Original, local-preview-only structural audit. No credentials, form submits or external navigation.
const fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright');
const input=process.argv[2], args=process.argv.slice(3);
if(!input){console.error('Usage: node audit.cjs http://127.0.0.1:PORT/ --out ./evidence');process.exit(2)}
const target=new URL(input);
if(!['http:','https:'].includes(target.protocol)||!['localhost','127.0.0.1','[::1]'].includes(target.hostname)){
 console.error('Only authorized loopback previews are supported. For hosted websites use a separate approved browser review.');process.exit(2);
}
const oi=args.indexOf('--out'),out=path.resolve(oi>=0?args[oi+1]:'./audit-evidence');
const viewports=[{width:1440,height:900},{width:768,height:1024},{width:390,height:844},{width:320,height:700}];
(async()=>{
 await fs.mkdir(out,{recursive:true});
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const results=[];
 try{
 for(const viewport of viewports){
  for(const reducedMotion of (viewport.width===390?['no-preference','reduce']:['no-preference'])){
   const c=await browser.newContext({viewport,reducedMotion,storageState:{cookies:[],origins:[]}});
   const page=await c.newPage(),failures=[],warnings=[],blocked=new Set(),tag=viewport.width+'-'+reducedMotion;
   await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin===target.origin||['data:','blob:'].includes(u.protocol)){return route.continue()}blocked.add(u.origin);return route.abort('blockedbyclient')});
   page.on('pageerror',err=>failures.push({type:'runtime',message:err.message}));
   page.on('response',res=>{if(res.status()>=400&&new URL(res.url()).origin===target.origin)failures.push({type:'http',status:res.status(),path:new URL(res.url()).pathname})});
   try{
    const response=await page.goto(target.href,{waitUntil:'domcontentloaded',timeout:20000});
    if(!response||response.status()>=400)throw new Error('Main page did not load successfully');
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.race([Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,2000))]);});
    const scan=await page.evaluate(()=>{
      const f=[],w=[],visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&!e.closest('[inert],[hidden],[aria-hidden="true"]')};
      const desc=e=>e.id?'#'+e.id:e.tagName.toLowerCase()+' '+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,65);
      const name=e=>{let a=e.getAttribute('aria-label');if(a&&a.trim())return a;const ids=(e.getAttribute('aria-labelledby')||'').split(/\s+/).filter(Boolean);const refs=ids.map(id=>document.getElementById(id)?.textContent||'').join('').trim();return refs||e.labels&&Array.from(e.labels).map(x=>x.textContent).join('').trim()||e.textContent.trim()||e.querySelector('img[alt]')?.alt||e.getAttribute('title')||e.getAttribute('value')&&e.matches('[type=submit],[type=button]')&&e.getAttribute('value')||''};
      if(document.documentElement.scrollWidth>innerWidth+2)f.push({type:'horizontal-overflow',actual:document.documentElement.scrollWidth,viewport:innerWidth});
      if(!document.title.trim())f.push({type:'missing-title'});
      if(!document.documentElement.lang)w.push({type:'missing-language'});
      if(!document.querySelector('main,[role=main]'))w.push({type:'missing-main'});
      const heads=[...document.querySelectorAll('h1')].filter(visible);if(heads.length!==1)w.push({type:'h1-count',count:heads.length});
      [...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea')].filter(visible).forEach(e=>{
        const r=e.getBoundingClientRect();
        if(!name(e))f.push({type:'missing-accessible-name',element:desc(e)});
        if((r.height<24||r.width<24)&&e.matches('button,input[type=checkbox],input[type=radio]'))w.push({type:'small-control',element:desc(e),dimensions:[Math.round(r.width),Math.round(r.height)]});
        if(e.matches('a[href^="#"]')){let href=e.getAttribute('href');if(href.length>1){try{if(!document.getElementById(decodeURIComponent(href.slice(1))))f.push({type:'broken-anchor',href});}catch{f.push({type:'invalid-anchor',href})}}else w.push({type:'empty-anchor',element:desc(e)});}
      });
      for(const i of document.images){if(!i.hasAttribute('alt'))f.push({type:'missing-alt',src:i.getAttribute('src')?.slice(0,200)});if(visible(i)&&i.complete&&!i.naturalWidth)f.push({type:'broken-image',src:i.getAttribute('src')?.slice(0,200)});}
      const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);for(const id of new Set(ids.filter((a,i)=>ids.indexOf(a)!==i)))f.push({type:'duplicate-id',id});
      if(matchMedia('(prefers-reduced-motion: reduce)').matches&&document.getAnimations().some(a=>a.playState==='running'&&a.effect?.getTiming().iterations===Infinity))w.push({type:'infinite-motion-under-reduce'});
      return {failures:f,warnings:w,title:document.title,scrollWidth:document.documentElement.scrollWidth,interactive:document.querySelectorAll('button,a[href],input,select,textarea').length};
    });
    failures.push(...scan.failures);warnings.push(...scan.warnings);
    if(blocked.size)warnings.push({type:'external-origins-blocked',origins:[...blocked]});
    await page.screenshot({path:path.join(out,tag+'.png'),fullPage:true,animations:'disabled',timeout:20000});
    results.push({tag,viewport,reducedMotion,title:scan.title,interactive:scan.interactive,failures,warnings,screenshot:tag+'.png'});
   }catch(err){results.push({tag,viewport,reducedMotion,failures:[...failures,{type:'audit-execution',message:err.message}],warnings});}
   finally{await c.close()}
  }
 }
 }finally{await browser.close()}
 const report={target:target.href,generatedAt:new Date().toISOString(),scope:'structural browser smoke checks; not a full accessibility or visual evaluation',results,failed:results.reduce((n,r)=>n+r.failures.length,0),warnings:results.reduce((n,r)=>n+r.warnings.length,0)};
 await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify({failed:report.failed,warnings:report.warnings,checks:results.length,report:path.join(out,'report.json')}));
 if(report.failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=2});
