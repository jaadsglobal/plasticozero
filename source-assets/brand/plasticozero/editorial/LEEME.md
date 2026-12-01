# PlasticoZero — logo final (editorial)

## Qué archivo usar

| Uso | Archivo |
|---|---|
| Cabecera de la web, fondo azul marino | `svg/plasticozero-logo-blanco.svg` |
| Cabecera o secciones con fondo claro | `svg/plasticozero-logo.svg` |
| Pie de página, firma de email, presentaciones (con descriptor) | `svg/plasticozero-logo-descriptor-blanco.svg` / `svg/plasticozero-logo-descriptor.svg` |
| Documentos e impresión a una tinta | `svg/plasticozero-logo-mono.svg` |
| Monograma «PZ» (avatar de redes, sellos) | `svg/plasticozero-monograma.svg` |
| Favicon | `png/favicon.ico` + `svg/favicon.svg` |
| Icono móvil | `png/apple-touch-icon.png`, `png/icon-192.png`, `png/icon-512.png` |
| Correo, Canva, sitios que no aceptan SVG | carpeta `png/` (600 y 1200 px, fondo transparente) |

En la web usa los **SVG**: nítidos a cualquier tamaño, muy ligeros y con el texto convertido a trazos (no dependen de fuentes instaladas).

## Código para la web

En el `<head>` de todas las páginas (ES y EN):

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#263D55">
```

Cabecera (fondo azul marino):

```html
<a href="/" class="brand" aria-label="PlasticoZero, inicio">
  <img src="/img/plasticozero-logo-blanco.svg" alt="PlasticoZero" width="261" height="40">
</a>
```

```css
.brand img { height: 40px; width: auto; display: block; }
@media (max-width: 640px) { .brand img { height: 30px; } }
```

Pie de página (con descriptor):

```html
<img src="/img/plasticozero-logo-descriptor-blanco.svg" alt="PlasticoZero · Créditos de plástico" width="268" height="56">
```

## Colores

| Nombre | Hex | Uso |
|---|---|---|
| Azul marino | `#263D55` | «Plastico» en fondo claro; fondo de la web |
| Azul acero | `#2F7FA8` | «Zero» y línea del descriptor en fondo claro |
| Azul claro | `#8CC8E6` | «Zero» y línea en fondo oscuro |
| Gris | `#4B5B6B` / `#C9D4DF` | Descriptor en fondo claro / oscuro |
| Tinta | `#1B2A3A` | Versión monocromo |

Tipografías: Fraunces SemiBold, redonda y cursiva (logotipo), e Inter SemiBold (descriptor). Licencia SIL Open Font License, uso comercial libre.

## Reglas básicas

- Margen libre alrededor del logo: como mínimo, la altura de la «P».
- Tamaño mínimo: 120 px de ancho; por debajo, usa el monograma «PZ».
- La versión con descriptor, a partir de 240 px de ancho.
- No deformes, no cambies colores, no añadas sombras, brillos ni degradados.
