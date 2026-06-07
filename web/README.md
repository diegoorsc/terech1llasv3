# Terechillas del Choapa — Sitio Web Delibera 2026

Sitio estático para presentar la Iniciativa Juvenil de Ley del equipo Terechillas del Choapa,
Colegio Santa Teresa de Illapel, Torneo Delibera XV (BCN, 2026).

## Agregar las fotos del equipo

Guarda las fotos de cada integrante dentro de la carpeta `images/` con estos nombres exactos:

| Archivo                        | Integrante      |
|-------------------------------|-----------------|
| `images/sofia-carvajal.jpg`   | Sofía Carvajal  |
| `images/sofia-trigo.jpg`      | Sofía Trigo     |
| `images/diego-salas.jpg`      | Diego Salas     |
| `images/florencia-dabed.jpg`  | Florencia Dabed |

- Formato: `.jpg` o `.jpeg` (puedes cambiar la extensión en index.html si usas `.png`)
- Tamaño recomendado: al menos 600×450 px
- La foto se recorta automáticamente a proporción 4:3 centrada en la parte superior

Si no hay foto, la tarjeta igual se muestra bien con las iniciales del nombre.

## Abrir localmente

Abre `index.html` directamente en el navegador. No requiere servidor.

## Publicar gratis en GitHub Pages

1. Crea un repositorio en GitHub (puede ser privado o público)
2. Sube la carpeta `web/` al repositorio
3. Ve a **Settings → Pages → Source** y selecciona la rama `main` y carpeta `/` (o `/web` si subiste solo esa carpeta)
4. GitHub te dará una URL como `https://tu-usuario.github.io/nombre-repo/`

## Publicar gratis en Netlify

1. Ve a [netlify.com](https://netlify.com) e inicia sesión
2. Arrastra y suelta la carpeta `web/` directamente en el panel de Netlify
3. Netlify genera una URL al instante (puedes personalizarla)

## Estructura de archivos

```
web/
├── index.html      — estructura y contenido
├── styles.css      — diseño y estilos
├── script.js       — interactividad (nav, animaciones, gráfico)
├── images/         — fotos del equipo (agregar manualmente)
└── README.md       — este archivo
```
