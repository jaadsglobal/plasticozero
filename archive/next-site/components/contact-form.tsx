'use client';
import { useI18n } from '@/components/i18n-provider';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Info } from 'lucide-react';
import { track } from '@/lib/analytics';
import { site } from '@/lib/site';
import { interests, organizationTypes, sendContact, buildContactPayload } from '@/lib/contact';

export function ContactForm() {
  const { t, path } = useI18n();
  const router = useRouter();
  const started = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <form className="contact-form" onFocus={() => { if (!started.current) { started.current = true; track('form_start'); } }} onInput={event => { setError(''); const field = event.target as HTMLInputElement; if (typeof field.setCustomValidity === 'function') field.setCustomValidity(''); }} onInvalid={event => {
    const field = event.target as HTMLInputElement;
    if (field.validity.customError) return;
    field.setCustomValidity(field.validity.valueMissing ? t(field.name === 'privacy' ? 'Acepta la política de privacidad para enviar tu consulta.' : 'Completa este campo obligatorio.') : field.validity.typeMismatch ? t('Introduce una dirección de correo electrónico válida.') : t('Revisa el contenido de este campo.'));
  }} onSubmit={async event => {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    if (data.get('website')) return;
    if (!site.webhookUrl) { router.push(path("/gracias/")); return; }
    setError(''); setBusy(true);
    const payload = buildContactPayload(data, window.location.search);
    try { await sendContact(site.webhookUrl, payload); track('generate_lead'); router.push(path("/gracias/")); }
    catch { setError(t("No se ha podido confirmar el envío. Tus datos siguen en el formulario; puedes volver a intentarlo o escribir a Núria por LinkedIn.")); }
    finally { setBusy(false); }
  }}>
    <div className="form-top"><span>{t("TU CONSULTA A NÚRIA")}</span><span>{t("* Campos obligatorios")}</span></div>
    <div className="form-grid">
      <label>{t("Nombre completo *")}<input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder={t("Tu nombre y apellidos")} onChange={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim().length < 2 ? t("Escribe tu nombre completo.") : '')} /></label>
      <label>{t("Correo electrónico *")}<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder={t("nombre@empresa.com")} /></label>
      <label>{t("Empresa u organización *")}<input name="organization" autoComplete="organization" required minLength={2} maxLength={180} placeholder={t("Nombre de tu organización")} onChange={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim().length < 2 ? t("Escribe el nombre de tu organización.") : '')} /></label>
      <label>{t("Teléfono")} <span>{t("(opcional)")}</span><input type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder={t("+34")} /></label>
      <label className="full-width">{t("Tipo de organización *")}<select name="organizationType" required defaultValue=""><option value="" disabled>{t("Selecciona una opción")}</option>{organizationTypes.map(value => <option key={value} value={value}>{t(value)}</option>)}</select></label>
      <label className="full-width">{t("¿Qué te interesa conocer? *")}<select name="interest" required defaultValue=""><option value="" disabled>{t("Selecciona tu principal interés")}</option>{interests.map(value => <option key={value} value={value}>{t(value)}</option>)}</select></label>
      <label className="full-width">{t("Mensaje")} <span>{t("(opcional)")}</span><textarea name="message" rows={4} maxLength={3000} placeholder={t("Cuéntame qué te gustaría conocer.")} /></label>
    </div>
    <div className="honeypot" aria-hidden="true"><label>{t("No completar este campo")}<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="checkbox-label"><input type="checkbox" name="privacy" required /><span>{t("He leído la")} <Link href={path("/privacidad/")}>{t("política de privacidad")}</Link> {t("y acepto el tratamiento de mis datos para atender mi consulta. *")}</span></label>
    <label className="checkbox-label"><input type="checkbox" name="marketing" /><span>{t("Quiero recibir contenido sobre gestión de plástico en organizaciones.")} <span className="muted">{t("Opcional.")}</span></span></label>
    <div className="form-notice" id="form-status-notice" aria-live="polite"><Info size={17} aria-hidden="true" /><p><strong>{error ? t("No se ha confirmado el envío.") : site.webhookUrl ? t("Tu consulta a Núria.") : t("Envío pendiente de configuración.")}</strong> {error || (site.webhookUrl ? t("Los datos se enviarán por el canal configurado para atender tu consulta.") : t("Esta demostración valida los campos, pero no envía ni almacena datos. Puedes escribir a Núria desde su perfil de LinkedIn."))}</p></div>
    <button type="submit" className="button button-primary form-submit cta-pulse" aria-describedby="form-status-notice" disabled={busy} aria-busy={busy}>{busy ? t("Enviando consulta…") : t("Enviar consulta")} <ArrowUpRight size={18} aria-hidden="true" /></button>
  </form>;
}
