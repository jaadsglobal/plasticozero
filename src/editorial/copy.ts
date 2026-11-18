import content from './content.json';import type {Locale,PageKey} from './routes';
export function text(section:keyof typeof content,index:number,lang:Locale){return content[section][index][lang==='es'?0:1]}
export function plain(value:string){return value.replace(/\*\*H[12]:\*\*\s*/g,'').replace(/\*\*/g,'').replace(/`/g,'').replace(/^(?:Etiqueta|Kicker):\s*/,'')}
export function rich(value:string){return value.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]!)).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'$1')}
const titles={
 corsair:['Corsair Group: empresa, instalaciones y acuerdo con Shell | Núria Gelabert','Corsair Group: Company, Facilities and Shell Agreement | Núria Gelabert'],
 community:['Colaboraciones y proyectos | Núria Gelabert','Collaborations and Projects | Núria Gelabert'],
 documentation:['Documentación y transparencia de los créditos CSR | Núria Gelabert','CSR Credit Documentation and Transparency | Núria Gelabert'],
 home:['Créditos de plástico CSR para personas y empresas | Núria Gelabert','CSR Plastic Credits for People and Businesses | Núria Gelabert'],
 credits:['Créditos de plástico CSR: qué son y cómo funcionan | Núria Gelabert','CSR Plastic Credits: What They Are and How They Work | Núria Gelabert'],
 businesses:['Créditos de plástico para empresas | Núria Gelabert','Plastic Credits for Businesses | Núria Gelabert'],
 individuals:['Créditos de carbono y de plástico: guía para particulares | Núria Gelabert','Carbon and Plastic Credits: A Guide for Individuals | Núria Gelabert'],
 faq:['Preguntas frecuentes sobre créditos de plástico | Núria Gelabert','Plastic Credit FAQs | Núria Gelabert'],
 news:['Noticias y análisis | Núria Gelabert','News and Insights | Núria Gelabert'],
 article:['Corsair y Shell: acuerdo de suministro de aceite de pirólisis','Corsair and Shell: pyrolysis oil supply agreement'],
 contact:['Hablemos de tu proyecto | Núria Gelabert','Let’s talk about your project | Núria Gelabert'],thanks:['Gracias por tu mensaje | Núria Gelabert','Thank You for Your Message | Núria Gelabert'],
 legal:['Aviso legal | Núria Gelabert','Legal Notice | Núria Gelabert'],privacy:['Privacidad | Núria Gelabert','Privacy | Núria Gelabert'],cookies:['Cookies | Núria Gelabert','Cookies | Núria Gelabert'],notFound:['Página no encontrada | Núria Gelabert','Page Not Found | Núria Gelabert']
};
const descriptions={
 corsair:['Conoce qué hace Corsair Group, sus instalaciones en Bangkok y Kaipola, el acuerdo de suministro con Shell y su relación con los créditos de plástico CSR.','Learn what Corsair Group does, its Bangkok and Kaipola facilities, the Shell supply agreement and how its work relates to CSR plastic credits.'],
 home:['Descubre cómo funcionan los créditos de plástico CSR de Corsair: reciclaje industrial, trazabilidad y documentación para particulares y empresas.','Learn how Corsair’s CSR Plastic Credits work: industrial recycling, traceability and documentation for individuals and businesses.'],
 credits:['Qué es un crédito de plástico CSR, cómo funciona el reciclaje por pirólisis de Corsair y qué documentación respalda cada crédito.','What a CSR Plastic Credit is, how Corsair’s pyrolysis recycling works and which documentation backs each credit.'],
 businesses:['Define una actuación sobre el plástico con Núria Gelabert: cantidad, condiciones y documentación para comunicar tu aportación con claridad.','Define action on plastic with Núria Gelabert: quantity, terms and documentation to communicate your contribution clearly.'],
 individuals:['Del carbono al plástico: qué es un crédito CSR, cómo funciona el servicio de Corsair, qué certificado obtienes y qué debes saber antes de decidir.','From carbon to plastic: what a CSR credit is, how Corsair’s service works, which certificate you get and what to know before deciding.']
};
export function metadata(page:PageKey|'notFound',lang:Locale){const index=lang==='es'?0:1;const key=page.startsWith('article_')?'article':page as keyof typeof titles;return {title:titles[key][index],description:key in descriptions?descriptions[key as keyof typeof descriptions][index]:titles[key][index]}}
export const labels={es:{home:'Inicio',corsair:'Corsair',community:'Colaboraciones',documentation:'Documentación',credits:'El proceso',businesses:'Empresas',individuals:'Particulares',faq:'Preguntas frecuentes',news:'Noticias',contact:'Contacto',legal:'Aviso legal',privacy:'Privacidad',cookies:'Cookies',pause:'Pausar movimiento',resume:'Reanudar movimiento',book:'Reservar llamada ↗',menu:'Abrir menú',close:'Cerrar menú',sections:'En esta página',sources:'Fuentes',up:'Volver arriba ↑'},en:{home:'Home',corsair:'Corsair',community:'Collaborations',documentation:'Documentation',credits:'The process',businesses:'Businesses',individuals:'Individuals',faq:'FAQs',news:'News',contact:'Contact',legal:'Legal notice',privacy:'Privacy',cookies:'Cookies',pause:'Pause motion',resume:'Resume motion',book:'Book a call ↗',menu:'Open menu',close:'Close menu',sections:'On this page',sources:'Sources',up:'Back to top ↑'}};
