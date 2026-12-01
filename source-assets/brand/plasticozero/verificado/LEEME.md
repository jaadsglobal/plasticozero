# PlasticoZero — logo final (cero verificado)

## Qué archivo usar

| Uso | Archivo |
|---|---|
| Cabecera de la web, fondo azul marino | `svg/plasticozero-logo-blanco.svg` |
| Cabecera o secciones con fondo claro | `svg/plasticozero-logo.svg` |
| Pie de página, firma de email, presentaciones (con descriptor) | `svg/plasticozero-logo-descriptor-blanco.svg` / `svg/plasticozero-logo-descriptor.svg` |
| Documentos e impresión a una tinta | `svg/plasticozero-logo-mono.svg` |
| Símbolo suelto (círculo con check) | `svg/plasticozero-simbolo.svg` / `svg/plasticozero-simbolo-blanco.svg` |
| Favicon | `png/favicon.ico` + `svg/favicon.svg` |
| Icono móvil y avatar de redes | `png/apple-touch-icon.png`, `png/icon-192.png`, `png/icon-512.png` |
| Correo, Canva, sitios que no aceptan SVG | carpeta `png/` (600 y 1200 px, fondo transparente) |

En la web usa los **SVG**: son nítidos a cualquier tamaño, pesan muy poco y el texto está convertido a trazos (no depende de fuentes instaladas).

## Código para la web

En el `<head>` de todas las páginas (ES y EN), con los archivos en la raíz pública:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#263D55">
```

Cabecera (fondo azul marino):

```html
<a href="/" class="brand" aria-label="PlasticoZero, inicio">
  <img src="/img/plasticozero-logo-blanco.svg" alt="PlasticoZero" width="271" height="40">
</a>
```

```css
.brand img { height: 40px; width: auto; display: block; }
@media (max-width: 640px) { .brand img { height: 30px; } }
```

Pie de página (versión con descriptor):

```html
<img src="/img/plasticozero-logo-descriptor-blanco.svg" alt="PlasticoZero · Créditos de plástico" width="282" height="56">
```

## Colores

| Nombre | Hex | Uso |
|---|---|---|
| Azul marino | `#263D55` | Texto y contorno del círculo en fondo claro; fondo de la web |
| Azul acero | `#2F7FA8` | Check en fondo claro |
| Salvia | `#E3EDE6` | Relleno del círculo en fondo claro |
| Azul claro | `#8CC8E6` | Check en fondo oscuro |
| Relleno oscuro | `#2F4A66` | Relleno del círculo en fondo oscuro |
| Gris | `#4B5B6B` / `#C9D4DF` | Descriptor en fondo claro / oscuro |

Tipografías: Fraunces SemiBold (logotipo) e Inter SemiBold (descriptor). Ambas con licencia SIL Open Font License, de uso comercial libre. Si la landing usa otra serifa para los titulares, el logo sigue funcionando: va convertido a trazos.

## Reglas básicas

- Margen libre alrededor del logo: como mínimo, el diámetro del círculo.
- Tamaño mínimo: 120 px de ancho para el logo; por debajo, usa solo el símbolo.
- No deformes, no cambies colores, no añadas sombras, brillos ni degradados.
- La versión con descriptor, a partir de 240 px de ancho (por debajo el descriptor no se lee).
