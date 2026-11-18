import {site} from '../config';
export function GET(){return new Response(`User-agent: *\nAllow: /\nDisallow: /gracias\nDisallow: /en/thank-you\nSitemap: ${site.origin}/sitemap-index.xml\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}})}
