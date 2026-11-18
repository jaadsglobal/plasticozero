'use client';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { ProfessionalLinks } from '@/components/professional-links';
import { site } from '@/lib/site';


export default function ThankYouPage() {
  const { t, path } = useI18n();
  return <main className="thank-you-page">
    <div className="thank-you-card">
      <Link href={path("/")} className="brand"><span>{t("NÚRIA GELABERT")}<span className="brand-dot">.</span></span><small>{t("SENIOR COORDINATOR · CORSAIR GROUP")}</small></Link>
      <CheckCircle2 className="thank-you-icon" size={56} aria-hidden="true" />
      <h1>{t("Gracias por dar el siguiente paso.")}</h1>
      {site.webhookUrl ? <><p>{t("Tu consulta se ha enviado correctamente.")}</p><p>{t("Núria te responderá en menos de 24 horas laborables.")}</p></> : <><p>{t("Validación completada.")}</p><p>{t("Esta es una prueba del formulario: tu consulta no se ha enviado ni se han guardado tus datos. El canal de contacto aún está pendiente de configuración.")}</p><p>{t("Mientras tanto, puedes contactar con Núria por LinkedIn.")}</p></>}
      <ProfessionalLinks />
      <Link className="button button-primary" href={path("/")}><ArrowLeft size={18} aria-hidden="true" />{t("Volver a la landing")}</Link>
    </div>
  </main>;
}
