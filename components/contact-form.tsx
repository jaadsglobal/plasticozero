'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { track } from '@/lib/analytics';

export function ContactForm() {
  const started = useRef(false);
  const [validated, setValidated] = useState(false);
  return <form className="contact-form" onFocus={() => { if (!started.current) { started.current = true; track('form_start'); } }} onInput={() => setValidated(false)} onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('website')) return;
    setValidated(true);
    // Solo emitir generate_lead cuando una integración real confirme la recepción.
  }}>
    <div className="form-top"><span>TU CONSULTA A NÚRIA</span><span>* Campos obligatorios</span></div>
    <div className="form-grid">
      <label>Nombre completo *<input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Tu nombre y apellidos" onChange={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim().length < 2 ? 'Escribe tu nombre completo.' : '')} /></label>
      <label>Correo electrónico *<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="nombre@empresa.com" /></label>
      <label>Empresa u organización <span>(opcional)</span><input name="organization" autoComplete="organization" maxLength={180} placeholder="Nombre de tu organización" /></label>
      <label>Teléfono <span>(opcional)</span><input type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+34" /></label>
      <label className="full-width">¿Qué te interesa conocer? *<select name="interest" required defaultValue=""><option value="" disabled>Selecciona tu principal interés</option>{['Conocer Corsair Group', 'Información sobre CSR26', 'Recuperación de plástico', 'Colaboración empresarial', 'Otra consulta'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="full-width">Mensaje <span>(opcional)</span><textarea name="message" rows={4} maxLength={3000} placeholder="Cuéntame qué te gustaría conocer." /></label>
    </div>
    <div className="honeypot" aria-hidden="true"><label>No completar este campo<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="checkbox-label"><input type="checkbox" name="privacy" required /><span>He leído la <Link href="/privacidad/">política de privacidad</Link> y acepto el tratamiento de mis datos para atender mi consulta. *</span></label>
    <label className="checkbox-label"><input type="checkbox" name="marketing" /><span>Deseo recibir comunicaciones sobre el proyecto y sus novedades. <span className="muted">Opcional.</span></span></label>
    <div className="form-notice" id="form-status-notice"><Info size={17} aria-hidden="true" /><p><strong>Envío pendiente de activación.</strong> Esta demostración valida los campos, pero no envía ni almacena datos. Puedes contactar con Núria a través de su LinkedIn profesional.</p></div>
    <button type="submit" className="button button-primary form-submit" aria-describedby="form-status-notice">Enviar mi consulta <ArrowUpRight size={18} aria-hidden="true" /></button>
    <div role="status" aria-live="polite">{validated && <p className="form-success"><CheckCircle2 size={22} aria-hidden="true" /><span><strong>Validación completada.</strong> Tu consulta no se ha enviado: la integración está pendiente de activación. No se ha guardado ningún dato.</span></p>}</div>
  </form>;
}
