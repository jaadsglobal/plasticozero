export const site = {
  name: 'Núria Gelabert',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://nuria-gelabert-oceano.jaads-global-0510.chatgpt.site').replace(/\/+$/, ''),
  description: 'Financia el reciclaje de plástico de tu organización con créditos CSR26 y certificado auditado. Asesoramiento para empresas y entidades con Núria Gelabert.',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/nuria-gelabert/',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  calendar: process.env.NEXT_PUBLIC_BOOKING_URL || '',
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || '#contacto',
  webhookUrl: process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || '',
  indexable: true,
};
export const narrativeNav = [
 ['La historia', '#proyecto'], ['El valor', '#carbono'], ['CSR26', '#csr26'],
 ['Tu recorrido', '#como-funciona'], ['Preguntas', '#preguntas'], ['Contacto', '#contacto'],
];

export const nav = [
  ['Inicio', '#inicio'], ['Corsair Group', '#proyecto'], ['Sobre Núria', '#nuria'],
  ['CSR26', '#csr26'], ['Cómo funciona', '#como-funciona'],
  ['Preguntas frecuentes', '#preguntas'], ['Contacto', '#contacto'],
];
export const faqs = [
  { q: '¿Qué es Corsair Group?', a: 'Una empresa de reciclaje que convierte residuos plásticos en aceite de pirólisis, materia prima para fabricar plástico nuevo. Desarrolla operaciones de reciclaje en Tailandia y tiene certificación ISCC.' },
  { q: '¿Qué son los créditos de plástico CSR26?', a: 'Cada crédito corresponde a 100 g de plástico retirado y reciclado (10 créditos por kilo). Cuando los créditos se asignan de forma definitiva a tu organización, esa cantidad queda registrada a tu nombre y ninguna otra organización puede contabilizarla.' },
  { q: '¿Cómo se relacionan con la recuperación de plástico?', a: 'Los créditos se generan después de que el plástico se haya reciclado. Las cantidades las verifica Control Union, una certificadora independiente, según el estándar CPRS del programa.' },
  { q: '¿Qué organizaciones pueden solicitar información?', a: 'Empresas, fundaciones, asociaciones, despachos profesionales y autónomos con actividad. No es un servicio para particulares ni un producto de inversión.' },
  { q: '¿Los créditos CSR26 son una inversión financiera?', a: 'No. Los ofrezco como un servicio ambiental para organizaciones: financiar la retirada y el reciclaje de una cantidad concreta de plástico. Una vez asignados a tu organización, los créditos quedan retirados de forma definitiva y no pueden venderse ni transferirse. No deben adquirirse con expectativa de rentabilidad.' },
  { q: '¿Comprar créditos garantiza la neutralidad plástica?', a: 'No automáticamente. El certificado acredita los kilos retirados y reciclados a nombre de tu organización. Lo que comuniquéis debe ser concreto y verificable; te oriento con ejemplos, y la versión final conviene revisarla con vuestro asesor.' },
  { q: '¿Cómo puedo hablar con Núria?', a: 'Reserva 15 minutos en el calendario o escríbeme desde el formulario. Respondo en menos de 24 horas laborables. También puedes escribirme por LinkedIn.' },
];
