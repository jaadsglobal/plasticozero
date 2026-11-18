export type AnalyticsEvent = 'cta_click' | 'form_start' | 'generate_lead' | 'click_linkedin' | 'click_email' | 'click_calendar';
declare global { interface Window { dataLayer?: Record<string, unknown>[]; } }
// Sin identificadores, scripts ni llamadas externas. Un proveedor solo debe cargarse
// después de configurar el consentimiento y revisar la política de privacidad.
export function track(event: AnalyticsEvent, properties: Record<string, string> = {}) {
  if (typeof window === 'undefined' || readConsent() !== 'accepted') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...properties });
}
import { readConsent } from './consent';
