import copy from '../data/landing-content.json' with {type:'json'};
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { preferredLocale } from '../lib/locale-detection.mjs';
import vercelLocale from '../api/locale.js';
import { chartPoints, renderCarbonSvg } from '../lib/carbon-chart.mjs';
import colors from '../data/brand-colors.json' with {type:'json'};
assert.deepEqual(chartPoints.map(point=>[point.year,point.price]), [[2013,4.33],[2017,5.76],[2018,15.50],[2019,24.72],[2021,54.15],[2022,80.18],[2023,83.60],[2024,64.76],[2026,88.09]]);
const origin = process.env.TEST_URL || 'http://127.0.0.1:3137';
const es = JSON.parse(await readFile('locales/es.json', 'utf8'));
const en = JSON.parse(await readFile('locales/en.json', 'utf8'));
assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
for (const [locale,dictionary] of [['es',es],['en',en]]) {
 const svg=renderCarbonSvg(locale,key=>dictionary[key]);
 assert.ok(!svg.includes('${'), 'SVG must resolve all palette references');
 assert.ok(svg.includes(`stroke="${colors.blue}"`));
}

for (const [header, expected] of [['es-ES,es;q=0.9,en;q=0.8','es'],['en-GB,en;q=0.9','en'],['fr-FR,es;q=0.8','en'],['en;q=0.3,es;q=0.9','es'],['es;q=0,en;q=1','en'],['','en']]) {
 assert.equal(preferredLocale(header), expected);
 const response = await fetch(origin, { redirect: 'manual', headers: { 'Accept-Language': header } });
 assert.equal(response.status,307); assert.equal(response.headers.get('location'),`/${expected}/`);
}
for (const locale of ['es','en']) {
 const response = await fetch(origin, { redirect: 'manual', headers: { 'Accept-Language': locale === 'es' ? 'en' : 'es', Cookie: `ng-language=${locale}` } });
 assert.equal(response.status,307); assert.equal(response.headers.get('location'),`/${locale}/`);
 // Test the Vercel function without publishing or external calls.
 const result = { writeHead(status, headers) { this.status = status; this.headers = headers; }, end() {} };
 vercelLocale({ url: '/api/locale?__document=privacidad&utm_source=test', headers: { 'accept-language':locale } }, result);
 assert.equal(result.status,307); assert.equal(result.headers.Location,`/${locale}/privacidad/?utm_source=test`);
 for (const slug of ['', 'del-carbono-al-plastico/', 'aviso-legal/', 'privacidad/', 'cookies/', 'gracias/']) {
  const response = await fetch(`${origin}/${locale}/${slug}`, { redirect:'manual', headers: { 'Accept-Language': locale === 'es' ? 'en' : 'es', Cookie:`ng-language=${locale === 'es' ? 'en' : 'es'}` } });
  assert.equal(response.status,200); const html = await response.text();
  assert.ok(html.includes(`<html lang="${locale}"`));
  assert.ok(html.includes(`/${locale}/${slug}`));
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  for(const lang of ['es','en','x-default']) assert.ok(html.includes(`hrefLang="${lang}"`));
  if(!slug) {
   assert.ok(html.includes(locale === 'es' ? 'Créditos de plástico CSR26 | Núria Gelabert' : 'CSR26 Plastic Credits | Núria Gelabert'));
   assert.ok(html.includes(locale === 'es' ? 'Financia el reciclaje' : 'Fund your organisation'));
   assert.ok(html.includes(locale === 'es' ? '¿Qué es Corsair Group?' : 'What is Corsair Group?'));
  }
 }
}
const sitemap = await (await fetch(origin+'/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
assert.equal(urls.length,10); assert.equal(new Set(urls).size,10);
for(const url of urls) assert.equal((await fetch(origin+new URL(url).pathname, { redirect:'manual' })).status,200);
assert.ok(sitemap.includes('hreflang="en"')); assert.ok(sitemap.includes('hreflang="es"'));
const robots = await (await fetch(origin+'/robots.txt')).text();
assert.ok(robots.includes('Allow: /es/')); assert.ok(!robots.includes('Disallow: /\n'));
const browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined), headless:true });
if (process.argv.includes('--preview-only')) {
 try {
  for (const width of [390,1440]) {
   const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'});
   await page.goto(origin+'/es/',{waitUntil:'networkidle'});
   await page.screenshot({path:`/tmp/nuria-corporate-clean-${width}.png`});
   await page.locator('#carbono').scrollIntoViewIfNeeded();
   await page.locator('.carbon-point').nth(4).focus();
   await page.screenshot({path:`/tmp/nuria-corporate-chart-${width}.png`});
   await page.close();
  }
 } finally { await browser.close(); }
 process.exit(0);
}
const errors=[];
try {
 for(const locale of ['es','en']) {
  for(const width of [320,390,480,768,1024,1280,1440]) {
   const context=await browser.newContext({ locale:locale==='es'?'es-ES':'en-GB',viewport:{width,height:900},reducedMotion:'reduce' });
   const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
   await page.goto(origin+`/${locale}/`, {waitUntil:'networkidle'});
   assert.ok((await page.locator('h1').textContent()).includes(locale==='es'?'Financia el reciclaje':'Fund your organisation'));
   assert.equal(await page.locator('#preguntas details').count(),7);
   const rootSchemas=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.map(node=>JSON.parse(node.textContent)));
   assert.equal(rootSchemas.find(schema=>schema['@type']==='FAQPage').mainEntity.length,7);
   assert.equal(await page.locator('#nuria .portrait-panel').count(),1);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Home overflow ${locale} ${width}`);
   const journeyLink=page.locator('main a[href="/'+locale+'/del-carbono-al-plastico/"]');
   assert.equal(await journeyLink.count(),1);
   await journeyLink.click();
   await page.waitForURL(`**/${locale}/del-carbono-al-plastico/`);

   assert.equal(await page.locator('html').getAttribute('lang'),locale);
   const dictionary=locale==='es'?es:en;
   const normalise=value=>value.replace(/\s+/g,' ').trim();
   const mainCopy=normalise(await page.locator('main').textContent());
   for(const paragraph of Object.values(copy).flat()) {
    assert.ok(dictionary[paragraph], `Missing ${locale} dictionary entry: ${paragraph}`);
    assert.ok(mainCopy.includes(normalise(dictionary[paragraph])), `Missing ${locale} paragraph: ${paragraph}`);
   }
   assert.deepEqual(await page.locator('[data-narrative-section]').evaluateAll(nodes=>nodes.map(node=>node.dataset.narrativeSection)),['01','02','03','04','05','06']);
   assert.ok(!/Tentoni|16180072|Shelton Street/i.test(await page.locator('body').innerText()));
   assert.ok(!mainCopy.includes(locale==='es'?'Financia el reciclaje del plástico de tu organización.':'Fund your organisation’s plastic recycling.'));
   assert.equal(await page.locator('#preguntas details').count(),3);
   const storySchema=await page.locator('script[type="application/ld+json"]').evaluate(node=>JSON.parse(node.textContent));
   assert.equal(storySchema['@type'],'WebPage');
   assert.ok(storySchema.url.endsWith(`/${locale}/del-carbono-al-plastico/`));
   assert.equal(await page.locator('#como-funciona .steps > li').count(),4);
   const optionLabels=await page.locator('select[name="interest"] option:not([disabled])').allTextContents();
   assert.deepEqual(optionLabels,['Calcular nuestra huella plástica','Créditos CSR26 y certificado','Uso en información de sostenibilidad / ESG','Otro'].map(key=>dictionary[key]));

   if (!(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))) console.log(await page.locator('body *').evaluateAll(nodes=>nodes.filter(el=>{const box=el.getBoundingClientRect();return box.width>0&&box.right>innerWidth+1&&!el.closest('.carbon-scroll,.carbon-table')&&!el.closest('.honeypot');}).slice(0,12).map(el=>({tag:el.tagName,class:el.className,text:el.textContent.slice(0,90),right:el.getBoundingClientRect().right}))));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow ${locale} ${width}`);
   const boxes=await page.locator('.header .brand, .header-cta, .header .language-selector, .menu-toggle, .desktop-nav').evaluateAll(nodes=>nodes.filter(el=>el.getBoundingClientRect().width).map(el=>{const r=el.getBoundingClientRect();return {name:el.className,left:r.left,right:r.right,top:r.top,bottom:r.bottom};}));
   for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];assert.ok(a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+1||b.bottom<=a.top+1,`Header overlap ${locale} ${width}: ${a.name}, ${b.name}`);}
   const broken = await page.locator('a[href^="#"]').evaluateAll(links=>links.map(a=>a.getAttribute('href')).filter(href=>href.length>1&&!document.getElementById(href.slice(1))));assert.deepEqual(broken,[]);
   const links=await page.locator('a[href^="/"]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));assert.ok(links.every(href=>/^\/(es|en|charts)\//.test(href)));
   assert.equal(await page.locator('a[href="https://www.linkedin.com/in/nuria-gelabert/"]').count(),2);
   assert.ok(await page.locator('#carbono svg').count());
   assert.ok((await page.locator('#carbono svg').textContent()).includes(locale === 'es' ? '4,33' : '€4.33'));
   assert.ok((await page.locator('#carbono svg').textContent()).includes(locale === 'es' ? '88,09' : '€88.09'));
   assert.ok((await page.locator('#carbon-title').textContent()).includes(locale === 'es' ? 'Evolución histórica' : 'Historical Evolution'));
   const download = await page.locator('#carbono a[download]').getAttribute('href');
   assert.equal((await page.request.get(origin+download)).status(),200);
   await page.locator('#carbon-graphic summary').click();
   assert.equal(await page.locator('#carbono tbody tr').count(),9);
   await page.locator('#carbon-graphic summary').click();
   await page.locator('#preguntas details').first().locator('summary').click();assert.notEqual(await page.locator('#preguntas details').first().getAttribute('open'),null);
   if(width===390 || width===1440) {
    const point=page.locator('.carbon-point').first();
    await point.focus();
    await page.getByRole('tooltip').waitFor();
    assert.ok((await page.getByRole('tooltip').textContent()).includes(locale==='es'?'4,33':'€4.33'));
    await point.press('ArrowRight');
    assert.ok((await page.getByRole('tooltip').textContent()).includes(locale==='es'?'5,76':'€5.76'));
    await page.keyboard.press('Escape');assert.equal(await page.getByRole('tooltip').count(),0);
    const third=page.locator('.carbon-point').nth(2);await third.click();
    assert.ok((await page.getByRole('tooltip').textContent()).includes(locale==='es'?'15,50':'€15.50'));
    await page.keyboard.press('Escape');
    await page.locator('.hero .button-primary').scrollIntoViewIfNeeded();
    const primary=page.locator('.hero .button-primary');
    assert.equal(await primary.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(7, 29, 54)');
    assert.equal(await primary.evaluate(el=>getComputedStyle(el).color),'rgb(255, 255, 255)');
    await primary.hover();
    const hoverViolations=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze()).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}));
    assert.deepEqual(hoverViolations,[],`${locale} ${width} hover accessibility`);
   }
   if(width===390){
    await page.getByRole('button',{name:locale==='es'?'Abrir menú':'Open menu'}).click();await page.locator('.mobile-menu a[href="#proyecto"]').click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
    await page.goto(origin+`/${locale}/del-carbono-al-plastico/#csr26`);const other=locale==='es'?'en':'es';await page.locator('.language-selector a').filter({hasText:other.toUpperCase()}).click();await page.waitForURL(`**/${other}/del-carbono-al-plastico/#csr26`);assert.equal(await page.locator('html').getAttribute('lang'),other);
    await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),other);
    await page.goto(origin);await page.waitForURL(`**/${other}/`);
    await page.goto(origin+`/${locale}/`);
    const form=page.locator('form');
    await form.locator('[type="submit"]').click();
    assert.equal(await form.locator('[name="name"]').evaluate(field=>field.validationMessage),dictionary['Completa este campo obligatorio.']);
    await form.locator('[name="email"]').fill('invalid');await form.locator('[name="email"]').evaluate(field=>field.reportValidity());
    assert.equal(await form.locator('[name="email"]').evaluate(field=>field.validationMessage),dictionary['Introduce una dirección de correo electrónico válida.']);
    await form.locator('[name="name"]').fill('Test Organisation');await form.locator('[name="email"]').fill('test@example.com');await form.locator('[name="organization"]').fill('Example');await form.locator('[name="organizationType"]').selectOption('Empresa');await form.locator('[name="interest"]').selectOption('Calcular nuestra huella plástica');await form.locator('[name="privacy"]').check();
    const requests=[];await page.route('**/*',async route=>{if(route.request().method()==='POST'){requests.push(route.request().url());await route.fulfill({status:200,contentType:'application/json',body:'{"success":true}'});}else await route.continue();});
    await form.locator('[type="submit"]').click();await page.waitForURL(`**/${locale}/gracias/`);assert.equal(await page.locator('html').getAttribute('lang'),locale);assert.deepEqual(requests,[]);
    await page.goto(origin+`/${locale}/cookies/`);await page.locator('.legal-actions button').last().click();assert.equal(await page.evaluate(()=>localStorage.getItem('ng-analytics-consent')),'accepted');await page.locator('.legal-actions button').first().click();assert.equal(await page.evaluate(()=>localStorage.getItem('ng-analytics-consent')),'rejected');
    await page.goto(origin+`/${locale}/`);
    const violations=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze()).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}));assert.deepEqual(violations,[],`${locale} accessibility`);
   }
   if(width===390||width===1440)await page.screenshot({path:`/tmp/nuria-i18n-${locale}-${width}.png`,fullPage:true});
   await context.close();console.log(`PASS ${locale} ${width}px`);
  }
 }
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 for(const locale of ['es','en']) {await page.goto(origin+`/${locale}/`);assert.equal(await page.locator('html').getAttribute('lang'),locale);assert.ok(await page.locator('#preguntas details').count()>0);assert.ok((await page.locator('h1').textContent()).includes(locale==='es'?'Financia':'Fund'));}
 await context.close();assert.deepEqual(errors,[]);
 console.log('PASS: dictionaries, HTTP detection, preference, direct URLs, reload, switching, forms, contact links, mobile, SEO, hreflang, canonical, sitemap, robots, no-JS, Vercel handler and accessibility.');
} finally {await browser.close();}
