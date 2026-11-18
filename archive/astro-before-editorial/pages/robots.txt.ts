import {site} from '../config/site';import {routes} from '../i18n/routes';
export function GET(){return new Response(`User-agent: *\nAllow: /\nDisallow: ${routes.thanks.es}\nDisallow: ${routes.thanks.en}\n\nSitemap: ${site.origin}/sitemap-index.xml\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}})}
