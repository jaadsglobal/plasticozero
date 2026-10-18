export const site = {
  name: 'Núria Gelabert',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nuria-gelabert-oceano.jaads-global-0510.chatgpt.site',
  description: 'Información personalizada para empresas sobre recuperación de plástico, Corsair Group y créditos CSR26. Conoce el proyecto con Núria Gelabert.',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/nuria-gelabert/',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  calendar: process.env.NEXT_PUBLIC_CALENDAR_URL || '',
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === 'true',
};
export const nav = [ ['Inicio', '#inicio'], ['El proyecto', '#proyecto'], ['Cómo funciona', '#como-funciona'], ['Sobre Núria', '#nuria'], ['Preguntas frecuentes', '#preguntas'], ['Contacto', '#contacto'] ];
export const faqs = [
  { q: '¿Qué es Corsair Group?', a: 'Corsair Group presenta su actividad como un proyecto de gestión y reciclaje de residuos plásticos. Su web oficial describe el uso de pirólisis para transformar estos residuos en aceite. Puedes solicitar información sobre sus procesos y consultar la documentación oficial antes de valorar una colaboración.' },
  { q: '¿Qué son los créditos de plástico CSR26?', a: 'CSR26 es la denominación de créditos de plástico vinculados al ecosistema ambiental de Corsair. Para evaluar su función, es necesario revisar la documentación específica de esta edición, sus condiciones de emisión, uso y retirada, y las evidencias que la respaldan. Esta página no atribuye a CSR26 un reconocimiento regulatorio u oficial.' },
  { q: '¿Cómo se relacionan los créditos con la recuperación de plástico?', a: 'Corsair describe sus créditos CSR como registros digitales relacionados con actividades de retirada y reciclaje de plástico. La relación concreta de CSR26 con una actuación debe comprobarse en la documentación vigente: origen del residuo, cantidades, periodo, registro y mecanismos para evitar la doble contabilización.' },
  { q: '¿Qué organizaciones pueden solicitar información?', a: 'Empresas, fundaciones, asociaciones y profesionales que quieran conocer el proyecto y evaluar su posible encaje en sus iniciativas ambientales. La conversación inicial permite identificar las necesidades de información de cada organización.' },
  { q: '¿Los créditos CSR26 son una inversión financiera?', a: 'Esta página presenta información ambiental y no ofrece asesoramiento financiero ni una recomendación de inversión. No promete rentabilidad, revalorización ni beneficios económicos por adquirir o mantener créditos. Cualquier decisión requiere revisar sus condiciones y riesgos de manera independiente.' },
  { q: '¿Comprar créditos garantiza la neutralidad plástica de una empresa?', a: 'No. La adquisición de créditos no garantiza por sí sola la neutralidad plástica ni el cumplimiento de obligaciones ambientales. Cualquier declaración debe estar sustentada por una metodología, un perímetro definido y evidencias verificables. Los certificados y su alcance deben revisarse documentalmente.' },
  { q: '¿Cómo puedo hablar con Núria?', a: 'Puedes utilizar el formulario de esta página para preparar tu consulta. En esta versión de demostración no se envían datos: el canal de contacto se activará cuando se hayan configurado el destinatario, la integración y la información de privacidad.' },
];
