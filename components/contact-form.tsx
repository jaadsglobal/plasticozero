'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { track } from '@/lib/analytics';
import { site } from '@/lib/site';
import { interests, organizationTypes, sendContact, buildContactPayload } from '@/lib/contact';

export function ContactForm() {
  const started = useRef(false);
  const [validated, setValidated] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  return <form className="contact-form" onFocus={() => { if (!started.current) { started.current = true; track('form_start'); } }} onInput={() => { setValidated(false); setSent(false); setError(''); }} onSubmit={async event => {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    if (data.get('website')) return;
    if (!site.webhookUrl) { setValidated(true); return; }
    setError(''); setBusy(true);
    const payload = buildContactPayload(data, window.location.search);
    try { await sendContact(site.webhookUrl, payload); setSent(true); track('generate_lead'); }
    catch { setError('No se ha podido confirmar el envío. Tus datos siguen en el formulario; puedes volver a intentarlo o escribir a Núria por LinkedIn.'); }
    finally { setBusy(false); }
  }}>
    <div className="form-top"><span>TU CONSULTA A NÚRIA</span><span>* Campos obligatorios</span></div>
    <div className="form-grid">
      <label>Nombre completo *<input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder="Tu nombre y apellidos" onChange={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim().length < 2 ? 'Escribe tu nombre completo.' : '')} /></label>
      <label>Correo electrónico *<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="nombre@empresa.com" /></label>
      <label>Empresa u organización *<input name="organization" autoComplete="organization" required minLength={2} maxLength={180} placeholder="Nombre de tu organización" onChange={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim().length < 2 ? 'Escribe el nombre de tu organización.' : '')} /></label>
      <label>Teléfono <span>(opcional)</span><input type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+34" /></label>
      <label className="full-width">Tipo de organización *<select name="organizationType" required defaultValue=""><option value="" disabled>Selecciona una opción</option>{organizationTypes.map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="full-width">¿Qué te interesa conocer? *<select name="interest" required defaultValue=""><option value="" disabled>Selecciona tu principal interés</option>{interests.map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="full-width">Mensaje <span>(opcional)</span><textarea name="message" rows={4} maxLength={3000} placeholder="Cuéntame qué te gustaría conocer." /></label>
    </div>
    <div className="honeypot" aria-hidden="true"><label>No completar este campo<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="checkbox-label"><input type="checkbox" name="privacy" required /><span>He leído la <Link href="/privacidad/">política de privacidad</Link> y acepto el tratamiento de mis datos para atender mi consulta. *</span></label>
    <label className="checkbox-label"><input type="checkbox" name="marketing" /><span>Quiero recibir contenido sobre gestión de plástico en organizaciones. <span className="muted">Opcional.</span></span></label>
    <div className="form-notice" id="form-status-notice" aria-live="polite"><Info size={17} aria-hidden="true" /><p><strong>{error ? 'No se ha confirmado el envío.' : site.webhookUrl ? 'Tu consulta a Núria.' : 'Envío pendiente de configuración.'}</strong> {error || (site.webhookUrl ? 'Los datos se enviarán por el canal configurado para atender tu consulta.' : 'Esta demostración valida los campos, pero no envía ni almacena datos. Puedes escribir a Núria desde su perfil de LinkedIn.')}</p></div>
    <button type="submit" className="button button-primary form-submit" aria-describedby="form-status-notice" disabled={busy} aria-busy={busy}>{busy ? 'Enviando consulta…' : 'Enviar consulta'} <ArrowUpRight size={18} aria-hidden="true" /></button>
    <div role="status" aria-live="polite">{(validated || sent) && <p className="form-success"><CheckCircle2 size={22} aria-hidden="true" /><span><strong>{sent ? 'Consulta enviada.' : 'Validación completada.'}</strong> {sent ? 'El canal de contacto ha confirmado la recepción. Gracias por escribir a Núria.' : 'Tu consulta no se ha enviado: falta configurar el canal de contacto. No se ha guardado ningún dato.'}</span></p>}</div>
  </form>;
}
