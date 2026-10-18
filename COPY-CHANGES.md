# Ajustes de textos y enlaces de la landing de Núria

Se trabaja sobre la landing existente. No se cambia la variante visual seleccionada, las fotografías, los iconos, las hojas de estilo, las propiedades de estilo, los tamaños o el orden de las secciones.

## Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `.env.example` | Añade las variables de calendario y webhook de n8n; retira la variable antigua de calendario. |
| `lib/site.ts` | Actualiza descripción y FAQ; centraliza el calendario con respaldo #contacto y la URL del webhook. |
| `components/hero.tsx` | Actualiza titular, subtítulo, explicación, microtexto, CTA y etiquetas de la variante guardada. |
| `app/page.tsx` | Actualiza los textos equivalentes de reciclaje, Núria, CSR26, proceso, organizaciones, documentación y contacto; conserva orden y tarjetas. |
| `components/ui.tsx` | Dirige los botones al calendario configurado o al formulario de respaldo. |
| `components/navigation.tsx` | Unifica la reserva en menú y CTA móvil; abrevia el texto visual del menú para pantallas estrechas. |
| `components/professional-links.tsx` | Ajusta las etiquetas de LinkedIn y calendario. |
| `components/footer.tsx` | Actualiza lema, enlace oficial y declaración de sitio independiente; conserva el aviso financiero. |
| `components/contact-form.tsx` | Exige organización y su tipo; actualiza opciones y consentimiento; prepara POST JSON y estados de envío sin cambiar clases. |
| `lib/contact.ts` | Nuevo módulo de datos UTM, consentimiento y envío a n8n con control de errores y tiempo límite. |
| `app/layout.tsx` | Actualiza title, meta description y Open Graph con los textos solicitados. |
| `app/aviso-legal/page.tsx` | Retira lenguaje ajeno al servicio ambiental y refleja el estado configurado del formulario. |
| `app/privacidad/page.tsx` | Actualiza campos obligatorios y explica n8n/UTM cuando se configure; conserva los marcadores legales. |
| `scripts/verify.mjs` | Adapta las comprobaciones de textos, CTA, opciones, campos obligatorios y menú móvil. |
| `README.md` | Actualiza la configuración de reservas y n8n y el contrato de campos del formulario. |
| `COPY-CHANGES.md` | Este informe de entrega, verificaciones y datos pendientes. |

## Alcance visual y adaptaciones

- La comparación con la versión anterior confirma que ningún CSS ni atributo visual existente fue modificado. Las imágenes permanecen intactas.
- Se elimina únicamente el elemento de nota editorial solicitado. No se cambia ninguna clase de los elementos conservados.
- Se añade el selector obligatorio de tipo de organización porque no existía. Es la ampliación del formulario solicitada expresamente; reutiliza las clases existentes.
- «Reserva 15 min» es la abreviatura visual del botón del menú para que quepa en 320 px. Su etiqueta accesible, su destino y los demás CTA mantienen «Reserva 15 minutos».
- Se conservan las nueve secciones y las cantidades de tarjetas: 3 de medición/acción/prueba, 3 de CSR26, 4 pasos, 4 públicos y 3 documentales, además de las 7 FAQ.
- No se crean las secciones de desafío, cita o cercanía que no existen en la estructura aprobada. Sus mensajes se trasladan a los bloques equivalentes sin añadir elementos decorativos.

## Precisiones sobre las fuentes

- La [nota de prensa de Corsair del 6 de septiembre de 2024](https://www.accessnewswire.com/newsroom/en/clean-technology/corsair-to-supply-shell-with-plastic-pyrolysis-oil-from-finland-913812) documenta el acuerdo con Shell y el inicio de operaciones en Tailandia en 2020. Se usa este dato, sin atribuir esa fecha a una planta concreta de Bangkok.
- La [información oficial del programa CSR](https://corsairgroup.com/csr-plastic-credit/) describe 10 créditos por kilo, verificación por Control Union y retirada de créditos para evitar una segunda contabilización. Se precisa «al retirar los créditos», en lugar de afirmar que basta su asignación.
- Los 28 años de trayectoria y los textos personales proceden del documento facilitado por el usuario. Se retira la nota de aprobación editorial solicitada.

## Palabras y enlaces revisados

Se revisan el HTML publicado de la landing y páginas legales, los metadatos y los ALT. No hay enlaces a los dominios antiguos en las páginas ni en los archivos de aplicación. Los identificadores internos de anclas y los documentos históricos del repositorio no son textos comerciales publicados.

El documento contiene instrucciones incompatibles entre sí. Se mantienen únicamente estas expresiones por petición específica:

- «inversión» en la pregunta frecuente 5 y en el aviso financiero conservado del footer y aviso legal.
- «rentabilidad» exclusivamente en la frase negativa de la respuesta 5.
- «adquisición» en la advertencia de neutralidad que se pide mantener literalmente.

Fuera de esas excepciones, la revisión de textos publicados no detecta las palabras prohibidas.

## Configuración pendiente

- `NEXT_PUBLIC_BOOKING_URL`: sin configurar. El destino de respaldo es `#contacto`.
- `NEXT_PUBLIC_N8N_WEBHOOK_URL`: sin configurar. No se envían datos y se conserva la explicación de demostración.
- Cuando se configure n8n, debe aceptar CORS del dominio, validar de nuevo los datos y el consentimiento, aplicar límites y antispam en el servidor y documentar el tratamiento. No se insertan credenciales privadas en variables públicas.
- El éxito se muestra y `generate_lead` se emite solo después de una respuesta satisfactoria del canal configurado. Los errores conservan los datos en pantalla y permiten reintentar.

## Marcadores legales que quedan

### Aviso legal

- Nombre o razón social: `[PENDIENTE]`.
- NIF/CIF: `[PENDIENTE]`.
- Domicilio: `[PENDIENTE]`.
- Correo de contacto: `[PENDIENTE]`.
- Datos registrales, cuando proceda: `[PENDIENTE]`.
- Revisión de condiciones de uso, responsabilidad, legislación aplicable y garantías imperativas.

### Privacidad

- Identidad, identificación fiscal, domicilio, contacto y delegado de protección de datos si corresponde.
- Base jurídica de cada finalidad.
- Proveedores, contratos, alojamiento, transferencias y garantías.
- Plazos y criterios de conservación.
- Canal para las solicitudes sobre datos personales: `[PENDIENTE]`.

### Cookies

- Identidad del responsable y correo de privacidad/cookies.

Los 12 marcadores originales siguen en sus páginas legales; no se inventan esos datos.

## Verificación

- Build de Next.js y comprobación TypeScript correctos.
- Pruebas de navegador a 1440, 1024, 768, 390 y 320 px: navegación, formulario, consentimiento, CTA, opciones y accesibilidad automática sin incidencias detectadas.
- Comparación de hashes CSS y atributos de clase/estilo/tamaños de imagen con la versión anterior.
- Pruebas de envío JSON y UTM mediante respuestas simuladas: éxito, error HTTP y rechazo explícito del canal. No se enviaron datos a servicios externos.
- La revisión automática no equivale a una certificación de accesibilidad ni a una revisión legal.
