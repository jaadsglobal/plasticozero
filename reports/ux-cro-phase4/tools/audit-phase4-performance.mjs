import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
import {mkdir,writeFile} from 'node:fs/promises';
const stage=process.argv[2]||'before';
if(!['before','after'].includes(stage))throw new Error('Expected before or after');
const dir='/Users/juanguillermomarquezperez/LANDING PREMIUM NÚRIA GELABERT/reports/ux-cro-phase4/lighthouse';await mkdir(dir,{recursive:true});
const chrome=await launch({chromePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',chromeFlags:['--headless','--no-sandbox']});
const summaries=[];
try{for(const [name,path,mobile]of [['home-mobile-1','/',true],['home-mobile-2','/',true],['home-mobile-3','/',true],['home-desktop','/',false],['credits-mobile','/creditos-de-plastico',true],['home-en-mobile','/en',true],['credits-en-mobile','/en/plastic-credits',true],['businesses-mobile','/creditos-de-plastico/empresas',true],['individuals-mobile','/creditos-de-plastico/particulares',true],['documentation-mobile','/documentacion',true]]){
 const result=await lighthouse('http://127.0.0.1:3138'+path,{port:chrome.port,output:['json','html'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo'],formFactor:mobile?'mobile':'desktop',screenEmulation:{mobile,width:mobile?390:1440,height:mobile?844:1000,deviceScaleFactor:mobile?1.75:1,disabled:false},...(mobile?{}:{throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1,requestLatencyMs:0,downloadThroughputKbps:0,uploadThroughputKbps:0}})});
 await writeFile(`${dir}/${name}.json`,result.report[0]);await writeFile(`${dir}/${name}.html`,result.report[1]);
 const a=result.lhr.audits;const summary={name,url:result.lhr.finalDisplayedUrl,mode:'Lighthouse lab / simulated',scores:Object.fromEntries(Object.entries(result.lhr.categories).map(([key,v])=>[key,Math.round(v.score*100)])),LCPms:a['largest-contentful-paint'].numericValue,CLS:a['cumulative-layout-shift'].numericValue,TBTms:a['total-blocking-time'].numericValue,bytes:a['total-byte-weight'].numericValue,failed:Object.values(a).filter(v=>v.score!==null&&v.score<1).map(v=>({id:v.id,title:v.title,displayValue:v.displayValue,details:v.details}))};summaries.push(summary);console.log(JSON.stringify({...summary,failed:summary.failed.map(v=>({id:v.id,title:v.title,displayValue:v.displayValue}))}));
}await writeFile(`${dir}/summary.json`,JSON.stringify(summaries,null,2)+'\n');}finally{await chrome.kill()}
