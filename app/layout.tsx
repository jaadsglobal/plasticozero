import type { Metadata, Viewport } from 'next';
import { site } from '@/lib/site';
import './globals.css';
import './hero-trial.css';
import './optimization.css';
import './responsive.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Recicla el plástico de tu organización con certificado | Núria Gelabert', template: '%s | Núria Gelabert' },
  description: site.description,
  alternates: { canonical: '/' },
  robots: { index: site.indexable, follow: site.indexable },
  openGraph: { title: 'Recicla el plástico de tu organización con certificado | Núria Gelabert', description: site.description, locale: 'es_ES', type: 'website', url: '/', siteName: 'Núria Gelabert' },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#061A2C' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
