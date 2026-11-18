import { site } from './site';
import { translator, type Locale } from './i18n';

export function getStructuredData(locale: Locale) {
const home = `${site.url}/${locale}/`;
const t = translator(locale);
return {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${home}#nuria-gelabert`, name: site.name, jobTitle: t("Senior Coordinator"), url: `${home}#nuria`, image: `${site.url}/images/nuria-cutout.webp`, description: t("Senior Coordinator de Corsair Group. Acompañamiento a organizaciones para financiar el reciclaje de plástico con créditos CSR26."), worksFor: { '@type': 'Organization', name: t("Corsair Group"), url: 'https://corsairgroup.com/' }, ...(site.linkedin ? { sameAs: [site.linkedin] } : {}) },
    { '@type': 'WebSite', '@id': `${home}#website`, name: t("Núria Gelabert · Reciclaje de plástico y CSR26"), url: home, inLanguage: locale, publisher: { '@id': `${home}#nuria-gelabert` } },
    { '@type': 'WebPage', '@id': `${home}#webpage`, url: home, name: t('seo.title'), description: t('seo.description'), inLanguage: locale, isPartOf: { '@id': `${home}#website` }, about: { '@id': `${home}#servicio` }, mainEntity: { '@id': `${home}#nuria-gelabert` } },
    { '@type': 'Service', '@id': `${home}#servicio`, name: t("Acompañamiento en reciclaje de plástico y créditos CSR26"), serviceType: t("Servicio ambiental para organizaciones"), description: t("Información y acompañamiento para financiar la retirada y el reciclaje de plástico mediante créditos CSR26 de Corsair Group, con certificado auditado."), provider: { '@id': `${home}#nuria-gelabert` }, url: `${home}#csr26`, audience: { '@type': 'BusinessAudience', audienceType: t('Empresas, fundaciones, asociaciones, despachos profesionales y autónomos con actividad') } },
  ],
};

}

export function journeyStructuredData(locale: Locale) {
 const t = translator(locale);
 return { '@context': 'https://schema.org', '@type': 'WebPage',
  url: `${site.url}/${locale}/del-carbono-al-plastico/`,
  name: t('Del carbono al plástico.'),
  description: t('Antes de tomar una decisión, hay una historia que merece la pena conocer.'),
  inLanguage: locale, author: { '@type': 'Person', name: site.name, url: `${site.url}/${locale}/#nuria` },
 };
}
