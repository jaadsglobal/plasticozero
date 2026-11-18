'use client';
import { usePathname } from 'next/navigation';
import { useI18n } from './i18n-provider';
export function LanguageSelector() {
 const { locale, t } = useI18n();
 const pathname = usePathname();
 return <nav className="language-selector" aria-label={t('Idioma')}>{(['es', 'en'] as const).map(lang =>
 <a key={lang} href={pathname.replace(/^\/(es|en)(?=\/|$)/, `/${lang}`)} lang={lang} hrefLang={lang} aria-current={locale === lang ? 'page' : undefined} onClick={event => {
   try { localStorage.setItem('ng-language', lang); } catch {}
   document.cookie = `ng-language=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
   event.currentTarget.href = `${pathname.replace(/^\/(es|en)(?=\/|$)/, `/${lang}`)}${location.search}${location.hash}`;
 }}>{lang.toUpperCase()}</a>)}</nav>;
}
