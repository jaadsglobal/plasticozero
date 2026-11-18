# Núria Gelabert · Recuperación de plástico

Landing bilingüe (español de España e inglés internacional) con Next.js App Router, TypeScript y Tailwind CSS 4. Exportación estática para Sites u otro alojamiento estático. Los componentes interactivos se limitan al menú, formulario, preferencias y enlaces con analítica preparada.

## Desarrollo y validación

```sh
npm ci
npm run dev -- --port 3137
npm run typecheck
npm run build
```

El resultado de producción se genera en `out/`. `npm start` sirve ese resultado en `http://127.0.0.1:3137`. Es una vista local; no sustituye el alojamiento de producción. `PORT` permite cambiar el puerto.

Con el servidor local activo, `npm run verify` comprueba la navegación, enlaces internos, formulario sin transmisión de datos, privacidad sin premarcar, consentimiento opcional, metadatos, rutas legales, ausencia de desbordamientos y reglas automáticas WCAG A/AA con axe a 1440, 1024, 768, 390 y 320 px. En macOS utiliza Chrome instalado. En otros sistemas se utiliza el navegador de Playwright; se puede configurar `CHROME_EXECUTABLE`. Las capturas de revisión se escriben en `/tmp/`.

Las comprobaciones automáticas no equivalen a una certificación WCAG ni sustituyen una revisión con tecnologías de asistencia. No se ha realizado una auditoría legal ni una medición de campo de Core Web Vitals.

## Configuración

Copiar `.env.example` a `.env.local` y completar únicamente datos reales. Las variables `NEXT_PUBLIC_*` se incorporan al compilar: volver a ejecutar el build tras cambiarlas.

- `NEXT_PUBLIC_SITE_URL`: origen HTTPS definitivo para canonical, sitemap y Open Graph.
- `NEXT_PUBLIC_LINKEDIN_URL`: perfil profesional autorizado. Por defecto usa https://www.linkedin.com/in/nuria-gelabert/.
- `NEXT_PUBLIC_CONTACT_EMAIL`: correo real. Vacío no crea enlaces ficticios.
- `NEXT_PUBLIC_BOOKING_URL`: calendario autorizado. Vacío mantiene los CTA en el formulario.
- Las rutas `/es/` y `/en/` permiten indexación. El acceso privado del alojamiento se gestiona por separado.

`.openai/hosting.json` conserva la identidad del Site y declara `out` como contenido estático. La vista inicial es privada.

## Contenido pendiente de entrega o aprobación

- Para futuras sustituciones, fotografía de mayor resolución. La sección actual incorpora el retrato facilitado por el usuario, con fondo eliminado mediante la herramienta integrada de imágenes, sobre el fondo marino original. El recorte reconstruye mínimamente las zonas ocultas por otra persona en el original; no es una fotografía de estudio.
- Aprobación de la presentación en primera persona, enfoque editorial y cargo facilitado en el encargo.
- Correo y calendario reales. El perfil de LinkedIn ha sido facilitado por el usuario e incorporado a la presentación, al pie de página y al marcado Person.
- Identificación jurídica del responsable y textos legales definitivos.
- Documentación vigente específica de CSR26: emisión, relación con las actuaciones, registros, retirada, límites, auditorías y alcance de certificados. No se incluyen ratios, precios, cifras de impacto o reconocimientos oficiales.
- Logotipo y fotografías oficiales, con autorización de uso. No se han copiado imágenes corporativas sin autorización.

## Formulario e integración

El formulario **es demostrativo**. Valida en el navegador, incluye un honeypot y muestra una confirmación explícita de validación **sin envío**. No usa localStorage para guardar consultas ni hace peticiones con datos personales. El consentimiento comercial es independiente y opcional. No se inventa un backend operativo.

Para integrar GoHighLevel, n8n, CRM o correo transaccional:

1. Completar responsable, finalidades, bases jurídicas, proveedores, contratos, conservación y transferencias con revisión apropiada.
2. Incorporar un endpoint de servidor propio; la exportación estática actual no ejecuta API Routes. Se puede usar un servicio separado con origen restringido o pasar a alojamiento Next.js con servidor. No exponer webhooks ni claves privadas con `NEXT_PUBLIC_*`.
3. Validar y limitar en el servidor los campos `name`, `email`, `interest`, `organization`, `organizationType`, `phone?`, `message?`, `privacy`, `marketing` y `website` (honeypot). Aplicar límites de tamaño, rate limiting, protección del origen y controles antispam; el honeypot del cliente no basta como protección del servicio.
4. Documentar y registrar el consentimiento necesario con versión del texto y fecha, sin incluir información personal en la analítica. Evitar retención y logs innecesarios.
5. Sustituir la rama demostrativa de `components/contact-form.tsx` por una llamada al endpoint. Solo mostrar «Solicitud enviada» y emitir `generate_lead` después de confirmar recepción real. Conservar el contenido del formulario ante errores y permitir reintento sin duplicar solicitudes.

## Analítica

`lib/analytics.ts` define `cta_click`, `form_start`, `generate_lead`, `click_linkedin`, `click_email` y `click_calendar`. El formulario demostrativo **no emite `generate_lead`**. La cola local `dataLayer` solo recibe eventos tras una elección afirmativa en `/cookies/`; no contiene datos del formulario. No hay GA4/GTM ni scripts externos cargados. Antes de activarlos se requiere un gestor de consentimiento previo a la carga, inventario actualizado y retirada efectiva del consentimiento. La preferencia actual solo prepara el contrato de eventos, sin afirmar una integración activa.

## Fuentes y recursos

Contenido institucional consultado el 18 de octubre de 2026:

- https://corsairgroup.com/: descripción de actividad y pirólisis.
- https://corsairgroup.com/csr-plastic-credit/: descripción general de créditos CSR. No se extrapolan a CSR26 equivalencias o garantías no documentadas específicamente.

La sección de transparencia enlaza las páginas institucionales verificadas y señala expresamente que la documentación específica de CSR26 está pendiente. La información técnica de pirólisis se puede consultar en https://corsairgroup.com/pyrolysis/. Las descripciones atribuidas a Corsair no constituyen una verificación independiente. No se incluye marcado Organization porque no se han validado datos suficientes para ello. Person usa el nombre y cargo facilitados; FAQPage refleja exactamente el contenido visible.

Fotografías ilustrativas de Unsplash, descargadas e incluidas localmente:

- Olas: https://images.unsplash.com/photo-1500375592092-40eb2168fd21 (ID del recurso: `photo-1500375592092-40eb2168fd21`).
- Océano: ID `photo-1518837695005-2083093ee35b`, https://images.unsplash.com/photo-1518837695005-2083093ee35b.
- Recogida de residuos: ID `photo-1618477462146-050d2767eac4`, https://images.unsplash.com/photo-1618477462146-050d2767eac4.
- Referencia de contenedores (no utilizada en la web): ID `photo-1611284446314-60a58ac0deb9`.

Los originales se conservan en `source-assets/photos/`; los archivos WebP de producción están en `public/images/` (las tres fotografías ambientales originales suman aproximadamente 302 KB, además del retrato y la imagen de prueba). No se presentan como actuaciones de Corsair. Revisar el permiso de uso y cualquier derecho de terceros antes de una campaña pública. Manrope se sirve localmente mediante `@fontsource/manrope`; su licencia se incluye en el paquete. Iconos Lucide, sin logotipos o certificaciones inventados.

`next/image` aporta dimensiones de contenedor, carga diferida y priorización del hero. La exportación estática usa imágenes preoptimizadas en lugar del optimizador de servidor. Open Graph se genera durante la compilación con `next/og`. Los fondos y fotografías decorativos tienen texto alternativo vacío, y la imagen informativa incluye descripción y atribución ilustrativa visible.

## Retrato de Núria

Recorte transparente de la imagen facilitada por el usuario, preparado con la herramienta integrada de edición de imágenes. PNG original del recorte: `source-assets/photos/nuria-cutout.png`. Versión WebP con alfa para la web: `public/images/nuria-cutout.webp`. Prompt utilizado: `source-assets/photos/nuria-cutout-prompt.txt`. La fotografía marina y su tonalidad original se conservan como capa de fondo en la sección Sobre Núria.

## Prueba reversible de cabecera

El diseño anterior del océano se conserva en `globals.css` y utiliza `waves.webp`. `lib/hero.ts` selecciona la variante: `ocean` utiliza la fotografía del océano y la paleta turquesa; `csr26` permite recuperar la composición de prueba inspirada en la referencia del usuario. La revisión editorial más reciente utiliza `ocean`, de acuerdo con la identidad azul océano, turquesa y blanco solicitada. Ambas comparten exactamente los textos y los CTA mediante `components/hero.tsx`. Los ajustes de la prueba están aislados en `app/hero-trial.css`. Para alternar la composición basta con cambiar `HERO_STYLE` y compilar; no es necesario revertir la fotografía de Núria ni otras mejoras. La imagen conceptual generada se conserva en `source-assets/photos/hero-csr26-trial.png`, y el WebP usado en la página en `public/images/hero-csr26-trial.webp`. Prompt: `source-assets/photos/hero-csr26-trial-prompt.txt`. No se incorporan el sello de certificación ni las afirmaciones de neutralidad de la referencia.

## Optimización B2B de contenido y conversión

Se conserva el proyecto, la arquitectura y los componentes existentes. La nueva estructura es: hero, Corsair Group, Núria, CSR26, proceso, organizaciones, transparencia, FAQ, contacto y footer. Se eliminan las secciones repetidas de desafío, conversación y CTA final. La foto de recogida de residuos se incorpora a la explicación del proyecto y el retrato mantiene su fondo marino.

El contenido sigue el nuevo documento facilitado por el usuario. El hero explica la propuesta de valor, los CTA principales usan «Hablar con Núria» y apuntan al mismo formulario. La explicación específica de CSR26 conserva su CTA informativo al mismo destino. En móvil, el proceso pasa a una línea de tiempo vertical.

El formulario exige nombre, correo, empresa u organización, tipo de organización e interés, además de la aceptación de privacidad. Teléfono y mensaje son opcionales. Se retiran cargo y tipo de organización para minimizar datos. El consentimiento comercial sigue sin premarcar y separado. La demostración valida el nombre sin espacios vacíos, los campos nativos y el honeypot; no realiza envíos ni genera leads ficticios. La integración real y la información legal definitiva siguen pendientes.

Las tarjetas documentales enlazan la web corporativa y la información técnica de pirólisis. La tercera tarjeta indica que la documentación específica de CSR26 está pendiente de verificación, sin botón simulado. El enlace general del programa CSR se identifica expresamente como información general. No se incorporan ratios, certificaciones, reconocimiento oficial, precios ni promesas de neutralidad.

Las pruebas de navegador verifican el nuevo orden, el texto del hero, el JSON-LD de FAQ frente al contenido visible, el proceso vertical móvil, la navegación, los campos opcionales vacíos, la protección frente a nombres vacíos y el honeypot, además de controles de accesibilidad automáticos. La metadata, Open Graph y la privacidad se actualizan al contenido y formulario actuales. El sitio permanece privado y sin indexación hasta completar la revisión legal y la activación de contacto.

## Configuración de reservas y n8n

`NEXT_PUBLIC_BOOKING_URL` configura el calendario y, si está vacía, las reservas llevan a `#contacto`. `NEXT_PUBLIC_N8N_WEBHOOK_URL` configura la recepción de consultas: sin URL se mantiene la demostración sin envío; con URL se envía POST JSON, consentimiento y los parámetros UTM. Las respuestas no satisfactorias no generan confirmación ni el evento `generate_lead`. El webhook debe aceptar CORS desde el dominio del sitio y validar de nuevo campos, consentimiento y controles antispam en su servidor. La URL es pública por definición de `NEXT_PUBLIC_*`; no incluir claves privadas. Ambos valores se fijan al compilar. El diseño, las imágenes y las hojas de estilo no se modifican en esta revisión de textos.


## Internacionalización ES/EN

- `locales/es.json` y `locales/en.json`: diccionarios revisables; las claves de contenido conservan la frase española para facilitar la edición. `lib/i18n.ts` centraliza traducción y rutas. No hay traducción remota ni dependencias nuevas.
- `app/[lang]`: HTML estático para `/es/`, `/en/` y las páginas legales y de confirmación en cada idioma. El atributo `lang`, el contenido, las FAQ y los metadatos están presentes sin ejecutar JavaScript. `components/i18n-provider.tsx` suministra el idioma también durante el prerenderizado de los componentes interactivos.
- El selector conserva ruta, parámetros de atribución y sección; guarda `ng-language` en localStorage y en una cookie técnica SameSite=Lax de un año. El formulario mantiene los valores originales de las opciones para no cambiar el contrato con n8n.
- `lib/locale-detection.mjs`: se aplica exclusivamente a URLs neutrales. Prioridad: cookie manual válida, idioma de mayor preferencia en Accept-Language, inglés por defecto. Un idioma principal distinto de español conduce a inglés. Nunca se redirige una ruta con prefijo ES/EN.
- `npm start` sirve `out/` y responde 307 en la raíz y las rutas legales antiguas; conserva los parámetros, usa `Vary: Accept-Language, Cookie` y evita cachear la detección.
- `vercel.json` configura la exportación estática más `api/locale.js` para la misma detección 307. Las reglas de detección preceden al sistema de archivos para evitar que el index neutral las anule. La configuración y función se verifican localmente; no se ha desplegado en Vercel.
- Sites conserva su manifiesto estático. En Sites o en un servidor puramente estático sin lógica de petición, la entrada neutral usa `location.replace` y ofrece enlaces ES/EN sin JavaScript. Ese fallback no emite un estado HTTP 307; para detección HTTP se necesita la configuración del servidor local, Vercel o una regla equivalente del proveedor. El contenido de ambas rutas sí funciona sin JavaScript en todos los casos.
- `npm run dev` mantiene el servidor Next original y usa el fallback de navegador en las rutas neutrales. Para comprobar los estados HTTP reales: `npm run build` y `npm start`.
- Canonical propia, hreflang es/en/x-default, Open Graph y Twitter localizados en `lib/locale-metadata.ts`. Sitemap con ocho URLs 200, sin confirmaciones; robots permite las dos versiones. `NEXT_PUBLIC_SITE_URL` debe corresponder al origen definitivo antes de publicar.

## Gráfica del carbono guardada y traducible

Se utiliza la **segunda imagen aportada**, de línea roja, con nueve años seleccionados. La versión editable se guarda en `public/charts/carbon-history-es.svg` y `public/charts/carbon-history-en.svg`. Es una reproducción vectorial, no el archivo binario original de la captura. Los SVG se regeneran con `node scripts/export-carbon-chart.mjs`, también durante el build.

`data/carbon-history.json` es la única fuente numérica; `lib/carbon-chart.mjs` comparte formato, curva, etiquetas y exportación. `components/carbon-chart.tsx` integra la gráfica en la landing, con descripciones, tooltips nativos, tabla accesible y descargas. Los textos y las fuentes se traducen con los mismos diccionarios; los valores no cambian al cambiar de idioma.

Los valores 2013–2024 se contrastaron con ETC CM Report 2025/06, sección 1.2, página impresa 7 (https://www.eionet.europa.eu/etcs/etc-cm/products/etc-cm-report-2025-06). El dato de 2026 (88,09 € a 14 de septiembre) se conserva de la imagen y queda identificado como dato puntual pendiente de contraste; no se atribuye al informe de 2025 ni se presenta como media anual. La variación se calcula con los valores guardados: aproximadamente +1.934 %, en lugar de copiar el redondeo de la imagen. Los años seleccionados se muestran equiespaciados, como en la referencia. Se mantiene la distinción entre EU ETS y CSR26.

## Comprobaciones bilingües

`npm run verify` ejecuta `scripts/verify-i18n.mjs` contra `http://127.0.0.1:3137` (o `TEST_URL`). Comprueba traducciones, detección y cookies, función de Vercel sin despliegue, rutas directas, metadatos sin JS, canonical, hreflang, sitemap, robots, gráfico y sus descargas, cambio de idioma con sección, recargas, formulario demostrativo, enlaces de contacto, menú móvil y consentimiento. Comprueba ambos idiomas a 320, 390, 480, 768, 1024, 1280 y 1440 px; incluye axe en móvil y ausencia de errores JavaScript. Las pruebas del formulario interceptan solicitudes POST para evitar enviar consultas reales.

Pendientes ajenos a i18n: datos legales del responsable, configuración real de webhook/correo/calendario y comprobación del dato puntual de carbono de 2026. La prueba no transmite datos a servicios comerciales.

## Paleta corporativa de referencia

Los colores se centralizan en `data/brand-colors.json`; `scripts/export-palette.mjs` genera `app/palette.css` y se ejecuta al iniciar desarrollo y al compilar. La misma fuente se importa en la gráfica y en la exportación de imágenes para compartir. Los cuatro archivos CSS existentes mantienen la composición y utilizan variables y mezclas derivadas para fondos, bordes, sombras y estados.

Paleta de referencia elegida: marino `#071D36`, blanco `#FFFFFF`, verde ambiental `#49A87B`, azul `#168DB0` y gris `#252D35`. Para texto sobre blanco se usan variantes accesibles: azul `#126F8A` y verde `#2D7554`. El hover de botones mezcla el azul con un 15 % de marino para mantener contraste con texto blanco. Las tarjetas son blancas, con superficies secundarias `#F5F8FA` y divisores `#E2E8EE`.

Se revisaron la web pública https://corsairgroup.com/ y su hoja https://corsairgroup.com/wp-content/uploads/elementor/css/post-6.css. En esta última se observaron las variables de presentación primaria `#203F5B` y secundaria `#0A757F`; no se ha encontrado un manual corporativo que acredite los HEX propuestos como oficiales. Se conserva la paleta de referencia solicitada, inspirada en la combinación de azul, azul verdoso y blanco del sitio, con la identidad y el logotipo de Núria.

La gráfica conserva sus nueve observaciones y formatos ES/EN. Usa línea y puntos azules, sombreado azul suave, fondo blanco, ejes marinos y cuadrícula gris clara. Los puntos de la landing muestran tooltips al pasar el ratón, pulsar o enfocar; las flechas del teclado recorren los años y Escape cierra el tooltip. La tabla y las descargas SVG siguen disponibles. La versión SVG descargable mantiene toda la información sin depender de JavaScript.

## Contenido definitivo: «Del carbono al plástico»

El archivo entregado por el usuario queda conservado en `source-assets/content/definitive-es.txt`. `data/landing-content.json` contiene íntegros los 17 bloques de contenido (143 entradas, incluidos títulos y etiquetas) que componen la introducción, las seis secciones, las posibilidades de uso y el contacto. `locales/es.json` conserva la redacción española y `locales/en.json` contiene su traducción completa al inglés.

Se mantienen los párrafos y su orden. Las únicas adaptaciones dentro de esos bloques son la eliminación de la atribución de marca Tentoni en la fuente del gráfico y dos frases de contacto para identificar a Núria. La navegación y el pie conservan la identidad y los datos de Núria; no se publican el nombre, número de empresa ni domicilio de Tentoni. La fuente entregada se conserva únicamente como recurso de proyecto, fuera de `public`.

Las tres preguntas finales se mantienen literalmente. El archivo no incluye sus respuestas; el acordeón remite a los apartados originales relacionados, sin añadir respuestas ni datos comerciales. Se retira el antiguo marcado FAQ con respuestas que ya no corresponden al texto publicado. La gráfica conserva sus datos, interacción y nota diferenciada de 2026. Las imágenes originales y las integraciones de contacto se conservan.

`node scripts/verify-content.mjs` coteja automáticamente cada entrada contra el archivo fuente, con las tres adaptaciones identificadas. `npm run verify` añade la comprobación de que el contenido completo ES/EN está presente en el HTML, las seis secciones y los cuatro pasos están en orden y no aparecen datos de Tentoni ni el antiguo hero. También comprueba la traducción de las opciones y validaciones del formulario.

## Página principal restaurada y recorrido adicional

La página principal (`/es/` y `/en/`) recupera el contenido original de Núria: presentación, Corsair Group, créditos CSR26, proceso, organizaciones, documentación, siete preguntas frecuentes y contacto. Conserva los colores corporativos, la gráfica, las traducciones y las correcciones del formulario.

«Del carbono al plástico» se publica como página adicional en `/es/del-carbono-al-plastico/` y `/en/del-carbono-al-plastico/`. Mantiene íntegro el texto de referencia, sus seis secciones y su propia navegación. Los enlaces se encuentran en la sección CSR26 de la principal y en el pie de página. El logotipo vuelve a la principal y el selector ES/EN mantiene la página correspondiente. El slug se comparte entre idiomas para preservar las rutas equivalentes.

`components/content/home.tsx` y `components/hero.tsx` contienen la presentación original; `components/content/carbon-journey.tsx` y `components/journey-hero.tsx` contienen el recorrido adicional. Las FAQ originales tienen su marcado estructurado en la principal; la página adicional utiliza marcado WebPage propio y conserva sus preguntas sin inventar respuestas. El sitemap incluye las diez URLs indexables y la página adicional dispone de canonical y hreflang propios.
