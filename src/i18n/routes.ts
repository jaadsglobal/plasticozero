export type Locale = 'es' | 'en';
export const routes = {
 journey: {es:'/es/del-carbono-al-plastico/',en:'/en/del-carbono-al-plastico/'},
 home: {es:'/es/',en:'/en/'}, how: {es:'/como-funciona',en:'/en/how-it-works'},
 documentation: {es:'/documentacion',en:'/en/documentation'}, faq: {es:'/preguntas-frecuentes',en:'/en/faq'},
 about: {es:'/sobre-mi',en:'/en/about'}, contact: {es:'/contacto',en:'/en/contact'},
 thanks: {es:'/gracias',en:'/en/thank-you'}, legal: {es:'/aviso-legal',en:'/en/legal-notice'},
 privacy: {es:'/privacidad',en:'/en/privacy'}, cookies: {es:'/cookies',en:'/en/cookies'},
} as const;
export type PageKey=keyof typeof routes;
export const route=(key:PageKey,lang:Locale)=>routes[key][lang];
export const pageKeys=Object.keys(routes) as PageKey[];

export const integratedSections={how:'como-funciona',documentation:'transparencia',faq:'preguntas',about:'nuria',contact:'contacto'} as const;
export const navigationRoutes={...routes,...Object.fromEntries(Object.entries(integratedSections).map(([key,id])=>[key,{es:routes.home.es+'#'+id,en:routes.home.en+'#'+id}]))} as typeof routes;
export const activePageKeys=pageKeys.filter(key=>!(key in integratedSections));
