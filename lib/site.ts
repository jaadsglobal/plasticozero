export const site = {
  name: 'Núria Gelabert',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nuria-gelabert-oceano.jaads-global-0510.chatgpt.site',
  description: 'Conoce Corsair Group, la recuperación de plástico y los créditos CSR26 con Núria Gelabert. Información para evaluar soluciones ambientales para empresas.',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/nuria-gelabert/',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  calendar: process.env.NEXT_PUBLIC_CALENDAR_URL || '',
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === 'true',
};
export const nav = [
  ['Inicio', '#inicio'], ['Corsair Group', '#proyecto'], ['Sobre Núria', '#nuria'],
  ['CSR26', '#csr26'], ['Cómo funciona', '#como-funciona'],
  ['Preguntas frecuentes', '#preguntas'], ['Contacto', '#contacto'],
];
export const faqs = [
  { q: '¿Qué es Corsair Group?', a: 'Corsair Group desarrolla actividades relacionadas con la recuperación y transformación de residuos plásticos. Su web oficial describe tecnologías como la pirólisis. Puedes consultar sus fuentes institucionales y solicitar información antes de valorar tu participación.' },
  { q: '¿Qué son los créditos CSR26?', a: 'Son créditos de plástico vinculados al ecosistema de Corsair Group. Para comprender qué representan, su utilidad y sus condiciones, hay que revisar la documentación específica vigente de CSR26, incluidos los derechos, límites y riesgos que correspondan.' },
  { q: '¿Cómo se relacionan con la recuperación de plástico?', a: 'Corsair describe su programa general de créditos CSR en relación con actividades de recuperación y reciclaje. La vinculación concreta de CSR26 con esas actuaciones debe comprobarse documentalmente; no debe deducirse una equivalencia o emisión automática.' },
  { q: '¿Qué empresas pueden solicitar información?', a: 'Empresas con compromisos ambientales, fabricantes, compañías de consumo, responsables ESG, fundaciones y otras organizaciones. También pueden consultar profesionales que quieran comprender el proyecto y evaluar su posible aplicación.' },
  { q: '¿Los créditos CSR26 son una inversión financiera?', a: 'Esta página presenta información ambiental; no ofrece CSR26 como inversión ni recomienda su adquisición con fines financieros. No promete rentabilidad o revalorización. Antes de cualquier adquisición deben revisarse sus condiciones, derechos y riesgos.' },
  { q: '¿Comprar créditos garantiza la neutralidad plástica?', a: 'No. Adquirir créditos no garantiza por sí solo neutralidad plástica ni cumplimiento de obligaciones ambientales. Cualquier declaración o certificado requiere revisar la metodología, el alcance y las evidencias verificables que lo respaldan.' },
  { q: '¿Cómo puedo contactar con Núria Gelabert?', a: 'El formulario permite preparar tu consulta y el enlace de LinkedIn lleva a su perfil profesional real. El formulario continúa en demostración: valida los campos, pero no envía datos. El canal de envío se activará al configurar la integración y completar la información legal.' },
];
