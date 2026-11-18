const env=import.meta.env;
const https=(value:string|undefined)=>{try {const url=new URL(value||'');return url.protocol==='https:'?url.href:'';}catch{return '';}};
// Add owned/authorised files under public/images/own and describe them in both languages.
export type PhotoKey='homeProcess'|'processOverview'|'businessPackaging'|'businessSupplier'|'businessReporting'|'community';
export const photos:Record<PhotoKey,{src:string;alt:{es:string;en:string}}>={
 homeProcess:{src:'',alt:{es:'',en:''}},
 processOverview:{src:'',alt:{es:'',en:''}},
 businessPackaging:{src:'',alt:{es:'',en:''}},
 businessSupplier:{src:'',alt:{es:'',en:''}},
 businessReporting:{src:'',alt:{es:'',en:''}},
 community:{src:'',alt:{es:'',en:''}},
};
// Original assets supplied by Núria. Keep empty until the exact files are available.
export const programmeImages={
 reactor:{src:'',alt:{es:'Reactor horizontal de pirólisis y sus componentes',en:'Horizontal pyrolysis reactor and its components'}},
 csrBadge:{src:'/images/brand/csr26-transparent.png',alt:{es:'Distintivo de créditos de plástico CSR26',en:'CSR26 plastic credit badge'}},
 certificate:{src:'/images/certificates/csr26/certificado-csr26.png',alt:{es:'Modelo de certificado CSR26 de retirada de residuos plásticos',en:'CSR26 plastic waste retirement certificate sample'}},
};
export const csrBadgeSeries=[
 {key:'csr',label:'CSR',src:'/images/brand/csr/badge-small.webp'},
 {key:'csr21',label:'CSR21',src:'/images/brand/csr21/badge-small.webp'},
 {key:'csr22',label:'CSR22',src:'/images/brand/csr22/badge-small.webp'},
 {key:'csr23',label:'CSR23',src:'/images/brand/csr23/badge-small.webp'},
 {key:'csr24',label:'CSR24',src:'/images/brand/csr24/badge-small.webp'},
 {key:'csr25',label:'CSR25',src:'/images/brand/csr25/badge-small.webp'},
] as const;
// Awaiting the supplied artifact's official embed code or a playable media file.
export const programmeMedia={processVideo:'',processPoster:''};
export type CompanyMediaKey='intro'|'bangkok'|'kaipola'|'shell';
// Replace illustrations with owned photos or authorised videos. Set the source and both alt texts.
export const companyMedia:Record<CompanyMediaKey,{src:string;kind:'image'|'video';poster:string;alt:{es:string;en:string}}>={
 intro:{src:'/images/company/fabrica-corsair.gif',kind:'image',poster:'',alt:{es:'Vista aérea de un complejo industrial, imagen facilitada para la presentación de Corsair',en:'Aerial view of an industrial complex, image supplied for the Corsair introduction'}},
 bangkok:{src:'',kind:'image',poster:'',alt:{es:'',en:''}},
 kaipola:{src:'',kind:'image',poster:'',alt:{es:'',en:''}},
 shell:{src:'',kind:'image',poster:'',alt:{es:'',en:''}},
};
export const site={
 documents:[] as {title:{es:string;en:string};href:string}[],
 origin:(https(env.PUBLIC_SITE_URL || env.NEXT_PUBLIC_SITE_URL)||'https://nuria-gelabert-oceano.jaads-global-0510.chatgpt.site/').replace(/\/$/,'').replace('://www.', '://'),
 email:env.PUBLIC_CONTACT_EMAIL||env.NEXT_PUBLIC_CONTACT_EMAIL||'',
 phone:env.PUBLIC_PHONE||'',
 linkedin:https(env.PUBLIC_LINKEDIN_URL||env.NEXT_PUBLIC_LINKEDIN_URL)||'https://www.linkedin.com/in/nuria-gelabert/',
 relationship:{es:env.PUBLIC_RELATIONSHIP_ES||'',en:env.PUBLIC_RELATIONSHIP_EN||''},
 endpoint:https(env.PUBLIC_FORM_ENDPOINT||env.FORM_ENDPOINT||env.NEXT_PUBLIC_N8N_WEBHOOK_URL),
 calendar:https(env.PUBLIC_CALENDAR_EMBED_URL),
 gtm:/^GTM-[A-Z0-9]+$/.test(env.PUBLIC_GTM_ID||env.GTM_ID||'')?(env.PUBLIC_GTM_ID||env.GTM_ID):'',
 legalText:{es:env.LEGAL_TEXT_ES||'',en:env.LEGAL_TEXT_EN||''},
 privacyText:{es:env.PRIVACY_TEXT_ES||'',en:env.PRIVACY_TEXT_EN||''},
 cookiesText:{es:env.COOKIES_TEXT_ES||'',en:env.COOKIES_TEXT_EN||''},
};

export const RELATION=site.relationship;
export const FORM_ENDPOINT=site.endpoint;
export const GTM_ID=site.gtm;
