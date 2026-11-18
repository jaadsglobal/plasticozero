import type { Metadata, Viewport } from 'next';
import { site } from '@/lib/site';
import '../globals.css';
import '../hero-trial.css';
import '../optimization.css';
import '../responsive.css';

import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/i18n';
import { I18nProvider } from '@/components/i18n-provider';
export const metadata: Metadata = { metadataBase: new URL(site.url), robots: { index: true, follow: true }, authors: [{ name: site.name }], creator: site.name };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#061A2C' };
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(lang => ({ lang })); }
export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
 const { lang } = await params;
 if (!isLocale(lang)) notFound();
 return <html lang={lang}><head><meta httpEquiv="Content-Security-Policy" content="object-src 'none'; base-uri 'self'; form-action 'self'" /></head><body><I18nProvider locale={lang}>{children}</I18nProvider></body></html>;
}
