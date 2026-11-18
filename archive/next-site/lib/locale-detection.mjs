// Only neutral URLs use this function. An explicit locale always wins.
export function preferredLocale(acceptLanguage = '', cookie = '') {
  const saved = cookie.match(/(?:^|;\s*)ng-language=(es|en)(?:;|$)/)?.[1];
  if (saved) return saved;
  const preferences = acceptLanguage.split(',').map((part, index) => {
    const [language, ...parameters] = part.trim().split(';');
    const quality = parameters.find(value => value.trim().startsWith('q='));
    return { language: language.toLowerCase().split('-')[0], q: quality ? Number(quality.trim().slice(2)) : 1, index };
  }).filter(value => value.language && Number.isFinite(value.q) && value.q > 0 && value.q <= 1)
    .sort((a, b) => b.q - a.q || a.index - b.index);
  return preferences[0]?.language === 'es' ? 'es' : 'en';
}
export const neutralPaths = ['/del-carbono-al-plastico/', '/', '/aviso-legal/', '/privacidad/', '/cookies/', '/gracias/'];
