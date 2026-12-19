# Prompts para Flow

Una imagen por cada lugar del juego, en estilo de fotografía realista. Copiá el bloque de cada una, pegalo en Flow y guardá el resultado con el nombre de **Archivo** (la carpeta `img/` va al lado de `index.html`).

- **Formato:** paisaje 16:9 para lugares y terminales; cuadrado 1:1 para los retratos.
- **Resolución:** generá en 1920×1080 (retratos 1024×1024) y exportá a **WebP de 1600×900, calidad 80** (unos 150–250 KB). Los retratos, a 512×512. Sirven [Squoosh](https://squoosh.app) o `cwebp -q 80 -resize 1600 900 entrada.png -o salida.webp`.
- **Estilo:** todos los prompts terminan con el mismo bloque de estilo para que las imágenes combinen. Si cambiás el estilo, cambialo en `herramientas/generar-prompts.js` y volvé a generar este archivo.
- **Fotos realistas:** los lugares van como fotografía real (por ejemplo, la T4 de Barajas con su techo ondulado de bambú y los pilares amarillos), con una gradación de color cálida para que combinen con la estética de expediente. Los retratos de sospechosos van ilustrados, en estilo noir.
- **De día:** pedí siempre la versión diurna. De noche el juego la oscurece solo.
- **Si falta una imagen** el juego muestra un dibujo provisorio con la ruta que espera, así que podés ir sumándolas de a poco.
- Los prompts están en inglés porque Flow reconoce mejor los monumentos así.

Este archivo se genera con `node herramientas/generar-prompts.js`: si agregás ciudades o lugares al juego, sumá su descripción en ese script y volvé a correrlo.

**Total: 142 imágenes.**

## Madrid (España)

### 1. Aeropuerto de Barajas · Madrid

Archivo: `img/madrid/aeropuerto.webp`

```text
Madrid-Barajas Airport Terminal 4S check-in hall, the long undulating bamboo-slat ceiling with round skylights, held by bright yellow Y-shaped steel columns on angled concrete bases, rows of check-in counters and a polished stone floor, symmetrical view down the hall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 2. Museo del Prado · Madrid

Archivo: `img/madrid/museo-del-prado.webp`

```text
The Prado Museum in Madrid, neoclassical facade with columns and the bronze statue of Velázquez in front, tree-lined Paseo del Prado. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 3. Mercado de San Miguel · Madrid

Archivo: `img/madrid/mercado-de-san-miguel.webp`

```text
Mercado de San Miguel in Madrid, early 20th-century iron-and-glass market hall, warm light, tapas counters and hanging hams inside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 4. Estación Sur de Autobuses · Madrid (llegada)

Archivo: `img/madrid/bus.webp`

```text
Estación Sur de Autobuses in Madrid, a busy modern intercity bus terminal with rows of coaches at numbered bays. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 5. Estación de Atocha · Madrid (llegada)

Archivo: `img/madrid/estacion.webp`

```text
Madrid Atocha railway station, the historic iron-and-glass shed with its lush tropical garden of palm trees inside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Lisboa (Portugal)

### 6. Aeropuerto Humberto Delgado · Lisboa

Archivo: `img/lisboa/aeropuerto.webp`

```text
Lisbon Humberto Delgado Airport, terminal facade with the control tower and aircraft on the apron, Atlantic light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 7. Casa de fado en Alfama · Lisboa

Archivo: `img/lisboa/casa-de-fado-en-alfama.webp`

```text
A cozy fado house in the Alfama district of Lisbon at dusk, stone arches, azulejo tiles, a Portuguese guitar on a chair, candlelit tables. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 8. Torre de Belém · Lisboa

Archivo: `img/lisboa/torre-de-belem.webp`

```text
Belém Tower in Lisbon, the ornate Manueline limestone fortress standing in the Tagus river. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 9. Terminal de Sete Rios · Lisboa (llegada)

Archivo: `img/lisboa/bus.webp`

```text
Sete Rios bus terminal in Lisbon, intercity coaches parked under a simple modern canopy, palm trees nearby. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 10. Estación de Oriente · Lisboa (llegada)

Archivo: `img/lisboa/estacion.webp`

```text
Lisbon Oriente station by Santiago Calatrava, white steel canopy shaped like a forest of palm trees over the platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## París (Francia)

### 11. Gare du Nord · París

Archivo: `img/paris/estacion.webp`

```text
Gare du Nord in Paris, the grand 19th-century stone facade crowned with statues of cities, taxis in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 12. Museo del Louvre · París

Archivo: `img/paris/museo-del-louvre.webp`

```text
The Louvre Museum in Paris, the glass pyramid in the Cour Napoléon framed by the palace wings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 13. Café en Montmartre · París

Archivo: `img/paris/cafe-en-montmartre.webp`

```text
A classic café terrace in Montmartre, Paris, wicker chairs on a cobbled street, the white dome of Sacré-Cœur in the background. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 14. Aeropuerto Charles de Gaulle · París (llegada)

Archivo: `img/paris/aeropuerto.webp`

```text
Paris Charles de Gaulle Airport Terminal 1, the circular concrete building with crisscrossing glass tube escalators. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 15. Terminal de buses de Bercy · París (llegada)

Archivo: `img/paris/bus.webp`

```text
The Paris Bercy-Seine coach station, intercity buses parked beside the Seine with Parisian apartment buildings behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Londres (Reino Unido)

### 16. Aeropuerto de Heathrow · Londres

Archivo: `img/londres/aeropuerto.webp`

```text
London Heathrow Airport Terminal 5, enormous glass and steel hall with a wavy roof, aircraft tails outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 17. Museo Británico · Londres

Archivo: `img/londres/museo-britanico.webp`

```text
The British Museum in London, the Great Court with its spectacular glass-and-steel tessellated roof around the round Reading Room. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 18. Mercado de Camden · Londres

Archivo: `img/londres/mercado-de-camden.webp`

```text
Camden Market in London, colorful shopfronts with giant sculptures, Regent's Canal lock and brick warehouses. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 19. Victoria Coach Station · Londres (llegada)

Archivo: `img/londres/bus.webp`

```text
Victoria Coach Station in London, art-deco building and coaches lined up at the gates. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 20. Estación de St Pancras · Londres (llegada)

Archivo: `img/londres/estacion.webp`

```text
St Pancras International in London, red-brick Victorian gothic hotel facade and the vast blue iron train shed. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 21. Puerto de Harwich · Londres (llegada)

Archivo: `img/londres/puerto.webp`

```text
Harwich International Port in England, a large ferry docked at the terminal on a grey North Sea morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Ámsterdam (Países Bajos)

### 22. Estación Central · Ámsterdam

Archivo: `img/amsterdam/estacion.webp`

```text
Amsterdam Centraal station, neo-renaissance red-brick facade with twin towers, trams and bicycles in front, canal water. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 23. Museo Van Gogh · Ámsterdam

Archivo: `img/amsterdam/museo-van-gogh.webp`

```text
The Van Gogh Museum in Amsterdam on Museumplein, modern grey stone building with the curved glass entrance hall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 24. Mercado de flores · Ámsterdam

Archivo: `img/amsterdam/mercado-de-flores.webp`

```text
The Bloemenmarkt floating flower market on the Singel canal in Amsterdam, stalls of tulips and bulbs, gabled canal houses. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 25. Aeropuerto de Schiphol · Ámsterdam (llegada)

Archivo: `img/amsterdam/aeropuerto.webp`

```text
Amsterdam Schiphol Airport, long glass terminal with the blue-and-white control tower, KLM-style aircraft at the gates (no logos). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 26. Terminal de buses de Sloterdijk · Ámsterdam (llegada)

Archivo: `img/amsterdam/bus.webp`

```text
Amsterdam Sloterdijk station area, modern bus platforms under a glass canopy with intercity coaches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 27. Terminal de ferris de Hoek van Holland · Ámsterdam (llegada)

Archivo: `img/amsterdam/puerto.webp`

```text
The ferry terminal at Hoek van Holland, a big overnight ferry moored by the quay, flat Dutch dunes and a lighthouse. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Berlín (Alemania)

### 28. Estación central · Berlín

Archivo: `img/berlin/estacion.webp`

```text
Berlin Hauptbahnhof, the huge multi-level glass-and-steel central station with its curved glass roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 29. Puerta de Brandeburgo · Berlín

Archivo: `img/berlin/puerta-de-brandeburgo.webp`

```text
The Brandenburg Gate in Berlin with the Quadriga on top, Pariser Platz in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 30. Bar en Kreuzberg · Berlín

Archivo: `img/berlin/bar-en-kreuzberg.webp`

```text
A lively bar in Kreuzberg, Berlin, at night, graffiti-covered brick walls, string lights, the elevated U-Bahn line nearby. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 31. Aeropuerto de Berlín-Brandeburgo · Berlín (llegada)

Archivo: `img/berlin/aeropuerto.webp`

```text
Berlin Brandenburg Airport, clean modern terminal with a large dark roof canopy and glass facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 32. Terminal central de buses (ZOB) · Berlín (llegada)

Archivo: `img/berlin/bus.webp`

```text
Berlin ZOB central bus station next to the Funkturm radio tower, intercity coaches at the bays. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Praga (Chequia)

### 33. Puente de Carlos · Praga

Archivo: `img/praga/puente-de-carlos.webp`

```text
Charles Bridge in Prague, the gothic stone bridge lined with baroque statues, Prague Castle on the hill behind, Vltava river. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 34. Reloj astronómico · Praga

Archivo: `img/praga/reloj-astronomico.webp`

```text
The Prague Astronomical Clock on the Old Town Hall tower, ornate medieval dial with blue and gold rings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 35. Cervecería en Malá Strana · Praga

Archivo: `img/praga/cerveceria-en-mala-strana.webp`

```text
A traditional Czech beer hall in Malá Strana, Prague, vaulted ceilings, long wooden tables, frothy beer mugs. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 36. Aeropuerto Václav Havel · Praga (llegada)

Archivo: `img/praga/aeropuerto.webp`

```text
Prague Václav Havel Airport terminal, modern glass facade with aircraft outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 37. Terminal de buses de Florenc · Praga (llegada)

Archivo: `img/praga/bus.webp`

```text
Florenc bus station in Prague, a busy coach terminal with buses at long platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 38. Estación central de Praga · Praga (llegada)

Archivo: `img/praga/estacion.webp`

```text
Praha hlavní nádraží, the Art Nouveau Fanta building of Prague main station with its domed hall and towers. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Viena (Austria)

### 39. Ópera Estatal · Viena

Archivo: `img/viena/opera-estatal.webp`

```text
The Vienna State Opera, neo-renaissance building on the Ringstrasse with arched loggia, lit at dusk. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 40. Café Central · Viena

Archivo: `img/viena/cafe-central.webp`

```text
Café Central in Vienna, grand coffeehouse interior with vaulted ceilings, marble columns, chandeliers and a cake display. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 41. Palacio de Schönbrunn · Viena

Archivo: `img/viena/palacio-de-schonbrunn.webp`

```text
Schönbrunn Palace in Vienna, the yellow baroque palace with formal gardens and the Gloriette on the hill. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 42. Aeropuerto de Viena · Viena (llegada)

Archivo: `img/viena/aeropuerto.webp`

```text
Vienna International Airport, modern terminal with the tall control tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 43. Terminal internacional de buses de Erdberg · Viena (llegada)

Archivo: `img/viena/bus.webp`

```text
Vienna International Busterminal at Erdberg, intercity coaches parked under a modern canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 44. Estación central de Viena · Viena (llegada)

Archivo: `img/viena/estacion.webp`

```text
Wien Hauptbahnhof, Vienna main station with its distinctive diamond-shaped folded roof over the platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Roma (Italia)

### 45. Coliseo · Roma

Archivo: `img/roma/coliseo.webp`

```text
The Colosseum in Rome, the ancient amphitheater with its arched tiers, warm stone. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 46. Fontana di Trevi · Roma

Archivo: `img/roma/fontana-di-trevi.webp`

```text
The Trevi Fountain in Rome, baroque fountain with Oceanus and turquoise water against the palace facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 47. Estación Termini · Roma

Archivo: `img/roma/estacion.webp`

```text
Roma Termini station, the long modernist facade with its wave-like concrete canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 48. Aeropuerto de Fiumicino · Roma (llegada)

Archivo: `img/roma/aeropuerto.webp`

```text
Rome Fiumicino Airport, long terminal with glass walls and aircraft at the gates. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 49. Terminal de buses de Tiburtina · Roma (llegada)

Archivo: `img/roma/bus.webp`

```text
Roma Tiburtina bus terminal, intercity coaches beside the modern glass station building. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 50. Puerto de Civitavecchia · Roma (llegada)

Archivo: `img/roma/puerto.webp`

```text
The port of Civitavecchia near Rome, a large ferry docked by the Forte Michelangelo stone fortress. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Atenas (Grecia)

### 51. Puerto del Pireo · Atenas

Archivo: `img/atenas/puerto.webp`

```text
The port of Piraeus near Athens, big blue-and-white ferries moored along the quays, hills with white buildings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 52. Acrópolis · Atenas

Archivo: `img/atenas/acropolis.webp`

```text
The Acropolis of Athens, the Parthenon on the rocky hill above the city, olive trees in the foreground. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 53. Mercado de Monastiraki · Atenas

Archivo: `img/atenas/mercado-de-monastiraki.webp`

```text
Monastiraki flea market in Athens, narrow street of stalls, the Acropolis visible above the rooftops. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 54. Aeropuerto Eleftherios Venizelos · Atenas (llegada)

Archivo: `img/atenas/aeropuerto.webp`

```text
Athens Eleftherios Venizelos Airport terminal, bright modern building with aircraft and dry hills behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 55. Terminal de buses de Kifisos · Atenas (llegada)

Archivo: `img/atenas/bus.webp`

```text
KTEL Kifisos bus terminal in Athens, rows of intercity coaches at the bays. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 56. Estación central de Atenas · Atenas (llegada)

Archivo: `img/atenas/estacion.webp`

```text
Athens central railway station (Larissis), the neoclassical station building with modern trains. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Santorini (Grecia)

### 57. Puerto de Athinios · Santorini

Archivo: `img/santorini/puerto.webp`

```text
Athinios port in Santorini, a ferry docked at the foot of the towering volcanic caldera cliffs with a zigzag road. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 58. Mirador de Oía · Santorini

Archivo: `img/santorini/mirador-de-oia.webp`

```text
The viewpoint of Oia in Santorini, white cube houses and blue domes on the caldera cliff above the Aegean sea. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 59. Bodega en Pyrgos · Santorini

Archivo: `img/santorini/bodega-en-pyrgos.webp`

```text
A winery terrace near Pyrgos village in Santorini, vineyards with low basket-shaped vines, white chapel on the hill. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 60. Aeropuerto de Santorini · Santorini (llegada)

Archivo: `img/santorini/aeropuerto.webp`

```text
Santorini (Thira) airport, small terminal with a plane on the runway, the island's hills behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Estambul (Turquía)

### 61. Gran Bazar · Estambul

Archivo: `img/estambul/gran-bazar.webp`

```text
The Grand Bazaar in Istanbul, vaulted painted arcades full of lamps, carpets and ceramics. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 62. Santa Sofía · Estambul

Archivo: `img/estambul/santa-sofia.webp`

```text
Hagia Sophia in Istanbul, the great dome and four minarets, gardens in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 63. Muelle de Eminönü · Estambul

Archivo: `img/estambul/muelle-de-eminonu.webp`

```text
Eminönü pier in Istanbul, ferries on the Golden Horn, the New Mosque and the Galata Tower in view. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 64. Aeropuerto de Estambul · Estambul (llegada)

Archivo: `img/estambul/aeropuerto.webp`

```text
Istanbul Airport, the vast modern terminal with tulip-shaped control tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 65. Gran terminal de buses de Esenler · Estambul (llegada)

Archivo: `img/estambul/bus.webp`

```text
The Esenler Otogar in Istanbul, a huge circular intercity bus station with dozens of coaches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 66. Estación de Sirkeci · Estambul (llegada)

Archivo: `img/estambul/estacion.webp`

```text
Sirkeci railway station in Istanbul, orientalist facade with rose windows, historic terminus of the Orient Express. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Ronda (España)

### 67. Puente Nuevo · Ronda

Archivo: `img/ronda/puente-nuevo.webp`

```text
The Puente Nuevo bridge in Ronda, the tall stone bridge spanning the 100-metre-deep El Tajo gorge, white houses on the cliff edge. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 68. Plaza de toros de la Real Maestranza · Ronda

Archivo: `img/ronda/plaza-de-toros-de-la-real-maestranza.webp`

```text
The historic bullring of Ronda, white two-tier arcade of stone columns around a sand arena (empty, no animals). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 69. Taberna en la calle Nueva · Ronda

Archivo: `img/ronda/taberna-en-la-calle-nueva.webp`

```text
A traditional Andalusian tavern on Calle Nueva in Ronda, tiled bar, hanging hams, whitewashed walls. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 70. Estación de autobuses de Ronda · Ronda (llegada)

Archivo: `img/ronda/bus.webp`

```text
Ronda bus station, a small Andalusian coach terminal with a bus under the sun. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 71. Estación de Ronda · Ronda (llegada)

Archivo: `img/ronda/estacion.webp`

```text
The small railway station of Ronda, Andalusia, low white building with a regional train. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Málaga (España)

### 72. Aeropuerto de Málaga · Málaga

Archivo: `img/malaga/aeropuerto.webp`

```text
Málaga-Costa del Sol Airport terminal, palm trees and aircraft under bright sun. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 73. Museo Picasso · Málaga

Archivo: `img/malaga/museo-picasso.webp`

```text
The Picasso Museum in Málaga, the Buenavista Palace with a renaissance courtyard. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 74. Chiringuito de La Malagueta · Málaga

Archivo: `img/malaga/chiringuito-de-la-malagueta.webp`

```text
A beach bar on La Malagueta beach in Málaga, sardines grilling on skewers in a sand-filled boat, Mediterranean sea. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 75. Estación de autobuses de Málaga · Málaga (llegada)

Archivo: `img/malaga/bus.webp`

```text
Málaga bus station, coaches parked beside palm trees. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 76. Estación María Zambrano · Málaga (llegada)

Archivo: `img/malaga/estacion.webp`

```text
Málaga María Zambrano railway station, modern glass building with high-speed trains. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Sevilla (España)

### 77. Estación de Santa Justa · Sevilla

Archivo: `img/sevilla/estacion.webp`

```text
Seville Santa Justa railway station, the modern brick hall with a long vaulted roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 78. Real Alcázar · Sevilla

Archivo: `img/sevilla/real-alcazar.webp`

```text
The Royal Alcázar of Seville, Mudéjar courtyard with arches, tilework and a long reflecting pool. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 79. Tablao en Triana · Sevilla

Archivo: `img/sevilla/tablao-en-triana.webp`

```text
A flamenco tablao in Triana, Seville, a small wooden stage with a guitar and chairs, tiled walls, warm spotlights (no dancers). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 80. Aeropuerto de San Pablo · Sevilla (llegada)

Archivo: `img/sevilla/aeropuerto.webp`

```text
Seville San Pablo Airport, terminal with Moorish-inspired domes and arches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 81. Estación de autobuses Plaza de Armas · Sevilla (llegada)

Archivo: `img/sevilla/bus.webp`

```text
The Plaza de Armas bus station in Seville, the former neo-Mudéjar railway station with its iron canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Granada (España)

### 82. Alhambra · Granada

Archivo: `img/granada/alhambra.webp`

```text
The Alhambra in Granada, red fortress walls on the hill with the snowy Sierra Nevada behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 83. Mirador de San Nicolás, en el Albaicín · Granada

Archivo: `img/granada/mirador-de-san-nicolas-en-el-albaicin.webp`

```text
The Mirador de San Nicolás in Granada's Albaicín, view across to the Alhambra at golden hour. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 84. Bar de tapas en la calle Navas · Granada

Archivo: `img/granada/bar-de-tapas-en-la-calle-navas.webp`

```text
A tapas bar on Calle Navas in Granada, small plates on the counter, tiled walls, narrow street outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 85. Aeropuerto Federico García Lorca · Granada (llegada)

Archivo: `img/granada/aeropuerto.webp`

```text
Granada Federico García Lorca Airport, small terminal with mountains behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 86. Estación de autobuses de Granada · Granada (llegada)

Archivo: `img/granada/bus.webp`

```text
Granada bus station, modern coach terminal with buses and mountains in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 87. Estación de Granada · Granada (llegada)

Archivo: `img/granada/estacion.webp`

```text
Granada railway station, simple Andalusian station building with a modern train. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Barcelona (España)

### 88. Aeropuerto de El Prat · Barcelona

Archivo: `img/barcelona/aeropuerto.webp`

```text
Barcelona El Prat Airport Terminal 1, long white building with a sweeping glass facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 89. Sagrada Familia · Barcelona

Archivo: `img/barcelona/sagrada-familia.webp`

```text
The Sagrada Família basilica in Barcelona, Gaudí's towering spires and the ornate Nativity facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 90. Mercado de la Boquería · Barcelona

Archivo: `img/barcelona/mercado-de-la-boqueria.webp`

```text
La Boqueria market in Barcelona, the stained-glass iron entrance arch and colorful fruit stalls. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 91. Estación del Norte (autobuses) · Barcelona (llegada)

Archivo: `img/barcelona/bus.webp`

```text
Barcelona Estació del Nord, the historic station building turned bus terminal, coaches in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 92. Estación de Sants · Barcelona (llegada)

Archivo: `img/barcelona/estacion.webp`

```text
Barcelona Sants railway station, the modern hall with trains and the wide plaza. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 93. Terminal de ferris del puerto de Barcelona · Barcelona (llegada)

Archivo: `img/barcelona/puerto.webp`

```text
The ferry terminal of the Port of Barcelona, big ferry moored, Columbus monument and Montjuïc hill behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Valencia (España)

### 94. Estación del Norte · Valencia

Archivo: `img/valencia/estacion.webp`

```text
Valencia Estació del Nord, Valencian Art Nouveau facade decorated with oranges and mosaics. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 95. Ciudad de las Artes y las Ciencias · Valencia

Archivo: `img/valencia/ciudad-de-las-artes-y-las-ciencias.webp`

```text
The City of Arts and Sciences in Valencia, Calatrava's white futuristic buildings over turquoise pools. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 96. Mercado Central · Valencia

Archivo: `img/valencia/mercado-central.webp`

```text
The Central Market of Valencia, modernist iron-and-glass market with domes and colorful tiles. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 97. Aeropuerto de Valencia · Valencia (llegada)

Archivo: `img/valencia/aeropuerto.webp`

```text
Valencia Airport, compact modern terminal with aircraft under the Mediterranean sun. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 98. Estación de autobuses de Valencia · Valencia (llegada)

Archivo: `img/valencia/bus.webp`

```text
Valencia bus station, coaches at the bays beside the Turia gardens. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Edimburgo (Reino Unido)

### 99. Estación de Waverley · Edimburgo

Archivo: `img/edimburgo/estacion.webp`

```text
Edinburgh Waverley station, glass roof in the valley below the old town, the Scott Monument in view. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 100. Castillo de Edimburgo · Edimburgo

Archivo: `img/edimburgo/castillo-de-edimburgo.webp`

```text
Edinburgh Castle on the volcanic Castle Rock, stone walls above the city. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 101. Pub en la Royal Mile · Edimburgo

Archivo: `img/edimburgo/pub-en-la-royal-mile.webp`

```text
A traditional pub on the Royal Mile in Edinburgh, dark wood front, warm windows, stone tenements. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 102. Aeropuerto de Edimburgo · Edimburgo (llegada)

Archivo: `img/edimburgo/aeropuerto.webp`

```text
Edinburgh Airport, terminal and the distinctive tall control tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 103. Estación de autobuses de St Andrew Square · Edimburgo (llegada)

Archivo: `img/edimburgo/bus.webp`

```text
Edinburgh bus station at St Andrew Square, modern glass coach concourse with buses. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Cardiff (Reino Unido)

### 104. Estación central de Cardiff · Cardiff

Archivo: `img/cardiff/estacion.webp`

```text
Cardiff Central station, the art-deco Portland stone facade with its clock. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 105. Castillo de Cardiff · Cardiff

Archivo: `img/cardiff/castillo-de-cardiff.webp`

```text
Cardiff Castle, the Norman keep on its mound and the gothic revival clock tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 106. Estadio Principality · Cardiff

Archivo: `img/cardiff/estadio-principality.webp`

```text
The Principality Stadium in Cardiff by the River Taff, white masts and roof (no logos). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 107. Aeropuerto de Cardiff · Cardiff (llegada)

Archivo: `img/cardiff/aeropuerto.webp`

```text
Cardiff Airport, small terminal with a plane on the apron and green Welsh hills. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 108. Terminal de buses de Cardiff · Cardiff (llegada)

Archivo: `img/cardiff/bus.webp`

```text
Cardiff bus interchange, modern bus station beside Central Square. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## York (Reino Unido)

### 109. Estación de York · York

Archivo: `img/york/estacion.webp`

```text
York railway station, the great curved Victorian iron-and-glass train shed. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 110. Catedral York Minster · York

Archivo: `img/york/catedral-york-minster.webp`

```text
York Minster, the vast gothic cathedral with twin west towers and the great window. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 111. Calle The Shambles · York

Archivo: `img/york/calle-the-shambles.webp`

```text
The Shambles in York, a crooked medieval street with overhanging timber-framed buildings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 112. Parada de buses junto a la muralla de York · York (llegada)

Archivo: `img/york/bus.webp`

```text
A bus stop beside the medieval city walls of York, a coach parked by the stone gateway. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Dublín (Irlanda)

### 113. Aeropuerto de Dublín · Dublín

Archivo: `img/dublin/aeropuerto.webp`

```text
Dublin Airport Terminal 2, modern curved glass facade with aircraft. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 114. Trinity College · Dublín

Archivo: `img/dublin/trinity-college.webp`

```text
Trinity College Dublin, the Long Room library with its barrel-vaulted wooden ceiling and tall bookcases. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 115. Pub en Temple Bar · Dublín

Archivo: `img/dublin/pub-en-temple-bar.webp`

```text
A pub in Temple Bar, Dublin, red facade with hanging flower baskets on a cobbled street, warm lights. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 116. Estación de Connolly · Dublín (llegada)

Archivo: `img/dublin/estacion.webp`

```text
Dublin Connolly station, the Italianate stone building with its central tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 117. Puerto de Dublín · Dublín (llegada)

Archivo: `img/dublin/puerto.webp`

```text
Dublin Port ferry terminal, a large ferry docked in the River Liffey estuary, cranes in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Florencia (Italia)

### 118. Estación Santa Maria Novella · Florencia

Archivo: `img/florencia/estacion.webp`

```text
Firenze Santa Maria Novella station, the modernist stone-and-glass station facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 119. Galería Uffizi · Florencia

Archivo: `img/florencia/galeria-uffizi.webp`

```text
The Uffizi Gallery in Florence, the long arcaded courtyard leading to the Arno, statues in niches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 120. Ponte Vecchio · Florencia

Archivo: `img/florencia/ponte-vecchio.webp`

```text
The Ponte Vecchio in Florence, the medieval bridge lined with jewelry shops over the Arno at sunset. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 121. Aeropuerto de Florencia · Florencia (llegada)

Archivo: `img/florencia/aeropuerto.webp`

```text
Florence Peretola Airport, small terminal with Tuscan hills and cypresses behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 122. Terminal de buses de Florencia · Florencia (llegada)

Archivo: `img/florencia/bus.webp`

```text
Florence bus station near Santa Maria Novella, coaches and Renaissance buildings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Venecia (Italia)

### 123. Estación Santa Lucia · Venecia

Archivo: `img/venecia/estacion.webp`

```text
Venezia Santa Lucia station, the steps facing the Grand Canal with vaporetto boats. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 124. Plaza de San Marcos · Venecia

Archivo: `img/venecia/plaza-de-san-marcos.webp`

```text
Piazza San Marco in Venice, St Mark's Basilica with golden mosaics and the tall bell tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 125. Mercado de Rialto · Venecia

Archivo: `img/venecia/mercado-de-rialto.webp`

```text
The Rialto market in Venice, fish and vegetable stalls under arcades by the Grand Canal, Rialto bridge nearby. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 126. Aeropuerto Marco Polo · Venecia (llegada)

Archivo: `img/venecia/aeropuerto.webp`

```text
Venice Marco Polo Airport, the water-taxi dock and lagoon in front of the terminal. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 127. Piazzale Roma · Venecia (llegada)

Archivo: `img/venecia/bus.webp`

```text
Piazzale Roma in Venice, the bus terminal where the road ends at the edge of the lagoon. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Nápoles (Italia)

### 128. Puerto de Nápoles · Nápoles

Archivo: `img/napoles/puerto.webp`

```text
The port of Naples, ferries at Molo Beverello with Castel Nuovo and Mount Vesuvius behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 129. Museo Arqueológico · Nápoles

Archivo: `img/napoles/museo-arqueologico.webp`

```text
The National Archaeological Museum of Naples, grand red-and-stone facade, marble statues inside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 130. Pizzería en Spaccanapoli · Nápoles

Archivo: `img/napoles/pizzeria-en-spaccanapoli.webp`

```text
A pizzeria in Spaccanapoli, Naples, wood-fired oven glowing, narrow street with hanging laundry. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 131. Aeropuerto de Capodichino · Nápoles (llegada)

Archivo: `img/napoles/aeropuerto.webp`

```text
Naples Capodichino Airport, terminal with Mount Vesuvius in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 132. Terminal de buses Metropark · Nápoles (llegada)

Archivo: `img/napoles/bus.webp`

```text
The Metropark bus terminal at Napoli Centrale, intercity coaches and the station behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 133. Estación Napoli Centrale · Nápoles (llegada)

Archivo: `img/napoles/estacion.webp`

```text
Napoli Centrale station on Piazza Garibaldi, the modern station with its triangular canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Comunes

### 134. Banco local (se usa en todas las ciudades)

Archivo: `img/comun/banco.webp`

```text
The counter of an elegant old European bank branch, marble floor, brass teller windows, a wall clock, morning light (no logos, no text). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Sospechosos (retratos opcionales)

Si no los generás, el juego usa los retratos dibujados en SVG.

### 135. Valentina Roux, alias «La Condesa»

Archivo: `img/sospechosos/valentina-roux.webp`

```text
Portrait of a fictional art thief nicknamed "La Condesa": an elegant woman in her forties with an aristocratic air and a confident half-smile, hair in a sleek updo, wearing an evening gown and a pearl necklace, with blonde hair, a large ruby ring clearly visible on a hand raised near the chin, holding small gold opera glasses, and a tiny enamel pin shaped like a convertible sports car. Behind them, a stylized police line-up height chart in muted deep crimson tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 136. Dmitri Kovač, alias «El Relojero»

Archivo: `img/sospechosos/dmitri-kovac.webp`

```text
Portrait of a fictional art thief nicknamed "El Relojero": a meticulous man in his sixties with a neatly trimmed beard, wearing a waistcoat with a pocket-watch chain, with grey hair, round wire-rimmed glasses, a silver chess-knight pin on the lapel, and a tiny enamel pin shaped like a sailboat. Behind them, a stylized police line-up height chart in muted navy blue tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 137. Lucía Ferreyra, alias «La Sombra»

Archivo: `img/sospechosos/lucia-ferreyra.webp`

```text
Portrait of a fictional art thief nicknamed "La Sombra": a sharp-eyed woman in her thirties with a short bob haircut, wearing a black leather jacket, with black hair, a small dark blue anchor tattoo on the side of the neck, a tennis racket resting on the shoulder, and a tiny enamel pin shaped like a motorcycle. Behind them, a stylized police line-up height chart in muted charcoal grey tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 138. Hugo Brandt, alias «El Notario»

Archivo: `img/sospechosos/hugo-brandt.webp`

```text
Portrait of a fictional art thief nicknamed "El Notario": a stiff, formal man in his fifties with freckles and a side-parted haircut, wearing a dark suit and tie, with ginger red hair, a thin pale scar cutting through the left eyebrow, a silver chess-knight pin on the lapel, and a tiny enamel pin shaped like a convertible sports car. Behind them, a stylized police line-up height chart in muted burnt orange tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 139. Amara Okafor, alias «La Arquitecta»

Archivo: `img/sospechosos/amara-okafor.webp`

```text
Portrait of a fictional art thief nicknamed "La Arquitecta": a poised woman in her forties with natural curly hair in a high puff, wearing a structured turtleneck and a fine gold necklace, with black hair, round wire-rimmed glasses, a coil of climbing rope over one shoulder, and a tiny enamel pin shaped like a sailboat. Behind them, a stylized police line-up height chart in muted forest green tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 140. Kenji Morita, alias «El Fantasma»

Archivo: `img/sospechosos/kenji-morita.webp`

```text
Portrait of a fictional art thief nicknamed "El Fantasma": a mysterious man in his forties with slicked-back hair and a calm, unreadable expression, wearing a black turtleneck and a long dark coat, with black hair, a thin pale scar cutting through the left eyebrow, holding small gold opera glasses, and a tiny enamel pin shaped like a motorcycle. Behind them, a stylized police line-up height chart in muted plum purple tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 141. Sofía Lindqvist, alias «La Pianista»

Archivo: `img/sospechosos/sofia-lindqvist.webp`

```text
Portrait of a fictional art thief nicknamed "La Pianista": a graceful woman in her thirties with long straight hair, wearing a white silk blouse, with blonde hair, round wire-rimmed glasses, a tennis racket resting on the shoulder, and a tiny enamel pin shaped like a sailboat. Behind them, a stylized police line-up height chart in muted cobalt blue tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 142. Marco Bellini, alias «El Gondolero»

Archivo: `img/sospechosos/marco-bellini.webp`

```text
Portrait of a fictional art thief nicknamed "El Gondolero": a charming man in his fifties with curly hair and a thick mustache, wearing a navy-and-white striped gondolier shirt and a red neckerchief, with grey hair, a small dark blue anchor tattoo on the side of the neck, a coil of climbing rope over one shoulder, and a tiny enamel pin shaped like a convertible sports car. Behind them, a stylized police line-up height chart in muted terracotta tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```
