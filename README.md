# Núria Gelabert · CSR

Web editorial bilingüe en Astro con HTML estático. Se implementa el brief de noviembre de 2026 y se conserva la paleta azul marino, blanca, verde y azul existente, por indicación posterior de la usuaria. No se ha hecho commit ni despliegue.

## Local

```sh
npm install
npm run build
npm start
```

Abrir http://127.0.0.1:3137/. La raíz sirve español; `/en` sirve inglés. No hay detección automática que cambie estas URL. `npm run dev` ofrece recarga durante el desarrollo en el mismo puerto; detener primero la vista de producción si está activa.

## Archivos actuales

- `src/editorial/routes.ts`: equivalencias de idioma, incluidas guías y noticias anidadas.
- `src/editorial/content.json`: textos bilingües del documento. `copy.ts`: metadatos, etiquetas y formato.
- `src/editorial/Home.astro`, `Detail.astro` y `Layout.astro`: composición, páginas, menús, SEO y datos estructurados.
- `src/editorial/global.css`: estilos y tokens de la paleta conservada. Fraunces e Inter se sirven desde archivos woff2 locales.
- `Globe.astro`, `Reactor.astro`, `Scopes.astro`: ilustraciones originales. `interactions.ts`: COBE 2, pausa persistente, teclado/arrastre, puntos del reactor y filtros de noticias.
- El globo carga COBE mediante importación diferida y `requestIdleCallback` cuando al menos el 30% de su área entra en pantalla. Sin WebGL, sin JavaScript o con movimiento reducido conserva el SVG estático.
- `src/content/news/{es,en}/*.md`: noticia original con fuente citada y su versión inglesa. La plantilla de página usa sus metadatos y contenido estático.
- `src/config.ts`: configuración central; `src/config/site.ts` conserva compatibilidad con componentes reutilizados.
- `src/components/ContactForm.astro`, `CookieBanner.astro`, `src/scripts/client.ts`: formulario, atribución, consentimiento e integraciones conservadas. El aviso de cookies no aparece automáticamente; puede abrirse desde el pie. Las tecnologías opcionales permanecen bloqueadas sin consentimiento.
- `archive/astro-before-editorial/` y `archive/next-site/`: referencias previas, excluidas de las páginas generadas. No se reutilizan los textos antiguos de Tentoni en la web actual.

## Datos pendientes

Dominio definitivo, email, teléfono si procede, relación profesional con Corsair, datos legales, endpoint del formulario, calendario y GTM. Se configuran con `.env` y se validan en `src/config.ts`; los valores sin confirmar no se inventan. El formulario permanece desactivado hasta configurar un endpoint real. La reserva embebida necesita una URL real de calendario.

La interpretación del año de la marca CSR26 no se publica como hecho verificado: el párrafo pendiente se omite y se conserva la equivalencia documentada 1 kg = 10 CSR. Las fuentes contrastadas y límites de la revisión están en `source-assets/content/verification-notes.md`.

## SEO y alojamiento

Español sin prefijo; inglés con `/en`; sin barra final salvo `/`; sin `.html`. Canónicas absolutas propias, alternates recíprocos es/en/x-default, sitemap sin gracias, JSON-LD y un H1 por página. `vercel.json` configura URL limpias y redirecciones permanentes. `src/config/redirects.mjs` conserva los destinos antiguos; `scripts/preview.mjs` reproduce las redirecciones 301 localmente y conserva parámetros antes del fragmento.

`npm run build` ejecuta `scripts/check-seo.mjs` automáticamente después de generar HTML y sitemap. El chequeo incluye rutas anidadas, metadatos, JSON-LD, enlaces y anclas internas, placeholders y coherencia de idiomas.

## Verificación

```sh
npm run typecheck
npm run verify
node scripts/lighthouse.mjs
```

La verificación usa Chrome local, recorre todas las páginas ES/EN en 360, 390, 768, 1024 y 1440 px, comprueba HTML sin JS, idiomas, menús, accesibilidad con axe, globo, reactor, filtros y formulario con envío simulado. No contacta con una integración real. Lighthouse genera `reports/lighthouse-mobile.html` y `.json`; los resultados dependen de la máquina y se informan como una medición local.


## Fase 1 · alcance final

La portada `/` y `/en` permanece congelada: `Home.astro` no se ha modificado y las capturas ES/EN a 390 y 1440 px son idénticas fuera del área de enlaces nuevos del pie. El cambio posterior autorizado es la hamburguesa con siete destinos, marca y retrato de Núria, más enlaces de Documentación y Preguntas frecuentes. La sección Comunidad declara expresamente que todavía no hay testimonios publicados.

El sistema visual de la portada se conserva en `src/editorial/tokens.css` y en los componentes compartidos `Layout`, `Chapter`, `PageIntro` y `ActionLink`. Se conserva Fraunces/Inter por la última instrucción; el cambio inicial a Manrope y la ampliación de Inicio quedaron cancelados. `phase1.css` añade las composiciones interiores y el menú abierto.

Se han incorporado la secuencia industrial de cinco pasos, el reactor técnico propio de cuatro puntos, particulares ampliado, tres casos empresariales ilustrativos, la página de Documentación, un certificado ficticio claramente marcado y seis artículos ES/EN. Las rutas de noticias se derivan de `src/editorial/news.json`; cada par de Markdown comparte identificador y el artículo Shell mantiene sus URL. Documentación ahora sirve una página propia y ya no redirige a Proceso.

Los avisos de las páginas interiores se reúnen en `PageNotice.astro`, sin cajas grandes. Los campos reales del servicio y los documentos pendientes no se inventan. La portada queda fuera de este cambio de contenido por su congelación expresa.

`reports/phase1/index.html` reúne capturas de antes/después, menú e interiores. `home-comparison.json` guarda el recuento de píxeles y `shared-style-verification.json` la coherencia de cabecera, marca, pie y botón móvil. `npm run capture:phase1` repite las capturas y exige que se mantenga el checkpoint de portada guardado en `reports/phase1/before/`.
