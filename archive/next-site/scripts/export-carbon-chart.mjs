import colors from '../data/brand-colors.json' with { type: 'json' };
import sharp from 'sharp';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { renderCarbonSvg } from '../lib/carbon-chart.mjs';
await mkdir('public/charts', {recursive:true});
await mkdir('public/social', {recursive:true});
for(const locale of ['es','en']) {
 const dictionary=JSON.parse(await readFile(`locales/${locale}.json`,'utf8'));
 const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${colors.navy}"/><g font-family="Arial,sans-serif" fill="${colors.white}"><text x="75" y="95" font-size="30">NÚRIA GELABERT</text><text x="75" y="245" font-size="50" font-weight="700">${dictionary['Reciclaje industrial de plástico']}</text><text x="75" y="325" font-size="68" fill="${colors.green}" font-weight="700">CSR26</text><text x="75" y="395" font-size="30">${dictionary['Con certificado auditado.']}</text><text x="75" y="510" font-size="24" fill="${colors.white}">Senior Coordinator | Corsair Group</text></g><path d="M75 565H1125" stroke="${colors.blue}" stroke-width="3"/></svg>`;
 await sharp(Buffer.from(social)).png().toFile(`public/social/${locale}.png`);
 await writeFile(`public/charts/carbon-history-${locale}.svg`, renderCarbonSvg(locale, key=>{if(!dictionary[key])throw new Error(`Missing ${locale}: ${key}`);return dictionary[key];}));
}
console.log('Gráficas SVG ES/EN exportadas desde la misma serie.');
