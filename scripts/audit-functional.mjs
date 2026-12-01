import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {routes} from '../src/editorial/routes.ts';
const origin='http://127.0.0.1:3137';const dir='reports/auditoria-integral';await mkdir(dir,{recursive:true});
const report={thanks:[],form:'mock only; real endpoint not configured',consent:[],mediaAssets:0,metadata:{},keyboardMenu:false,languageNavigation:false};
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const titles=new Map(),descriptions=new Map(),assets=new Set();
 for(const [key,pair]of Object.entries(routes))for(const lang of ['es','en']){
  const path=pair[lang];const html=await readFile(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');
  const title=html.match(/<title>(.*?)<\/title>/s)?.[1];const description=html.match(/name="description" content="([^"]*)"/)?.[1];assert.ok(title&&description,path);
  for(const [value,map]of [[title,titles],[description,descriptions]]){assert.ok(!map.has(value),`duplicate metadata: ${path} / ${map.get(value)}`);map.set(value,path)}
  assert.ok(html.includes('name="twitter:image"'),path);assert.ok(html.includes('property="og:image:alt"'),path);
  for(const [tag] of html.matchAll(/<img\b[^>]*>/g)){
   const src=tag.match(/\bsrc="([^"]+)"/)?.[1];if(src?.startsWith('/'))assets.add(src);
   for(const item of (tag.match(/\bsrcset="([^"]+)"/)?.[1]||'').split(',')){const candidate=item.trim().split(/\s+/)[0];if(candidate.startsWith('/'))assets.add(candidate)}
  }
  if(key==='thanks'){assert.ok(html.includes('name="robots" content="noindex, nofollow"'));assert.ok(![...(await readFile('dist/sitemap.xml','utf8')).matchAll(/<loc>(.*?)<\/loc>/g)].some(match=>new URL(match[1]).pathname===path))}
 }
 for(const src of assets){assert.equal((await fetch(origin+src,{method:'HEAD'})).status,200,src);report.mediaAssets++}
 const cached=[...assets].find(src=>src.startsWith('/images/optimized/'));assert.match((await fetch(origin+cached,{method:'HEAD'})).headers.get('cache-control'),/immutable/);
 report.metadata={uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,initialHtml:true};
 const robots=await (await fetch(origin+'/robots.txt')).text();assert.ok(!robots.includes('Disallow: /gracias')&&!robots.includes('Disallow: /en/thank-you'));
 for(const lang of ['es','en']){
  const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  let result={status:500,body:{ok:false}};const payloads=[];
  await p.route('https://audit.invalid/contact',async route=>{payloads.push(route.request().postDataJSON());await route.fulfill({status:result.status,contentType:'application/json',body:JSON.stringify(result.body)})});
  await p.goto(origin+routes.home[lang]+'?utm_source=audit#contacto');const form=p.locator('[data-contact-form]');assert.equal(await form.locator('[type=submit]').isDisabled(),true);assert.equal(await form.getAttribute('method'),'post');
  await form.evaluate(el=>{el.dataset.endpoint='https://audit.invalid/contact';el.querySelector('[type=submit]').disabled=false});
  await form.locator('[type=submit]').click();assert.equal(payloads.length,0,'invalid form must not submit');
  await form.locator('[name=name]').fill('Prueba Auditoría');await form.locator('[name=email]').fill('audit@example.test');await form.locator('[name=interest]').selectOption('csr');await form.locator('[name=privacy]').check();
  await form.locator('[type=submit]').click();await p.waitForFunction(()=>document.querySelector('[data-contact-form]').dataset.busy==='false');assert.ok(await form.locator('.form-status').textContent());assert.equal(new URL(p.url()).pathname,routes.home[lang]);
  result={status:200,body:{success:false}};await form.locator('[type=submit]').click();await p.waitForFunction(()=>document.querySelector('[data-contact-form]').dataset.busy==='false');assert.equal(new URL(p.url()).pathname,routes.home[lang]);
  result={status:200,body:{success:true}};await form.locator('[type=submit]').click();await p.waitForURL(url=>url.pathname===routes.thanks[lang]&&!url.search);
  assert.match(await p.locator('[data-thanks-heading]').textContent(),/Prueba Auditoría/);assert.equal(await p.evaluate(()=>sessionStorage.getItem('ng-lead-name')),null);assert.equal(payloads.length,3);assert.equal(payloads[2].utm_source,'audit');assert.equal(payloads[2].privacy,true);assert.equal(payloads[2].message,'');assert.equal(payloads[2].lang,lang);
  assert.equal(await p.locator('meta[name=robots]').getAttribute('content'),'noindex, nofollow');await p.screenshot({path:`${dir}/gracias-${lang}-390.png`,fullPage:true});
  await p.reload();assert.doesNotMatch(await p.locator('[data-thanks-heading]').textContent(),/Prueba Auditoría/);
  const currentSource=await p.locator('.brand-logo-panel img').getAttribute('src');assert.match(currentSource,/^\/images\/(?:optimized\/|brand\/)/);assert.ok(await p.locator('.brand-logo-panel img').evaluate(async img=>{await img.decode();return img.naturalWidth>0}));
  await p.goto(origin+routes.thanks[lang]+'?n=%3Cscript%3Ealert(1)%3C%2Fscript%3E');assert.match(await p.locator('[data-thanks-heading]').textContent(),/<script>/);assert.equal(new URL(p.url()).search,'');assert.deepEqual(errors,[]);
  report.thanks.push({lang,url:routes.thanks[lang],noindex:true,noSitemap:true,personalisation:true,noPersonalDataInNewUrl:true,backwardCompatibleOldLinks:true,failedRequestsStayOnForm:true,mockOnly:true});await context.close();
 }
 for(const javaScriptEnabled of [false,true]){const ctx=await browser.newContext({javaScriptEnabled});const p=await ctx.newPage();await p.route(origin+'/',async route=>{const response=await route.fetch();const html=(await response.text()).replace(/data-endpoint(?:="[^"]*")?/,'data-endpoint="https://audit.invalid/contact"');await route.fulfill({response,body:html})});await p.goto(origin+'/');assert.equal(await p.locator('form').getAttribute('method'),'post');assert.equal(await p.locator('form [type=submit]').isDisabled(),!javaScriptEnabled);await ctx.close()}report.formWithoutJsSafe=true;report.configuredEndpointInitialises=true;
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});const p=await context.newPage();let gtmRequests=0;
 await p.route('https://www.googletagmanager.com/**',async route=>{gtmRequests++;await route.fulfill({status:200,contentType:'text/javascript',body:'/* audit mock */'})});
 await p.goto(origin+'/');await p.evaluate(()=>document.body.dataset.gtm='GTM-AUDIT123');assert.equal(gtmRequests,0);
 await p.locator('.footer-group').last().locator('summary').click();await p.locator('.footer [data-cookie-settings]').click();await p.locator('[data-consent=reject]').click();assert.equal(gtmRequests,0);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('ng-consent-v2'))),{analytics:false,ads:false,external:false});
 await p.locator('.footer [data-cookie-settings]').click();await p.locator('.cookie-options [name=analytics]').check();await p.locator('[data-consent=save]').click();await p.waitForFunction(()=>!!document.querySelector('script[src*="googletagmanager.com"]'));assert.equal(gtmRequests,1);assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('ng-consent-v2')).ads),false);report.consent.push('No GTM before consent; reject keeps optional technologies disabled; analytics-only selection respected. GTM response mocked.');
 await p.locator('.menu-toggle').click();assert.equal(await p.locator('[data-menu-close]').evaluate(el=>el===document.activeElement),true);await p.keyboard.press('Shift+Tab');const menuLast=p.locator('#mobile-menu a, #mobile-menu button').last();assert.equal(await menuLast.evaluate(el=>el===document.activeElement),true);await p.keyboard.press('Tab');assert.equal(await p.locator('[data-menu-close]').evaluate(el=>el===document.activeElement),true);await p.keyboard.press('Escape');assert.equal(await p.locator('.menu-toggle').evaluate(el=>el===document.activeElement),true);report.keyboardMenu=true;
 await p.goto(origin+routes.capital.es+'?utm_source=audit#capital-y-csr');await p.locator('[data-language=en]').click();await p.waitForURL(url=>url.pathname===routes.capital.en);assert.equal(new URL(p.url()).hash,'#capital-y-csr');assert.equal(new URL(p.url()).search,'?utm_source=audit');report.languageNavigation=true;await context.close();
 await writeFile(`${dir}/functional.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
}finally{await browser.close()}
