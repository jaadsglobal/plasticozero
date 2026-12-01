import {brandTitle} from '../config/branding';
import content from './content.json';import type {Locale,PageKey} from './routes';
export function text(section:keyof typeof content,index:number,lang:Locale){return content[section][index][lang==='es'?0:1]}
export function plain(value:string){return value.replace(/\*\*H[12]:\*\*\s*/g,'').replace(/\*\*/g,'').replace(/`/g,'').replace(/^(?:Etiqueta|Kicker):\s*/,'')}
export function rich(value:string){return value.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]!)).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'$1')}
const titles={
 connect:["Corsair Connect: comunidad e iniciativas | PlasticoZero","Corsair Connect: Community and Initiatives | PlasticoZero"],
 capital:['Corsair Capital: información y contexto | PlasticoZero','Corsair Capital: Information and Context | PlasticoZero'],
 corsair:['Corsair Group: empresa, instalaciones y acuerdo con Shell | PlasticoZero','Corsair Group: Company, Facilities and Shell Agreement | PlasticoZero'],
 community:['Colaboraciones y créditos CSR | PlasticoZero','Collaborations and CSR Credits | PlasticoZero'],
 documentation:['Documentación y transparencia de los créditos CSR | PlasticoZero','CSR Credit Documentation and Transparency | PlasticoZero'],
 home:['PlasticoZero | Créditos de plástico CSR con acompañamiento personal','PlasticoZero | CSR Plastic Credits with Personal Guidance'],
 credits:['Créditos de plástico CSR: qué son y cómo funcionan | PlasticoZero','CSR Plastic Credits: What They Are and How They Work | PlasticoZero'],
 businesses:['Créditos de plástico para empresas | PlasticoZero','Plastic Credits for Businesses | PlasticoZero'],
 individuals:['Créditos de carbono y de plástico: guía para particulares | PlasticoZero','Carbon and Plastic Credits: A Guide for Individuals | PlasticoZero'],
 faq:['Preguntas frecuentes sobre créditos de plástico | PlasticoZero','Plastic Credit FAQs | PlasticoZero'],
 news:['Noticias y análisis | PlasticoZero','News and Insights | PlasticoZero'],
 article:['Corsair y Shell: acuerdo de suministro de aceite de pirólisis','Corsair and Shell: pyrolysis oil supply agreement'],
 contact:['Hablemos de tu proyecto | PlasticoZero','Let’s talk about your project | PlasticoZero'],thanks:['Gracias por tu mensaje | PlasticoZero','Thank You for Your Message | PlasticoZero'],
 legal:['Aviso legal | PlasticoZero','Legal Notice | PlasticoZero'],privacy:['Privacidad | PlasticoZero','Privacy | PlasticoZero'],cookies:['Política de cookies | PlasticoZero','Cookie Policy | PlasticoZero'],notFound:['Página no encontrada | PlasticoZero','Page Not Found | PlasticoZero']
};
const descriptions={
 cookies:['Consulta cómo se gestionan las cookies y tus preferencias de analítica, publicidad y contenido externo en PlasticoZero.','Learn how PlasticoZero manages cookies and your preferences for analytics, advertising and external content.'],
 connect:["Conoce la comunidad Corsair Connect, su papel dentro de Corsair Group y sus iniciativas. Núria te acompaña a informarte sobre CSR y colaboración.","Explore the Corsair Connect community, its role within Corsair Group and its initiatives. Núria helps you learn about CSR and collaboration."],
 capital:['Conoce Corsair Capital, su relación con la expansión industrial de Corsair y sus diferencias con el servicio CSR. Información general y fuentes oficiales con Núria Gelabert.','Learn about Corsair Capital, its link to Corsair’s industrial expansion and how it differs from the CSR service. General information and official sources with Núria Gelabert.'],
 corsair:['Conoce qué hace Corsair Group, sus instalaciones en Bangkok y Kaipola, el acuerdo de suministro con Shell y su relación con los créditos de plástico CSR.','Learn what Corsair Group does, its Bangkok and Kaipola facilities, the Shell supply agreement and how its work relates to CSR plastic credits.'],
 home:['Descubre cómo funcionan los créditos de plástico CSR de Corsair: reciclaje industrial, trazabilidad y documentación para particulares y empresas.','Learn how Corsair’s CSR Plastic Credits work: industrial recycling, traceability and documentation for individuals and businesses.'],
 credits:['Qué es un crédito de plástico CSR, cómo funciona el reciclaje por pirólisis de Corsair y qué documentación respalda cada crédito.','What a CSR Plastic Credit is, how Corsair’s pyrolysis recycling works and which documentation backs each credit.'],
 businesses:['Define una actuación sobre el plástico con Núria Gelabert: cantidad, condiciones y documentación para comunicar tu aportación con claridad.','Define action on plastic with Núria Gelabert: quantity, terms and documentation to communicate your contribution clearly.'],
 individuals:['Del carbono al plástico: qué es un crédito CSR, cómo funciona el servicio de Corsair, qué certificado obtienes y qué debes saber antes de decidir.','From carbon to plastic: what a CSR credit is, how Corsair’s service works, which certificate you get and what to know before deciding.']
};
export function metadata(page:PageKey|'notFound',lang:Locale){const index=lang==='es'?0:1;const key=page.startsWith('article_')?'article':page as keyof typeof titles;return {title:brandTitle(titles[key][index],lang,page==='home'),description:key in descriptions?descriptions[key as keyof typeof descriptions][index]:titles[key][index]}}
export const labels={es:{home:'Inicio',connect:'Corsair Connect',capital:'Corsair Capital',corsair:'Corsair',community:'Colaboraciones',documentation:'Documentación',credits:'El proceso',businesses:'Empresas',individuals:'Particulares',faq:'Preguntas frecuentes',news:'Noticias',contact:'Contacto',legal:'Aviso legal',privacy:'Privacidad',cookies:'Cookies',pause:'Pausar movimiento',resume:'Reanudar movimiento',book:'Solicitar información ↗',menu:'Abrir menú',close:'Cerrar menú',sections:'En esta página',sources:'Fuentes',up:'Volver arriba ↑'},en:{home:'Home',connect:'Corsair Connect',capital:'Corsair Capital',corsair:'Corsair',community:'Collaborations',documentation:'Documentation',credits:'The process',businesses:'Businesses',individuals:'Individuals',faq:'FAQs',news:'News',contact:'Contact',legal:'Legal notice',privacy:'Privacy',cookies:'Cookies',pause:'Pause motion',resume:'Resume motion',book:'Request information ↗',menu:'Open menu',close:'Close menu',sections:'On this page',sources:'Sources',up:'Back to top ↑'}};
