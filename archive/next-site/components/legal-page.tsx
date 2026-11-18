'use client';
import { LanguageSelector } from './language-selector';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './footer';
import type { ReactNode } from 'react';
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { t, path } = useI18n();
  return <><header className="legal-header"><div className="container"><Link href={path("/")} className="brand"><span>{t("NÚRIA GELABERT")}<span className="brand-dot">.</span></span><small>{t("SENIOR COORDINATOR · CORSAIR GROUP")}</small></Link><Link href={path("/")} className="legal-back"><ArrowLeft size={14} className="inline" /> {t("Volver a la web")}</Link></div><LanguageSelector /></header><main className="container legal-main"><p className="eyebrow">{t("Información y transparencia")}</p><h1>{title}</h1><p className="legal-draft"><strong>{t("Documento provisional para revisión.")}</strong> {t("Pendiente de completar con los datos reales del responsable y de revisar antes de activar la captación de contactos o abrir el sitio al público.")}</p>{children}</main><Footer /></>;
}
