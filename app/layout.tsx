import type { Metadata, Viewport } from 'next';
import { site } from '@/lib/site';
import './globals.css';
import './hero-trial.css';
import './optimization.css';
import './responsive.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Reciclaje de plástico y créditos CSR26 | Núria Gelabert', template: '%s | Núria Gelabert' },
  description: site.description,
  alternates: { canonical: '/' },
  robots: { index: site.indexable, follow: site.indexable },
  authors: [{ name: site.name, ...(site.linkedin ? { url: site.linkedin } : {}) }],
  creator: site.name,
  openGraph: { title: 'Reciclaje de plástico y créditos CSR26 | Núria Gelabert', description: site.description, locale: 'es_ES', type: 'website', url: '/', siteName: 'Núria Gelabert' },
  twitter: { card: 'summary_large_image', title: 'Reciclaje de plástico y créditos CSR26 | Núria Gelabert', description: site.description },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#061A2C' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><head><meta httpEquiv="Content-Security-Policy" content="object-src 'none'; base-uri 'self'; form-action 'self'" /><link rel="describedby" href="/llms.txt" /></head><body>{children}</body></html>;
}
