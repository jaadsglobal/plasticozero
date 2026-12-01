# Diagnóstico inicial · PlasticoZero · 23 de noviembre de 2026

## Arquitectura y alcance

Astro 7.4.12, TypeScript, HTML estático con CSS compartido y JavaScript progresivo. Rutas: `src/editorial/routes.ts`; entrada: `src/pages/[...slug].astro`; componentes activos en `src/editorial` y algunos reutilizados de `src/components`. 40 páginas bilingües más 404. Fuentes locales Fraunces/Inter. Vista local Node (`scripts/preview.mjs`), sin conexión de formulario configurada. La marca principal sigue siendo PlasticoZero y Núria su contacto.

Estado inicial ejecutado: build y SEO (incluido multimedia) correctos; TypeScript: 86 archivos, 0 errores/avisos; npm audit: 0 vulnerabilidades conocidas. Hay cambios previos del usuario sin commit: se conservan. No hay script de lint configurado; no se presenta TypeScript como sustituto completo de un linter.

## Hallazgos confirmados y acciones

| ID | Gravedad | Archivo/página | Hallazgo e impacto | Acción |
|---|---|---|---|---|
| F01 | Crítica para publicar | `src/config.ts`, ContactForm | Endpoint vacío: botón de envío desactivado. No se reciben solicitudes reales. | Configurar destino real y comprobar recepción con consentimiento del titular. No fingir validación real con un mock. |
| F02 | Alta | Legal/Privacidad, `.env.example` | Identidad fiscal y domicilio pendientes. | Recibir datos reales y revisión del titular; no redactar un responsable ficticio. |
| F03 | Alta | Formularios y gracias, `src/scripts/client.ts` | El nombre viaja en `?n=` al llegar a gracias; se elimina después, pero ya ha formado parte de la petición y del historial. | Corrección técnica segura: almacenar la personalización en la sesión y mantener URL limpia, con compatibilidad de enlaces antiguos. |
| F04 | Media | `src/pages/robots.txt.ts` | Gracias tiene noindex y, a la vez, bloqueo en robots, que impide leer ese noindex. | Permitir rastreo de gracias y mantener noindex y exclusión del sitemap. |
| F05 | Alta, pendiente de validación | Imágenes de instalaciones, reactor y acuerdo Shell | La procedencia entregada no acredita que todas sean fotografías verificadas de instalaciones reales; algunas derivadas sí constan como edición IA. | Pedir confirmación de procedencia y proponer identificación discreta como ilustración donde corresponda. No alterar ubicaciones/afirmaciones importantes sin aprobación. |
| F06 | Media | Activos PNG y fuentes | Originales grandes; imágenes críticas pendientes de medir con Lighthouse. | Medir antes/después; optimizar formatos y tamaños manteniendo originales, proporciones e identidad. |
| F07 | Media | README, `public/_headers`, servidor preview | Referencias a Next/vercel y pruebas antiguas; no hay `vercel.json` en raíz. La configuración de alojamiento real no está validada. | Documentar arquitectura real; corregir reglas locales seguras; no inventar configuración de un proveedor no elegido. |
| F08 | Media | `scripts/verify.mjs` | Algunas aserciones son anteriores al reactor actual (selector duplicado y sticky retirado). | Ejecutar suite y actualizar solo expectativas obsoletas; mantener comprobaciones funcionales. |
| F09 | Media | Datos estructurados | Fechas de publicación/modificación predeterminadas y fecha de vídeo sin confirmar. | No inventar fechas; presentar propuesta para metadatos editoriales. `PUBLIC_VIDEO_UPLOAD_DATE` debe configurarse con fecha real de primera publicación. |
| F10 | Baja | Dependencias | Astro 7.4.13, sitemap 3.7.6 y Playwright 1.65.1 disponibles; TypeScript 7 requiere migración mayor. Sin avisos de seguridad. | No actualizar paquetes innecesariamente durante esta auditoría. |
| F11 | Baja | Código heredado, `archive`, `.next`, `out` | Coexisten componentes y salidas anteriores. No forman parte de la entrada Astro actual. | Inventariar dependencias; conservar archivos y no eliminar recursos sin probar utilidad. |

## Página de gracias

Existe en `/gracias` y `/en/thank-you`; la ruta se configura en `routes.ts` y el formulario la usa tras una respuesta HTTP satisfactoria. Se probarán estado 200, traducción, noindex, sitemap, personalización y prevención de éxito falso ante error HTTP. Los ensayos del formulario serán simulados: el endpoint real está vacío.

## Plan por impacto y riesgo

1. Medir responsive, accesibilidad, navegación, errores JS, rutas y rendimiento sin alterar producto.
2. Corregir aspectos técnicos reversibles: privacidad de URL de gracias, coherencia robots/noindex, atributos/metadatos ausentes, optimización de entrega de imágenes y fallos reproducibles de accesibilidad.
3. Repetir las pruebas afectadas y el build; comparar mediciones de laboratorio con el mismo equipo/configuración.
4. Entregar informe final y lista separada de decisiones pendientes: endpoint, titular legal, dominio/hosting definitivo, origen de imágenes y cambios relevantes de copy. No publicar, eliminar contenido comercial ni cambiar rutas.

No se afirma cumplimiento legal ni WCAG completo a partir de pruebas automáticas. INP de usuarios y Core Web Vitals de campo requieren datos reales después de publicar.

## Hallazgos ampliados durante las mediciones

- Alta: cuatro índices pequeños en una banda oscura de Particulares no alcanzaban el contraste AA. Corregido con el token claro existente.
- Media: política de cookies compartía title y descripción ES/EN. Corregido sin cambiar su texto legal.
- Baja: faltaban `twitter:image`, `og:image:alt` y `twitter:image:alt`. Añadidos a la plantilla compartida.
- Media: la captura nativa del formulario no declaraba método POST. Se explicita POST y el envío solo se habilita después de instalar el manejador JavaScript, evitando el GET nativo con datos personales si no carga el script.
- Media: CTA móvil «Reservar llamada» conduce al formulario de información, no a un calendario configurado. Propuesta de copy pendiente de aprobación: «Solicitar información».
- Baja: los seis enlaces externos sin respuesta comprobable se distinguen de un 404 real. No se han detectado 404 externos confirmados.
