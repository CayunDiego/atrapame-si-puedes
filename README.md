# Atrápame si puedes

Juego de persecución por Europa: sos un agente novato de Interpol que sigue a un ladrón ciudad por ciudad, juntando pistas, administrando plata y tiempo (transporte, hoteles, horarios) y aprendiendo banderas, cultura y geografía en el camino.

Este repositorio es el **prototipo web**: todo el código del juego vive en `index.html` y las imágenes de los lugares van en `img/`. Para jugarlo, abrilo en el navegador.

- `index.html`: el juego completo (HTML, CSS y JavaScript sin dependencias).
- `img/`: imágenes de lugares, terminales y sospechosos (ver `img/LEEME.md`). Si falta alguna, el juego dibuja una provisoria.
- `prompts-flow.md`: un prompt listo para Flow por cada imagen que usa el juego. Se genera con `node herramientas/generar-prompts.js`.
- `herramientas/`: scripts de Node que leen los datos del juego.
- `estadisticas-partidas.md`: partidas de prueba jugadas por bots y los ajustes de balance que salieron de ellas.

## Créditos

Contornos de países: [Natural Earth](https://www.naturalearthdata.com/), de dominio público.
