'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { track } from '@/lib/analytics';

export function ContactForm() {
  const started = useRef(false);
  const [validated, setValidated] = useState(false);
  return <form className="contact-form" onFocus={() => { if (!started.current) { started.current = true; track('form_start'); } }} onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('website')) return;
    setValidated(true);
    // No generate_lead: solo debe emitirse tras una respuesta de entrega real.
  }}>
    <div className="form-top"><span>HABLEMOS DE TU ORGANIZACIÓN</span><span>* Campos obligatorios</span></div>
    <div className="form-grid">
      <label>Nombre completo *<input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Tu nombre y apellidos" /></label>
      <label>Empresa u organización *<input name="organization" autoComplete="organization" required minLength={2} maxLength={180} placeholder="Nombre de tu organización" /></label>
      <label>Correo electrónico profesional *<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="nombre@empresa.com" /></label>
      <label>Teléfono <span>(opcional)</span><input type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+34" /></label>
      <label>Cargo <span>(opcional)</span><input name="role" autoComplete="organization-title" maxLength={120} placeholder="Tu función en la organización" /></label>
      <label>Tipo de organización *<select name="organizationType" required defaultValue=""><option value="" disabled>Selecciona una opción</option>{['Empresa', 'Fundación', 'Asociación', 'Profesional', 'Otra'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="full-width">¿Qué te gustaría conocer? *<select name="interest" required defaultValue=""><option value="" disabled>Selecciona tu principal interés</option>{['Conocer Corsair Group', 'Información sobre créditos CSR26', 'Soluciones de recuperación de plástico', 'Colaboración empresarial', 'Otro'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="full-width">Tu mensaje <span>(opcional)</span><textarea name="message" rows={3} maxLength={3000} placeholder="Cuéntame brevemente qué necesitas." /></label>
    </div>
    <div className="honeypot" aria-hidden="true"><label>No completar este campo<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="checkbox-label"><input type="checkbox" name="privacy" required /><span>He leído la <Link href="/privacidad/">política de privacidad</Link> y acepto el tratamiento de mis datos para atender mi consulta. *</span></label>
    <label className="checkbox-label"><input type="checkbox" name="marketing" /><span>Quiero recibir comunicaciones sobre el proyecto y sus novedades. <span className="muted">Opcional.</span></span></label>
    <div className="form-notice"><Info size={17} aria-hidden="true" /><p><strong>Versión de demostración.</strong> El formulario permite validar tu consulta, pero todavía no envía ni almacena datos.</p></div>
    <button type="submit" className="button button-primary form-submit">Solicitar información <ArrowUpRight size={18} aria-hidden="true" /></button>
    <div role="status" aria-live="polite">{validated && <p className="form-success"><CheckCircle2 size={22} aria-hidden="true" /><span><strong>Validación completada.</strong> Tu consulta no se ha enviado. El canal de contacto está pendiente de activación; no se ha guardado ningún dato.</span></p>}</div>
  </form>;
}
