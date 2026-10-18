import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { ProfessionalLinks } from '@/components/professional-links';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Gracias por tu interés',
  alternates: { canonical: '/gracias/' },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <main className="thank-you-page">
    <div className="thank-you-card">
      <Link href="/" className="brand"><span>NÚRIA GELABERT<span className="brand-dot">.</span></span><small>SENIOR COORDINATOR · CORSAIR GROUP</small></Link>
      <CheckCircle2 className="thank-you-icon" size={56} aria-hidden="true" />
      <h1>Gracias por dar el siguiente paso.</h1>
      {site.webhookUrl ? <><p>Tu consulta se ha enviado correctamente.</p><p>Núria te responderá en menos de 24 horas laborables.</p></> : <><p>Validación completada.</p><p>Esta es una prueba del formulario: tu consulta no se ha enviado ni se han guardado tus datos. El canal de contacto aún está pendiente de configuración.</p><p>Mientras tanto, puedes contactar con Núria por LinkedIn.</p></>}
      <ProfessionalLinks />
      <Link className="button button-primary" href="/"><ArrowLeft size={18} aria-hidden="true" />Volver a la landing</Link>
    </div>
  </main>;
}
