'use client';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProfessionalLinks } from './professional-links';
export function Footer({ narrative = false }: { narrative?: boolean } = {}) {
  const { t, path } = useI18n();
  return <footer className="footer"><div className="container">
    <div className="footer-main"><div><Link className="footer-brand" href={path("/")}>{t("NÚRIA GELABERT")}<span>.</span></Link><p>{t("Senior Coordinator | Corsair Group")}</p><p className="footer-tagline">{t(narrative ? "Una historia real, antes que una cifra." : "Calcula. Financia. Certifica.")}</p></div><div className="footer-links"><a href="https://corsairgroup.com" target="_blank" rel="noopener noreferrer">{t("Web oficial de Corsair Group")} <ArrowUpRight size={15} /></a><a href={path("/#nuria")}>{t("Sobre Núria")}</a><a href={path("/#contacto")}>{t("Contacto")}</a><Link href={path("/del-carbono-al-plastico/")}>{t("Del carbono al plástico.")}</Link></div><div className="footer-links"><Link href={path("/aviso-legal/")}>{t("Aviso legal")}</Link><Link href={path("/privacidad/")}>{t("Política de privacidad")}</Link><Link href={path("/cookies/")}>{t("Política de cookies")}</Link></div></div>
    <ProfessionalLinks />
    <p className="footer-disclaimer">{t("Este sitio ofrece información general sobre actividades y soluciones ambientales. No constituye asesoramiento financiero ni una recomendación de inversión. Este sitio no es una web oficial de Corsair Group. La información ambiental debe contrastarse con la documentación oficial vigente.")}</p>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {t("Núria Gelabert")}</span><span>{t(narrative ? "Una historia real, antes que una cifra." : "Calcula. Financia. Certifica.")}</span><a href={path("/#inicio")}>{t("Volver arriba ↑")}</a></div>
  </div></footer>;
}
