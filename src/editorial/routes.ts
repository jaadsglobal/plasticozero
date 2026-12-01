import news from './news.json' with {type:'json'};
export type Locale='es'|'en';
export type LocalePair={es:string;en:string};
const coreRoutes={
 connect:{es:'/corsair-connect',en:'/en/corsair-connect'},
 home:{es:'/',en:'/en'},capital:{es:'/corsair-capital',en:'/en/corsair-capital'},corsair:{es:'/corsair',en:'/en/corsair'},credits:{es:'/creditos-de-plastico',en:'/en/plastic-credits'},
 businesses:{es:'/creditos-de-plastico/empresas',en:'/en/plastic-credits/businesses'},
 individuals:{es:'/creditos-de-plastico/particulares',en:'/en/plastic-credits/individuals'},
 documentation:{es:'/documentacion',en:'/en/documentation'},community:{es:'/comunidad',en:'/en/community'},
 news:{es:'/noticias',en:'/en/news'},
 article:{es:'/noticias/acuerdo-corsair-shell',en:'/en/news/corsair-shell-agreement'},
 thanks:{es:'/gracias',en:'/en/thank-you'},
 legal:{es:'/aviso-legal',en:'/en/legal-notice'},
 privacy:{es:'/privacidad',en:'/en/privacy'},cookies:{es:'/cookies',en:'/en/cookies'}
} as const;
export type PageKey=keyof typeof coreRoutes|`article_${string}`;
export const articlePageKey=(id:string):PageKey=>id==='shell'?'article':`article_${id}`;
export const isArticlePage=(key:string)=>key==='article'||key.startsWith('article_');
export const routes:Record<PageKey,LocalePair>={...coreRoutes,...Object.fromEntries(news.filter(item=>item.id!=='shell').map(item=>[articlePageKey(item.id),{es:'/noticias/'+item.es,en:'/en/news/'+item.en}]))};
export const pageKeys=Object.keys(routes) as PageKey[];
export {news as newsRegistry};

export const sectionLinks={contact:{es:'/#contacto',en:'/en#contacto'},faq:{es:'/#preguntas',en:'/en#preguntas'}} as const;
