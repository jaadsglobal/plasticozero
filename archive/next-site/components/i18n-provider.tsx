'use client';
import { createContext, useContext, type ReactNode } from 'react';
import { type Locale, translator, localizedPath } from '@/lib/i18n';
const Context = createContext<Locale>('es');
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <Context.Provider value={locale}>{children}</Context.Provider>;
}
export function useI18n() {
  const locale = useContext(Context);
  return { locale, t: translator(locale), path: (value: string) => localizedPath(locale, value) };
}
