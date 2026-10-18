import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';

await mkdir('public/images/responsive', {recursive:true});
for (const name of ['waves', 'ocean', 'plastic', 'nuria-cutout']) {
  const input = `public/images/${name}.webp`;
  const {width} = await sharp(input).metadata();
  const sizes = width === 1000 ? [480,768,1000] : [480,768,1024,1600];
  for (const size of sizes) {
    const output = `public/images/responsive/${name}-${size}.webp`;
    if (size === width) await copyFile(input,output);
    else await sharp(input).resize({width:size,withoutEnlargement:true}).webp({quality:82,effort:6}).toFile(output);
  }
}
console.log('Variantes WebP locales generadas sin modificar las imágenes originales.');
