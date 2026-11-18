import {getCopy} from './index';
import type {Locale,PageKey} from './routes';
import journey from './journey-content.json';
import es from './journey-es.json';
import en from './journey-en.json';
export type SectionLink={id:string;label:string};
export function getSections(page:PageKey|'notFound',lang:Locale):SectionLink[]{
 const c=getCopy(lang);const dictionary:Record<string,string>=lang==='es'?es:en;
 const intro={id:'presentacion',label:lang==='es'?'Presentación':'Overview'};
 const final={id:'siguiente-paso',label:c.cta.title};
 switch(page){
  case 'home':return [
   {id:'inicio',label:c.ui.home},{id:'proyecto',label:'Corsair Group'},
   {id:'nuria',label:lang==='es'?'Sobre Núria':'About Núria'},{id:'csr26',label:'CSR26'},
   {id:'como-funciona',label:c.ui.nav[0]},{id:'organizaciones',label:lang==='es'?'Para empresas':'For businesses'},
   {id:'transparencia',label:c.home.clarity.title},{id:'carbono',label:lang==='es'?'Gráfica del carbono':'Carbon chart'},
   {id:'preguntas',label:c.ui.faqPreview},{id:'contacto',label:lang==='es'?'Contacto':'Contact'},
  ];
  case 'journey':return [{id:'inicio',label:c.ui.home},...(['3','4','5','6','10','15'] as const).map((key,index)=>({id:['proyecto','carbono','csr26','como-funciona','transparencia','preguntas'][index],label:dictionary[journey[key][0]]})),{id:'contacto',label:dictionary[journey['16'][0]]}];
  case 'how':return [intro,{id:'pasos-detalle',label:c.how.stepsTitle},{id:'proceso-plastico',label:c.how.plasticTitle},final];
  case 'documentation':return [intro,{id:'comunicacion',label:c.documentation.communicationTitle},final];
  case 'faq':return [intro,{id:'respuestas',label:c.ui.faqPreview},final];
  case 'about':return [intro,{id:'trayectoria',label:lang==='es'?'Sobre Núria':'About Núria'},{id:'como-trabajo',label:c.about.workTitle},final];
  case 'contact':return [intro,{id:'formulario',label:lang==='es'?'Formulario de contacto':'Contact form'}];
  case 'thanks':return [intro,{id:'calendario',label:lang==='es'?'Calendario de reservas':'Booking calendar'}];
  case 'legal':case 'privacy':case 'cookies':return [intro,{id:'informacion-legal',label:c[page].h1},final];
  default:return [{id:'contenido',label:c.ui.home}];
 }
}
