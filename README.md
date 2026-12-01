# PlasticoZero

Web bilingüe de créditos de plástico CSR con acompañamiento de Núria Gelabert. La aplicación activa usa Astro, TypeScript, HTML estático y CSS compartido. El diseño usa Fraunces en titulares e Inter en textos, con los colores configurados en `src/editorial/tokens.css`.

## Vista local y compilación

```sh
npm install
npm run build
npm start
```

Abrir http://127.0.0.1:3137/. Español en `/` e inglés en `/en`. `npm run dev` sirve desarrollo en el mismo puerto: detener antes la vista de producción. Las equivalencias de páginas conservan el idioma y las posiciones de lectura cuando es posible. No hay redirección por el idioma del ordenador.

`npm run build` genera imágenes de entrega, HTML, sitemap y ejecuta las comprobaciones SEO generales y multimedia. La salida estática es `dist`. No publica ni hace commit.

## Arquitectura activa

- `src/pages/[...slug].astro` genera las rutas declaradas en `src/editorial/routes.ts`.
- `src/editorial/Home.astro`, `Detail.astro` y `Layout.astro` componen portada, interiores, cabecera, hamburguesa, pie y metadatos.
- `src/editorial/copy.ts`, `content.json`, `guide-content.ts` y `src/i18n/` contienen el texto bilingüe. Las seis noticias ES/EN proceden de `src/content/news/` y su registro de `src/editorial/news.json`.
- `src/config.ts` centraliza identidad, datos de contacto, imágenes, medios e integraciones. Los valores de `.env.example` son configurables; no contienen credenciales.
- `src/components/ContactForm.astro`, `CookieBanner.astro` y `src/scripts/client.ts` conservan formulario, atribución y consentimiento. La personalización de gracias viaja en sessionStorage; los enlaces antiguos con `?n=` siguen siendo compatibles.
- `src/editorial/Reactor.astro` e `interactions.ts` implementan las cuatro fases, una sola explicación desplegada y recorrido automático. Se respeta movimiento reducido y se pausa al interactuar para permitir la lectura.
- `src/components/VideoBilingue.astro` y `src/config/process-video.ts` seleccionan vídeo y portada según el idioma. El vídeo tiene preload de metadatos y vuelve a su portada al finalizar. La fecha de primera publicación se configura únicamente cuando sea real.
- `archive/`, `.next`, `out` y varios componentes anteriores se conservan como referencia o compatibilidad. No son la entrada del sitio Astro. El inventario conservador de importaciones está en el informe; no autoriza por sí solo a borrar archivos.

## Imágenes y fuentes

Los originales del usuario se conservan en `public/images` y `source-assets`. `scripts/build-responsive-images.mjs` produce variantes WebP con tamaño y nombre versionados por contenido, sin editar el diseño de los logotipos. Las variantes de marca usan compresión sin pérdidas; las fotografías mantienen sus proporciones. `src/config/responsive-images.ts` resuelve `src`, `srcset` y `sizes` a partir del manifiesto generado. Los originales siguen disponibles.

Las fuentes se sirven localmente. Los metadatos de imágenes no confirman la procedencia ni la autenticidad de una instalación; esa validación corresponde a los documentos y archivos autorizados.

## Gracias y envío

Existen `/gracias` y `/en/thank-you`, con noindex, sin enlaces en la navegación ni inclusión en sitemap. Robots permite que los buscadores lean el noindex.

El formulario solo se habilita con un `PUBLIC_FORM_ENDPOINT` HTTPS válido. Antes de publicar hay que verificar recepción real, validación de servidor y protección contra abuso en ese destino. Las pruebas del repositorio interceptan el envío: no acreditan que un correo, CRM o webhook real reciba datos.

El calendario y GTM solo cargan si están configurados y existe consentimiento para su finalidad. Sin configuración no se simula disponibilidad comercial. Los datos legales y la identidad responsable deben aportarse y revisarse antes de publicar.

## SEO y alojamiento

Rutas limpias sin barra final, salvo `/`, y sin extensión HTML. HTML inicial legible, un H1, canonical propio, hreflang recíproco y sitemap con imágenes. El origen se obtiene de `PUBLIC_SITE_URL`; no cambiarlo sin revisar dominio y migración.

`scripts/preview.mjs` sirve la compilación con redirecciones 301, rangos de vídeo, cabeceras básicas y caché de activos con hash. `public/_headers` contiene reglas equivalentes para alojamientos compatibles. La configuración `.openai/hosting.json` apunta a `dist`; no existe `vercel.json` en la raíz. HTTPS, www/sin www y aplicación efectiva de cabeceras deben verificarse en el proveedor elegido. No se ha desplegado durante esta auditoría.

## Comprobaciones

```sh
npm run typecheck
npm run verify
npm run check:seo
npm run check:media-seo
node scripts/audit-functional.mjs
node scripts/audit-lighthouse.mjs after
node scripts/audit-external-links.mjs
```

La suite de navegación recorre las 40 páginas ES/EN a 320, 375, 390, 430, 768, 1024 y 1440 px, con comprobaciones de HTML sin JavaScript, menús, enlaces, redirecciones, accesibilidad automatizada, reactor, filtros y formulario simulado. Necesita Chrome local. No hay un linter independiente configurado.

Lighthouse produce mediciones locales de laboratorio. TBT no equivale a INP de campo y un buen resultado automático no acredita cumplimiento completo de WCAG ni de normativa. La auditoría integral y las limitaciones verificadas se guardan en `reports/auditoria-integral/`.
