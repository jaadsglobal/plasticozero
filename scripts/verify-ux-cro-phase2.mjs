import assert from 'node:assert/strict';
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {routes,sectionLinks} from '../src/editorial/routes.ts';

const folder='reports/ux-cro-phase2';
const origin=process.env.TEST_URL||'http://127.0.0.1:3137';
const before=JSON.parse(await readFile(folder+'/before.json','utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
const targets=['businesses','individuals','credits'];const targetFiles=new Set(targets.flatMap(key=>Object.values(routes[key]).map(path=>'dist'+path+'.html')));
const report={metadataPages:0,unchangedOtherPages:0,unchangedHeader:0,unchangedFooter:0,sourceProtection:0,responsive:[],accessibility:[],interactive:[],runtimeErrors:[]};
async function walk(dir){const result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())result.push(...await walk(p));else result.push(p)}return result}
const outputs=(await walk('dist')).filter(p=>p.endsWith('.html')).sort();
assert.deepEqual(outputs,Object.keys(before.pages).sort(),'same generated routes');
for(const path of outputs){
 const html=await readFile(path,'utf8');const saved=before.pages[path];
 const head=html.match(/<head>([\s\S]*?)<\/head>/)?.[1]||'';
 const seo=[...head.matchAll(/<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map(x=>x[0]);
 assert.deepEqual(seo,saved.seo,path+': metadata and JSON-LD unchanged');report.metadataPages++;
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
 if(!targetFiles.has(path)){assert.equal(hash(main),saved.mainHash,path+': unrelated page main unchanged');report.unchangedOtherPages++}
 assert.equal(hash(html.match(/<header\b[\s\S]*?<\/header>/)?.[0]||''),saved.headerHash,path+': header/menu unchanged');report.unchangedHeader++;
 assert.equal(hash(html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]||''),saved.footerHash,path+': footer unchanged');report.unchangedFooter++;
 assert.equal(html.match(/<form\b[\s\S]*?<\/form>/)?.[0]||null,saved.form,path+': form unchanged');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size,path+': unique IDs');
 for(const id of saved.ids)assert.ok(ids.includes(id),path+': preserved anchor '+id);
 const links=[...html.matchAll(/href="([^"]+)"/g)].map(x=>x[1]);for(const href of saved.hrefs)assert.ok(links.includes(href),path+': preserved link '+href);
}
const allowed=new Set(['src/editorial/BusinessPractice.astro','src/editorial/Individuals.astro','src/editorial/Detail.astro']);
for(const [path,digest]of Object.entries(before.source)){if(allowed.has(path))continue;assert.equal(hash(await readFile(path)),digest,path+': protected source/media unchanged');report.sourceProtection++}
console.log('PASS: unchanged routes/metadata, home/menu/form and all unrelated pages, protected media and existing links/anchors');

const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const orders={};
 const widths=process.env.PHASE2_WIDTHS?process.env.PHASE2_WIDTHS.split(',').map(Number):[320,375,390,430,768,1024,1440];
 for(const width of widths)for(const key of targets)for(const lang of ['es','en']){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});
  const p=await context.newPage();p.on('pageerror',e=>report.runtimeErrors.push(e.message));
  const path=routes[key][lang];await p.goto(origin+path);await p.evaluate(()=>document.fonts.ready);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${key}/${lang}/${width}: overflow`);
  const saved=before.pages['dist'+path+'.html'];const currentHtml=await readFile('dist'+path+'.html','utf8');
  await p.evaluate(({saved,currentHtml,key})=>{
   const parser=new DOMParser();const old=parser.parseFromString('<main>'+saved.main+'</main>','text/html');const current=parser.parseFromString(currentHtml,'text/html');
   const normal=s=>s.replace(/\s+/g,' ').trim();
   const text=Array.from(current.querySelectorAll('main p,main h1,main h2,main h3,main blockquote,main dt,main dd,main figcaption,main li')).map(n=>normal(n.textContent));
   for(const node of old.querySelectorAll('p,h1,h2,h3,blockquote,dt,dd,figcaption,li'))if(!text.includes(normal(node.textContent)))throw Error('Previous content removed: '+normal(node.textContent));
   const media=doc=>Array.from(doc.querySelectorAll('main img,main video,main source,main track')).map(el=>({tag:el.tagName,...Object.fromEntries(['src','srcset','sizes','alt','width','height','poster','preload','controls','playsinline','loading','decoding','fetchpriority'].filter(name=>el.hasAttribute(name)).map(name=>[name,el.getAttribute(name)]))}));
   if(JSON.stringify(media(old))!==JSON.stringify(media(current)))throw Error('Media attributes changed');
   const json=doc=>Array.from(doc.querySelectorAll('main script[type="application/ld+json"]')).map(n=>n.textContent);
   if(JSON.stringify(json(old))!==JSON.stringify(json(current)))throw Error('Embedded JSON-LD changed');
   if(key==='credits'&&current.querySelector('[data-reactor]').outerHTML!==old.querySelector('[data-reactor]').outerHTML)throw Error('Reactor markup changed');
  },{saved,currentHtml,key});
  const order=await p.locator('main section[id]').evaluateAll(nodes=>nodes.map(el=>el.id));
  if(orders[key])assert.deepEqual(order,orders[key],key+': same ES/EN structure');else orders[key]=order;
  const comesBefore=async(a,b)=>assert.ok(await p.evaluate(([a,b])=>!!(document.getElementById(a).compareDocumentPosition(document.getElementById(b))&Node.DOCUMENT_POSITION_FOLLOWING),[a,b]),`${a} before ${b}`);
  if(key==='businesses'){
   for(const pair of [['solucion-empresas','preparar'],['preparar','servicio-empresas'],['documentacion-empresas','casos-practicos'],['casos-practicos','ejemplo-comunicacion'],['normativa','respaldo-empresas'],['respaldo-empresas','siguiente-paso']])await comesBefore(...pair);
   for(const id of ['informe','afirmaciones','envases','emisiones']){const d=p.locator('#'+id);await d.locator('summary').click();assert.ok(await d.evaluate(el=>el.open));assert.ok(await d.locator('.reading-copy').isVisible());await d.locator('summary').click()}
  }
  if(key==='individuals'){
   const appendix=p.locator('#ampliacion-carbono');assert.equal(await appendix.evaluate(el=>el.open),false);
   assert.ok(await p.locator('#antes-de-decidir a[href="'+sectionLinks.contact[lang]+'"]').isVisible());
   await p.locator('.section-links a[href="#carbono"]').click();await p.waitForFunction(()=>document.querySelector('#ampliacion-carbono').open);
   assert.equal(await p.locator('[data-carbon-index]').count(),9);
   await p.locator('[data-carbon-index="8"]').focus();assert.ok(await p.locator('.carbon-tooltip').isVisible());
   assert.match(await p.locator('.carbon-tooltip').textContent(),lang==='es'?/pendiente de verificación/:/awaiting verification/i);
   await p.keyboard.press('ArrowLeft');assert.ok(await p.locator('[data-carbon-index="7"]').evaluate(el=>el===document.activeElement));await p.keyboard.press('Escape');assert.ok(await p.locator('.carbon-tooltip').isHidden());
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'open carbon appendix: no overflow');
   assert.equal(await p.locator('.carbon-comparison thead th').count(),4);
   const graph=await p.evaluate(html=>new DOMParser().parseFromString(html,'text/html').querySelector('[data-carbon-chart] svg').outerHTML,currentHtml);
   const original=await p.evaluate(main=>new DOMParser().parseFromString(main,'text/html').querySelector('[data-carbon-chart] svg').outerHTML,saved.main);
   assert.equal(graph,original,'carbon SVG unchanged');
   report.interactive.push({key,lang,width,carbon:true,allPoints:9});
  }
  if(key==='credits'){
   for(const pair of [['necesidad-plastico','video-proceso'],['video-proceso','transformacion'],['transformacion','credito'],['credito','transparencia'],['transparencia','participar']])await comesBefore(...pair);
   await p.locator('#detalle-proceso>summary').click();
   for(const step of [0,1,2,3]){await p.locator(`.reactor-controls [data-reactor-button="${step}"]`).click();await p.waitForFunction(step=>document.querySelector('[data-reactor]').getAttribute('data-active-step')===String(step),step);assert.equal(await p.locator('[data-reactor-description]:visible').count(),1)}
   const v=p.locator('.vbi__video');assert.match(await v.getAttribute('src'),new RegExp(`-${lang}\\.mp4$`));assert.equal(await v.getAttribute('preload'),'metadata');
   await v.evaluate(async el=>{el.muted=true;await el.play()});await p.waitForFunction(()=>document.querySelector('.vbi__video').currentTime>0);
   await v.evaluate(el=>el.currentTime=el.duration-.15);await p.waitForFunction(()=>{const v=document.querySelector('.vbi__video');return v.paused&&v.currentTime===0});assert.ok(await v.getAttribute('poster'));
   report.interactive.push({key,lang,width,reactorSteps:4,videoPlayback:true,posterReset:true});
  }
  if([390,1440].includes(width)){
   const violations=(await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations;
   assert.deepEqual(violations,[],`${key}/${lang}/${width}: accessibility`);report.accessibility.push({key,lang,width,carbonOpen:key==='individuals'});
  }
  for(const a of await p.locator('.section-links a').all()){const href=await a.getAttribute('href');assert.ok(href?.startsWith('#'));assert.equal(await p.locator(href).count(),1)}
  report.responsive.push({key,lang,width,order,originalContent:true,mediaPreserved:true});
  await context.close();console.log(`PASS phase 2: ${key} ${lang} ${width}px`);
 }
 const context=await browser.newContext({viewport:{width:390,height:1000},reducedMotion:'reduce'});const p=await context.newPage();
 for(const lang of ['es','en'])for(const anchor of ['historia-carbono','carbono','carbono-plastico']){await p.goto(origin+routes.individuals[lang]+'#'+anchor);await p.waitForFunction(()=>document.querySelector('#ampliacion-carbono').open);assert.ok(await p.locator('#'+anchor).isVisible())}
 await p.goto(origin+routes.individuals.es+'#carbono');await p.locator('[data-language=en]').click();await p.waitForURL(u=>u.pathname===routes.individuals.en);await p.waitForFunction(()=>document.querySelector('#ampliacion-carbono').open);assert.equal(new URL(p.url()).hash,'#carbono');
 report.deepLinks=true;report.languageNavigation=true;report.orders=orders;await context.close();
 assert.deepEqual(report.runtimeErrors,[]);
}finally{await browser.close()}
await writeFile(folder+'/verification.json',JSON.stringify(report,null,2)+'\n');
console.log('PASS: phase 2 bilingual journeys, responsive, content/media preservation, video, reactor, carbon graph and deep links');
