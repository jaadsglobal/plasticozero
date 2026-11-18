import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const origin = process.env.AUDIT_URL || 'http://127.0.0.1:3140';
const label = process.argv[2] || 'current';
const browser = await chromium.launch({executablePath: process.env.CHROME_EXECUTABLE || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined), headless:true});
const report = {origin, date:new Date().toISOString(), note:'Laboratorio local sobre exportación de producción, caché fría. No son datos de usuarios reales ni una puntuación Lighthouse.', samples:[]};
try {
  for (const mobile of [true,false]) for (let run=1;run<=3;run++) {
    const context = await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:mobile?150:20,downloadThroughput:mobile?200000:1250000,uploadThroughput:mobile?93750:625000});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:mobile?4:1});
    await page.addInitScript(() => {
      window.__audit={lcp:0,cls:0,longTasks:[]};
      new PerformanceObserver(list=>{for(const e of list.getEntries())window.__audit.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__audit.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
      new PerformanceObserver(list=>{for(const e of list.getEntries())window.__audit.longTasks.push(e.duration);}).observe({type:'longtask',buffered:true});
    });
    const response=await page.goto(origin,{waitUntil:'networkidle'});
    assert.equal(response.status(),200);
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(500);
    const sample=await page.evaluate(()=>{
      const nav=performance.getEntriesByType('navigation')[0];
      const resources=performance.getEntriesByType('resource');
      const bytes=resources.reduce((n,r)=>n+r.encodedBodySize,nav.encodedBodySize);
      const external=[...new Set(resources.filter(r=>new URL(r.name).origin!==location.origin).map(r=>new URL(r.name).origin))];
      return {ttfbMs:Math.round(nav.responseStart-nav.requestStart),fcpMs:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),lcpMs:Math.round(window.__audit.lcp),cls:Number(window.__audit.cls.toFixed(4)),longTaskBlockingMs:Math.round(window.__audit.longTasks.reduce((sum,duration)=>sum+Math.max(0,duration-50),0)),bytes,requests:resources.length+1,external,fonts:resources.filter(r=>/\.woff2?/.test(r.name)).map(r=>({file:r.name.split('/').pop(),bytes:r.encodedBodySize})),largest:resources.map(r=>({file:new URL(r.name).pathname,bytes:r.encodedBodySize})).sort((a,b)=>b.bytes-a.bytes).slice(0,5)};
    });
    report.samples.push({device:mobile?'mobile-4xCPU-1.6Mbps-150ms':'desktop-10Mbps-20ms',run,...sample});
    console.log(JSON.stringify({device:mobile?'mobile':'desktop',run,ttfbMs:sample.ttfbMs,lcpMs:sample.lcpMs,cls:sample.cls,kib:Math.round(sample.bytes/1024),requests:sample.requests}));
    await context.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false});
  const page=await context.newPage();
  await page.goto(origin);
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('#preguntas details').count(),7);
  assert.ok((await page.locator('main').innerText()).includes('Cada crédito corresponde a 100 g'));
  report.readableWithoutJavaScript=true;
  await context.close();
  await writeFile(`/tmp/nuria-audit-${label}.json`,JSON.stringify(report,null,2));
  console.log(`PASS: HTML legible sin JavaScript. Informe: /tmp/nuria-audit-${label}.json`);
} finally {await browser.close();}
