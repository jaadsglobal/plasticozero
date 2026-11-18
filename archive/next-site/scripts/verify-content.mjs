import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import copy from '../data/landing-content.json' with {type:'json'};
import es from '../locales/es.json' with {type:'json'};
import en from '../locales/en.json' with {type:'json'};
const original=(await readFile('source-assets/content/definitive-es.txt','utf8')).split('⸻').map(group=>group.trim().split('\n\n'));
const adaptations={
 '4:21':'Fuente: informe ETC-CM 2025/06, sección 1.2.',
 '16:3':'Núria Gelabert te ayuda a conocer el servicio, comprender la documentación y descubrir cuáles serían los siguientes pasos.',
 '16:4':'Habla con Núria sobre tu proyecto ↗',
};
let count=0;
for(let group=1;group<=17;group++) {
 assert.equal(copy[group].length,original[group].length,`Paragraph count in group ${group}`);
 copy[group].forEach((paragraph,index)=>{
  assert.equal(paragraph, adaptations[`${group}:${index}`] || original[group][index],`Exact source match ${group}:${index}`);
  assert.equal(es[paragraph],paragraph,`Exact ES dictionary ${group}:${index}`);
  assert.ok(en[paragraph]?.trim(),`Complete EN dictionary ${group}:${index}`);
  assert.ok(!/Tentoni|16180072|Shelton Street/.test(paragraph));
  count++;
 });
}
console.log(`PASS: ${count} source entries preserved in ES, complete EN coverage, three authorised identity/contact adaptations, no Tentoni identity.`);
