# Revisión de la web personal de Núria

Revisión del 17/11/2026. Alcance: rutas ES/EN, portada, proceso, particulares, empresas, documentación, noticias y artículos, comunidad, preguntas, contacto y legales.

## Diagnóstico y decisiones

- **Identidad personal débil:** la sección antigua quedaba sustituida por una presentación mínima. Se recuperan la foto original y los cuatro párrafos de biografía proporcionados por el usuario. Se adelanta su sección y se incorpora su presencia en cabecera y contacto.
- **Inicio repetitivo:** tres tarjetas de acceso duplicaban los destinos de los apartados siguientes. Se elimina ese bloque; particulares y empresas comparten una composición de dos columnas y se conserva el enlace de proceso en su propia sección visual.
- **Demasiados índices y tarjetas:** los índices interiores pasan a enlaces ligeros. La comprobación de registros se presenta como una secuencia, sin otra fila de tarjetas.
- **Lectura excesiva de normativa:** se agrupan los cuatro asuntos empresariales en desplegables nativos, manteniendo sus textos, fuentes, identificadores y acceso sin JavaScript.
- **Documentación abrumadora:** cada evidencia tiene un desplegable con su alcance y comprobaciones. Se conserva un único certificado ficticio, marcado EJEMPLO. No se muestran cajas de documentos inexistentes.
- **Metacontenido:** se retiran notas públicas sobre la autoría de ilustraciones, cómo está construida la página y futuros bloques. Se conservan licencias en el archivo de avisos y fuentes de los artículos.
- **Conversión poco personal:** acompañamiento antes, durante y después; llamadas a hablar con Núria. Se evita repetir una llamada de contacto en la propia página del formulario y en legales.
- **Composición monótona:** fotografía personal, escena industrial, proceso secuencial, hitos, listas y comparación visual alternan con bandas oscuras. Noticias sin bordes de tarjeta repetitivos.

## Conservación

Colores provisionales existentes y tipografía Fraunces/Inter; hero y globo de Inicio; URLs, canonical, hreflang y redirecciones; HTML estático; seis artículos bilingües con sus fuentes; formulario e integraciones; gestión de consentimiento y movimiento reducido. No hay despliegue ni commit.

El nuevo encargo autoriza cambios en Inicio para recuperar la identidad personal y simplificar duplicaciones. Las capturas históricas de Phase 1 no se sustituyen ni se presentan como una comparación idéntica de esta revisión.

## Pendientes reales

Conectar el endpoint de contacto y el calendario; completar los textos legales y datos exigibles; proporcionar los documentos específicos autorizados para publicar. No se simulan documentos reales ni envíos efectivos. Los campos pendientes siguen señalados en configuración.

## Verificación final

- `npm run build`: correcto; 39 salidas estáticas, incluida la página 404.
- Comprobación SEO: correcta en las 38 páginas bilingües; canonical, hreflang, JSON-LD, enlaces internos y sitemap.
- `npm run typecheck`: 0 errores, 0 advertencias.
- Navegador: todas las rutas ES/EN a 360, 390, 768, 1024 y 1440 px; sin desbordamientos ni solapamientos de cabecera.
- Axe: sin incidencias detectadas en las páginas principales a 390 y 1440 px.
- Interacciones: menú, selector ES/EN, redirecciones, globo y sus alternativas accesibles, reactor y filtros de noticias correctos. Formulario probado con endpoint simulado, sin envío real.
- Lighthouse móvil local: rendimiento 100, accesibilidad 100, buenas prácticas 100, SEO 100; LCP 1,05 s, CLS 0, TBT 2,5 ms. Es una medición de laboratorio local, no datos de usuarios reales.
- Capturas actuales en `index.html`, con imágenes de 390 y 1440 px.

## Archivos de esta revisión

`src/editorial/Home.astro`, `NuriaProfile.astro`, `Layout.astro`, `Detail.astro`, `PageIntro.astro`, `Individuals.astro`, `Documentation.astro`, `Community.astro`, `BusinessPractice.astro`, `IndustrialScene.astro`, `ProcessSequence.astro`, `Reactor.astro`, `CertificateExample.astro`, `NewsPage.astro`, `guide-content.ts`, `content.json`, `copy.ts`, `phase1.css`; `src/config.ts`; `scripts/verify.mjs`. Los demás cambios anteriores del proyecto se han conservado.

## Ampliación: carbono y recursos gráficos

- Recuperada la sección del carbono dentro de Particulares, con enlace desde Inicio, cronología de 1997/2005/2021, gráfica interactiva y comparación EUA / crédito de carbono / CSR.
- Conservados los nueve valores anteriores. Las ocho medias anuales de 2013–2024 se contrastaron nuevamente con ETC CM 2025/06, sección 1.2, página impresa 7. El punto 2026 de 88,09 € sigue pendiente de confirmación; aparece separado de la curva anual. Se elimina el porcentaje de crecimiento que mezclaba ambos tipos de dato.
- Descargas de la gráfica en SVG y PNG, ES/EN, generadas desde los mismos datos.
- Retiradas las fotos de Núria de cabecera, menú y CTA repetida. Se conservan en su presentación y contacto.
- Espacios para fotos propias centralizados en src/config.ts; instrucciones internas en source-assets/content/own-photos.txt.
- El globo ha dejado su lugar a una reserva CSR animada. El distintivo exacto fucsia/violeta/rojo y la imagen exacta del reactor siguen pendientes de recibir como archivos accesibles. programmeImages permanece vacío; no se han usado las imágenes diferentes encontradas en la referencia. No presentar esta reserva tipográfica como el distintivo original.
- Última comprobación de navegador: correcta en cinco tamaños y ambos idiomas; gráfica (9 puntos), tooltips, teclado, tabla comparativa, pausa y movimiento reducido. Build y SEO correctos. Las puntuaciones Lighthouse anteriores corresponden a la versión previa al cambio del globo.

## 18/11/2026 — Vídeo definitivo y separación de Inicio / El proceso

- Eliminadas del proyecto las copias del vídeo anterior y sus portadas. Conservados los archivos originales en Descargas.
- Nuevo recurso: `public/videos/corsair-proceso.mp4`, a partir del archivo WhatsApp indicado por el usuario; duración 58,39 s. Portada extraída en PNG y copia WebP para la web.
- Inicio se centra en Núria, su acompañamiento y los accesos por perfil; se retiran el vídeo y los dos resúmenes industriales repetidos. Se conserva el ancla impacto en los accesos por perfil.
- El proceso concentra el único reproductor, los cinco pasos, el reactor, la relación kg/CSR y las evidencias. Registro y documentación se unifican, conservando el ancla registro. El cierre enlaza a las dos guías sin repetir sus descripciones.
- Descripción bajo el vídeo conservada en ES/EN. No se han traducido ni modificado los contenidos audiovisuales del MP4 aportado.
- Verificado en navegador a 390 y 1440 px, ES/EN: Inicio sin vídeos, El proceso con un único vídeo, reproducción y avance correctos, sin desbordamiento. El archivo anterior responde 404.
- No quedan párrafos largos idénticos entre el contenido principal de Inicio y El proceso en ninguno de los dos idiomas.
- Build, comprobación SEO y TypeScript correctos. Sin commit ni despliegue.

## Preguntas frecuentes integradas en Inicio

Las siete preguntas completas se muestran ahora al final del contenido principal de Inicio, antes del contacto, en ES y EN. Se elimina su página independiente y su entrada como página en el menú. El pie enlaza directamente a la sección.

Las rutas antiguas /preguntas-frecuentes y /en/faq, incluidas las variantes comprobadas de barra final y .html, redirigen con 301 a /#preguntas y /en#preguntas, conservando parámetros de consulta. Las reglas se han añadido tanto al servidor local como a la configuración de hosting, sin desplegar.

FAQPage se traslada al HTML de Inicio. Sitemap y hreflang mantienen únicamente las páginas vigentes. Build/SEO correctos para 36 páginas bilingües; TypeScript sin errores. Comprobados acordeones con teclado, enlaces del pie, redirecciones, datos estructurados y responsive a 390/1440 px en ambos idiomas; informe faq-verification.json.

## 18/11/2026 — Introducción de Corsair y formulario integrado

Inicio sigue esta jerarquía: hero con identidad personal → introducción breve de Corsair → presentación de Núria → acompañamiento → particulares/empresas → preguntas frecuentes → contacto. Se elimina el CTA final duplicado y la página independiente de contacto.

Nueva página /corsair y /en/corsair: actividad del grupo, fichas de Bangkok 1/2/3, Sa Kaeo y Kaipola, acuerdo de suministro anunciado el 6 de septiembre de 2024 con Shell Chemicals Europe y conexión con el programa CSR. Bangkok 3 aparece en desarrollo según su ficha específica. Fuentes primarias enlazadas y notas en source-assets/content/verification-notes.md.

Cuatro áreas de medios preparadas en companyMedia de src/config.ts: introducción, Bangkok, Kaipola y suministro industrial. Admiten imagen o vídeo, con descripciones ES/EN y poster opcional. Se mantienen ilustraciones hasta recibir recursos autorizados; el vídeo existente no se repite fuera de El proceso.

El formulario mantiene campos, validación, privacidad, atribución y redirección a Gracias. Las rutas /contacto y /en/contact redirigen con 301 a la sección de Inicio, preservando parámetros. Los enlaces comerciales apuntan directamente a la sección; el menú contiene páginas. La barra fija móvil se oculta mientras el formulario está en pantalla.

Verificación: build y SEO correctos para 36 páginas bilingües, tipos sin incidencias, todas las rutas a 360/390/768/1024/1440 px, axe sin incidencias detectadas, selector de idiomas, menú, cookies, reactor, gráfica y filtros correctos. Envío probado con endpoint simulado, sin contactos reales. La conexión real del formulario continúa pendiente de configurar.

Archivos principales: src/editorial/CompanyIntro.astro, Company.astro, CompanyMedia.astro, HomeContact.astro, Home.astro, Detail.astro, Layout.astro, routes.ts, copy.ts, phase1.css, interactions.ts; src/config.ts, src/config/redirects.mjs, src/components/ContactForm.astro; vercel.json; scripts/check-seo.mjs y verify.mjs. Capturas y comprobaciones específicas: company-contact-verification.json.

Sin commit ni despliegue.

## Serie de distintivos CSR

Se sustituye únicamente el rótulo CSR26 · CORSAIR bajo el distintivo principal por una fila pequeña: CSR, CSR21, CSR22, CSR23, CSR24 y CSR25. El CSR26 grande y su animación automática se conservan; también la descripción del proceso.

Cada imagen editada con image_gen queda como PNG transparente en su carpeta pública correspondiente: public/images/brand/csr/, csr21/, csr22/, csr23/, csr24/ y csr25/. Cada una contiene badge.png y una copia ligera badge-small.webp para mostrar a 44 px en móvil o 56 px en escritorio. Los originales y el prompt de cada edición se conservan en source-assets/brand/<distintivo>/. Manifiesto completo: source-assets/brand/csr-series-manifest.json.

Verificados el orden, la transparencia, las seis cargas de imagen, ausencia de desbordamiento y conservación del movimiento principal a 360/390/1440 px en ES/EN. Build y SEO correctos; TypeScript sin incidencias. Sin commit ni despliegue.
