import sharp from 'sharp';
import {readdir,readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {extname,relative,join} from 'node:path';
const root='public/images';const out=join(root,'optimized');await mkdir(out,{recursive:true});
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});const files=[];for(const entry of entries){if(entry.name==='optimized'||entry.name==='responsive'||entry.name.startsWith('favicon'))continue;const path=join(dir,entry.name);if(entry.isDirectory())files.push(...await walk(path));else if(/\.(png|jpe?g|webp)$/i.test(entry.name))files.push(path)}return files}
const manifest={};let generated=0;
for(const file of await walk(root)){
 const buffer=await readFile(file);const meta=await sharp(buffer).metadata();if(!meta.width||!meta.height||(meta.pages||1)>1)continue;
 const logo=file.includes('/brand/');const max=Math.min(meta.width,logo?960:1600);
 const widths=[...new Set((logo?[112,224,480,640,960]:[320,640,960,1280,1600]).filter(width=>width<=max).concat(max))].sort((a,b)=>a-b);
 const slug=relative(root,file).replaceAll('\\','/').slice(0,-extname(file).length).replaceAll('/','--');
 const hash=createHash('sha256').update(buffer).update('responsive-webp-v1').digest('hex').slice(0,10);const variants=[];
 for(const width of widths){const name=`${slug}-${width}-${hash}.webp`;const path=join(out,name);let exists=true;try{await access(path)}catch{exists=false}
  if(!exists){await sharp(buffer).resize({width,withoutEnlargement:true}).webp(logo?{lossless:true}:{quality:84,alphaQuality:100}).toFile(path);generated++}
  variants.push({src:'/images/optimized/'+name,width});
 }
 manifest['/images/'+relative(root,file).replaceAll('\\','/')]={width:meta.width,height:meta.height,variants};
}
const json=JSON.stringify(manifest,null,2)+'\n';let prior='';try{prior=await readFile('src/config/image-assets.json','utf8')}catch{}if(prior!==json)await writeFile('src/config/image-assets.json',json);
console.log(`Responsive images: ${Object.keys(manifest).length} originals preserved; ${generated} WebP variants generated.`);
