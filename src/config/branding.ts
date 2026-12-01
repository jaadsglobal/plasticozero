export const BRAND_NAME='PlasticoZero';
export const BRAND_YEAR=2026;

export function brandTitle(title:string,lang:'es'|'en',home=false){
 if(home)return lang==='es'
  ?'PlasticoZero | Créditos de plástico CSR con acompañamiento personal'
  :'PlasticoZero | CSR Plastic Credits with Personal Guidance';
 return `${title.split(' | ')[0]} | ${BRAND_NAME}`;
}

export function brandSchema({origin,homePath,lang,logo,linkedin}:{origin:string;homePath:string;lang:'es'|'en';logo:string;linkedin?:string}):Record<string,unknown>[] {
 const organization=origin+'/#organization';const person=origin+'/#nuria';const website=origin+homePath+'#website';
 return [
  {'@type':'Organization','@id':organization,name:BRAND_NAME,url:origin,logo:origin+logo,contactPoint:{'@type':'ContactPoint',name:'Núria Gelabert',contactType:'customer support',availableLanguage:['es','en'],url:origin+homePath+'#contacto'}},
  {'@type':'Person','@id':person,name:'Núria Gelabert',url:origin+homePath+'#nuria',description:lang==='es'?'Persona de contacto de PlasticoZero':'Contact person for PlasticoZero',...(linkedin?{sameAs:[linkedin]}:{})},
  {'@type':'WebSite','@id':website,name:BRAND_NAME,url:origin+homePath,inLanguage:lang,publisher:{'@id':organization},about:{'@id':organization}}
 ];
}
