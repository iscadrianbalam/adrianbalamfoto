# Web de Adrian Balam

Para verla en tu computadora, abre `index.html` con doble clic. Haz una copia de la carpeta antes de cambiar algo.

## Publicarla en Vercel

1. Entra a tu cuenta de Vercel y crea un proyecto con esta carpeta. No necesita ningún ajuste: es una página estática, sin comando de compilación.
2. Vercel te dará una dirección, por ejemplo `https://mi-nombre.vercel.app`.
3. Busca `https://TU-DIRECCION.vercel.app` en toda la carpeta y reemplázalo por tu dirección real. Está en las cuatro páginas `.html`, en `robots.txt` y en `sitemap.xml`.
4. Vuelve a subir la carpeta. Sin este paso la página funciona, pero no aparece la imagen al compartir el enlace.

El plan gratuito de Vercel es para uso no comercial. Para tu negocio corresponde el plan Pro.

## Antes de abrirla al público

- Revisa `privacidad.html` y `en/privacy.html`, sobre todo tu domicilio, de preferencia con alguien que conozca del tema legal.
- Confirma que tienes permiso de las personas y marcas que aparecen.

## Qué cambiar y dónde

Cada cambio de texto se hace dos veces: en español y en inglés.

| Qué | Dónde |
|---|---|
| Textos de portada, forma de trabajo, Sobre mí y testimonios | `index.html` y `en/index.html` |
| Títulos de la galería, preguntas del formulario y mensaje de WhatsApp | `js/textos.js` |
| Tu número de WhatsApp | `js/sitio.js` (busca `const WA`) y busca `529851139993` en los archivos `.html` |
| Colores y tamaños de letra | `css/estilos.css` |

## Cambiar una foto

Lo más fácil es guardar la nueva con el mismo nombre y la misma proporción, dentro de `img/`.

- **Tu retrato:** `retrato.webp` (1246 x 1557) y `retrato-800.webp` (800 x 1000).
- **Portada:** `n16.jpg` en computadora y `n14.jpg` en celular. También aparecen en la galería.
- **Foto de los arcos:** `e35-original.jpg` en computadora y `e35.jpg` en celular.
- **Imagen al compartir el enlace:** `compartir.jpg` (1200 x 630).

Para agregar, quitar o reordenar fotos, edita `js/sitio.js`. En `N`, la letra `d` es el orden en computadora y `m` en celular; el signo `|` separa las filas. Cada foto nueva necesita su proporción (ancho entre alto) en `AR`.

Recomendado: 1600 a 2000 px de ancho y menos de 500 KB por foto.

## Cambiar un video

Reemplaza el archivo en `video/` con el mismo nombre: `turismo.mp4`, `bodas.mp4` o `artistas.mp4`. Usa MP4 (H.264) horizontal 16:9, sin sonido y de menos de 10 MB. Su imagen de espera está en `img/`: `v1.jpg`, `v2.jpg` y `v3.jpg`.

Una foto o un video reemplazado puede tardar hasta un día en verse en teléfonos que ya visitaron la página.

## Agregar un testimonio

En `index.html` y `en/index.html` busca `<figure>`, copia uno completo hasta `</figure>`, pégalo debajo y cambia el texto y el nombre.
