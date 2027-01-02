# Atrápame si puedes

Juego de persecución por 59 ciudades de Europa, América, Asia, África y Oceanía: sos un agente novato de Interpol que sigue a un ladrón ciudad por ciudad, juntando pistas, administrando plata y tiempo (transporte, hoteles, horarios) y aprendiendo banderas, cultura y geografía en el camino.

Este repositorio es el **prototipo web**: todo el código del juego vive en `index.html` y las imágenes de los lugares van en `img/`. Para jugarlo, abrilo en el navegador.

- `index.html`: el juego completo (HTML, CSS y JavaScript sin dependencias).
- `img/`: imágenes de lugares, terminales, testigos y sospechosos (ver `img/LEEME.md`). Si falta alguna, el juego dibuja una provisoria.
- `herramientas/generar-prompts.js`: escribe un prompt listo para Flow por cada imagen que usa el juego. Se corre con `node herramientas/generar-prompts.js <carpeta>`, y los deja en esa carpeta.
- `herramientas/importar-imagenes.js`: pasa las imágenes de Flow (en `img/_nuevas/`, con nombre `ciudad-lugar`) a WebP 1600×900 en su carpeta. Las planchas de testigos (`testigos-01.png`, `testigos-02.png`...) las corta en 9 rostros de 384×384. Necesita ffmpeg.
- `herramientas/testigos.js`: cómo es cada testigo y cada cajero del banco, y el pedido para generar sus rostros.
- `herramientas/`: scripts de Node que leen los datos del juego.

## Las pistas

En cada ciudad hay 4 testigos: los 3 lugares y el banco. Lo que dicen sale de un banco de pistas mucho más grande:

- **Por ciudad:** unas 20 en `cl`, dentro de cada ciudad de `C` (en `index.html`). Cada una es `['Tema','Texto.']`.
- **Por país:** `CC`, solo para los países con varias ciudades en el juego. No dicen la ciudad: las da el primer testigo.
- **Disfraces, frases sobre el sospechoso y del banco:** `DIS`, `TRS` y `BNK`. Lo que responde quien no vio nada está en `NADA`.
- **El aviso del robo:** cómo fue (`MODUS`), la tarjeta que quedó en la vitrina (`NOTE`) y lo que te dice la jefa según tu rango (`BOSS`).

El juego recuerda qué pistas escuchaste (en el navegador, clave `atrapame-pistas`). Cuando vuelve a tocar una ciudad, salen primero las que nunca oíste; si ya las oíste todas, las más viejas. Con los avisos hace lo mismo: no repite ciudad, forma de robo, tarjeta ni saludo hasta que salieron todos, y el ladrón de un caso no vuelve en los tres siguientes. Reiniciar la carrera no borra esa memoria.

Para sumar pistas alcanza con agregar renglones a la lista. Conviene que el texto no nombre la ciudad, que sirva para una sola y que no diga si el sospechoso es hombre o mujer.

## El encuentro

Cuando alcanzás al ladrón hay tres personas en el lugar, con la cara tapada, y tenés que señalar a una. Es de memoria: en esa pantalla no se muestra ninguna pista. Cada persona lleva un disfraz y deja ver tres rasgos, y comparte uno solo con cada una de las otras dos, así que no se adivina por descarte. El ladrón sigue con el disfraz de la parada anterior.

El primer error te cuesta €150 del premio y podés señalar otra vez. Con el segundo, se escapa. Si no tenés orden de arresto, no hay encuentro: se va.

Cada disfraz de `DIS` tiene su dibujo en `ROPA`, en el mismo orden. Si sumás uno, sumalo en las dos listas. Lo que se ve de cada rasgo está en `VISTO`.

## El caso se guarda solo

Después de cada acción, el caso abierto queda guardado en el navegador (clave `atrapame-caso`). Si cerrás la página, o si el celular la cierra por su cuenta, al volver la central te ofrece seguirlo desde donde estaba. Reiniciar la carrera borra el caso y todo tu progreso, pero antes pregunta.

## Créditos

Contornos de países: [Natural Earth](https://www.naturalearthdata.com/), de dominio público.

Banderas: [Flagpedia](https://flagpedia.net/), de dominio público.

## Instalar en el celular (PWA)

El juego es instalable: en Android/Chrome aparece "Instalar app" (o menú ⋮ → *Agregar a la pantalla principal*); en iPhone/Safari, Compartir → *Agregar a inicio*. Una vez abierto con conexión, las imágenes que viste quedan guardadas y se puede volver a jugar sin internet. Necesita servirse por https (GitHub Pages sirve) — no funciona abriendo el archivo con `file://`.
Archivos: `manifest.webmanifest`, `sw.js` y `icons/`. Si agregás archivos base nuevos, subí `VERSION` en `sw.js`.

## Jugar online

https://cayundiego.github.io/atrapame-si-puedes/
