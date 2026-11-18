import colors from '../data/brand-colors.json' with { type: 'json' };
import data from '../data/carbon-history.json' with { type: 'json' };
export { data as carbonHistory };
export const chartPoints = data.points;
export function formatEuro(value, locale) {
 return new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-IE', { style:'currency', currency:'EUR', minimumFractionDigits:2, maximumFractionDigits:2 }).format(value);
}
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
export function renderCarbonSvg(locale, t, { interactive = false } = {}) {
 const x = index => 198 + index/(chartPoints.length-1)*1044;
 const y = price => 685-price/100*420;
 const points = chartPoints.map((point,index)=>`${x(index)},${y(point.price)}`).join(' ');
 const change=(chartPoints.at(-1).price/chartPoints[0].price-1)*100;
 const changeLabel = new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-GB', {maximumFractionDigits:0,useGrouping:true}).format(change);
 const text = (key, px, py, size=24, extra='') => `<text x="${px}" y="${py}" font-size="${size}" ${extra}>${escape(t(key))}</text>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1752 930" lang="${locale}" role="${interactive ? 'group' : 'img'}" aria-labelledby="carbon-svg-title carbon-svg-description" style="font-family:Arial,sans-serif;background:${colors.white};color:${colors.navy}">
 <title id="carbon-svg-title">${escape(t('Evolución histórica del precio del carbono en Europa.'))}</title>
 <desc id="carbon-svg-description">${escape(t('Los datos de 2013 a 2024 se han contrastado con el informe ETC CM 2025/06, sección 1.2. El valor de 2026 (88,09 €) procede de la imagen facilitada y está pendiente de verificación con una fuente de mercado.'))}</desc>
 <rect width="1752" height="930" fill="${colors.white}"/>
 <defs><linearGradient id="carbon-fill" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${colors.blue}" stop-opacity="0.18"/><stop offset="100%" stop-color="${colors.blue}" stop-opacity="0.03"/></linearGradient></defs>
 <g fill="${colors.navy}"><path d="M56 50H128" stroke="${colors.blue}" stroke-width="3"/>${text('MERCADO EUROPEO DEL CARBONO (EU ETS)',147,60,28)}
 ${text('Evolución histórica del precio del carbono en Europa.',55,151,48,'font-weight="700"')}
 ${text('Promedios anuales de los derechos de emisión europeos (EUA), 2013–2024, y dato puntual de 2026*.',55,199,26,`fill="${colors.ink}"`)}
 <g font-size="26">${Array.from({length:11},(_,i)=>i*10).map(value=>`<line x1="143" y1="${y(value)}" x2="1303" y2="${y(value)}" stroke="${colors.line}" stroke-width="1.5"/><text x="123" y="${y(value)+8}" text-anchor="end">${value}</text>`).join('')}
 ${chartPoints.map((point,index)=>`<line x1="${x(index)}" y1="265" x2="${x(index)}" y2="685" stroke="${colors.line}"/><text x="${x(index)}" y="723" text-anchor="middle">${point.year}${point.kind==='snapshot'?'*':''}</text>`).join('')}
 ${text('€/tonelada de CO₂ equivalente',44,478,24,'text-anchor="middle" transform="rotate(-90 44 478)"')}${text('Año',703,765,24,'text-anchor="middle"')}</g>
 <polygon points="198,685 ${points} 1242,685" fill="url(#carbon-fill)"/>
 <polyline points="${points}" fill="none" stroke="${colors.blue}" stroke-width="4.5" stroke-linejoin="round"/>
 <path d="M143 265V685H1303" fill="none" stroke="${colors.navy}" stroke-width="2"/>
 ${chartPoints.map((point,index)=>{
  const label=formatEuro(point.price,locale);const last=index===chartPoints.length-1;const w=Math.max(105,label.length*15);
  return `<g><circle ${interactive ? `class="carbon-point" data-carbon-index="${index}" tabindex="0" role="button" aria-label="${point.year}${last ? '*' : ''} · ${escape(label)} · ${escape(t(last ? 'dato puntual' : 'precio medio anual'))}"` : ''} cx="${x(index)}" cy="${y(point.price)}" r="10" fill="${colors.blue}" stroke="${colors.white}" stroke-width="2"><title>${point.year}${last?'*':''} · ${escape(label)} · ${escape(t(last?'dato puntual':'precio medio anual'))}</title></circle><rect x="${x(index)-w/2}" y="${y(point.price)-51}" width="${w}" height="38" rx="8" fill="${last ? colors.blueText : colors.white}" stroke="${colors.line}" stroke-width="1.5"/><text x="${x(index)}" y="${y(point.price)-23}" font-size="26" font-weight="700" fill="${last ? colors.white : colors.navy}" text-anchor="middle">${escape(label)}</text></g>`;
 }).join('')}
 <rect x="1351" y="237" width="377" height="457" rx="15" fill="${colors.surface}" stroke="${colors.line}" stroke-width="1.5"/>
 <text x="1383" y="291" font-size="48" font-weight="700">2013</text><text x="1383" y="349" fill="${colors.blueText}" font-size="54" font-weight="700">${escape(formatEuro(chartPoints[0].price,locale))}</text>${text('precio medio anual',1383,383,26)}
 <path d="M1377 404H1705M1377 567H1705" stroke="${colors.line}" stroke-width="1.5"/>
 <text x="1383" y="456" font-size="48" font-weight="700">2026<tspan fill="${colors.blueText}">*</tspan></text><text x="1383" y="514" fill="${colors.blueText}" font-size="54" font-weight="700">${escape(formatEuro(chartPoints.at(-1).price,locale))}</text>${text('dato puntual',1383,547,26)}
 ${text('Variación 2013–2026*',1383,609,27,'font-weight="700"')}<rect x="1384" y="627" width="300" height="52" rx="9" fill="${colors.green}"/><text x="1404" y="664" font-size="34" font-weight="700" fill="${colors.navy}">↗ +${escape(changeLabel)}${locale==='es'?' ':''}%</text>
 <g fill="${colors.navy}">${text('Fuente: ETC CM Report 2025/06, sección 1.2.',55,816,22,'font-weight="700"')}${text('2013–2024: valores medios anuales. Años seleccionados.',55,849,20)}
 ${text('*2026: dato a 14 de septiembre facilitado en la imagen; no es una media anual.',55,882,19,`fill="${colors.ink}"`)}
 <text x="55" y="913" font-size="18">${escape(t('La evolución histórica del mercado europeo del carbono no representa ni garantiza una evolución equivalente del valor de los créditos de plástico CSR26.'))}</text></g></g></svg>`;
}
