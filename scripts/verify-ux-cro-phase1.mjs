import assert from 'node:assert/strict';
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import sharp from 'sharp';
import {routes,sectionLinks} from '../src/editorial/routes.ts';

const folder='reports/ux-cro-phase1';
const origin=process.env.TEST_URL||'http://127.0.0.1:3137';
const before=JSON.parse(await readFile(folder+'/before.json','utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
const report={metadataPages:0,unchangedInteriorMain:0,unchangedFooter:0,sourceProtection:0,homeChecks:[],menuChecks:[],accessibility:[],heroComparisons:[],runtimeErrors:[]};
async function walk(dir){const result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())result.push(...await walk(p));else result.push(p)}return result}
const outputs=(await walk('dist')).filter(p=>p.endsWith('.html')).sort();
assert.deepEqual(outputs,Object.keys(before.pages).sort(),'same generated routes');
for(const path of outputs){
 const html=await readFile(path,'utf8');const saved=before.pages[path];
 const head=html.match(/<head>([\s\S]*?)<\/head>/)?.[1]||'';
 const seo=[...head.matchAll(/<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map(x=>x[0]);
 assert.deepEqual(seo,saved.seo,path+': metadata and JSON-LD unchanged');report.metadataPages++;
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
 if(!['dist/index.html','dist/en.html'].includes(path)){assert.equal(hash(main),saved.mainHash,path+': interior main unchanged');report.unchangedInteriorMain++}
 assert.equal(hash(html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]||''),saved.footerHash,path+': footer unchanged');report.unchangedFooter++;
 assert.equal(html.match(/<form\b[\s\S]*?<\/form>/)?.[0]||null,saved.form,path+': form unchanged');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size,path+': unique IDs');
 for(const id of saved.ids)assert.ok(ids.includes(id),path+': preserved anchor '+id);
 const links=[...html.matchAll(/href="([^"]+)"/g)].map(x=>x[1]);for(const href of saved.hrefs)assert.ok(links.includes(href),path+': preserved link '+href);
}
const allowed=new Set(['src/editorial/Home.astro','src/editorial/Layout.astro','src/editorial/phase1.css','src/editorial/interactions.ts']);
for(const [path,digest]of Object.entries(before.source)){if(allowed.has(path))continue;assert.equal(hash(await readFile(path)),digest,path+': protected source/media unchanged');report.sourceProtection++}
console.log('PASS: routes, metadata, interior content, footer, form, existing anchors and protected source/media');

const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 for(const width of [320,375,390,430,768,1024,1440])for(const lang of ['es','en']){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});const p=await context.newPage();p.on('pageerror',e=>report.runtimeErrors.push(e.message));
  await p.goto(origin+routes.home[lang]);await p.evaluate(()=>document.fonts.ready);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'home overflow');
  const order=await p.locator('main section[id]').evaluateAll(nodes=>nodes.map(n=>n.id));
  assert.deepEqual(order,['top','empresas','personas','servicio-csr','quien','recorrido','corsair','preguntas','contacto']);
  const saved=before.pages[lang==='es'?'dist/index.html':'dist/en.html'];
  const currentHtml=await readFile(lang==='es'?'dist/index.html':'dist/en.html','utf8');
  await p.evaluate(({saved,currentHtml})=>{
   const old=new DOMParser().parseFromString('<main>'+saved.main+'</main>','text/html');
   const currentSource=new DOMParser().parseFromString(currentHtml,'text/html');
   if(currentSource.querySelector('.editorial-hero').outerHTML!==old.querySelector('.editorial-hero').outerHTML)throw Error('Hero markup changed');
   const normal=s=>s.replace(/\s+/g,' ').trim();
   const current=Array.from(document.querySelectorAll('main p,main h1,main h2,main h3')).map(n=>normal(n.textContent));
   for(const node of old.querySelectorAll('p,h1,h2,h3')){const text=normal(node.textContent);if(/^03 — (EMPRESAS|BUSINESSES)$/.test(text))continue;if(!current.includes(text))throw Error('Previous home content removed: '+text)}
  },{saved,currentHtml});
  assert.ok(await p.locator('form [type=submit]').isDisabled());assert.equal(await p.locator('form').getAttribute('data-endpoint'),'');
  assert.equal(await p.locator('.mobile-booking a').textContent(),lang==='es'?'Reservar llamada ↗':'Book a call ↗');
  for(const id of ['impacto','empresas','personas','servicio-csr','documentacion-seguimiento','quien','nuria','recorrido','corsair','programas','preguntas','contacto']){
   const target=p.locator('#'+id);assert.equal(await target.count(),1,id);await target.scrollIntoViewIfNeeded();assert.ok(await target.isVisible(),id);
  }
  report.homeChecks.push({lang,width,order,formUnchanged:true,anchors:true});
  await p.evaluate(()=>scrollTo(0,0));await p.locator('.menu-toggle').click();
  const menu=p.locator('#mobile-menu');assert.ok(await menu.isVisible());assert.equal(await menu.locator('.menu-destinations>li').count(),8);
  assert.equal(await p.locator('[data-menu-close]').evaluate(el=>el===document.activeElement),true);
  const expected=[routes.home[lang],routes.credits[lang],routes.businesses[lang],routes.individuals[lang],routes.documentation[lang],routes.news[lang],sectionLinks.contact[lang]];
  assert.deepEqual(await menu.locator('.menu-destinations>li>a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),expected);
  const summary=menu.locator('.menu-initiatives>summary');await summary.focus();await p.keyboard.press('Enter');
  assert.ok(await menu.locator('.menu-initiatives').evaluate(el=>el.open));
  assert.deepEqual(await menu.locator('.menu-initiatives a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),[routes.corsair[lang],routes.connect[lang],routes.capital[lang],routes.community[lang]]);
  await p.keyboard.press('Tab');assert.equal(await menu.locator('.menu-initiatives a').first().evaluate(el=>el===document.activeElement),true);
  await p.keyboard.press('Shift+Tab');assert.equal(await summary.evaluate(el=>el===document.activeElement),true);
  await p.locator('[data-menu-close]').focus();await p.keyboard.press('Shift+Tab');assert.equal(await menu.locator('.menu-destinations>li>a').last().evaluate(el=>el===document.activeElement),true);
  await p.keyboard.press('Tab');assert.equal(await p.locator('[data-menu-close]').evaluate(el=>el===document.activeElement),true);
  for(let i=0;i<16;i++){await p.keyboard.press('Tab');assert.ok(await menu.evaluate(el=>el.contains(document.activeElement)),'focus stays in menu')}
  const bounds=await menu.boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width+1);assert.ok(bounds.y>=0&&bounds.y+bounds.height<=1001);
  for(const a of await menu.locator('a').all()){await a.scrollIntoViewIfNeeded();assert.ok(await a.isVisible())}
  if([390,1440].includes(width)){
   const violations=(await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations;assert.deepEqual(violations,[]);report.accessibility.push({lang,width,state:'menu open'});
   await menu.evaluate(el=>el.scrollTop=0);await p.screenshot({path:`${folder}/after/menu-abierto-${lang}-${width}.png`});
  }
  await p.keyboard.press('Escape');assert.ok(await menu.isHidden());assert.equal(await p.locator('.menu-toggle').evaluate(el=>el===document.activeElement),true);
  report.menuChecks.push({lang,width,groupKeyboard:true,focusTrap:true,allDestinationsReachable:true});
  if([390,1440].includes(width)){
   const violations=(await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations;assert.deepEqual(violations,[]);report.accessibility.push({lang,width,state:'home'});
   await p.evaluate(()=>scrollTo(0,0));const bottom=await p.locator('.editorial-hero').evaluate(el=>Math.floor(el.getBoundingClientRect().bottom));
   const region={left:0,top:0,width,height:Math.min(bottom,1000)};
   const a=await sharp(`${folder}/before/hero-${lang}-${width}.png`).extract(region).raw().toBuffer();const b=await sharp(`${folder}/after/hero-${lang}-${width}.png`).extract(region).raw().toBuffer();
   assert.ok(a.equals(b),`header and hero visually unchanged: ${lang} ${width}`);report.heroComparisons.push({lang,width,identicalPixels:true});
  }
  await p.locator('.menu-toggle').click();await menu.locator('.menu-destinations>li>a').last().click();await p.waitForURL(u=>u.hash==='#contacto');assert.ok(await menu.isHidden());assert.ok(await p.locator('form').isVisible());assert.ok(await p.locator('form [type=submit]').isDisabled());
  await context.close();console.log(`PASS phase 1: ${lang} ${width}px`);
 }
 const p=await browser.newPage({viewport:{width:390,height:1000},reducedMotion:'reduce'});
 await p.goto(origin+routes.home.es+'?utm_source=phase1#servicio-csr');await p.locator('[data-language=en]').click();await p.waitForURL(u=>u.pathname===routes.home.en);assert.equal(new URL(p.url()).hash,'#servicio-csr');assert.equal(new URL(p.url()).search,'?utm_source=phase1');report.languageNavigation=true;
 for(const lang of ['es','en']){await p.goto(origin+routes.connect[lang]);await p.locator('.menu-toggle').click();assert.ok(await p.locator('.menu-initiatives').evaluate(el=>el.open));assert.equal(await p.locator('.menu-initiatives a[aria-current=page]').getAttribute('href'),routes.connect[lang]);await p.keyboard.press('Escape')}
 assert.deepEqual(report.runtimeErrors,[]);
}finally{await browser.close()}
await mkdir(folder,{recursive:true});await writeFile(folder+'/verification.json',JSON.stringify(report,null,2)+'\n');
console.log('PASS: phase 1 preservation, bilingual structure, responsive navigation, keyboard, accessibility and unchanged hero');
