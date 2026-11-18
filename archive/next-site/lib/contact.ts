export const organizationTypes = ['Empresa', 'Fundación', 'Asociación', 'Despacho profesional / autónomo', 'Otra organización'] as const;
export const interests = ['Calcular nuestra huella plástica', 'Créditos CSR26 y certificado', 'Uso en información de sostenibilidad / ESG', 'Otro'] as const;

export type ContactPayload = {
  name: string; email: string; organization: string; organizationType: string;
  phone: string; interest: string; message: string;
  privacy: boolean; marketing: boolean; consent_version: string;
  utm_source: string; utm_medium: string; utm_campaign: string;
};

export function buildContactPayload(data: FormData, query: string): ContactPayload {
  const params = new URLSearchParams(query);
  const field = (key: string) => String(data.get(key) || '').trim();
  return {
    name: field('name'), email: field('email'), organization: field('organization'), organizationType: field('organizationType'),
    phone: field('phone'), interest: field('interest'), message: field('message'),
    privacy: data.get('privacy') === 'on', marketing: data.get('marketing') === 'on', consent_version: '2026-10-18',
    utm_source: (params.get('utm_source') || '').slice(0, 200), utm_medium: (params.get('utm_medium') || '').slice(0, 200), utm_campaign: (params.get('utm_campaign') || '').slice(0, 200),
  };
}

export async function sendContact(url: string, payload: ContactPayload, fetcher: typeof fetch = fetch) {
  const endpoint = new URL(url);
  if (endpoint.protocol !== 'https:' && !(endpoint.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(endpoint.hostname))) {
    throw new Error('El canal de contacto no tiene una dirección válida.');
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetcher(endpoint.href, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload), signal: controller.signal, credentials: 'omit',
    });
    if (!response.ok) throw new Error('No se ha confirmado la recepción.');
    if (response.headers.get('content-type')?.includes('application/json')) {
      const acknowledgment = await response.json();
      if (acknowledgment?.success === false || acknowledgment?.ok === false) throw new Error('La consulta no ha sido aceptada.');
    }
  } finally { clearTimeout(timeout); }
}
