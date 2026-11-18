import { notFound } from 'next/navigation';
import Home from '@/components/content/home';
import { isLocale } from '@/lib/i18n';
import { localeMetadata } from '@/lib/locale-metadata';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
 const { lang } = await params;
 if (!isLocale(lang)) notFound();
 return localeMetadata(lang);
}
export default function Page() { return <Home />; }
