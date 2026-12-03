const env=import.meta.env;
const https=(value:string|undefined)=>{try {const url=new URL(value||'');return url.protocol==='https:'?url.href:'';}catch{return '';}};
// Add owned/authorised files under public/images/own and describe them in both languages.
export type PhotoKey='homeProcess'|'processOverview'|'businessPackaging'|'businessSupplier'|'businessReporting'|'community';
export const photos:Record<PhotoKey,{src:string;alt:{es:string;en:string}}>={
 homeProcess:{src:'',alt:{es:'',en:''}},
 processOverview:{src:'',alt:{es:'',en:''}},
 businessPackaging:{src:'/images/businesses/linea-producto/linea-producto-envases-plastico.webp',alt:{es:'Ilustración de botellas de plástico en una línea de producto con un símbolo de reciclaje al fondo.',en:'Illustration of plastic bottles on a product line with a recycling symbol in the background.'}},
 businessSupplier:{src:'/images/businesses/esg/cuestionario-esg-evidencias-sostenibilidad.webp',alt:{es:'Ilustración de la revisión de un cuestionario ESG sobre aspectos ambientales, sociales y de gobernanza.',en:'Illustration of an ESG questionnaire review covering environmental, social and governance topics.'}},
 businessReporting:{src:'/images/businesses/informe/informe-sostenibilidad-evidencias-csr.webp',alt:{es:'Ilustración de un informe de sostenibilidad con evidencias, trazabilidad y documentación sobre una actuación vinculada a créditos CSR.',en:'Illustration of a sustainability report with evidence, traceability and documentation for an activity linked to CSR credits.'}},
 community:{src:'/images/community/colaboraciones/colaboraciones-economia-circular-plasticozero.png',alt:{es:'Escena de colaboración sobre economía circular y créditos CSR de PlasticoZero',en:'Collaboration scene about the circular economy and PlasticoZero CSR credits'}},
};
// Original assets supplied by Núria. Keep empty until the exact files are available.
export const programmeImages={
 csrLogo:{src:'/images/brand/csr/badge.png',width:1254,height:1254,alt:{es:'Logo del programa de créditos de plástico CSR',en:'CSR plastic credit programme logo'}},
 plastic:{src:'/images/process/plastic/plastico-bala-sin-fondo.png',alt:{es:'Residuos de botellas de plástico prensados en balas',en:'Waste plastic bottles compressed into bales'}},
 reactor:{src:'/images/process/reactor/image_reactor.png',alt:{es:'Reactor horizontal de pirólisis y sus componentes',en:'Horizontal pyrolysis reactor and its components'}},
 csrBadge:{src:'/images/brand/csr27/csr27.png',alt:{es:'Distintivo de créditos de plástico CSR27',en:'CSR27 plastic credit badge'}},
 certificate:{src:'/images/certificates/csr27/certificado-csr27-retirada-residuos-plasticos.png',alt:{es:'Modelo de certificado CSR27 de retirada de residuos plásticos de Corsair',en:'Corsair CSR27 plastic waste retirement certificate sample'}},
};
export const csrBadgeSeries=[
 {key:'csr',label:'CSR',src:'/images/brand/csr/badge-small.webp'},
 {key:'csr24',label:'CSR24',src:'/images/brand/csr24/badge-small.webp'},
 {key:'csr25',label:'CSR25',src:'/images/brand/csr25/badge-small.webp'},
 {key:'csr26',label:'CSR26',src:'/images/brand/csr26-transparent.png'},
] as const;
// Awaiting the supplied artifact's official embed code or a playable media file.
export const programmeMedia={processVideo:'',processPoster:''};
export type CompanyMediaKey='intro'|'bangkok'|'kaipola'|'shell';
// Replace illustrations with owned photos or authorised videos. Set the source and both alt texts.
export const companyMedia:Record<CompanyMediaKey,{src:string;kind:'image'|'video';poster:string;width?:number;height?:number;alt:{es:string;en:string}}>={
 intro:{src:'/images/company/reactor/reactor-industrial-reciclaje-plastico.png',kind:'image',poster:'',width:1672,height:941,alt:{es:'Reactor industrial de pirólisis para el tratamiento de residuos plásticos',en:'Industrial pyrolysis reactor for plastic waste treatment'}},
 bangkok:{src:'/images/company/bangkok/instalacion-pirolisis-bangkok-tailandia.png',kind:'image',poster:'',width:1737,height:906,alt:{es:'Equipos de pirólisis en las instalaciones de Bangkok, Tailandia',en:'Pyrolysis equipment at the Bangkok facilities, Thailand'}},
 kaipola:{src:'/images/company/jamsa-finlandia/instalacion-industrial-jamsa-finlandia.png',kind:'image',poster:'',width:1738,height:905,alt:{es:'Vista aérea de las instalaciones industriales de Jämsä, Finlandia',en:'Aerial view of the industrial facilities in Jämsä, Finland'}},
 shell:{src:'/images/company/shell/acuerdo-suministro-corsair-shell.png',kind:'image',poster:'',width:1536,height:1024,alt:{es:'Depósitos y tuberías industriales con los logotipos de Corsair y Shell',en:'Industrial tanks and pipework displaying the Corsair and Shell logos'}},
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

export const brandLogo={src:'/images/brand/plasticozero/editorial/logo-plasticozero-editorial-blanco.svg',width:556,height:85,alt:'PlasticoZero'} as const;

export const corsairConnectLogo={src:'/images/brand/corsair-connect/corsair-connect.png',width:2172,height:724,alt:'Corsair Connect'} as const;

export const corsairCapitalLogo={src:'/images/brand/corsair-capital/corsair-capital-dorado.png',width:2172,height:724,alt:'Corsair Capital'} as const;
