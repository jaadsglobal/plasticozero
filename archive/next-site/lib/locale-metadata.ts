import type { Metadata } from 'next';
import { site } from './site';
import { type Locale, translator } from './i18n';
export function localeMetadata(locale: Locale, document = '', title?: string): Metadata {
 const t = translator(locale);
 const suffix = document ? `${document}/` : '';
 const canonical = `/${locale}/${suffix}`;
 const copy = title ? { title: `${translator(locale)(title)} | Núria Gelabert`, description: translator(locale)(title) } : { title: t('seo.title'), description: t('seo.description') };
 return { ...copy, alternates: { canonical, languages: { es: `/es/${suffix}`, en: `/en/${suffix}`, 'x-default': `/${suffix}` } },
 openGraph: { ...copy, url: canonical, type: 'website', siteName: site.name, locale: locale === 'es' ? 'es_ES' : 'en_GB', alternateLocale: locale === 'es' ? 'en_GB' : 'es_ES', images: [{ url: `/social/${locale}.png` }] },
 twitter: { card: 'summary_large_image', ...copy, images: [`/social/${locale}.png`] } };
}
