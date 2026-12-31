# Imágenes del juego

Acá van las imágenes de los lugares, generadas con Flow. La lista completa, con un prompt listo para cada una, está en [`../prompts-flow.md`](../prompts-flow.md).

## Convención de nombres

`img/<ciudad>/<lugar>.webp`, en minúsculas, sin tildes y con guiones:

- **Lugares para investigar:** el nombre del lugar, por ejemplo `img/roma/coliseo.webp` o `img/madrid/museo-del-prado.webp`.
- **Terminales de llegada:** siempre con estos nombres fijos:
  - `aeropuerto.webp`
  - `estacion.webp` (tren)
  - `bus.webp` (terminal de autobuses)
  - `puerto.webp` (ferry)

  Si una terminal ya es un lugar de la ciudad (por ejemplo, el Aeropuerto de Barajas en Madrid), se usa la misma imagen.
- **Banco:** `img/comun/banco.webp` sirve para todas las ciudades.
- **Testigos:** `testigo-<oficio>.webp`, en la carpeta de su ciudad, por ejemplo `img/madrid/testigo-agente-de-aduanas.webp`. Quienes atienden en el banco van de `img/comun/cajero-1.webp` a `cajero-12.webp` y se reparten según la región.
- **Retratos de sospechosos (opcionales):** `img/sospechosos/<nombre>.webp`, cuadrados.

La carpeta de cada ciudad es su clave en el juego. Son 59:

- **Europa (26):** `madrid`, `lisboa`, `paris`, `londres`, `amsterdam`, `berlin`, `praga`, `viena`, `roma`, `atenas`, `santorini`, `estambul`, `ronda`, `malaga`, `sevilla`, `cordobaes`, `granada`, `barcelona`, `valencia`, `edimburgo`, `cardiff`, `york`, `dublin`, `florencia`, `venecia`, `napoles`.
- **América (13):** `nuevayork`, `losangeles`, `toronto`, `mexico`, `habana`, `cartagena`, `lima`, `rio`, `buenosaires`, `cordobaar`, `santiago`, `montevideo`, `panama`.
- **Asia (10):** `tokio`, `pekin`, `bangkok`, `delhi`, `dubai`, `seul`, `kioto`, `mumbai`, `singapur`, `hanoi`.
- **África (7):** `cairo`, `marrakech`, `capetown`, `nairobi`, `dakar`, `zanzibar`, `tunez`.
- **Oceanía (3):** `sidney`, `melbourne`, `auckland`.

## Formato

WebP de 1600×900 (16:9), calidad 80. Los retratos, 512×512; los testigos, 384×384. Si falta una imagen, el juego muestra un dibujo provisorio con la ruta que espera.
