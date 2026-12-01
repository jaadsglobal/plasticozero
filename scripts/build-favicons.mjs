import sharp from 'sharp';
import {copyFile} from 'node:fs/promises';

const folder='public/images/brand/plasticozero/favicon-check';
const source=folder+'/favicon.svg';
for(const size of [16,32,48,192,512]){
 await sharp(source).resize(size,size,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toFile(`${folder}/favicon-${size}.png`);
}
// iOS home-screen icons use an opaque canvas.
await sharp(source).resize(180,180,{fit:'contain',background:'#ffffff'}).flatten({background:'#ffffff'}).png().toFile(folder+'/apple-touch-icon.png');
// Keep the previous favicon URL compatible with bookmarks and cached pages.
await copyFile(source,'public/icon.svg');
await copyFile(folder+'/favicon.ico','public/favicon.ico');
