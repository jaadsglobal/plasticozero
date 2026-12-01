import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {routes} from '../src/editorial/routes.ts';
const urls=new Set();
for(const pair of Object.values(routes))for(const path of Object.values(pair)){
 const html=await readFile(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');
 for(const [,href]of html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"\s]+)"/g))urls.add(href.replaceAll('&amp;','&'));
}
const queue=[...urls];const results=[];
async function inspect(url){
 const request=async method=>{const response=await fetch(url,{method,redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'PlasticoZero-link-audit/1.0',...(method==='GET'?{Range:'bytes=0-2047'}:{})}});const info={status:response.status,finalUrl:response.url};await response.body?.cancel();return info};
 try{let result=await request('HEAD');if([400,404,405,410,501].includes(result.status))result=await request('GET');const status=result.status;return {url,...result,result:status>=200&&status<400?'accessible':[404,410].includes(status)?'not-found':[401,403,429,999].includes(status)?'manual-check-access-restricted':'manual-check-unavailable'}}catch(error){return {url,result:'manual-check-network',error:error.name+': '+error.message}}
}
await Promise.all(Array.from({length:5},async()=>{while(queue.length){const url=queue.shift();const result=await inspect(url);results.push(result);console.log(result.result,result.status||'',url)}}));
await mkdir('/Users/juanguillermomarquezperez/LANDING PREMIUM NÚRIA GELABERT/reports/ux-cro-phase4',{recursive:true});await writeFile('/Users/juanguillermomarquezperez/LANDING PREMIUM NÚRIA GELABERT/reports/ux-cro-phase4/external-links.json',JSON.stringify(results.sort((a,b)=>a.url.localeCompare(b.url)),null,2)+'\n');
console.log(JSON.stringify({total:results.length,accessible:results.filter(r=>r.result==='accessible').length,notFound:results.filter(r=>r.result==='not-found').length,manualCheck:results.filter(r=>r.result.startsWith('manual')).length}));
