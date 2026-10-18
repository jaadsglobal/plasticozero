import { site } from './site';

const home = `${site.url}/`;
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${home}#nuria-gelabert`, name: site.name, jobTitle: 'Senior Coordinator', url: `${home}#nuria`, image: `${site.url}/images/nuria-cutout.webp`, description: 'Senior Coordinator de Corsair Group. Acompañamiento a organizaciones para financiar el reciclaje de plástico con créditos CSR26.', worksFor: { '@type': 'Organization', name: 'Corsair Group', url: 'https://corsairgroup.com/' }, ...(site.linkedin ? { sameAs: [site.linkedin] } : {}) },
    { '@type': 'WebSite', '@id': `${home}#website`, name: 'Núria Gelabert · Reciclaje de plástico y CSR26', url: home, inLanguage: 'es', publisher: { '@id': `${home}#nuria-gelabert` } },
    { '@type': 'WebPage', '@id': `${home}#webpage`, url: home, name: 'Reciclaje de plástico y créditos CSR26 | Núria Gelabert', description: site.description, inLanguage: 'es', isPartOf: { '@id': `${home}#website` }, about: { '@id': `${home}#servicio` }, mainEntity: { '@id': `${home}#nuria-gelabert` } },
    { '@type': 'Service', '@id': `${home}#servicio`, name: 'Acompañamiento en reciclaje de plástico y créditos CSR26', serviceType: 'Servicio ambiental para organizaciones', description: 'Información y acompañamiento para financiar la retirada y el reciclaje de plástico mediante créditos CSR26 de Corsair Group, con certificado auditado.', provider: { '@id': `${home}#nuria-gelabert` }, url: `${home}#csr26`, audience: { '@type': 'BusinessAudience', audienceType: 'Empresas, fundaciones, asociaciones, despachos profesionales y autónomos con actividad' } },
  ],
};
