# Atrápame si puedes

Juego de persecución por Europa: sos un agente novato de Interpol que sigue a un ladrón ciudad por ciudad, juntando pistas, administrando plata y tiempo (transporte, hoteles, horarios) y aprendiendo banderas, cultura y geografía en el camino.

Este repositorio es el **prototipo web**: todo el código del juego vive en `index.html` y las imágenes de los lugares van en `img/`. Para jugarlo, abrilo en el navegador.

- `index.html`: el juego completo (HTML, CSS y JavaScript sin dependencias).
- `img/`: imágenes de lugares, terminales y sospechosos (ver `img/LEEME.md`). Si falta alguna, el juego dibuja una provisoria.
- `prompts-flow.md`: un prompt listo para Flow por cada imagen que usa el juego. Se genera con `node herramientas/generar-prompts.js`.
- `prompts-prueba.md`: tanda de prueba de 6 imágenes para probar el estilo propio antes de generar todas.
- `herramientas/importar-imagenes.js`: pasa las imágenes de Flow (en `img/_nuevas/`, con nombre `ciudad-lugar`) a WebP 1600×900 en su carpeta. Necesita ffmpeg.
- `herramientas/`: scripts de Node que leen los datos del juego.
- `estadisticas-partidas.md`: partidas de prueba jugadas por bots y los ajustes de balance que salieron de ellas.

## Créditos

Contornos de países: [Natural Earth](https://www.naturalearthdata.com/), de dominio público.

## Instalar en el celular (PWA)

El juego es instalable: en Android/Chrome aparece "Instalar app" (o menú ⋮ → *Agregar a la pantalla principal*); en iPhone/Safari, Compartir → *Agregar a inicio*. Una vez abierto con conexión, las imágenes que viste quedan guardadas y se puede volver a jugar sin internet. Necesita servirse por https (GitHub Pages sirve) — no funciona abriendo el archivo con `file://`.
Archivos: `manifest.webmanifest`, `sw.js` y `icons/`. Si agregás archivos base nuevos, subí `VERSION` en `sw.js`.

## Jugar online

https://cayundiego.github.io/atrapame-si-puedes/
