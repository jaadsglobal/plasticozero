import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { locales } from '@/lib/i18n';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
 return locales.flatMap(locale => ['', 'del-carbono-al-plastico/', 'aviso-legal/', 'privacidad/', 'cookies/'].map(path => ({
  url: `${site.url}/${locale}/${path}`, changeFrequency: 'monthly' as const, priority: path ? .2 : 1,
  alternates: { languages: { es: `${site.url}/es/${path}`, en: `${site.url}/en/${path}`, 'x-default': `${site.url}/${path}` } },
 })));
}
