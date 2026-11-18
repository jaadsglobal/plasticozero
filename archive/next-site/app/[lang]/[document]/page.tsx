import { notFound } from 'next/navigation';
import Legal from '@/components/content/aviso-legal';
import Privacy from '@/components/content/privacidad';
import Cookies from '@/components/content/cookies';
import Thanks from '@/components/content/gracias';
import CarbonJourney from '@/components/content/carbon-journey';
import { isLocale } from '@/lib/i18n';
import { localeMetadata } from '@/lib/locale-metadata';
const documents = { 'del-carbono-al-plastico': { component: CarbonJourney, title: 'Del carbono al plástico.' }, 'aviso-legal': { component: Legal, title: 'Aviso legal' }, privacidad: { component: Privacy, title: 'Política de privacidad' }, cookies: { component: Cookies, title: 'Política de cookies' }, gracias: { component: Thanks, title: 'Gracias por tu interés' } };
const isDocument = (value: string): value is keyof typeof documents => value in documents;
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(documents).map(document => ({ document })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; document: string }> }) {
 const { lang, document } = await params;
 if (!isLocale(lang) || !isDocument(document)) notFound();
 return { ...localeMetadata(lang, document, documents[document].title), ...(document === 'gracias' ? { robots: { index: false, follow: false } } : {}) };
}
export default async function Page({ params }: { params: Promise<{ document: string }> }) {
 const { document } = await params;
 if (!isDocument(document)) notFound();
 const Content = documents[document].component;
 return <Content />;
}
