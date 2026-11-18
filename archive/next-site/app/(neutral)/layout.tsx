import type { Metadata, Viewport } from 'next';
import { site } from '@/lib/site';
import '../globals.css';
import '../hero-trial.css';
import '../optimization.css';
import '../responsive.css';

export const metadata: Metadata = { metadataBase: new URL(site.url), robots: { index: false, follow: true } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#061A2C' };
export default function Layout({ children }: { children: React.ReactNode }) {
 return <html lang="en"><body>{children}</body></html>;
}
