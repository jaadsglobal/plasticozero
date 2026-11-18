import assert from 'node:assert/strict';import {readFile,readdir,writeFile} from 'node:fs/promises';import {chromium} from '@playwright/test';import AxeBuilder from '@axe-core/playwright';
import {routes as allRoutes,activePageKeys,navigationRoutes} from '../src/i18n/routes.ts';
const routes=Object.fromEntries(Object.entries(allRoutes).filter(([key])=>activePageKeys.includes(key)));import es from '../src/i18n/es.ts';import en from '../src/i18n/en.ts';import journey from '../src/i18n/journey-content.json' with {type:'json'};import jes from '../src/i18n/journey-es.json' with {type:'json'};import jen from '../src/i18n/journey-en.json' with {type:'json'};
const origin=process.env.TEST_URL||'http://127.0.0.1:3137';
const allPaths=Object.values(routes).flatMap(pair=>Object.values(pair));const indexable=Object.entries(routes).filter(([key])=>key!=='thanks').flatMap(([,pair])=>Object.values(pair));
for(const [header,expected]of [['es-ES,es;q=0.9','es'],['en-US,en;q=0.9','en'],['fr-FR,es;q=0.5','en'],['en;q=.5,es;q=.9','es']]){const res=await fetch(origin+'/',{redirect:'manual',headers:{'Accept-Language':header}});assert.equal(res.status,307);assert.equal(res.headers.get('location'),`/${expected}/`)}
const preference=await fetch(origin+'/',{redirect:'manual',headers:{'Accept-Language':'en-US',Cookie:'ng-language=es'}});assert.equal(preference.headers.get('location'),'/es/');
for(const [key,id]of Object.entries({how:'como-funciona',documentation:'transparencia',faq:'preguntas',about:'nuria',contact:'contacto'}))for(const lang of ['es','en']){const res=await fetch(origin+allRoutes[key][lang],{redirect:'manual'});assert.equal(res.status,308);assert.equal(res.headers.get('location'),routes.home[lang]+'#'+id)}
for(const path of allPaths){const res=await fetch(origin+path,{redirect:'manual'});assert.equal(res.status,200,path);const html=await res.text();assert.equal((html.match(/rel="canonical"/g)||[]).length,1,path);assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,path);assert.ok(!/\{\{|\[VERIFICAR\]|\[VERIFY\]/.test(html),path);assert.ok(!html.includes('data-reactroot'));}
assert.equal((await fetch(origin+'/made-up-page',{redirect:'manual'})).status,404);
for(const [from,to] of [['/es','/es/'],['/en','/en/'],['/aviso-legal/','/aviso-legal'],['/aviso-legal.html','/aviso-legal']]){const res=await fetch(origin+from,{redirect:'manual'});assert.equal(res.status,308);assert.equal(res.headers.get('location'),to)}
const sitemap=await(await fetch(origin+'/sitemap.xml')).text();const locations=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>new URL(match[1]).pathname);assert.deepEqual(locations.sort(),[...indexable].sort());assert.ok(!sitemap.includes('/gracias'));assert.ok(sitemap.includes('hreflang="x-default"'));
const robots=await(await fetch(origin+'/robots.txt')).text();assert.ok(robots.includes('Allow: /'));assert.ok(robots.includes('sitemap-index.xml'));
const browser=await chromium.launch({executablePath:process.env.CHROME_EXECUTABLE||(process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':undefined),headless:true});const errors=[];
const normalize=text=>text.replace(/\s+/g,' ').trim();
try{
 const nojs=await browser.newContext({javaScriptEnabled:false});const staticPage=await nojs.newPage();
 for(const lang of ['es','en'])for(const [key,pair]of Object.entries(routes)){
  await staticPage.goto(origin+pair[lang]);assert.equal(await staticPage.locator('html').getAttribute('lang'),lang);const canonical=await staticPage.locator('link[rel="canonical"]').getAttribute('href');assert.equal(new URL(canonical).pathname,pair[lang]);assert.ok(!canonical.includes('?'));
  if(key==='thanks'){assert.match(await staticPage.locator('meta[name=robots]').getAttribute('content'),/noindex/);assert.equal(await staticPage.locator('link[hreflang]').count(),0)}else for(const code of ['es','en','x-default'])assert.equal(new URL(await staticPage.locator(`link[hreflang="${code}"]`).getAttribute('href')).pathname,pair[code==='en'?'en':'es']);
  if(key==='journey'){const body=normalize(await staticPage.locator('main').textContent());const dictionary=lang==='es'?jes:jen;for(const line of Object.values(journey).flat())assert.ok(body.includes(normalize(dictionary[line])),`Missing ${lang}: ${line}`);assert.deepEqual(await staticPage.locator('[data-narrative-section]').evaluateAll(nodes=>nodes.map(n=>n.dataset.narrativeSection)),['01','02','03','04','05','06']);assert.ok(!/Tentoni|16180072|Shelton Street/.test(body));}
  if(key==='home')assert.ok((await staticPage.locator('h1').textContent()).includes((lang==='es'?es:en).home.h1));
  if(key==='faq'){const schema=await staticPage.locator('script[type="application/ld+json"]').evaluate(node=>JSON.parse(node.textContent));const items=(lang==='es'?es:en).faq.items;assert.deepEqual(schema.mainEntity.map(item=>[item.name,item.acceptedAnswer.text]),items.map(item=>[item.q,item.a]));assert.equal(await staticPage.locator('main details:not(.section-navigation-details)').count(),items.length)}
 }
 await nojs.close();
 for(const lang of ['es','en'])for(const width of [320,360,375,390,768,1024,1280,1440]){
  const context=await browser.newContext({locale:lang==='es'?'es-ES':'en-US',viewport:{width,height:900},reducedMotion:'reduce'});const page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));
  for(const key of ['home','journey']){
   await page.goto(origin+routes[key][lang],{waitUntil:'networkidle'});
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)console.log(await page.locator('body *').evaluateAll(nodes=>nodes.filter(el=>el.getBoundingClientRect().right>innerWidth+1&&!el.closest('.carbon-scroll,.carbon-table,.honeypot')).slice(0,10).map(el=>({tag:el.tagName,class:el.className,right:el.getBoundingClientRect().right}))));assert.ok(!overflow,`${key} ${lang} overflow ${width}`);
   const badLinks=await page.locator('a[href^="#"]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')).filter(href=>href.length>1&&!document.getElementById(href.slice(1))));assert.deepEqual(badLinks,[],`${key} anchors`);
   assert.ok(await page.locator('.hero-photo img').isVisible());assert.equal(await page.locator('h1').count(),1);
   const headerBoxes=await page.locator('.header .brand,.header-cta,.language-selector,.menu-toggle,.desktop-nav').evaluateAll(nodes=>nodes.map(n=>({name:n.className,box:n.getBoundingClientRect()})).filter(({box})=>box.width&&box.height).map(({name,box:b})=>({name,left:b.left,right:b.right,top:b.top,bottom:b.bottom})));for(let i=0;i<headerBoxes.length;i++)for(let j=i+1;j<headerBoxes.length;j++){const a=headerBoxes[i],b=headerBoxes[j];assert.ok(a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+1||b.bottom<=a.top+1,`${key} ${lang} ${width} header ${a.name}/${b.name}`)}
   if(width===390||width===1440){
    const point=page.locator('[data-carbon-index="0"]');await point.focus();assert.ok((await page.getByRole('tooltip').textContent()).includes(lang==='es'?'4,33':'€4.33'));await point.press('ArrowRight');assert.ok((await page.getByRole('tooltip').textContent()).includes(lang==='es'?'5,76':'€5.76'));await page.keyboard.press('Escape');
    const violations=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze()).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}));assert.deepEqual(violations,[],`${key} ${lang} ${width} accessibility`);
    await page.evaluate(()=>{document.activeElement?.blur();scrollTo(0,0)});await page.screenshot({path:`/tmp/nuria-restored-${key}-${lang}-${width}.png`});
   }
   if(width===390){await page.locator('.menu-toggle').click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'true');await page.locator('#mobile-menu').press('Escape');assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');const other=lang==='es'?'en':'es';await page.locator(`[data-language="${other}"]`).click();await page.waitForURL(origin+routes[key][other]);assert.equal(await page.locator('html').getAttribute('lang'),other);await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),other);}
  }
  await context.close();console.log(`PASS ${lang} ${width}px`);
 }
 // Every page exposes its own section menu on desktop and mobile.
 for(const width of [390,1440]){
  const menuContext=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  const menuPage=await menuContext.newPage();
  for(const lang of ['es','en'])for(const [key,pair]of Object.entries(routes)){
   await menuPage.goto(origin+pair[lang]);
   const toggle=menuPage.locator('.menu-toggle');assert.ok(await toggle.isVisible(),`${key} ${lang} ${width}: hamburger`);
   await toggle.click();assert.equal(await toggle.getAttribute('aria-expanded'),'true');assert.ok(await menuPage.locator('#mobile-menu').isVisible());
   const websitePaths=await menuPage.locator('#mobile-menu a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
   assert.deepEqual(websitePaths,[routes.home[lang],routes.journey[lang]]);
   assert.equal(await menuPage.locator('#mobile-menu .page-section-links').count(),0);
   await menuPage.keyboard.press('Escape');assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   const details=menuPage.locator('.section-navigation-details');await details.locator('summary').click();
   const anchors=await details.locator('a').evaluateAll(nodes=>nodes.map(node=>({href:node.getAttribute('href'),exists:!!document.getElementById(node.hash.slice(1))})));
   assert.ok(anchors.length>=2,`${key}: section menu`);assert.ok(anchors.every(anchor=>anchor.exists),`${key}: broken section link`);
   const last=details.locator('a').last();const href=await last.getAttribute('href');await last.click();
   assert.equal(await details.getAttribute('open'),null);assert.equal(new URL(menuPage.url()).hash,href);
   const footerLegal=menuPage.locator('footer nav').filter({has:menuPage.locator(`a[href="${routes.privacy[lang]}"]`)});
   assert.equal(await footerLegal.locator('a').count(),3);
   assert.ok(await menuPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${key} ${lang} ${width}: overflow`);
  }
  await menuPage.goto(origin+routes.home.es);await menuPage.locator('.menu-toggle').click();await menuPage.screenshot({path:`/tmp/nuria-pages-menu-${width}.png`});
  await menuContext.close();console.log(`PASS: per-page section menus ES/EN at ${width}px`);
 }
 const context=await browser.newContext({viewport:{width:390,height:844}});const page=await context.newPage();await page.goto(origin+'/es/?utm_source=linkedin&utm_medium=paid&utm_campaign=restore');await page.goto(origin+navigationRoutes.contact.es);const form=page.locator('form');assert.equal(await form.locator('[name=utm_source]').inputValue(),'linkedin');assert.equal(await form.locator('[name=utm_campaign]').inputValue(),'restore');
 const payloads=[];await page.route('https://example.test/contact',async route=>{payloads.push(route.request().postDataJSON());await route.fulfill({status:200,contentType:'application/json',body:'{"success":true}'})});
 await form.evaluate(form=>{form.dataset.endpoint='https://example.test/contact';form.querySelector('[type=submit]').disabled=false});for(const [field,value]of [['name','Test Contact'],['email','test@example.com']])await form.locator(`[name="${field}"]`).fill(value);assert.equal(await form.locator('[name=company]').getAttribute('required'),null);assert.equal(await form.locator('[name=role]').getAttribute('required'),null);assert.equal(await form.locator('[name=size]').getAttribute('required'),null);await form.locator('[name=privacy]').check();await form.locator('[type=submit]').click();await page.waitForURL(origin+routes.thanks.es);assert.equal(payloads.length,1);assert.equal(payloads[0].utm_source,'linkedin');assert.equal(payloads[0].privacy,true);assert.ok((await page.locator('h1').textContent()).includes('Test Contact'));
 assert.equal(await page.evaluate(()=>window.dataLayer.filter(item=>item.event==='generate_lead').length),0);assert.equal(await page.locator('[data-cookie-banner]').isVisible(),false);await page.locator('footer [data-cookie-settings]').click();await page.locator('[data-consent=accept]').click();assert.equal(await page.evaluate(()=>window.dataLayer.filter(item=>item.event==='generate_lead').length),1);await page.reload();assert.equal(await page.evaluate(()=>window.dataLayer.filter(item=>item.event==='generate_lead').length),0);
 await context.close();assert.deepEqual(errors,[]);console.log('PASS: static SEO, canonical/hreflang, sitemap, robots, redirects, full bilingual content, reference layout, responsive, accessibility, chart, form/UTM and consent. Form submission was mocked; no real contact was sent.');
}finally{await browser.close()}
