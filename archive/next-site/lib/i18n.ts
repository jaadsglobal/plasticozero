import es from '@/locales/es.json';
import en from '@/locales/en.json';
export const locales = ['es', 'en'] as const;
export type Locale = typeof locales[number];
export const isLocale = (value: string): value is Locale => value === 'es' || value === 'en';
export function translator(locale: Locale) {
  const dictionary: Record<string, string> = locale === 'es' ? es : en;
  return (key: string) => {
    if (!(key in dictionary)) throw new Error(`Missing ${locale} translation: ${key}`);
    return dictionary[key];
  };
}
export function localizedPath(locale: Locale, path: string) {
  if (!path.startsWith('/') || path.startsWith('//') || /^\/(es|en)(\/|$)/.test(path)) return path;
  return `/${locale}${path}`;
}
