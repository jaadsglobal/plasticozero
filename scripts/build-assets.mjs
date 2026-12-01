import sharp from 'sharp';import {mkdir,writeFile,readFile} from 'node:fs/promises';
const brandNavy=(await readFile('src/editorial/tokens.css','utf8')).match(/--navy:([^;]+)/)?.[1]||'#203e58';
await mkdir('public/og',{recursive:true});
for(const lang of ['es','en']){const lines=lang==='es'?['Créditos de plástico CSR','para personas y empresas']:['CSR Plastic Credits','for people and businesses'];const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="627"><rect width="1200" height="627" fill="#FFFFFF"/><rect width="1200" height="16" fill="${brandNavy}"/><text x="65" y="105" fill="${brandNavy}" font-family="Arial" font-size="26">PlasticoZero</text><text x="65" y="205" fill="#076F8B" font-family="Arial" font-size="18">${lang==='es'?'PERSONAS · EMPRESAS · IMPACTO':'PEOPLE · BUSINESSES · IMPACT'}</text>${lines.map((line,i)=>`<text x="65" y="${300+i*68}" fill="${brandNavy}" font-family="Georgia" font-size="49">${line}</text>`).join('')}<text x="65" y="520" fill="#56636C" font-family="Arial" font-size="20">${lang==='es'?'Comprender. Participar. Documentar.':'Understand. Take part. Document.'}</text><g fill="none" stroke="#168DB0" stroke-width="2"><circle cx="975" cy="320" r="160"/><ellipse cx="975" cy="320" rx="80" ry="160"/><ellipse cx="975" cy="320" rx="160" ry="65"/></g><circle cx="940" cy="205" r="8" fill="#49A87B"/><circle cx="1090" cy="360" r="8" fill="#49A87B"/></svg>`;await sharp(Buffer.from(svg)).jpeg({quality:90}).toFile(`public/og/og-${lang}.jpg`)}
await import('./build-favicons.mjs');
await import('./build-responsive-images.mjs');

// Bilingual carbon assets share the same data and renderer as the interactive chart.
const {renderCarbonSvg}=await import('../src/utils/carbon-chart.mjs');
await mkdir('public/charts',{recursive:true});
for(const lang of ['es','en']){const dictionary=JSON.parse(await (await import('node:fs/promises')).readFile(`src/i18n/journey-${lang}.json`,'utf8'));const svg=renderCarbonSvg(lang,key=>dictionary[key]||key);await writeFile(`public/charts/carbon-history-${lang}.svg`,svg);await sharp(Buffer.from(svg)).png().toFile(`public/charts/carbon-history-${lang}.png`);}
