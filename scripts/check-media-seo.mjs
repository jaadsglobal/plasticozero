import assert from 'node:assert/strict';
import {readFile,access,mkdir,writeFile} from 'node:fs/promises';
import {routes} from '../src/editorial/routes.ts';
import {processVideo} from '../src/config/process-video.ts';

const attrs=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([,key,value])=>[key,value]));
const report={pages:0,imageOccurrences:0,uniqueImages:[],videoPages:[],publicationDatePending:false};
const images=new Set();
const sitemap=await readFile('dist/sitemap.xml','utf8');
for(const [key,pair] of Object.entries(routes))for(const lang of ['es','en']){
 const path=pair[lang];const html=await readFile(path==='/'?'dist/index.html':'dist'+path+'.html','utf8');report.pages++;
 for(const [tag] of html.matchAll(/<img\b[^>]*>/g)){
  const a=attrs(tag);assert.ok('alt' in a,`${path}: image missing alt (${a.src})`);
  assert.ok(a.src?.startsWith('/'),`${path}: crawlable image URL`);
  assert.ok(Number(a.width)>0&&Number(a.height)>0,`${path}: image dimensions (${a.src})`);
  await access('dist'+a.src);images.add(a.src);report.imageOccurrences++;
  if(a.alt.trim()&&key!=='thanks')assert.ok(sitemap.includes(a.src),`${path}: informative image in sitemap`);
 }
 const videos=[...html.matchAll(/<video\b[^>]*>/g)];
 if(!videos.length)continue;
 assert.equal(key,'credits','video appears only on the intended process page');
 assert.equal(videos.length,1,`${path}: one video`);
 const a=attrs(videos[0][0]);const expected=processVideo[lang];
 assert.equal(a.src,expected.src);assert.equal(a.poster,expected.poster);assert.equal(a.preload,'metadata');
 assert.ok(a.title&&a['aria-label']);assert.equal(a.width,'1920');assert.equal(a.height,'1080');
 await access('dist'+a.src);await access('dist'+a.poster);
 const schemas=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap(([,json])=>{const value=JSON.parse(json);return value['@graph']||[value]});
 const video=schemas.find(item=>item['@type']==='VideoObject');assert.ok(video,`${path}: static VideoObject`);
 assert.equal(video.inLanguage,lang);assert.equal(video.name,expected.title);assert.ok(video.description);
 assert.ok(video.contentUrl.endsWith(a.src));assert.ok(video.thumbnailUrl[0].endsWith(a.poster));assert.equal(video.duration,'PT1M8S');
 if(!video.uploadDate)report.publicationDatePending=true;
 report.videoPages.push(path);
}
report.uniqueImages=[...images].sort();assert.equal(report.videoPages.length,2);
await mkdir('reports/media-seo',{recursive:true});await writeFile('reports/media-seo/verification.json',JSON.stringify(report,null,2)+'\n');
console.log(`MEDIA SEO PASS: ${report.pages} pages, ${report.imageOccurrences} image occurrences, ${images.size} unique images, 2 bilingual video pages with static VideoObject and accessible media assets.`);
if(report.publicationDatePending)console.log('Video uploadDate: set PUBLIC_VIDEO_UPLOAD_DATE to the real first publication date when publishing; no date has been invented.');
