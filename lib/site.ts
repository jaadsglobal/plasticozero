export const site = {
  name: 'Núria Gelabert',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nuria-gelabert-oceano.jaads-global-0510.chatgpt.site',
  description: 'Financia la retirada y el reciclaje del plástico de tu empresa, fundación o asociación, con certificado auditado. Reserva 15 minutos con Núria Gelabert.',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/nuria-gelabert/',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  calendar: process.env.NEXT_PUBLIC_BOOKING_URL || '',
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || '#contacto',
  webhookUrl: process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || '',
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === 'true',
};
export const nav = [
  ['Inicio', '#inicio'], ['Corsair Group', '#proyecto'], ['Sobre Núria', '#nuria'],
  ['CSR26', '#csr26'], ['Cómo funciona', '#como-funciona'],
  ['Preguntas frecuentes', '#preguntas'], ['Contacto', '#contacto'],
];
export const faqs = [
  { q: '¿Qué es Corsair Group?', a: 'Una empresa de reciclaje que convierte residuos plásticos en aceite de pirólisis, materia prima para fabricar plástico nuevo. Desarrolla operaciones de reciclaje en Tailandia y tiene certificación ISCC.' },
  { q: '¿Qué son los créditos de plástico CSR26?', a: 'Cada crédito corresponde a 100 g de plástico retirado y reciclado (10 créditos por kilo). Al retirar los créditos a nombre de tu organización, esa cantidad queda registrada y se evita que otra organización la contabilice de nuevo.' },
  { q: '¿Cómo se relacionan con la recuperación de plástico?', a: 'Los créditos se generan tras el reciclaje del plástico. El programa cuenta con verificación independiente de cantidades mediante Control Union.' },
  { q: '¿Qué organizaciones pueden solicitar información?', a: 'Empresas, fundaciones y asociaciones. No es un servicio para particulares.' },
  { q: '¿Los créditos CSR26 son una inversión financiera?', a: 'No. Los ofrezco como un servicio ambiental para organizaciones: financiar la retirada y el reciclaje de una cantidad concreta de plástico. No deben adquirirse con expectativa de rentabilidad.' },
  { q: '¿Comprar créditos garantiza la neutralidad plástica?', a: 'No automáticamente. El certificado acredita los kilos retirados y reciclados. Cómo comunicarlo debe ser concreto y verificable; te ayudo a hacerlo con prudencia.' },
  { q: '¿Cómo puedo hablar con Núria?', a: site.calendar || site.webhookUrl ? 'Reserva 15 minutos en el calendario o escribe a Núria desde los canales de contacto disponibles. Responde en menos de 24 horas laborables.' : 'Puedes escribir a Núria desde su perfil de LinkedIn. El calendario y el envío del formulario están pendientes de configuración.' },
];
