import {createReadStream} from 'node:fs';import {createServer} from 'node:http';import {readFile,stat} from 'node:fs/promises';import {resolve,sep,extname} from 'node:path';import {routes} from '../src/editorial/routes.ts';import {legacyRedirects} from '../src/config/redirects.mjs';
const root=resolve('dist'),port=Number(process.env.PORT||3137);const known=new Set(Object.values(routes).flatMap(pair=>Object.values(pair)));
const types={'.ttf':'font/ttf','.mp4':'video/mp4','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.webp':'image/webp','.png':'image/png','.gif':'image/gif','.jpg':'image/jpeg','.woff2':'font/woff2','.woff':'font/woff'};
const security={'Content-Security-Policy':"object-src 'none'; base-uri 'self'; form-action 'self'",'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Permissions-Policy':'camera=(), microphone=(), geolocation=()'};
const redirect=(res,target,query='')=>{const [path,hash]=target.split('#');res.writeHead(301,{...security,Location:path+query+(hash?'#'+hash:''),'Cache-Control':'no-cache'}).end()};
createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');let path=decodeURIComponent(url.pathname);if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,security).end();return}
 const clean=path.replace(/\.html$/,'').replace(/\/$/,'')||'/';if(legacyRedirects[clean]){redirect(res,legacyRedirects[clean],url.search);return}if(clean!==path&&(known.has(clean)||path.endsWith('/'))){redirect(res,clean,url.search);return}
 const base=resolve(root,'.'+path);if(base!==root&&!base.startsWith(root+sep)){res.writeHead(403,security).end();return}const candidates=known.has(path)?(path==='/'?[resolve(root,'index.html')]:[base+'.html']):[base];let file;for(const candidate of candidates){try{if((await stat(candidate)).isFile()){file=candidate;break}}catch{}}
 if(!file){res.writeHead(404,{...security,'Content-Type':types['.html']}).end(await readFile(resolve(root,path.startsWith('/en/')?'errors/404-en.html':'404.html')));return}if(extname(file)==='.mp4'){
 const {size}=await stat(file);const headers={...security,'Content-Type':'video/mp4','Accept-Ranges':'bytes','Cache-Control':'no-cache'};
 const range=req.headers.range;
 if(range){const match=/^bytes=(\d*)-(\d*)$/.exec(range);let start=0,end=size-1;
  if(!match||(!match[1]&&!match[2])){res.writeHead(416,{...headers,'Content-Range':`bytes */${size}`}).end();return}
  if(!match[1]){start=Math.max(0,size-Number(match[2]))}else{start=Number(match[1]);if(match[2])end=Math.min(Number(match[2]),size-1)}
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=size){res.writeHead(416,{...headers,'Content-Range':`bytes */${size}`}).end();return}
  res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1});if(req.method==='HEAD'){res.end();return}createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);return;
 }
 res.writeHead(200,{...headers,'Content-Length':size});if(req.method==='HEAD'){res.end();return}createReadStream(file).on('error',()=>res.destroy()).pipe(res);return;
 }
 res.writeHead(200,{...security,'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':(path.startsWith('/_astro/')||path.startsWith('/images/optimized/'))?'public, max-age=31536000, immutable':'no-cache'}).end(req.method==='HEAD'?undefined:await readFile(file));
 }catch{if(res.headersSent){res.destroy();return}res.writeHead(404,security).end('Not found')}}).listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}`));
