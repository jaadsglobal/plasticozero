# Núria Gelabert

Web bilingüe con HTML completo generado por Astro. El diseño recupera la composición marina anterior, conservando los textos y la arquitectura estática actuales. No se ha hecho commit ni despliegue.

## Vista local

```sh
npm install
npm run build
npm start
```

Abrir http://127.0.0.1:3137. La raíz neutral detecta el idioma mediante `Accept-Language` y, si existe, la preferencia manual `ng-language`; responde con 307 sin caché. `/es/` y `/en/` prevalecen sobre cualquier preferencia guardada. `npm run dev` ofrece recarga durante el desarrollo; la entrada neutral tiene un fallback de navegador para alojamientos sin lógica HTTP.

## Referencia visual y restauración selectiva

- Referencia de Git: `f3e2f2d`, de 18 de octubre de 2026, con la estructura, imágenes, tipografía y animaciones originales.
- Referencia inmediata anterior al rediseño Astro: `archive/next-site/app/`, especialmente `globals.css`, `optimization.css`, `responsive.css` y `palette.css`. Esta copia conserva la variante azul marino `#071D36`, blanco, verde `#49A87B`, azul `#168DB0` y los ajustes móviles que ya se habían aprobado.
- Se adaptaron exclusivamente sus estilos y la maquetación a componentes `.astro`. No se importó React ni se restauraron carpetas completas o configuraciones antiguas.
- `src/styles/restore-globals.css`, `hero-trial.css`, `optimization.css`, `responsive.css` y `palette.css` conservan la referencia anterior. `restoration.css` contiene los puentes para el formulario, consentimiento, páginas interiores y accesibilidad actuales.
- `src/components/Hero.astro`, `Header.astro`, `Footer.astro`, `Page.astro` e `Icon.astro` recuperan la presentación anterior con el contenido vigente. Las imágenes originales se mantienen en `public/images/`, con variantes WebP, carga diferida y dimensiones definidas.
- `src/components/Journey.astro` conserva todo el recorrido «Del carbono al plástico», con 143 entradas de la fuente, en ES y EN. Se mantiene como página adicional, enlazada desde CSR26 y el pie. La fuente y la versión anterior continúan conservadas en el proyecto.
- La gráfica utiliza una única serie en `src/config/carbon-history.json`, con nueve observaciones. `src/utils/carbon-chart.mjs` y `CarbonChart.astro` conservan la línea, sombreado, etiquetas, descargas, tabla y puntos interactivos. El dato de 2026 sigue identificado como puntual y pendiente de contraste; no se ha modificado ningún precio.

## SEO, idiomas y rutas

`src/i18n/routes.ts` centraliza las páginas equivalentes. Se conservan los títulos y descripciones actuales en `src/i18n/es.ts` y `en.ts`; la traducción íntegra del recorrido está en `journey-es.json`, `journey-en.json` y `journey-content.json`.

Cada página dispone de canonical absoluta propia, Open Graph, Twitter Cards, `lang` y JSON-LD en el HTML generado. Las páginas indexables enlazan recíprocamente ES/EN/x-default. Gracias y 404 son noindex; las confirmaciones no llevan hreflang ni aparecen en el sitemap. Los metadatos no dependen del navegador.

Las portadas están en `/es/` y `/en/`. El recorrido adicional está en `/es/del-carbono-al-plastico/` y `/en/del-carbono-al-plastico/`. Las páginas interiores conservan sus URLs limpias actuales: por ejemplo `/como-funciona` ↔ `/en/how-it-works`, `/contacto` ↔ `/en/contact`. Las antiguas URLs legales prefijadas redirigen a sus equivalentes canónicas para evitar 404 y duplicados.

`npm run build` genera `dist/`, `sitemap-index.xml`, `sitemap-0.xml`, `sitemap.xml` y robots. El sitemap contiene las 20 URLs indexables de las dos versiones, incluida la página adicional. `vercel.json` sirve `dist/` y prepara la detección neutral mediante `api/locale.js`; se corrigió la referencia antigua a `out/`, que no corresponde a la salida de Astro. No se ha desplegado esta configuración.

## Formulario, consentimiento y configuración pendiente

Se conserva el formulario actual, los campos UTM en sessionStorage, la confirmación tras recepción correcta, el honeypot y los mensajes localizados. La preferencia ES/EN se guarda sin sobrescribir rutas explícitas. El consentimiento opcional está denegado por defecto; GTM, conversión y calendario siguen sujetos a la configuración y al consentimiento. El nombre del saludo se inserta como texto y se elimina de la URL antes de medir.

Los datos reales siguen pendientes: dominio definitivo, email, relación aprobada con Corsair, textos legales revisados, webhook, calendario y GTM. Mientras no exista endpoint, el envío permanece desactivado; los calendarios sin configurar se indican como pendientes. No se han inventado datos ni activado proveedores externos.

## Verificaciones

- `npm run build`: generación estática de producción.
- `npm run typecheck`: Astro y TypeScript.
- `npm run verify`: estados HTTP, canonical/hreflang, sitemap/robots, redirecciones y ausencia de bucles; contenido completo ES/EN sin JS; siete FAQ actuales y JSON-LD coincidente; pruebas visuales a 320, 360, 375, 390, 768, 1024, 1280 y 1440 px; ausencia de desbordamiento de página y solapamiento de cabecera; menú móvil, selector y persistencia; gráfica con teclado; axe en móvil y escritorio; formulario con UTM, confirmación y consentimiento.
- Los envíos de QA son interceptados y simulados: no se transmiten consultas reales a Núria ni a terceros.
- Las capturas de revisión se generan en `/tmp/nuria-restored-*.png`.

Las comprobaciones locales no sustituyen las pruebas del dominio real, Search Console, LinkedIn Post Inspector, Rich Results Test ni mediciones de campo de Core Web Vitals. Esas verificaciones requieren los datos definitivos y un despliegue autorizado.
