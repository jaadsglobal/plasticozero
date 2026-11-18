import type {MarkdownInstance} from 'astro';import {newsRegistry,routes,articlePageKey,type Locale,type PageKey} from './routes';
export type NewsFrontmatter={id:string;title:string;description:string;date:string;tagKey:string;tag:string;source:string;sourceUrl:string;readingMinutes:number};
const modules=import.meta.glob<MarkdownInstance<NewsFrontmatter>>('../content/news/{es,en}/*.md',{eager:true});
export function getNews(lang:Locale){return newsRegistry.map(item=>{const path=`../content/news/${lang}/${item[lang]}.md`;const module=modules[path];if(!module)throw new Error(`Missing article translation: ${path}`);return {...item,...module.frontmatter,Content:module.Content,href:routes[articlePageKey(item.id)][lang],page:articlePageKey(item.id)}})}
export function getNewsArticle(page:PageKey,lang:Locale){const item=getNews(lang).find(item=>item.page===page);if(!item)throw new Error('Unknown article: '+page);return item}
export const articleDate=(date:string,lang:Locale)=>new Intl.DateTimeFormat(lang==='es'?'es-ES':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
