import {chromium} from '@playwright/test';import AxeBuilder from '@axe-core/playwright';
import {writeFile,mkdir} from 'node:fs/promises';import {routes} from '../src/editorial/routes.ts';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});const results=[];
try{for(const width of [390,1440]){const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});const page=await context.newPage();for(const [key,pair]of Object.entries(routes))for(const lang of ['es','en']){
 await page.goto('http://127.0.0.1:3138'+pair[lang]);await page.evaluate(()=>document.fonts.ready);
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();results.push({page:key,lang,width,violations:result.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,failure:n.failureSummary}))})),manualChecks:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))});
}await context.close();console.log(`Axe complete: all 40 pages at ${width}px`)}
 await mkdir('/Users/juanguillermomarquezperez/LANDING PREMIUM NÚRIA GELABERT/reports/ux-cro-phase4',{recursive:true});await writeFile('/Users/juanguillermomarquezperez/LANDING PREMIUM NÚRIA GELABERT/reports/ux-cro-phase4/accessibility.json',JSON.stringify(results,null,2)+'\n');const failed=results.filter(r=>r.violations.length);console.log(JSON.stringify({evaluations:results.length,violations:failed.length,failed}));if(failed.length)process.exitCode=1;
}finally{await browser.close()}
