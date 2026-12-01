import assert from 'node:assert/strict';
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {routes,sectionLinks} from '../src/editorial/routes.ts';

const folder='reports/ux-cro-phase3';
const origin=process.env.TEST_URL||'http://127.0.0.1:3137';
const before=JSON.parse(await readFile(folder+'/before.json','utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
const targets=['home',...Object.keys(routes).filter(key=>key==='article'||key.startsWith('article_'))];const targetFiles=new Set(targets.flatMap(key=>Object.values(routes[key]).map(path=>path==='/'?'dist/index.html':'dist'+path+'.html')));
const report={metadataPages:0,unchangedOtherPages:0,unchangedHeader:0,unchangedFooter:0,sourceProtection:0,responsive:[],accessibility:[],contextualLinks:[],contactChecks:[],formChecks:[],contractChecks:[],runtimeErrors:[]};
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
const allowed=new Set(['src/editorial/Home.astro','src/editorial/copy.ts',...Object.keys(before.source).filter(path=>/^src\/content\/news\/(es|en)\/.*\.md$/.test(path))]);
for(const [path,digest]of Object.entries(before.source)){if(allowed.has(path))continue;assert.equal(hash(await readFile(path)),digest,path+': protected source/media unchanged');report.sourceProtection++}
console.log('PASS: metadata, routes, page order, menu, footer, form integration and media preserved');

const mapping={
 industry:[lang=>routes.credits[lang]+'#video-proceso'],
 traceability:[lang=>routes.documentation[lang]+'#evidencias'],
 businesses:[lang=>routes.businesses[lang]+'#servicio-empresas'],
 checklist:[lang=>routes.individuals[lang]+'#que-contratas'],
 claims:[lang=>routes.businesses[lang]+'#servicio-empresas',lang=>routes.documentation[lang]+'#evidencias'],
 shell:[lang=>routes.corsair[lang]+'#shell']
};
const news=JSON.parse(await readFile('src/editorial/news.json','utf8'));
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 for(const width of [320,375,390,430,768,1024,1440])for(const lang of ['es','en']){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});const p=await context.newPage();p.on('pageerror',e=>report.runtimeErrors.push(e.message));
  for(const key of ['home','credits','businesses','individuals',...Object.keys(routes).filter(key=>key==='article'||key.startsWith('article_'))]){
   const path=routes[key][lang];await p.goto(origin+path);await p.evaluate(()=>document.fonts.ready);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${key}/${lang}/${width}: overflow`);
   const saved=before.pages[path==='/'?'dist/index.html':'dist'+path+'.html'];
   await p.evaluate(saved=>{
    const old=new DOMParser().parseFromString('<main>'+saved.main+'</main>','text/html');
    const outline=doc=>Array.from(doc.querySelectorAll('main section[id],main details[id],main h1,main h2,main h3')).map(n=>n.matches('h1,h2,h3')?n.tagName+':'+n.textContent:n.tagName+'#'+n.id);
    if(JSON.stringify(outline(old))!==JSON.stringify(outline(document)))throw Error('Page structure or headings changed');
    const originalBody=old.querySelector('.article-body');if(originalBody){const normal=s=>s.replace(/\s+/g,' ').trim();if(normal(originalBody.textContent)!==normal(document.querySelector('.article-body').textContent))throw Error('Article wording changed')}
   },saved);
   const sticky=p.locator('.mobile-booking a');assert.equal(await sticky.textContent(),lang==='es'?'Solicitar información ↗':'Request information ↗');assert.equal(await sticky.getAttribute('href'),sectionLinks.contact[lang]);
   const oldBooking=p.getByRole('link',{name:/Reservar llamada|Book a call/});assert.equal(await oldBooking.count(),0);
   if(key==='home'){
    assert.equal(await p.locator('.hero-actions .arrow-link').textContent(),lang==='es'?'Conocer las iniciativas':'Explore the initiatives');assert.equal(await p.locator('.hero-actions .arrow-link').getAttribute('href'),'#programas');
    assert.ok(await p.locator('form [type=submit]').isDisabled());assert.equal(await p.locator('form').getAttribute('data-endpoint'),'');
   }
   if(key==='article'||key.startsWith('article_')){
    const id=key==='article'?'shell':key.slice(8);const links=p.locator('.article-body a[href^="/"]');const expected=mapping[id].map(fn=>fn(lang));assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(el=>el.getAttribute('href'))),expected);
    if(width===390){for(const href of expected){const result=await p.request.get(origin+href.split('#')[0]);assert.equal(result.status(),200,href);assert.ok((await result.text()).includes('id="'+href.split('#')[1]+'"'),href)}report.contextualLinks.push({id,lang,hrefs:expected})}
   }
   if(width===390||width===1440){const violations=(await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations;assert.deepEqual(violations,[],`${key}/${lang}/${width}: accessibility`);report.accessibility.push({key,lang,width})}
   report.responsive.push({key,lang,width});
  }
  await p.goto(origin+routes.businesses[lang]);const contact=p.locator('.final-cta .button');await contact.click();await p.waitForURL(u=>u.pathname===routes.home[lang]&&u.hash==='#contacto');assert.ok(await p.locator('form').isVisible());assert.ok(await p.locator('form [type=submit]').isDisabled());report.contactChecks.push({lang,width,formReached:true,disabled:true});
  if([390,1440].includes(width)){
   await p.goto(origin+routes.home[lang]);await p.screenshot({path:`${folder}/cta-home-${lang}-${width}.png`});
   await p.goto(origin+routes.article_industry[lang]);await p.screenshot({path:`${folder}/article-links-${lang}-${width}.png`,fullPage:true});
  }
  await context.close();console.log(`PASS phase 3: CTA, contextual links and unchanged structure ${lang} ${width}px`);
 }
 for(const lang of ['es','en']){
  const context=await browser.newContext({viewport:{width:390,height:1000}});const p=await context.newPage();const payloads=[];let mock={status:422,body:{success:false,error:{code:'VALIDATION_ERROR'}}};
  await p.route('https://phase3.invalid/contact',async route=>{payloads.push(route.request().postDataJSON());await route.fulfill({status:mock.status,contentType:'application/json',body:JSON.stringify(mock.body)})});
  await p.goto(origin+routes.home[lang]+'?utm_source=phase3#contacto');const form=p.locator('form');assert.ok(await form.locator('[type=submit]').isDisabled());
  await form.evaluate(el=>{el.dataset.endpoint='https://phase3.invalid/contact';el.querySelector('[type=submit]').disabled=false});
  await form.locator('[type=submit]').click();assert.equal(payloads.length,0);
  await form.locator('[name=name]').fill('Persona de ejemplo');await form.locator('[name=email]').fill('example@example.test');await form.locator('[name=interest]').selectOption('csr');await form.locator('[type=submit]').click();assert.equal(payloads.length,0,'privacy required');await form.locator('[name=privacy]').check();
  await form.locator('[type=submit]').click();await p.waitForFunction(()=>document.querySelector('form').dataset.busy==='false');assert.ok(await form.locator('.form-status').textContent());assert.equal(new URL(p.url()).pathname,routes.home[lang]);
  mock={status:201,body:JSON.parse(await readFile(folder+'/form-success-example.json','utf8'))};await form.locator('[type=submit]').click();await p.waitForURL(u=>u.pathname===routes.thanks[lang]);assert.equal(new URL(p.url()).search,'');assert.match(await p.locator('[data-thanks-heading]').textContent(),/Persona de ejemplo/);
  const data=payloads.at(-1);assert.equal(data.privacy,true);assert.equal(data.lang,lang);assert.equal(data.utm_source,'phase3');assert.equal(data.website,'');assert.equal(data.message,'');
  assert.deepEqual(Object.keys(data).sort(),Object.keys(JSON.parse(await readFile(folder+'/form-request-example.json','utf8'))).sort());report.formChecks.push({lang,realEndpointConfigured:false,requestsIntercepted:true,privacyRequired:true,errorStaysOnForm:true,mock201Thanks:true,payloadKeys:Object.keys(data)});await context.close();
 }
 assert.deepEqual(report.runtimeErrors,[]);
}finally{await browser.close()}

// Test the proposed acknowledgement policy only. The production client is unchanged.
const success=JSON.parse(await readFile(folder+'/form-success-example.json','utf8'));
const acceptsProposed=(status,type,body)=>status===201&&type?.includes('application/json')&&body?.success===true&&body.status==='received'&&typeof body.submissionId==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/.test(body.submissionId)&&typeof body.receivedAt==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(body.receivedAt)&&Number.isFinite(Date.parse(body.receivedAt));
const cases=[{name:'documented 201 acknowledgement',status:201,type:'application/json',body:success,expected:true},{name:'200 is not the proposed receipt contract',status:200,type:'application/json',body:success,expected:false},{name:'HTML is not a receipt',status:201,type:'text/html',body:success,expected:false},{name:'empty JSON is not a receipt',status:201,type:'application/json',body:{},expected:false},{name:'missing ID',status:201,type:'application/json',body:{...success,submissionId:''},expected:false},{name:'invalid receipt date',status:201,type:'application/json',body:{...success,receivedAt:'unknown'},expected:false},{name:'date without time is not a receipt timestamp',status:201,type:'application/json',body:{...success,receivedAt:'2026-12-01'},expected:false},{name:'error response',status:422,type:'application/json',body:{success:false},expected:false}];
for(const c of cases){assert.equal(!!acceptsProposed(c.status,c.type,c.body),c.expected,c.name);report.contractChecks.push({name:c.name,passed:true,proposedOnly:true})}
report.articlePairs=news.map(item=>({id:item.id,es:mapping[item.id].map(fn=>fn('es')),en:mapping[item.id].map(fn=>fn('en'))}));
await writeFile(folder+'/verification.json',JSON.stringify(report,null,2)+'\n');
console.log('PASS: phase 3 CTA/link coherence, responsive, accessibility, unchanged integration and proposed contract examples');
