# Prompts para Flow

Una imagen por cada lugar del juego, en estilo de fotografía realista. Copiá el bloque de cada una, pegalo en Flow y guardá el resultado con el nombre de **Archivo** (la carpeta `img/` va al lado de `index.html`).

- **Formato:** paisaje 16:9 para lugares y terminales; cuadrado 1:1 para los retratos y las planchas de testigos.
- **Resolución:** generá en 1920×1080 (retratos 1024×1024) y exportá a **WebP de 1600×900, calidad 80** (unos 150–250 KB). Los retratos, a 512×512. Sirven [Squoosh](https://squoosh.app) o `cwebp -q 80 -resize 1600 900 entrada.png -o salida.webp`.
- **Estilo:** todos los prompts terminan con el mismo bloque de estilo para que las imágenes combinen. Si cambiás el estilo, cambialo en `herramientas/generar-prompts.js` y volvé a generar este archivo.
- **Fotos realistas:** los lugares van como fotografía real (por ejemplo, la T4 de Barajas con su techo ondulado de bambú y los pilares amarillos), con una gradación de color cálida para que combinen con la estética de expediente. Los retratos de sospechosos van ilustrados, en estilo noir. Los testigos van como fotos de gente común (son personas inventadas).
- **De día:** pedí siempre la versión diurna. De noche el juego la oscurece solo.
- **Si falta una imagen** el juego muestra un dibujo provisorio con la ruta que espera, así que podés ir sumándolas de a poco.
- Los prompts están en inglés porque Flow reconoce mejor los monumentos así.

Este archivo se genera con `node herramientas/generar-prompts.js`: si agregás ciudades o lugares al juego, sumá su descripción en ese script y volvé a correrlo.

**Total: 291 imágenes y 21 planchas con los rostros de los testigos (al final).**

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

## Córdoba (ES) (España)

### 82. Estación de Córdoba · Córdoba (ES)

Archivo: `img/cordobaes/estacion.webp`

```text
Córdoba railway station in Spain, the modern Andalusian-style building with a white facade, horseshoe arches and palm trees, a high-speed AVE train at the platform. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 83. Mezquita-Catedral · Córdoba (ES)

Archivo: `img/cordobaes/mezquita-catedral.webp`

```text
The Mosque-Cathedral of Córdoba interior, the forest of double arches in red brick and white stone on marble columns, warm light, a Renaissance cathedral nave rising in the middle. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 84. Taberna de salmorejo · Córdoba (ES)

Archivo: `img/cordobaes/taberna-de-salmorejo.webp`

```text
A traditional tavern in the old town of Córdoba, white walls with blue flowerpots, wooden bar, plates of salmorejo with ham and egg, tiled floor. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 85. Aeropuerto de Córdoba · Córdoba (ES) (llegada)

Archivo: `img/cordobaes/aeropuerto.webp`

```text
Córdoba Airport in Spain, a small modern low white terminal, Andalusian countryside and olive trees beyond the apron. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 86. Estación de autobuses de Córdoba · Córdoba (ES) (llegada)

Archivo: `img/cordobaes/bus.webp`

```text
Córdoba bus station in Spain, a modern station next to the railway with coaches at the bays under a canopy, orange trees along the street. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Granada (España)

### 87. Alhambra · Granada

Archivo: `img/granada/alhambra.webp`

```text
The Alhambra in Granada, red fortress walls on the hill with the snowy Sierra Nevada behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 88. Mirador de San Nicolás, en el Albaicín · Granada

Archivo: `img/granada/mirador-de-san-nicolas-en-el-albaicin.webp`

```text
The Mirador de San Nicolás in Granada's Albaicín, view across to the Alhambra at golden hour. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 89. Bar de tapas en la calle Navas · Granada

Archivo: `img/granada/bar-de-tapas-en-la-calle-navas.webp`

```text
A tapas bar on Calle Navas in Granada, small plates on the counter, tiled walls, narrow street outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 90. Aeropuerto Federico García Lorca · Granada (llegada)

Archivo: `img/granada/aeropuerto.webp`

```text
Granada Federico García Lorca Airport, small terminal with mountains behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 91. Estación de autobuses de Granada · Granada (llegada)

Archivo: `img/granada/bus.webp`

```text
Granada bus station, modern coach terminal with buses and mountains in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 92. Estación de Granada · Granada (llegada)

Archivo: `img/granada/estacion.webp`

```text
Granada railway station, simple Andalusian station building with a modern train. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Barcelona (España)

### 93. Aeropuerto de El Prat · Barcelona

Archivo: `img/barcelona/aeropuerto.webp`

```text
Barcelona El Prat Airport Terminal 1, long white building with a sweeping glass facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 94. Sagrada Familia · Barcelona

Archivo: `img/barcelona/sagrada-familia.webp`

```text
The Sagrada Família basilica in Barcelona, Gaudí's towering spires and the ornate Nativity facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 95. Mercado de la Boquería · Barcelona

Archivo: `img/barcelona/mercado-de-la-boqueria.webp`

```text
La Boqueria market in Barcelona, the stained-glass iron entrance arch and colorful fruit stalls. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 96. Estación del Norte (autobuses) · Barcelona (llegada)

Archivo: `img/barcelona/bus.webp`

```text
Barcelona Estació del Nord, the historic station building turned bus terminal, coaches in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 97. Estación de Sants · Barcelona (llegada)

Archivo: `img/barcelona/estacion.webp`

```text
Barcelona Sants railway station, the modern hall with trains and the wide plaza. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 98. Terminal de ferris del puerto de Barcelona · Barcelona (llegada)

Archivo: `img/barcelona/puerto.webp`

```text
The ferry terminal of the Port of Barcelona, big ferry moored, Columbus monument and Montjuïc hill behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Valencia (España)

### 99. Estación del Norte · Valencia

Archivo: `img/valencia/estacion.webp`

```text
Valencia Estació del Nord, Valencian Art Nouveau facade decorated with oranges and mosaics. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 100. Ciudad de las Artes y las Ciencias · Valencia

Archivo: `img/valencia/ciudad-de-las-artes-y-las-ciencias.webp`

```text
The City of Arts and Sciences in Valencia, Calatrava's white futuristic buildings over turquoise pools. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 101. Mercado Central · Valencia

Archivo: `img/valencia/mercado-central.webp`

```text
The Central Market of Valencia, modernist iron-and-glass market with domes and colorful tiles. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 102. Aeropuerto de Valencia · Valencia (llegada)

Archivo: `img/valencia/aeropuerto.webp`

```text
Valencia Airport, compact modern terminal with aircraft under the Mediterranean sun. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 103. Estación de autobuses de Valencia · Valencia (llegada)

Archivo: `img/valencia/bus.webp`

```text
Valencia bus station, coaches at the bays beside the Turia gardens. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Edimburgo (Reino Unido)

### 104. Estación de Waverley · Edimburgo

Archivo: `img/edimburgo/estacion.webp`

```text
Edinburgh Waverley station, glass roof in the valley below the old town, the Scott Monument in view. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 105. Castillo de Edimburgo · Edimburgo

Archivo: `img/edimburgo/castillo-de-edimburgo.webp`

```text
Edinburgh Castle on the volcanic Castle Rock, stone walls above the city. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 106. Pub en la Royal Mile · Edimburgo

Archivo: `img/edimburgo/pub-en-la-royal-mile.webp`

```text
A traditional pub on the Royal Mile in Edinburgh, dark wood front, warm windows, stone tenements. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 107. Aeropuerto de Edimburgo · Edimburgo (llegada)

Archivo: `img/edimburgo/aeropuerto.webp`

```text
Edinburgh Airport, terminal and the distinctive tall control tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 108. Estación de autobuses de St Andrew Square · Edimburgo (llegada)

Archivo: `img/edimburgo/bus.webp`

```text
Edinburgh bus station at St Andrew Square, modern glass coach concourse with buses. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Cardiff (Reino Unido)

### 109. Estación central de Cardiff · Cardiff

Archivo: `img/cardiff/estacion.webp`

```text
Cardiff Central station, the art-deco Portland stone facade with its clock. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 110. Castillo de Cardiff · Cardiff

Archivo: `img/cardiff/castillo-de-cardiff.webp`

```text
Cardiff Castle, the Norman keep on its mound and the gothic revival clock tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 111. Estadio Principality · Cardiff

Archivo: `img/cardiff/estadio-principality.webp`

```text
The Principality Stadium in Cardiff by the River Taff, white masts and roof (no logos). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 112. Aeropuerto de Cardiff · Cardiff (llegada)

Archivo: `img/cardiff/aeropuerto.webp`

```text
Cardiff Airport, small terminal with a plane on the apron and green Welsh hills. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 113. Terminal de buses de Cardiff · Cardiff (llegada)

Archivo: `img/cardiff/bus.webp`

```text
Cardiff bus interchange, modern bus station beside Central Square. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## York (Reino Unido)

### 114. Estación de York · York

Archivo: `img/york/estacion.webp`

```text
York railway station, the great curved Victorian iron-and-glass train shed. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 115. Catedral York Minster · York

Archivo: `img/york/catedral-york-minster.webp`

```text
York Minster, the vast gothic cathedral with twin west towers and the great window. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 116. Calle The Shambles · York

Archivo: `img/york/calle-the-shambles.webp`

```text
The Shambles in York, a crooked medieval street with overhanging timber-framed buildings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 117. Parada de buses junto a la muralla de York · York (llegada)

Archivo: `img/york/bus.webp`

```text
A bus stop beside the medieval city walls of York, a coach parked by the stone gateway. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Dublín (Irlanda)

### 118. Aeropuerto de Dublín · Dublín

Archivo: `img/dublin/aeropuerto.webp`

```text
Dublin Airport Terminal 2, modern curved glass facade with aircraft. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 119. Trinity College · Dublín

Archivo: `img/dublin/trinity-college.webp`

```text
Trinity College Dublin, the Long Room library with its barrel-vaulted wooden ceiling and tall bookcases. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 120. Pub en Temple Bar · Dublín

Archivo: `img/dublin/pub-en-temple-bar.webp`

```text
A pub in Temple Bar, Dublin, red facade with hanging flower baskets on a cobbled street, warm lights. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 121. Estación de Connolly · Dublín (llegada)

Archivo: `img/dublin/estacion.webp`

```text
Dublin Connolly station, the Italianate stone building with its central tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 122. Puerto de Dublín · Dublín (llegada)

Archivo: `img/dublin/puerto.webp`

```text
Dublin Port ferry terminal, a large ferry docked in the River Liffey estuary, cranes in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Florencia (Italia)

### 123. Estación Santa Maria Novella · Florencia

Archivo: `img/florencia/estacion.webp`

```text
Firenze Santa Maria Novella station, the modernist stone-and-glass station facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 124. Galería Uffizi · Florencia

Archivo: `img/florencia/galeria-uffizi.webp`

```text
The Uffizi Gallery in Florence, the long arcaded courtyard leading to the Arno, statues in niches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 125. Ponte Vecchio · Florencia

Archivo: `img/florencia/ponte-vecchio.webp`

```text
The Ponte Vecchio in Florence, the medieval bridge lined with jewelry shops over the Arno at sunset. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 126. Aeropuerto de Florencia · Florencia (llegada)

Archivo: `img/florencia/aeropuerto.webp`

```text
Florence Peretola Airport, small terminal with Tuscan hills and cypresses behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 127. Terminal de buses de Florencia · Florencia (llegada)

Archivo: `img/florencia/bus.webp`

```text
Florence bus station near Santa Maria Novella, coaches and Renaissance buildings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Venecia (Italia)

### 128. Estación Santa Lucia · Venecia

Archivo: `img/venecia/estacion.webp`

```text
Venezia Santa Lucia station, the steps facing the Grand Canal with vaporetto boats. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 129. Plaza de San Marcos · Venecia

Archivo: `img/venecia/plaza-de-san-marcos.webp`

```text
Piazza San Marco in Venice, St Mark's Basilica with golden mosaics and the tall bell tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 130. Mercado de Rialto · Venecia

Archivo: `img/venecia/mercado-de-rialto.webp`

```text
The Rialto market in Venice, fish and vegetable stalls under arcades by the Grand Canal, Rialto bridge nearby. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 131. Aeropuerto Marco Polo · Venecia (llegada)

Archivo: `img/venecia/aeropuerto.webp`

```text
Venice Marco Polo Airport, the water-taxi dock and lagoon in front of the terminal. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 132. Piazzale Roma · Venecia (llegada)

Archivo: `img/venecia/bus.webp`

```text
Piazzale Roma in Venice, the bus terminal where the road ends at the edge of the lagoon. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Nápoles (Italia)

### 133. Puerto de Nápoles · Nápoles

Archivo: `img/napoles/puerto.webp`

```text
The port of Naples, ferries at Molo Beverello with Castel Nuovo and Mount Vesuvius behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 134. Museo Arqueológico · Nápoles

Archivo: `img/napoles/museo-arqueologico.webp`

```text
The National Archaeological Museum of Naples, grand red-and-stone facade, marble statues inside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 135. Pizzería en Spaccanapoli · Nápoles

Archivo: `img/napoles/pizzeria-en-spaccanapoli.webp`

```text
A pizzeria in Spaccanapoli, Naples, wood-fired oven glowing, narrow street with hanging laundry. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 136. Aeropuerto de Capodichino · Nápoles (llegada)

Archivo: `img/napoles/aeropuerto.webp`

```text
Naples Capodichino Airport, terminal with Mount Vesuvius in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 137. Terminal de buses Metropark · Nápoles (llegada)

Archivo: `img/napoles/bus.webp`

```text
The Metropark bus terminal at Napoli Centrale, intercity coaches and the station behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 138. Estación Napoli Centrale · Nápoles (llegada)

Archivo: `img/napoles/estacion.webp`

```text
Napoli Centrale station on Piazza Garibaldi, the modern station with its triangular canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Nueva York (Estados Unidos)

### 139. Aeropuerto JFK · Nueva York

Archivo: `img/nuevayork/aeropuerto.webp`

```text
New York JFK Airport Terminal 4, long modern glass hall with departure boards and aircraft outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 140. Estatua de la Libertad · Nueva York

Archivo: `img/nuevayork/estatua-de-la-libertad.webp`

```text
The Statue of Liberty on Liberty Island in New York harbor, seen from the water with the Manhattan skyline faint in the haze. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 141. Gran Estación Central · Nueva York

Archivo: `img/nuevayork/estacion.webp`

```text
Grand Central Terminal in New York, the vast main concourse with its celestial ceiling and the big four-faced clock, arched windows with shafts of light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 142. Terminal de autobuses · Nueva York (llegada)

Archivo: `img/nuevayork/bus.webp`

```text
Port Authority Bus Terminal in New York, a busy bus gate area with coaches at the platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Los Ángeles (Estados Unidos)

### 143. Aeropuerto LAX · Los Ángeles

Archivo: `img/losangeles/aeropuerto.webp`

```text
Los Angeles LAX airport, the Theme Building flying-saucer tower and palm trees on the approach road. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 144. Paseo de la Fama de Hollywood · Los Ángeles

Archivo: `img/losangeles/paseo-de-la-fama-de-hollywood.webp`

```text
The Hollywood Walk of Fame on Hollywood Boulevard, terrazzo stars on the pavement and the Chinese Theatre forecourt in the background. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 145. Playa de Venice Beach · Los Ángeles

Archivo: `img/losangeles/playa-de-venice-beach.webp`

```text
Venice Beach in Los Angeles, the boardwalk with palm trees, murals and the beach and Pacific Ocean behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 146. Terminal de autobuses · Los Ángeles (llegada)

Archivo: `img/losangeles/bus.webp`

```text
The Los Angeles Union Station area and its bus plaza, mission revival building, palm trees and coaches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Toronto (Canadá)

### 147. Aeropuerto Pearson · Toronto

Archivo: `img/toronto/aeropuerto.webp`

```text
Toronto Pearson Airport Terminal 1, a bright airy hall with a vaulted ceiling and big windows. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 148. Torre CN · Toronto

Archivo: `img/toronto/torre-cn.webp`

```text
The CN Tower in Toronto rising above the downtown skyline, seen across the harbour and Lake Ontario. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 149. Mercado de St. Lawrence · Toronto

Archivo: `img/toronto/mercado-de-st-lawrence.webp`

```text
St. Lawrence Market in Toronto, the historic brick market hall with stalls of cheese, produce and meats. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 150. Terminal de autobuses · Toronto (llegada)

Archivo: `img/toronto/bus.webp`

```text
Toronto Union Station bus terminal, modern coach bays with buses on the lower level of a glass building. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 151. Estación de tren · Toronto (llegada)

Archivo: `img/toronto/estacion.webp`

```text
Toronto Union Station, the grand neoclassical stone building with tall columns and its vaulted Great Hall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Ciudad de México (México)

### 152. Aeropuerto Benito Juárez · Ciudad de México

Archivo: `img/mexico/aeropuerto.webp`

```text
Mexico City Benito Juárez Airport Terminal 1, a large hall with high ceilings and a sweeping glass front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 153. Zócalo y Catedral · Ciudad de México

Archivo: `img/mexico/zocalo-y-catedral.webp`

```text
The Zócalo in Mexico City, the vast main square with the Metropolitan Cathedral and the National Palace, huge flag pole at the center. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 154. Museo Frida Kahlo · Ciudad de México

Archivo: `img/mexico/museo-frida-kahlo.webp`

```text
The Casa Azul, the Frida Kahlo Museum in Coyoacán, Mexico City, a cobalt-blue house with a garden courtyard and tropical plants. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 155. Terminal de autobuses · Ciudad de México (llegada)

Archivo: `img/mexico/bus.webp`

```text
TAPO bus terminal in Mexico City, a huge domed hall with ticket counters and rows of coaches outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## La Habana (Cuba)

### 156. Aeropuerto José Martí · La Habana

Archivo: `img/habana/aeropuerto.webp`

```text
Havana José Martí Airport, a modest 1960s-style terminal with vintage cars waiting at the curb. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 157. Malecón de La Habana · La Habana

Archivo: `img/habana/malecon-de-la-habana.webp`

```text
The Malecón seawall in Havana, curving sea promenade with waves, colorful faded buildings and classic American cars of the 1950s. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 158. Bar en La Habana Vieja · La Habana

Archivo: `img/habana/bar-en-la-habana-vieja.webp`

```text
A classic bar in Old Havana, wood bar counter, fans on the ceiling, bottles of rum and posters on the walls, warm tropical light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Cartagena (Colombia)

### 159. Aeropuerto Rafael Núñez · Cartagena

Archivo: `img/cartagena/aeropuerto.webp`

```text
Cartagena Rafael Núñez Airport, small open-air Caribbean terminal with palm trees and a bright blue sky. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 160. Ciudad Amurallada · Cartagena

Archivo: `img/cartagena/ciudad-amurallada.webp`

```text
The Walled City of Cartagena de Indias, a colonial street with colorful balconies full of bougainvillea and the old stone city wall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 161. Castillo de San Felipe · Cartagena

Archivo: `img/cartagena/castillo-de-san-felipe.webp`

```text
The Castillo San Felipe de Barajas in Cartagena, a massive stone fortress on a hill with long ramps and tunnels. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 162. Terminal de autobuses · Cartagena (llegada)

Archivo: `img/cartagena/bus.webp`

```text
Cartagena bus terminal, a modern Colombian coach station with buses at numbered gates. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Lima (Perú)

### 163. Aeropuerto Jorge Chávez · Lima

Archivo: `img/lima/aeropuerto.webp`

```text
Lima Jorge Chávez Airport, modern terminal with a long glass facade and mountains in the haze behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 164. Plaza Mayor de Lima · Lima

Archivo: `img/lima/plaza-mayor-de-lima.webp`

```text
The Plaza Mayor of Lima, colonial square with the Cathedral, the yellow Government Palace and carved wooden balconies. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 165. Cevichería en Miraflores · Lima

Archivo: `img/lima/cevicheria-en-miraflores.webp`

```text
A ceviche restaurant on the Miraflores cliff in Lima, open dining room with ocean view, bowls of fresh ceviche and lime on a wooden table. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 166. Terminal de autobuses · Lima (llegada)

Archivo: `img/lima/bus.webp`

```text
Lima Terminal Terrestre, a long covered bus platform with coaches parked in a row. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Río de Janeiro (Brasil)

### 167. Aeropuerto Galeão · Río de Janeiro

Archivo: `img/rio/aeropuerto.webp`

```text
Rio de Janeiro Galeão Airport, a spacious modern terminal with large windows and tropical light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 168. Cristo Redentor · Río de Janeiro

Archivo: `img/rio/cristo-redentor.webp`

```text
Christ the Redeemer statue on Corcovado mountain in Rio de Janeiro, seen from below with the arms spread and a few clouds. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 169. Playa de Copacabana · Río de Janeiro

Archivo: `img/rio/playa-de-copacabana.webp`

```text
Copacabana Beach in Rio de Janeiro, the wavy black-and-white pavement promenade, wide sand beach and the Atlantic Ocean. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 170. Terminal de autobuses · Río de Janeiro (llegada)

Archivo: `img/rio/bus.webp`

```text
Novo Rio bus terminal in Rio de Janeiro, a large concrete station with coaches at the platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 171. Estación de tren · Río de Janeiro (llegada)

Archivo: `img/rio/estacion.webp`

```text
Central do Brasil railway station in Rio de Janeiro, the art-deco building with a tall clock tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Buenos Aires (Argentina)

### 172. Aeropuerto de Ezeiza · Buenos Aires

Archivo: `img/buenosaires/aeropuerto.webp`

```text
Buenos Aires Ezeiza Airport, a wide modern terminal with a glass facade and flat green land. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 173. Obelisco · Buenos Aires

Archivo: `img/buenosaires/obelisco.webp`

```text
The Obelisco on Avenida 9 de Julio in Buenos Aires, the tall white obelisk in the middle of the huge avenue with city buildings around. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 174. Milonga en San Telmo · Buenos Aires

Archivo: `img/buenosaires/milonga-en-san-telmo.webp`

```text
A traditional milonga tango hall in San Telmo, Buenos Aires, old wooden floor, small round tables with candles and arched windows (no dancers). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 175. Terminal de autobuses · Buenos Aires (llegada)

Archivo: `img/buenosaires/bus.webp`

```text
Retiro bus terminal in Buenos Aires, a huge hall with rows of ticket windows and coach bays. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 176. Estación de tren · Buenos Aires (llegada)

Archivo: `img/buenosaires/estacion.webp`

```text
Retiro railway station in Buenos Aires, the huge iron-and-glass British-style train shed with its clock tower. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Córdoba (AR) (Argentina)

### 177. Aeropuerto Ingeniero Taravella · Córdoba (AR)

Archivo: `img/cordobaar/aeropuerto.webp`

```text
Córdoba Ingeniero Taravella Airport in Argentina, a modern terminal with a glass facade and the Sierras hills in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 178. Manzana Jesuítica · Córdoba (AR)

Archivo: `img/cordobaar/manzana-jesuitica.webp`

```text
The interior of the Church of the Society of Jesus in Córdoba, Argentina: a single long nave whose wooden ceiling is shaped like an upturned ship hull, made of dark cedar beams, plain whitewashed walls, a gilded baroque wooden altarpiece at the end, soft light from high windows. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 179. Cabildo de Córdoba · Córdoba (AR)

Archivo: `img/cordobaar/cabildo-de-cordoba.webp`

```text
The Cabildo of Córdoba, Argentina: a long white colonial building with a double row of arcades and a simple tiled roof facing the Plaza San Martín, with the cathedral dome faintly behind, early morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 180. Terminal de Ómnibus de Córdoba · Córdoba (AR) (llegada)

Archivo: `img/cordobaar/bus.webp`

```text
Córdoba Terminal de Ómnibus in Argentina, a large hall with ticket windows and long-distance coaches at numbered platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 181. Estación Mitre · Córdoba (AR) (llegada)

Archivo: `img/cordobaar/estacion.webp`

```text
Estación Mitre railway station in Córdoba, Argentina, an old brick-and-stone British-style station with a clock and a platform canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Santiago (Chile)

### 182. Aeropuerto de Santiago · Santiago

Archivo: `img/santiago/aeropuerto.webp`

```text
Santiago Arturo Merino Benítez Airport, modern terminal with the snowy Andes mountains behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 183. Plaza de Armas · Santiago

Archivo: `img/santiago/plaza-de-armas.webp`

```text
The Plaza de Armas in Santiago de Chile, palm trees, the neoclassical cathedral and the Andes in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 184. Cerro San Cristóbal · Santiago

Archivo: `img/santiago/cerro-san-cristobal.webp`

```text
San Cristóbal Hill in Santiago de Chile, the white statue of the Virgin Mary on top and the funicular, city below, Andes beyond. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 185. Terminal de autobuses · Santiago (llegada)

Archivo: `img/santiago/bus.webp`

```text
Terminal de Buses Alameda in Santiago de Chile, wide covered bays with coaches and the capital skyline. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 186. Estación de tren · Santiago (llegada)

Archivo: `img/santiago/estacion.webp`

```text
Santiago Estación Central, the huge 19th-century iron train shed with a glass roof and arched facade. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Montevideo (Uruguay)

### 187. Aeropuerto de Carrasco · Montevideo

Archivo: `img/montevideo/aeropuerto.webp`

```text
Montevideo Carrasco Airport, a bright modern terminal with a wavy white roof and green fields. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 188. Mercado del Puerto · Montevideo

Archivo: `img/montevideo/mercado-del-puerto.webp`

```text
The Mercado del Puerto in Montevideo, a wrought-iron market hall with parrilla grills, smoke and wooden tables. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 189. Rambla de Montevideo · Montevideo

Archivo: `img/montevideo/rambla-de-montevideo.webp`

```text
The Rambla of Montevideo, the long seaside avenue with a stone wall along the Río de la Plata at golden hour. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 190. Terminal de autobuses · Montevideo (llegada)

Archivo: `img/montevideo/bus.webp`

```text
Tres Cruces bus terminal in Montevideo, a modern bus hall with a glass roof and coach bays. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 191. Estación de tren · Montevideo (llegada)

Archivo: `img/montevideo/estacion.webp`

```text
Montevideo Central railway station, an elegant 19th-century brick station with a long covered platform. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Tokio (Japón)

### 192. Aeropuerto de Haneda · Tokio

Archivo: `img/tokio/aeropuerto.webp`

```text
Tokyo Haneda Airport international terminal, a clean modern hall with a wooden-lattice ceiling and big windows over the runway. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 193. Templo Senso-ji · Tokio

Archivo: `img/tokio/templo-senso-ji.webp`

```text
Senso-ji temple in Asakusa, Tokyo, the Kaminarimon red gate with its giant paper lantern and the long shopping street leading to the temple. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 194. Cruce de Shibuya · Tokio

Archivo: `img/tokio/cruce-de-shibuya.webp`

```text
Shibuya Crossing in Tokyo seen from above at dusk, huge pedestrian scramble crossing surrounded by tall buildings with giant screens (no readable text, no logos). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 195. Terminal de autobuses · Tokio (llegada)

Archivo: `img/tokio/bus.webp`

```text
The Shinjuku Expressway Bus Terminal in Tokyo, a modern multi-level bus station with coaches at the bays beneath office towers. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 196. Estación de tren · Tokio (llegada)

Archivo: `img/tokio/estacion.webp`

```text
Tokyo Station, the historic red-brick Marunouchi building with its green domes and the plaza in front, early morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Pekín (China)

### 197. Aeropuerto Capital · Pekín

Archivo: `img/pekin/aeropuerto.webp`

```text
Beijing Capital International Airport Terminal 3, vast dragon-inspired terminal with a red-and-orange ceiling and long skylights. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 198. Ciudad Prohibida · Pekín

Archivo: `img/pekin/ciudad-prohibida.webp`

```text
The Forbidden City in Beijing, the Hall of Supreme Harmony with golden-yellow tiled roofs and red walls behind a huge stone courtyard. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 199. Gran Muralla de Badaling · Pekín

Archivo: `img/pekin/gran-muralla-de-badaling.webp`

```text
The Great Wall of China at Badaling, the stone wall with watchtowers climbing green mountain ridges on a clear morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 200. Terminal de autobuses · Pekín (llegada)

Archivo: `img/pekin/bus.webp`

```text
A large Chinese intercity bus station in Beijing, long platforms with modern coaches and a tall glass roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 201. Estación de tren · Pekín (llegada)

Archivo: `img/pekin/estacion.webp`

```text
Beijing South Railway Station, a huge elliptical glass-and-steel roof over a vast concourse with high-speed trains. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Bangkok (Tailandia)

### 202. Aeropuerto Suvarnabhumi · Bangkok

Archivo: `img/bangkok/aeropuerto.webp`

```text
Bangkok Suvarnabhumi Airport, a huge glass-and-steel terminal hall with a tropical garden and a high curved roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 203. Gran Palacio · Bangkok

Archivo: `img/bangkok/gran-palacio.webp`

```text
The Grand Palace in Bangkok, ornate golden spires and multi-tiered roofs in green, orange and gold tiles under a blue sky. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 204. Mercado flotante · Bangkok

Archivo: `img/bangkok/mercado-flotante.webp`

```text
A floating market near Bangkok, long wooden boats full of fruit and food on a narrow canal lined with palm trees and wooden houses. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 205. Terminal de autobuses · Bangkok (llegada)

Archivo: `img/bangkok/bus.webp`

```text
Mo Chit bus terminal in Bangkok, a big covered station with long-distance coaches and tuk-tuks outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 206. Estación de tren · Bangkok (llegada)

Archivo: `img/bangkok/estacion.webp`

```text
Bangkok Krung Thep Aphiwat Central Terminal, a vast modern railway hall with a high glass roof and long platforms. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Nueva Delhi (India)

### 207. Aeropuerto Indira Gandhi · Nueva Delhi

Archivo: `img/delhi/aeropuerto.webp`

```text
Delhi Indira Gandhi Airport Terminal 3, a vast modern hall with a golden-ceilinged concourse and giant hand-mudra sculptures. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 208. Fuerte Rojo · Nueva Delhi

Archivo: `img/delhi/fuerte-rojo.webp`

```text
The Red Fort in Delhi, massive red sandstone walls and the Lahori Gate with the national flag. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 209. Mercado de Chandni Chowk · Nueva Delhi

Archivo: `img/delhi/mercado-de-chandni-chowk.webp`

```text
Chandni Chowk market in Old Delhi, a crowded narrow lane with colorful stalls of spices, saris and hanging wires overhead. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 210. Terminal de autobuses · Nueva Delhi (llegada)

Archivo: `img/delhi/bus.webp`

```text
Delhi ISBT bus terminal, a busy intercity bus station with colorful buses and waiting passengers. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 211. Estación de tren · Nueva Delhi (llegada)

Archivo: `img/delhi/estacion.webp`

```text
New Delhi railway station, the red-brick building with its large entrance and arrival hall, rickshaws outside, soft morning haze. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Dubái (Emiratos Árabes Unidos)

### 212. Aeropuerto Internacional de Dubái · Dubái

Archivo: `img/dubai/aeropuerto.webp`

```text
Dubai International Airport Terminal 3, a huge luxurious concourse with palm-tree-like columns and a high vaulted glass ceiling. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 213. Burj Khalifa · Dubái

Archivo: `img/dubai/burj-khalifa.webp`

```text
The Burj Khalifa in Dubai, the tallest skyscraper in the world, rising above the fountains and the city skyline at dusk. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 214. Zoco del Oro · Dubái

Archivo: `img/dubai/zoco-del-oro.webp`

```text
The Gold Souk in Dubai, a covered arcade lined with shop windows full of gold jewelry under wooden lattice roofs. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 215. Terminal de autobuses · Dubái (llegada)

Archivo: `img/dubai/bus.webp`

```text
Dubai Al Ghubaiba bus station, a modern air-conditioned station with white coaches and palm trees. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 216. Estación de tren · Dubái (llegada)

Archivo: `img/dubai/estacion.webp`

```text
A futuristic Dubai Metro station with a long curved silver roof and glass walls above the highway, skyscrapers in the haze. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Seúl (Corea del Sur)

### 217. Aeropuerto de Incheon · Seúl

Archivo: `img/seul/aeropuerto.webp`

```text
Seoul Incheon Airport, a bright and extremely clean terminal with a high arched ceiling and glass front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 218. Palacio Gyeongbokgung · Seúl

Archivo: `img/seul/palacio-gyeongbokgung.webp`

```text
Gyeongbokgung Palace in Seoul, the Gwanghwamun gate and the throne hall with colorful painted eaves and the mountains behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 219. Mercado de Gwangjang · Seúl

Archivo: `img/seul/mercado-de-gwangjang.webp`

```text
Gwangjang Market in Seoul, rows of food stalls with steaming bibimbap and mung bean pancakes under bright lights. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 220. Terminal de autobuses · Seúl (llegada)

Archivo: `img/seul/bus.webp`

```text
Seoul Express Bus Terminal, a modern multi-level terminal with coaches at the bays. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 221. Estación de tren · Seúl (llegada)

Archivo: `img/seul/estacion.webp`

```text
Seoul Station, the historic red-brick old station building next to the modern glass KTX train terminal. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## El Cairo (Egipto)

### 222. Aeropuerto Internacional de El Cairo · El Cairo

Archivo: `img/cairo/aeropuerto.webp`

```text
Cairo International Airport Terminal 3, a modern hall with beige marble floors and glass walls with some pharaonic motifs. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 223. Pirámides de Giza · El Cairo

Archivo: `img/cairo/piramides-de-giza.webp`

```text
The Pyramids of Giza and the Great Sphinx at golden hour, desert sand and a distant camel caravan. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 224. Museo Egipcio · El Cairo

Archivo: `img/cairo/museo-egipcio.webp`

```text
The Egyptian Museum in Cairo, the dusty-pink neoclassical building and its garden, with a hall of colossal statues inside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 225. Terminal de autobuses · El Cairo (llegada)

Archivo: `img/cairo/bus.webp`

```text
Cairo Gateway bus terminal, a large station with coaches under a concrete canopy and palm trees. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Marrakech (Marruecos)

### 226. Aeropuerto Menara · Marrakech

Archivo: `img/marrakech/aeropuerto.webp`

```text
Marrakech Menara Airport, a modern terminal with Moorish geometric screens and arches in warm light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 227. Plaza Jemaa el-Fna · Marrakech

Archivo: `img/marrakech/plaza-jemaa-el-fna.webp`

```text
Jemaa el-Fnaa square in Marrakech at dusk, food stalls with smoke and lights and the Koutoubia minaret in the background. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 228. Zoco de la medina · Marrakech

Archivo: `img/marrakech/zoco-de-la-medina.webp`

```text
A souk in the Marrakech medina, narrow covered alley with hanging lanterns, carpets and brass goods in dappled light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 229. Terminal de autobuses · Marrakech (llegada)

Archivo: `img/marrakech/bus.webp`

```text
Marrakech bus station, the Gare routière with coaches parked in a courtyard beside the pink city walls. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 230. Estación de tren · Marrakech (llegada)

Archivo: `img/marrakech/estacion.webp`

```text
Marrakech railway station, a modern building with Moorish arches and pink-ochre walls, palm trees and a quiet platform. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Ciudad del Cabo (Sudáfrica)

### 231. Aeropuerto Internacional de Ciudad del Cabo · Ciudad del Cabo

Archivo: `img/capetown/aeropuerto.webp`

```text
Cape Town International Airport, a bright modern terminal with the flat-topped Table Mountain behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 232. Montaña de la Mesa · Ciudad del Cabo

Archivo: `img/capetown/montana-de-la-mesa.webp`

```text
Table Mountain above Cape Town, the flat-topped mountain with a thin tablecloth of cloud and the city and sea below. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 233. Isla Robben · Ciudad del Cabo

Archivo: `img/capetown/isla-robben.webp`

```text
Robben Island off Cape Town, the prison buildings and a lighthouse on a low windswept island with Table Mountain in the distance. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Nairobi (Kenia)

### 234. Aeropuerto Jomo Kenyatta · Nairobi

Archivo: `img/nairobi/aeropuerto.webp`

```text
Nairobi Jomo Kenyatta Airport, a modern terminal with a high wooden roof and safari-inspired decor. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 235. Parque Nacional de Nairobi · Nairobi

Archivo: `img/nairobi/parque-nacional-de-nairobi.webp`

```text
Nairobi National Park, giraffes and zebras on the savannah with the skyscrapers of Nairobi on the horizon. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 236. Mercado de los Masái · Nairobi

Archivo: `img/nairobi/mercado-de-los-masai.webp`

```text
A Maasai market in Nairobi, stalls with colorful beadwork, red shukas and wooden carvings spread on the ground under tents. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Kioto (Japón)

### 237. Estación de Kioto · Kioto

Archivo: `img/kioto/estacion.webp`

```text
Kyoto Station, the huge glass-and-steel modern station with its enormous atrium and long staircase, Kyoto Tower faintly visible outside. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 238. Santuario Fushimi Inari · Kioto

Archivo: `img/kioto/santuario-fushimi-inari.webp`

```text
Fushimi Inari Shrine in Kyoto, a tunnel of thousands of vermilion torii gates climbing a forested hill, dappled light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 239. Bosque de bambú de Arashiyama · Kioto

Archivo: `img/kioto/bosque-de-bambu-de-arashiyama.webp`

```text
The Arashiyama bamboo grove in Kyoto, a narrow path between towering green bamboo stalks in soft light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 240. Aeropuerto de Kansai · Kioto (llegada)

Archivo: `img/kioto/aeropuerto.webp`

```text
Kansai International Airport near Osaka, a long, curved glass terminal with a huge wing-shaped roof over the bay. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 241. Terminal de buses de Kioto · Kioto (llegada)

Archivo: `img/kioto/bus.webp`

```text
Kyoto bus terminal in front of Kyoto Station, rows of city buses at numbered stops under a glass canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Mumbai (India)

### 242. Aeropuerto Chhatrapati Shivaji · Mumbai

Archivo: `img/mumbai/aeropuerto.webp`

```text
Mumbai Chhatrapati Shivaji airport Terminal 2, a vast hall with a coffered ceiling decorated with peacock-inspired patterns and a long, bright concourse. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 243. Puerta de la India · Mumbai

Archivo: `img/mumbai/puerta-de-la-india.webp`

```text
The Gateway of India in Mumbai, the great basalt arch on the waterfront with the Arabian Sea and the Taj Mahal Palace hotel beside it, hazy morning light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 244. Dhobi Ghat · Mumbai

Archivo: `img/mumbai/dhobi-ghat.webp`

```text
Dhobi Ghat in Mumbai, open-air stone washing pens with rows of laundry hanging, high-rise buildings behind, seen from a bridge. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 245. Terminal de buses de Mumbai · Mumbai (llegada)

Archivo: `img/mumbai/bus.webp`

```text
Mumbai Central bus terminal, rows of red double-decker and city buses under a roofed bay with passengers waiting. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 246. Estación Chhatrapati Shivaji · Mumbai (llegada)

Archivo: `img/mumbai/estacion.webp`

```text
Chhatrapati Shivaji Maharaj Terminus in Mumbai, the great Victorian Gothic station with domes, turrets and carved stone arches, early morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Singapur (Singapur)

### 247. Aeropuerto de Changi · Singapur

Archivo: `img/singapur/aeropuerto.webp`

```text
Singapore Changi Airport, a bright terminal hall with lush indoor greenery and a high glass ceiling. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 248. Jardines de la Bahía · Singapur

Archivo: `img/singapur/jardines-de-la-bahia.webp`

```text
Gardens by the Bay in Singapore, the giant Supertrees covered in plants and the glass domes, seen from a walkway, hazy morning light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 249. Centro de comida Lau Pa Sat · Singapur

Archivo: `img/singapur/centro-de-comida-lau-pa-sat.webp`

```text
Lau Pa Sat hawker centre in Singapore, a Victorian cast-iron pavilion with an octagonal roof and rows of tables under ceiling fans. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Hanói (Vietnam)

### 250. Aeropuerto de Noi Bai · Hanói

Archivo: `img/hanoi/aeropuerto.webp`

```text
Hanoi Noi Bai Airport Terminal 2, a modern hall with an undulating roof and large glass windows. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 251. Lago Hoan Kiem · Hanói

Archivo: `img/hanoi/lago-hoan-kiem.webp`

```text
Hoan Kiem Lake in Hanoi, the small red pagoda on its island and the red wooden Huc Bridge, willows and mist at dawn. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 252. Templo de la Literatura · Hanói

Archivo: `img/hanoi/templo-de-la-literatura.webp`

```text
The Temple of Literature in Hanoi, a courtyard with traditional red-lacquered pavilions, stone steles on turtles and old trees. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 253. Terminal de buses de Giap Bat · Hanói (llegada)

Archivo: `img/hanoi/bus.webp`

```text
Hanoi My Dinh bus station, a modern bus terminal with coaches at the bays under a covered area. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 254. Estación de Hanói · Hanói (llegada)

Archivo: `img/hanoi/estacion.webp`

```text
Hanoi railway station, the French colonial yellow-and-white building with a central clock tower and tracks in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Dakar (Senegal)

### 255. Aeropuerto Blaise Diagne · Dakar

Archivo: `img/dakar/aeropuerto.webp`

```text
Dakar Blaise Diagne International Airport, a modern terminal with a curved roof and palm trees in a flat landscape. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 256. Isla de Gorée · Dakar

Archivo: `img/dakar/isla-de-goree.webp`

```text
Gorée Island off Dakar, colorful colonial buildings with ochre and pink walls and bougainvillea along a quiet cobbled street. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 257. Monumento al Renacimiento Africano · Dakar

Archivo: `img/dakar/monumento-al-renacimiento-africano.webp`

```text
The African Renaissance Monument in Dakar, the huge bronze statue of a man, woman and child on a green hill above the ocean. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 258. Terminal de buses de Dakar · Dakar (llegada)

Archivo: `img/dakar/bus.webp`

```text
Dakar Gare routière Pompiers, a bustling bus station with colorful local minibuses and a few coaches. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Zanzíbar (Tanzania)

### 259. Aeropuerto de Zanzíbar · Zanzíbar

Archivo: `img/zanzibar/aeropuerto.webp`

```text
Zanzibar Abeid Amani Karume Airport, a small white terminal with a red tiled roof and palm trees in tropical light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 260. Ciudad de Piedra · Zanzíbar

Archivo: `img/zanzibar/ciudad-de-piedra.webp`

```text
Stone Town in Zanzibar, narrow alley between whitewashed coral-stone buildings with carved wooden doors studded with brass. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 261. Mercado de Darajani · Zanzíbar

Archivo: `img/zanzibar/mercado-de-darajani.webp`

```text
Darajani Market in Stone Town, Zanzibar, stalls piled with spices, fruits and fish under a covered market hall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Túnez (Túnez)

### 262. Aeropuerto de Túnez-Cartago · Túnez

Archivo: `img/tunez/aeropuerto.webp`

```text
Tunis-Carthage Airport, a modern terminal with white walls and Arab-inspired arched details, palm trees in the forecourt. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 263. Ruinas de Cartago · Túnez

Archivo: `img/tunez/ruinas-de-cartago.webp`

```text
The Antonine Baths ruins at Carthage in Tunisia, huge Roman arches and columns beside the Mediterranean Sea. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 264. Medina de Túnez · Túnez

Archivo: `img/tunez/medina-de-tunez.webp`

```text
The medina of Tunis, a covered souk street with vaulted ceilings and stalls of carpets and leather goods, warm light through gaps in the roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 265. Terminal de buses de Túnez · Túnez (llegada)

Archivo: `img/tunez/bus.webp`

```text
Tunis bus station Moncef Bey, a busy hall with coaches at the bays and ticket windows. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 266. Estación de Túnez · Túnez (llegada)

Archivo: `img/tunez/estacion.webp`

```text
Tunis railway station, the modern white building with a clock facing Place de Barcelone, tram tracks in front. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Sídney (Australia)

### 267. Aeropuerto de Sídney · Sídney

Archivo: `img/sidney/aeropuerto.webp`

```text
Sydney Kingsford Smith Airport international terminal, a bright wide hall with a high ceiling and large windows over the apron. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 268. Ópera de Sídney · Sídney

Archivo: `img/sidney/opera-de-sidney.webp`

```text
The Sydney Opera House with its white sail-shaped shells and the Harbour Bridge behind it, seen across the water at early morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 269. Playa de Bondi · Sídney

Archivo: `img/sidney/playa-de-bondi.webp`

```text
Bondi Beach in Sydney, the long curved golden beach with surf rolling in and the ocean pool at the end, early morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 270. Terminal de buses de Sídney · Sídney (llegada)

Archivo: `img/sidney/bus.webp`

```text
Sydney bus terminal at Central Station, bus bays under a covered area with modern buses. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 271. Estación Central de Sídney · Sídney (llegada)

Archivo: `img/sidney/estacion.webp`

```text
Sydney Central Station, the grand sandstone Victorian building with its clock tower and the arched entrance hall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Melbourne (Australia)

### 272. Aeropuerto de Melbourne · Melbourne

Archivo: `img/melbourne/aeropuerto.webp`

```text
Melbourne Tullamarine Airport, a modern terminal with large windows and a long pitched roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 273. Estación Flinders Street · Melbourne

Archivo: `img/melbourne/estacion.webp`

```text
Flinders Street Station in Melbourne, the yellow Edwardian building with its green dome, arches and clocks above the entrance, trams passing. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 274. Callejón Hosier Lane · Melbourne

Archivo: `img/melbourne/callejon-hosier-lane.webp`

```text
Hosier Lane in Melbourne, a cobbled laneway with walls covered in colorful street art and graffiti, early morning light. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 275. Terminal de buses de Southern Cross · Melbourne (llegada)

Archivo: `img/melbourne/bus.webp`

```text
Melbourne Southern Cross bus terminal, a bright modern hall with bus bays and a wavy metal roof. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Auckland (Nueva Zelanda)

### 276. Aeropuerto de Auckland · Auckland

Archivo: `img/auckland/aeropuerto.webp`

```text
Auckland Airport international terminal, a bright modern hall with warm timber ceilings and Maori-inspired carvings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 277. Sky Tower · Auckland

Archivo: `img/auckland/sky-tower.webp`

```text
The Sky Tower in Auckland, the tall concrete tower rising above the city skyline and the harbour, seen across the water at early morning. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 278. Monte Eden · Auckland

Archivo: `img/auckland/monte-eden.webp`

```text
Mount Eden in Auckland, the green volcanic crater with a grassy rim and the city skyline spread below, early morning haze. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Ciudad de Panamá (Panamá)

### 279. Aeropuerto de Tocumen · Ciudad de Panamá

Archivo: `img/panama/aeropuerto.webp`

```text
Panama Tocumen Airport, a light airy glass terminal with a tropical garden. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 280. Canal de Panamá · Ciudad de Panamá

Archivo: `img/panama/canal-de-panama.webp`

```text
The Miraflores Locks of the Panama Canal, a huge cargo ship in the lock chamber with the gates and the lock-side observation terrace. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 281. Casco Viejo · Ciudad de Panamá

Archivo: `img/panama/casco-viejo.webp`

```text
Casco Viejo in Panama City, colonial buildings with iron balconies and a cobbled plaza with the cathedral and skyscrapers behind. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 282. Terminal de autobuses · Ciudad de Panamá (llegada)

Archivo: `img/panama/bus.webp`

```text
Albrook bus terminal in Panama City, a large modern mall-like hall with rows of buses at the gates. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Comunes

### 283. Banco local (se usa en todas las ciudades)

Archivo: `img/comun/banco.webp`

```text
The counter of an elegant old European bank branch, marble floor, brass teller windows, a wall clock, morning light (no logos, no text). Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Sospechosos (retratos opcionales)

Si no los generás, el juego usa los retratos dibujados en SVG.

### 284. Valentina Roux, alias «La Condesa»

Archivo: `img/sospechosos/valentina-roux.webp`

```text
Portrait of a fictional art thief nicknamed "La Condesa": an elegant woman in her forties with an aristocratic air and a confident half-smile, hair in a sleek updo, wearing an evening gown and a pearl necklace, with blonde hair, a large ruby ring clearly visible on a hand raised near the chin, holding small gold opera glasses, and a tiny enamel pin shaped like a convertible sports car. Behind them, a stylized police line-up height chart in muted deep crimson tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 285. Dmitri Kovač, alias «El Relojero»

Archivo: `img/sospechosos/dmitri-kovac.webp`

```text
Portrait of a fictional art thief nicknamed "El Relojero": a meticulous man in his sixties with a neatly trimmed beard, wearing a waistcoat with a pocket-watch chain, with grey hair, round wire-rimmed glasses, a silver chess-knight pin on the lapel, and a tiny enamel pin shaped like a sailboat. Behind them, a stylized police line-up height chart in muted navy blue tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 286. Lucía Ferreyra, alias «La Sombra»

Archivo: `img/sospechosos/lucia-ferreyra.webp`

```text
Portrait of a fictional art thief nicknamed "La Sombra": a sharp-eyed woman in her thirties with a short bob haircut, wearing a black leather jacket, with black hair, a small dark blue anchor tattoo on the side of the neck, a tennis racket resting on the shoulder, and a tiny enamel pin shaped like a motorcycle. Behind them, a stylized police line-up height chart in muted charcoal grey tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 287. Hugo Brandt, alias «El Notario»

Archivo: `img/sospechosos/hugo-brandt.webp`

```text
Portrait of a fictional art thief nicknamed "El Notario": a stiff, formal man in his fifties with freckles and a side-parted haircut, wearing a dark suit and tie, with ginger red hair, a thin pale scar cutting through the left eyebrow, a silver chess-knight pin on the lapel, and a tiny enamel pin shaped like a convertible sports car. Behind them, a stylized police line-up height chart in muted burnt orange tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 288. Amara Okafor, alias «La Arquitecta»

Archivo: `img/sospechosos/amara-okafor.webp`

```text
Portrait of a fictional art thief nicknamed "La Arquitecta": a poised woman in her forties with natural curly hair in a high puff, wearing a structured turtleneck and a fine gold necklace, with black hair, round wire-rimmed glasses, a coil of climbing rope over one shoulder, and a tiny enamel pin shaped like a sailboat. Behind them, a stylized police line-up height chart in muted forest green tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 289. Kenji Morita, alias «El Fantasma»

Archivo: `img/sospechosos/kenji-morita.webp`

```text
Portrait of a fictional art thief nicknamed "El Fantasma": a mysterious man in his forties with slicked-back hair and a calm, unreadable expression, wearing a black turtleneck and a long dark coat, with black hair, a thin pale scar cutting through the left eyebrow, holding small gold opera glasses, and a tiny enamel pin shaped like a motorcycle. Behind them, a stylized police line-up height chart in muted plum purple tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 290. Sofía Lindqvist, alias «La Pianista»

Archivo: `img/sospechosos/sofia-lindqvist.webp`

```text
Portrait of a fictional art thief nicknamed "La Pianista": a graceful woman in her thirties with long straight hair, wearing a white silk blouse, with blonde hair, round wire-rimmed glasses, a tennis racket resting on the shoulder, and a tiny enamel pin shaped like a sailboat. Behind them, a stylized police line-up height chart in muted cobalt blue tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

### 291. Marco Bellini, alias «El Gondolero»

Archivo: `img/sospechosos/marco-bellini.webp`

```text
Portrait of a fictional art thief nicknamed "El Gondolero": a charming man in his fifties with curly hair and a thick mustache, wearing a navy-and-white striped gondolier shirt and a red neckerchief, with grey hair, a small dark blue anchor tattoo on the side of the neck, a coil of climbing rope over one shoulder, and a tiny enamel pin shaped like a convertible sports car. Behind them, a stylized police line-up height chart in muted terracotta tones. Mischievous, cartoon-noir mood. Style: illustrated noir character portrait for a detective adventure video game, semi-realistic digital painting with bold clean shapes, warm desk-lamp rim light, slightly sepia palette, plain softly lit backdrop. Head-and-shoulders, facing the camera, slightly stylized (not a photo, not a real person). No text, no logos, no watermarks. Square 1:1, 1024x1024.
```

## Testigos (planchas de 9 rostros)

Las personas que dan las pistas. Cada imagen es una grilla de 3x3 con nueve retratos: guardala en `img/_nuevas/` con el nombre que dice y corré `node herramientas/importar-imagenes.js`, que la corta y pone cada cara en su lugar. El orden importa: de izquierda a derecha y de arriba abajo, tiene que ser el de la lista.

Para cambiar **una sola** cara, pedí un retrato cuadrado con su descripción (están en `herramientas/testigos.js`) y guardalo suelto, por ejemplo `madrid-testigo-agente-de-aduanas.png` o `comun-cajero-3.png`.

### Plancha 01

Archivo: `img/_nuevas/testigos-01.png` (o .jpg), cuadrada 1:1

1. Agente de aduanas · Madrid: `img/madrid/testigo-agente-de-aduanas.webp`
2. Guía del museo · Madrid: `img/madrid/testigo-guia-del-museo.webp`
3. Vendedora de jamón · Madrid: `img/madrid/testigo-vendedora-de-jamon.webp`
4. Taxista · Lisboa: `img/lisboa/testigo-taxista.webp`
5. Cantante de fado · Lisboa: `img/lisboa/testigo-cantante-de-fado.webp`
6. Guardia del monumento · Lisboa: `img/lisboa/testigo-guardia-del-monumento.webp`
7. Revisor de trenes · París: `img/paris/testigo-revisor-de-trenes.webp`
8. Restauradora · París: `img/paris/testigo-restauradora.webp`
9. Pintor callejero · París: `img/paris/testigo-pintor-callejero.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Spanish woman in her forties, dark hair in a tight bun, one eyebrow raised, navy customs officer shirt with epaulettes, airport hall behind. Row 1 center: a Spanish man in his sixties, wavy white hair, round tortoiseshell glasses, kind smile, brown tweed jacket and lanyard, old master paintings behind. Row 1 right: a Spanish woman in her fifties, curly dark hair, rosy cheeks, broad laugh, white apron over a striped shirt, cured hams hanging behind. Row 2 left: a Portuguese man in his fifties, grey moustache, flat cap, tired friendly eyes, beige cardigan, taxi rank behind. Row 2 center: a Portuguese woman in her forties, long black hair, dark eyeliner, melancholic gaze, black lace shawl, candlelit fado house with blue tiles behind. Row 2 right: a Portuguese man in his thirties, short black beard, squinting in the sun, plain navy guard uniform and cap, pale limestone tower behind. Row 3 left: a Black French man in his fifties, greying temples, calm serious look, navy train conductor uniform and peaked cap, railway platform behind. Row 3 center: a French woman in her thirties, auburn hair pinned up with a paintbrush, magnifying visor pushed up on her forehead, white lab coat, painting on an easel behind. Row 3 right: a French man in his sixties, unkempt grey beard, black beret, paint-stained blue work jacket, cafe terrace and canvases behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 02

Archivo: `img/_nuevas/testigos-02.png` (o .jpg), cuadrada 1:1

1. Oficial de inmigración · Londres: `img/londres/testigo-oficial-de-inmigracion.webp`
2. Vigilante de sala · Londres: `img/londres/testigo-vigilante-de-sala.webp`
3. Vendedor de discos · Londres: `img/londres/testigo-vendedor-de-discos.webp`
4. Ciclista · Ámsterdam: `img/amsterdam/testigo-ciclista.webp`
5. Guía del museo · Ámsterdam: `img/amsterdam/testigo-guia-del-museo.webp`
6. Florista · Ámsterdam: `img/amsterdam/testigo-florista.webp`
7. Jefe de andén · Berlín: `img/berlin/testigo-jefe-de-anden.webp`
8. Guía turística · Berlín: `img/berlin/testigo-guia-turistica.webp`
9. Camarera · Berlín: `img/berlin/testigo-camarera.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a British Sikh man in his forties, navy turban, full dark beard, polite but suspicious look, white uniform shirt and black tie, passport hall behind. Row 1 center: a British woman in her sixties, short silver hair, pale eyes, dry smile, dark blazer, bright museum court with a glass roof behind. Row 1 right: a British man in his forties, faded ginger mohawk, stubble, small hoop earring, worn leather jacket, shelves of vinyl records behind. Row 2 left: a Dutch woman in her twenties, windblown blonde hair, freckles, out of breath and smiling, yellow raincoat, bicycles and a canal behind. Row 2 center: a Surinamese-Dutch man in his forties, shaved head, thick-framed glasses, warm smile, dark blue sweater and lanyard, bright modern gallery behind. Row 2 right: a Dutch woman in her fifties, short strawberry-blonde hair, ruddy cheeks, green apron, flower stall full of tulips behind. Row 3 left: a stout German man in his fifties, grey walrus moustache, red peaked cap, dark blue railway uniform, glass-roofed station behind. Row 3 center: a Turkish-German woman in her thirties, curly dark hair, lively expression, mustard raincoat, monumental stone columns behind. Row 3 right: a German woman in her late twenties, short platinum hair, nose ring, tattooed neck, bored look, black t-shirt, neon-lit bar behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 03

Archivo: `img/_nuevas/testigos-03.png` (o .jpg), cuadrada 1:1

1. Músico callejero · Praga: `img/praga/testigo-musico-callejero.webp`
2. Relojero · Praga: `img/praga/testigo-relojero.webp`
3. Camarero · Praga: `img/praga/testigo-camarero.webp`
4. Acomodador · Viena: `img/viena/testigo-acomodador.webp`
5. Mozo del café · Viena: `img/viena/testigo-mozo-del-cafe.webp`
6. Jardinera · Viena: `img/viena/testigo-jardinera.webp`
7. Guía de la zona · Roma: `img/roma/testigo-guia-de-la-zona.webp`
8. Fotógrafa · Roma: `img/roma/testigo-fotografa.webp`
9. Policía ferroviario · Roma: `img/roma/testigo-policia-ferroviario.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Czech man in his sixties, long grey hair under a worn felt hat, gentle eyes, old coat, accordion straps on his shoulders, stone bridge with statues behind. Row 1 center: a Czech man in his seventies, bald, short white beard, watchmaker loupe pushed up on his forehead, dark waistcoat, brass gears behind. Row 1 right: a sturdy Czech man in his thirties, reddish beard, white shirt and dark apron, vaulted beer hall behind. Row 2 left: a young Austrian man in his twenties, neatly combed brown hair, very upright, burgundy usher uniform with brass buttons, red velvet opera boxes behind. Row 2 center: an Austrian man in his late fifties, grey sideburns, haughty look, black dinner jacket and bow tie, vaulted coffee house behind. Row 2 right: an Austrian woman in her fifties, straw hat, freckled sunburnt face, green overalls, palace gardens behind. Row 3 left: an Italian woman in her thirties, long wavy dark hair, sunglasses pushed up on her head, white linen shirt, ancient stone arches behind. Row 3 center: an Italian woman in her late twenties, black pixie haircut, denim jacket, vintage camera held near her chin, baroque fountain behind. Row 3 right: an Italian man in his forties, strong nose, stubble, dark blue police uniform and peaked cap, train station hall behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 04

Archivo: `img/_nuevas/testigos-04.png` (o .jpg), cuadrada 1:1

1. Marinero · Atenas: `img/atenas/testigo-marinero.webp`
2. Arqueóloga · Atenas: `img/atenas/testigo-arqueologa.webp`
3. Vendedor de aceitunas · Atenas: `img/atenas/testigo-vendedor-de-aceitunas.webp`
4. Capitán de ferry · Santorini: `img/santorini/testigo-capitan-de-ferry.webp`
5. Fotógrafa de bodas · Santorini: `img/santorini/testigo-fotografa-de-bodas.webp`
6. Enólogo · Santorini: `img/santorini/testigo-enologo.webp`
7. Comerciante de alfombras · Estambul: `img/estambul/testigo-comerciante-de-alfombras.webp`
8. Guía local · Estambul: `img/estambul/testigo-guia-local.webp`
9. Pescador · Estambul: `img/estambul/testigo-pescador.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Greek man in his fifties, deeply tanned lined face, grey stubble, navy wool sweater and sailor cap, ferry port behind. Row 1 center: a Greek woman in her forties, dark hair under a sun hat, dust on her cheek, khaki shirt with a small brush in the pocket, marble columns behind. Row 1 right: a Greek man in his sixties, big white moustache, laughing, green apron, barrels of olives behind. Row 2 left: a Greek man in his sixties, neat white beard, white captain cap, white shirt with epaulettes, sea and cliffs behind. Row 2 center: a Greek woman in her thirties, long brown braid over her shoulder, white linen blouse, camera strap around her neck, whitewashed houses at sunset behind. Row 2 right: a Greek man in his forties, curly black hair and beard, thoughtful look, holding up a glass of white wine, stone cellar behind. Row 3 left: a Turkish man in his fifties, salt-and-pepper moustache, shrewd smile, waistcoat over a white shirt, hanging carpets behind. Row 3 center: a Turkish woman in her thirties, light blue headscarf, bright smile, beige trench coat, vast domed interior with hanging lamps behind. Row 3 right: an elderly Turkish man, weathered face, white stubble, dark knitted cap, wool coat, fishing rods and ferries behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 05

Archivo: `img/_nuevas/testigos-05.png` (o .jpg), cuadrada 1:1

1. Guía de senderismo · Ronda: `img/ronda/testigo-guia-de-senderismo.webp`
2. Taquillera · Ronda: `img/ronda/testigo-taquillera.webp`
3. Camarero · Ronda: `img/ronda/testigo-camarero.webp`
4. Azafata · Málaga: `img/malaga/testigo-azafata.webp`
5. Guía del museo · Málaga: `img/malaga/testigo-guia-del-museo.webp`
6. Cocinero · Málaga: `img/malaga/testigo-cocinero.webp`
7. Revisora · Sevilla: `img/sevilla/testigo-revisora.webp`
8. Jardinero · Sevilla: `img/sevilla/testigo-jardinero.webp`
9. Bailaora · Sevilla: `img/sevilla/testigo-bailaora.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Spanish woman in her thirties, sunburnt nose, light brown ponytail under a cap, backpack straps, stone bridge over a gorge behind. Row 1 center: a Spanish woman in her sixties, dyed dark-red hair, reading glasses on a chain, red lipstick, old wooden ticket booth behind. Row 1 right: a Spanish man in his forties, slicked-back black hair, long sideburns, white shirt and black waistcoat, tiled tavern behind. Row 2 left: a Spanish woman in her late twenties, hair in a neat chignon, polite smile, navy flight attendant uniform with an orange neck scarf, airport gates behind. Row 2 center: a Spanish man in his thirties, trimmed brown beard, round glasses, black turtleneck, white gallery with abstract paintings behind. Row 2 right: a Spanish man in his fifties, very tanned, sweat on his brow, white bandana and apron, smoke from a beach grill behind. Row 3 left: a Spanish woman in her forties, short chestnut hair, brisk look, grey train conductor uniform with a silk scarf, modern train platform behind. Row 3 center: a Spanish man in his sixties, straw hat, leathery tanned face, blue work shirt, orange trees and a tiled patio behind. Row 3 right: a Spanish woman in her thirties, black hair pulled back with a red carnation, big hoop earrings, proud look, red polka-dot flamenco dress, dark stage behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 06

Archivo: `img/_nuevas/testigos-06.png` (o .jpg), cuadrada 1:1

1. Guía · Granada: `img/granada/testigo-guia.webp`
2. Guitarrista · Granada: `img/granada/testigo-guitarrista.webp`
3. Camarera · Granada: `img/granada/testigo-camarera.webp`
4. Agente de seguridad · Barcelona: `img/barcelona/testigo-agente-de-seguridad.webp`
5. Arquitecta · Barcelona: `img/barcelona/testigo-arquitecta.webp`
6. Frutero · Barcelona: `img/barcelona/testigo-frutero.webp`
7. Mozo de equipaje · Valencia: `img/valencia/testigo-mozo-de-equipaje.webp`
8. Bióloga del oceanográfico · Valencia: `img/valencia/testigo-biologa-del-oceanografico.webp`
9. Arrocera · Valencia: `img/valencia/testigo-arrocera.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Spanish man in his forties, greying beard, olive skin, cream linen shirt, carved Moorish palace arches behind. Row 1 center: a Spanish flamenco guitarist in his thirties, long black hair, black shirt, guitar neck by his shoulder, hilltop palace at dusk behind. Row 1 right: a Spanish woman in her early twenties, freckles, messy ponytail, black apron, busy tapas bar behind. Row 2 left: a muscular Spanish man in his forties, shaved head, earpiece, stone-faced, dark security uniform, airport terminal behind. Row 2 center: a Catalan woman in her late forties, sharp grey bob, bold red glasses, black blazer, tree-like stone columns and stained-glass light behind. Row 2 right: a Catalan man in his fifties, round friendly face, double chin, green apron, colourful pyramids of fruit behind. Row 3 left: a man in his late twenties of Ecuadorian descent, porter cap and waistcoat, shy smile, ornate tiled station hall behind. Row 3 center: a Spanish woman in her early thirties, damp brown hair, teal polo shirt, curious look, blue aquarium tank behind. Row 3 right: a Spanish woman in her sixties, grey hair in a bun, flowered apron, hands on hips, sacks of rice in a market hall behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 07

Archivo: `img/_nuevas/testigos-07.png` (o .jpg), cuadrada 1:1

1. Revisor · Edimburgo: `img/edimburgo/testigo-revisor.webp`
2. Soldado de guardia · Edimburgo: `img/edimburgo/testigo-soldado-de-guardia.webp`
3. Gaitero · Edimburgo: `img/edimburgo/testigo-gaitero.webp`
4. Jefa de estación · Cardiff: `img/cardiff/testigo-jefa-de-estacion.webp`
5. Guía · Cardiff: `img/cardiff/testigo-guia.webp`
6. Entrenador de rugby · Cardiff: `img/cardiff/testigo-entrenador-de-rugby.webp`
7. Maquinista · York: `img/york/testigo-maquinista.webp`
8. Campanero · York: `img/york/testigo-campanero.webp`
9. Panadera · York: `img/york/testigo-panadera.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Scottish man in his sixties, red-and-white beard, twinkling eyes, dark train conductor uniform, Victorian station behind. Row 1 center: a young Scottish soldier in his twenties, ginger hair, freckles, dark cap with a tartan band, uniform jacket, castle wall behind. Row 1 right: a stout Scottish man in his fifties, red cheeks, tartan sash, feathered bonnet, bagpipes on his shoulder, old pub behind. Row 2 left: a Welsh woman in her fifties, short blonde hair, no-nonsense smile, dark station manager uniform with a whistle, railway platform behind. Row 2 center: a Welsh man in his twenties, dark curls, prominent ears, green fleece jacket, medieval castle keep behind. Row 2 right: a burly Welsh man in his late forties, broken nose, cauliflower ears, red tracksuit, whistle around his neck, rugby stadium behind. Row 3 left: an English man in his sixties, soot on his cheeks, blue driver cap and overalls, steam locomotive behind. Row 3 center: a thin English man in his seventies, wispy white hair, knitted vest and bow tie, bell ropes in a gothic tower behind. Row 3 right: an English woman in her thirties, flour on her cheek, blue headscarf, striped apron, loaves in a timbered bakery behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 08

Archivo: `img/_nuevas/testigos-08.png` (o .jpg), cuadrada 1:1

1. Taxista · Dublín: `img/dublin/testigo-taxista.webp`
2. Bibliotecaria · Dublín: `img/dublin/testigo-bibliotecaria.webp`
3. Violinista · Dublín: `img/dublin/testigo-violinista.webp`
4. Policía ferroviaria · Florencia: `img/florencia/testigo-policia-ferroviaria.webp`
5. Restauradora · Florencia: `img/florencia/testigo-restauradora.webp`
6. Joyero · Florencia: `img/florencia/testigo-joyero.webp`
7. Gondolero · Venecia: `img/venecia/testigo-gondolero.webp`
8. Vendedor de máscaras · Venecia: `img/venecia/testigo-vendedor-de-mascaras.webp`
9. Pescadera · Venecia: `img/venecia/testigo-pescadera.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Nigerian-Irish man in his forties, short beard, hearty smile, green knitted scarf and dark jacket, rainy taxi rank behind. Row 1 center: an Irish woman in her late fifties, curly grey hair, glasses low on her nose, wool cardigan, long old library with wooden shelves behind. Row 1 right: an Irish woman in her twenties, long red hair, freckles, fiddle resting on her shoulder, warm pub lights behind. Row 2 left: an Italian woman in her thirties, dark ponytail under a peaked cap, steady look, dark blue police uniform, modernist train station behind. Row 2 center: an Italian woman in her forties, dark hair with a silver streak, magnifying glasses, smock with pigment stains, Renaissance panel painting behind. Row 2 right: an Italian man in his sixties, silver hair combed back, elegant grey suit, jeweller loupe in his hand, small gold shop behind. Row 3 left: an Italian man in his thirties, tanned, straw boater hat with a red ribbon, red-and-white striped shirt, canal behind. Row 3 center: an Italian man in his fifties, dark goatee, burgundy velvet jacket, mysterious smile, wall of carnival masks behind. Row 3 right: an Italian woman in her late forties, hair under a blue headband, rubber apron, fish stall with ice behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 09

Archivo: `img/_nuevas/testigos-09.png` (o .jpg), cuadrada 1:1

1. Capitán de ferry · Nápoles: `img/napoles/testigo-capitan-de-ferry.webp`
2. Arqueólogo · Nápoles: `img/napoles/testigo-arqueologo.webp`
3. Pizzero · Nápoles: `img/napoles/testigo-pizzero.webp`
4. Taxista · Nueva York: `img/nuevayork/testigo-taxista.webp`
5. Guardaparque · Nueva York: `img/nuevayork/testigo-guardaparque.webp`
6. Policía de tránsito · Nueva York: `img/nuevayork/testigo-policia-de-transito.webp`
7. Chofer · Los Ángeles: `img/losangeles/testigo-chofer.webp`
8. Estatua viviente · Los Ángeles: `img/losangeles/testigo-estatua-viviente.webp`
9. Patinador · Los Ángeles: `img/losangeles/testigo-patinador.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Neapolitan man in his late fifties, very tanned, thick grey hair, aviator sunglasses on his head, white captain shirt, harbor and volcano behind. Row 1 center: an Italian man in his forties, messy brown beard, dusty field vest, ancient Roman mosaics behind. Row 1 right: an Italian man in his thirties, round face, white paper cap, flour on his cheek, white t-shirt, glowing wood-fired oven behind. Row 2 left: a Bangladeshi-American man in his late forties, short grey beard, brown leather jacket, yellow taxi behind. Row 2 center: an American woman in her thirties, brown braid, wide flat-brimmed ranger hat, grey-green uniform, harbor behind. Row 2 right: an African American man in his forties, moustache, dark blue police uniform and eight-point cap, grand train hall behind. Row 3 left: a Mexican-American man in his fifties, neat black moustache, black suit and chauffeur cap, palm trees at an airport curb behind. Row 3 center: a street performer painted entirely in matte silver, silver top hat and coat, only the brown eyes natural, boulevard behind. Row 3 right: a sun-tanned man in his twenties, bleached shoulder-length hair, headband, tank top, beach boardwalk behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 10

Archivo: `img/_nuevas/testigos-10.png` (o .jpg), cuadrada 1:1

1. Taxista · Toronto: `img/toronto/testigo-taxista.webp`
2. Guía de la torre · Toronto: `img/toronto/testigo-guia-de-la-torre.webp`
3. Quesero · Toronto: `img/toronto/testigo-quesero.webp`
4. Taxista · Ciudad de México: `img/mexico/testigo-taxista.webp`
5. Vendedor de globos · Ciudad de México: `img/mexico/testigo-vendedor-de-globos.webp`
6. Guía del museo · Ciudad de México: `img/mexico/testigo-guia-del-museo.webp`
7. Taxista · La Habana: `img/habana/testigo-taxista.webp`
8. Pescador · La Habana: `img/habana/testigo-pescador.webp`
9. Músico · La Habana: `img/habana/testigo-musico.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a slim Somali-Canadian man in his thirties, short beard, burgundy wool hat, winter parka, snowy airport behind. Row 1 center: a Chinese-Canadian woman in her late twenties, straight black hair, red jacket, headset microphone, skyline window behind. Row 1 right: a Canadian man in his sixties, white moustache, white cap and apron, wheels of cheese behind. Row 2 left: a Mexican man in his fifties, thick black moustache, checked shirt, pink-and-white taxi behind. Row 2 center: a Mexican man in his forties, weathered brown face, straw hat, denim shirt, big bunch of colourful balloons behind. Row 2 right: a Mexican woman in her thirties, black braids with coloured ribbons wrapped on top of her head, embroidered blouse, cobalt blue wall behind. Row 3 left: an Afro-Cuban man in his sixties, straw fedora, joyful grin, short-sleeved shirt, turquoise 1950s car behind. Row 3 center: a lean Cuban man in his forties, sun-bleached cap, white tank top, sea wall and waves behind. Row 3 right: a Cuban man in his seventies, white hat, white guayabera shirt, holding a trumpet, old bar behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 11

Archivo: `img/_nuevas/testigos-11.png` (o .jpg), cuadrada 1:1

1. Taxista · Cartagena: `img/cartagena/testigo-taxista.webp`
2. Guía histórico · Cartagena: `img/cartagena/testigo-guia-historico.webp`
3. Guardia del castillo · Cartagena: `img/cartagena/testigo-guardia-del-castillo.webp`
4. Taxista · Lima: `img/lima/testigo-taxista.webp`
5. Policía · Lima: `img/lima/testigo-policia.webp`
6. Cevichero · Lima: `img/lima/testigo-cevichero.webp`
7. Taxista · Río de Janeiro: `img/rio/testigo-taxista.webp`
8. Guía del tren · Río de Janeiro: `img/rio/testigo-guia-del-tren.webp`
9. Vendedor de coco · Río de Janeiro: `img/rio/testigo-vendedor-de-coco.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Colombian man in his thirties, brown skin, short curly hair, yellow polo shirt, palm trees and a yellow taxi behind. Row 1 center: a Colombian man in his late fifties, grey moustache, black-and-cream woven sombrero vueltiao, white shirt, colonial balconies with flowers behind. Row 1 right: an Afro-Colombian man in his twenties, serious face, khaki guard uniform and cap, stone fortress behind. Row 2 left: a Peruvian woman in her forties, round face, black hair in a low ponytail, quilted vest, foggy avenue behind. Row 2 center: a Peruvian policewoman in her thirties, dark green uniform and cap, hair in a bun, alert eyes, yellow colonial square behind. Row 2 right: a chubby Peruvian man in his late forties, black chef jacket, cheerful, holding a lime, seafood counter behind. Row 3 left: a Brazilian man in his forties, tanned, shaved head, big smile, yellow football-style shirt without logos, taxi rank behind. Row 3 center: an Afro-Brazilian man in his twenties, short dreadlocks, green uniform polo, small red mountain train and jungle behind. Row 3 right: a Brazilian man in his fifties, straw hat, open floral shirt over a t-shirt, holding a green coconut, city beach behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 12

Archivo: `img/_nuevas/testigos-12.png` (o .jpg), cuadrada 1:1

1. Remisero · Buenos Aires: `img/buenosaires/testigo-remisero.webp`
2. Vendedor ambulante · Buenos Aires: `img/buenosaires/testigo-vendedor-ambulante.webp`
3. Bailarín de tango · Buenos Aires: `img/buenosaires/testigo-bailarin-de-tango.webp`
4. Taxista · Santiago: `img/santiago/testigo-taxista.webp`
5. Artista callejero · Santiago: `img/santiago/testigo-artista-callejero.webp`
6. Guía del teleférico · Santiago: `img/santiago/testigo-guia-del-teleferico.webp`
7. Taxista · Montevideo: `img/montevideo/testigo-taxista.webp`
8. Parrillero · Montevideo: `img/montevideo/testigo-parrillero.webp`
9. Mateador · Montevideo: `img/montevideo/testigo-mateador.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: an Argentine man in his late fifties, grey hair combed back, V-neck sweater over a shirt, holding a mate gourd, car window behind. Row 1 center: an Argentine man in his thirties, dark beard, sky-blue wool beanie, backpack, wide avenue with a white obelisk behind. Row 1 right: an Argentine man in his fifties, slicked-back dark hair, pencil moustache, pinstripe suit and white scarf, dim dance hall behind. Row 2 left: a Chilean man in his sixties, thick glasses, grey wool vest, black taxi with a yellow roof behind. Row 2 center: a Chilean man in his late twenties, white mime face paint, bowler hat, striped shirt, palm-lined square behind. Row 2 right: a Chilean woman in her forties, wind-tousled black hair, orange windbreaker, cable cars and snowy mountains behind. Row 3 left: a bald Uruguayan man in his forties, thick dark eyebrows, black leather jacket, black-and-yellow taxi behind. Row 3 center: a big Uruguayan man in his fifties, sweaty red face, white cap and apron, glowing grill embers behind. Row 3 right: an Uruguayan man in his seventies, black beret, wrinkled smile, thermos under his arm and mate gourd in hand, waterfront promenade behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 13

Archivo: `img/_nuevas/testigos-13.png` (o .jpg), cuadrada 1:1

1. Taxista · Tokio: `img/tokio/testigo-taxista.webp`
2. Monje · Tokio: `img/tokio/testigo-monje.webp`
3. Policía de tránsito · Tokio: `img/tokio/testigo-policia-de-transito.webp`
4. Taxista · Pekín: `img/pekin/testigo-taxista.webp`
5. Guía imperial · Pekín: `img/pekin/testigo-guia-imperial.webp`
6. Guardia de la muralla · Pekín: `img/pekin/testigo-guardia-de-la-muralla.webp`
7. Taxista · Bangkok: `img/bangkok/testigo-taxista.webp`
8. Guía del palacio · Bangkok: `img/bangkok/testigo-guia-del-palacio.webp`
9. Remero · Bangkok: `img/bangkok/testigo-remero.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Japanese man in his sixties, dark suit, tie, chauffeur cap, polite expression, black taxi behind. Row 1 center: a Japanese Buddhist monk in his forties, shaved head, black robe with a gold stole, serene, red temple gate behind. Row 1 right: a young Japanese police officer in his twenties, navy cap and uniform, whistle, neon-lit crossing behind. Row 2 left: a Chinese man in his fifties, buzz cut, grey windbreaker, holding a glass tea flask, city road behind. Row 2 center: a Chinese woman in her thirties, hair in a bun with a jade pin, red padded jacket, headset microphone, red palace walls behind. Row 2 right: a Chinese man in his forties, wind-chapped cheeks, long olive winter coat, fur-lined hat, stone wall along a mountain ridge behind. Row 3 left: a Thai man in his forties, side-parted hair, light blue shirt, easy smile, pink taxi behind. Row 3 center: a Thai woman in her late thirties, elegant updo, pale yellow silk blouse, golden spires behind. Row 3 right: a thin Thai man in his sixties, palm-leaf hat, faded indigo shirt, wooden boats full of fruit behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 14

Archivo: `img/_nuevas/testigos-14.png` (o .jpg), cuadrada 1:1

1. Taxista · Nueva Delhi: `img/delhi/testigo-taxista.webp`
2. Guardia del fuerte · Nueva Delhi: `img/delhi/testigo-guardia-del-fuerte.webp`
3. Vendedor de especias · Nueva Delhi: `img/delhi/testigo-vendedor-de-especias.webp`
4. Taxista · Dubái: `img/dubai/testigo-taxista.webp`
5. Guardia de seguridad · Dubái: `img/dubai/testigo-guardia-de-seguridad.webp`
6. Joyero · Dubái: `img/dubai/testigo-joyero.webp`
7. Taxista · Seúl: `img/seul/testigo-taxista.webp`
8. Guardia real · Seúl: `img/seul/testigo-guardia-real.webp`
9. Vendedora de bibimbap · Seúl: `img/seul/testigo-vendedora-de-bibimbap.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: an Indian Sikh man in his fifties, saffron turban, long grey beard, white shirt, crowded road behind. Row 1 center: an Indian man in his thirties, thick curled moustache, khaki uniform and dark beret, red sandstone fort behind. Row 1 right: an Indian man in his sixties, white beard, white cotton kurta, mounds of red and yellow spices behind. Row 2 left: an Ethiopian woman in her thirties, pink headscarf, white uniform shirt, confident smile, taxi with a pink roof behind. Row 2 center: a Nepali man in his thirties, black suit and tie, earpiece, marble skyscraper lobby behind. Row 2 right: an Emirati man in his fifties, trimmed grey beard, white robe and white headdress with a black cord, walls of gold necklaces behind. Row 3 left: a Korean man in his late fifties, square glasses, navy vest over a white shirt, orange taxi behind. Row 3 center: a Korean man in his twenties in a historical royal guard costume, wide black hat, red robe, solemn face, painted palace gate behind. Row 3 right: a Korean woman in her sixties, short permed black hair, floral apron, warm smile, steaming market food stall behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 15

Archivo: `img/_nuevas/testigos-15.png` (o .jpg), cuadrada 1:1

1. Taxista · El Cairo: `img/cairo/testigo-taxista.webp`
2. Guía de camellos · El Cairo: `img/cairo/testigo-guia-de-camellos.webp`
3. Egiptólogo · El Cairo: `img/cairo/testigo-egiptologo.webp`
4. Taxista · Marrakech: `img/marrakech/testigo-taxista.webp`
5. Encantador de serpientes · Marrakech: `img/marrakech/testigo-encantador-de-serpientes.webp`
6. Vendedor de especias · Marrakech: `img/marrakech/testigo-vendedor-de-especias.webp`
7. Taxista · Ciudad del Cabo: `img/capetown/testigo-taxista.webp`
8. Guía del teleférico · Ciudad del Cabo: `img/capetown/testigo-guia-del-teleferico.webp`
9. Guía de la isla · Ciudad del Cabo: `img/capetown/testigo-guia-de-la-isla.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: an Egyptian man in his late forties, moustache, receding curly hair, checked shirt, white taxi and dusty street behind. Row 1 center: an Egyptian man in his thirties, dark tan, white headscarf, blue galabeya, camel and pyramids behind. Row 1 right: an Egyptian man in his sixties, white goatee, round glasses, cream linen suit and bow tie, pharaonic statue behind. Row 2 left: a Moroccan man in his forties, stubble, brown hooded djellaba, beige taxi and ochre walls behind. Row 2 center: a Moroccan man in his late fifties, lined face, blue turban, holding a wooden flute, busy square at sunset behind. Row 2 right: a Moroccan man in his thirties, short beard, embroidered white cap, green tunic, cones of coloured spices behind. Row 3 left: a Cape Malay South African man in his fifties, white moustache, knitted cap, denim jacket, flat-topped mountain behind. Row 3 center: a South African woman in her late twenties, brown skin, curly hair blown by the wind, blue windbreaker, cable car behind. Row 3 right: a Black South African man in his seventies, short white hair, dignified calm look, brown jacket, pale stone prison yard behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 16

Archivo: `img/_nuevas/testigos-16.png` (o .jpg), cuadrada 1:1

1. Taxista · Nairobi: `img/nairobi/testigo-taxista.webp`
2. Guardaparque · Nairobi: `img/nairobi/testigo-guardaparque.webp`
3. Artesana · Nairobi: `img/nairobi/testigo-artesana.webp`
4. Guardia de estación · Kioto: `img/kioto/testigo-guardia-de-estacion.webp`
5. Guardián del santuario · Kioto: `img/kioto/testigo-guardian-del-santuario.webp`
6. Guía en rickshaw · Kioto: `img/kioto/testigo-guia-en-rickshaw.webp`
7. Taxista · Mumbai: `img/mumbai/testigo-taxista.webp`
8. Fotógrafo ambulante · Mumbai: `img/mumbai/testigo-fotografo-ambulante.webp`
9. Lavandero · Mumbai: `img/mumbai/testigo-lavandero.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Kenyan man in his thirties, short hair, gap between his front teeth, checked shirt, city traffic behind. Row 1 center: a Kenyan woman in her thirties, close-cropped hair, green ranger uniform and beret, savanna behind. Row 1 right: a Maasai woman in her late forties, close-shaved head, wide beaded collars and earrings, red wrap, craft market behind. Row 2 left: a Japanese woman in her forties, short bob, navy station uniform and cap, vast modern station hall behind. Row 2 center: a Japanese man in his sixties, white shrine priest robe and tall black cap, gentle eyes, vermilion torii gates behind. Row 2 right: a tanned Japanese man in his twenties, twisted cotton headband, indigo happi coat, bamboo forest behind. Row 3 left: an Indian man in his forties, moustache, khaki uniform shirt, black-and-yellow taxi behind. Row 3 center: an Indian man in his early thirties, wavy hair, bright printed shirt, camera hanging from his neck, stone arch by the sea behind. Row 3 right: a lean Indian man in his fifties, grey curly hair, white cotton vest, rows of laundry drying behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 17

Archivo: `img/_nuevas/testigos-17.png` (o .jpg), cuadrada 1:1

1. Taxista · Singapur: `img/singapur/testigo-taxista.webp`
2. Jardinero · Singapur: `img/singapur/testigo-jardinero.webp`
3. Cocinero · Singapur: `img/singapur/testigo-cocinero.webp`
4. Taxista · Hanói: `img/hanoi/testigo-taxista.webp`
5. Anciano que hace taichí · Hanói: `img/hanoi/testigo-anciano-que-hace-taichi.webp`
6. Guía del templo · Hanói: `img/hanoi/testigo-guia-del-templo.webp`
7. Taxista · Dakar: `img/dakar/testigo-taxista.webp`
8. Guía de la isla · Dakar: `img/dakar/testigo-guia-de-la-isla.webp`
9. Vendedor de recuerdos · Dakar: `img/dakar/testigo-vendedor-de-recuerdos.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Chinese-Singaporean man in his sixties, large glasses, short-sleeved pale blue shirt, lush airport greenery behind. Row 1 center: a Malay-Singaporean man in his forties, wide-brimmed hat, dark green polo, giant metal tree structures behind. Row 1 right: a Tamil-Singaporean man in his fifties, moustache, towel around his neck, white apron, steaming food stall behind. Row 2 left: a Vietnamese man in his thirties, neat side parting, white shirt and green tie, street full of motorbikes behind. Row 2 center: a Vietnamese man in his late seventies, thin white beard, white silk tai chi suit, misty lake behind. Row 2 right: a Vietnamese woman in her twenties, long black hair, pale yellow ao dai, red temple gate behind. Row 3 left: a Senegalese man in his forties, colourful kufi cap, sky-blue boubou, yellow-and-black taxi behind. Row 3 center: a Senegalese woman in her thirties, orange wax-print headwrap and dress, big earrings, pink and ochre houses behind. Row 3 right: a Senegalese man in his twenties, short twisted hair, wooden bead necklaces, sunglasses on his forehead, giant bronze monument behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 18

Archivo: `img/_nuevas/testigos-18.png` (o .jpg), cuadrada 1:1

1. Taxista · Zanzíbar: `img/zanzibar/testigo-taxista.webp`
2. Guía del casco antiguo · Zanzíbar: `img/zanzibar/testigo-guia-del-casco-antiguo.webp`
3. Vendedor de especias · Zanzíbar: `img/zanzibar/testigo-vendedor-de-especias.webp`
4. Taxista · Túnez: `img/tunez/testigo-taxista.webp`
5. Guía arqueólogo · Túnez: `img/tunez/testigo-guia-arqueologo.webp`
6. Vendedor de alfombras · Túnez: `img/tunez/testigo-vendedor-de-alfombras.webp`
7. Taxista · Sídney: `img/sidney/testigo-taxista.webp`
8. Guía del teatro · Sídney: `img/sidney/testigo-guia-del-teatro.webp`
9. Salvavidas · Sídney: `img/sidney/testigo-salvavidas.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a Tanzanian man in his forties, embroidered white kofia cap, light shirt, palm trees and a small airport behind. Row 1 center: a Swahili man in his fifties with African and Omani features, short grey beard, long white kanzu robe, carved wooden door behind. Row 1 right: a Tanzanian man in his thirties, broad smile, green-and-yellow shirt, baskets of cloves and cinnamon behind. Row 2 left: a Tunisian man in his fifties, grey moustache, worn brown leather jacket, yellow taxi behind. Row 2 center: a Tunisian man in his late forties, salt-and-pepper beard, wide sun hat, beige vest, Roman ruins by the sea behind. Row 2 right: a Tunisian man in his sixties, red felt chechia cap, waistcoat, sly smile, stacks of carpets behind. Row 3 left: a Lebanese-Australian man in his forties, thick black beard, navy polo, white taxi rank behind. Row 3 center: an Australian woman in her fifties, silver hair in a low bun, black blazer and lanyard, white sail-shaped roofs behind. Row 3 right: an Australian woman in her late twenties, white zinc cream on her nose, red-and-yellow lifeguard cap, yellow shirt, surf beach behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 19

Archivo: `img/_nuevas/testigos-19.png` (o .jpg), cuadrada 1:1

1. Taxista · Melbourne: `img/melbourne/testigo-taxista.webp`
2. Guardia de estación · Melbourne: `img/melbourne/testigo-guardia-de-estacion.webp`
3. Artista callejero · Melbourne: `img/melbourne/testigo-artista-callejero.webp`
4. Taxista · Auckland: `img/auckland/testigo-taxista.webp`
5. Guía del mirador · Auckland: `img/auckland/testigo-guia-del-mirador.webp`
6. Guardaparque · Auckland: `img/auckland/testigo-guardaparque.webp`
7. Taxista · Ciudad de Panamá: `img/panama/testigo-taxista.webp`
8. Guía del canal · Ciudad de Panamá: `img/panama/testigo-guia-del-canal.webp`
9. Vendedor de sombreros · Ciudad de Panamá: `img/panama/testigo-vendedor-de-sombreros.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a South Sudanese-Australian man in his thirties, very short hair, grey hoodie under a jacket, rainy freeway behind. Row 1 center: an Australian man in his late fifties, grey beard, orange high-visibility vest, old yellow station with a row of clocks behind. Row 1 right: an Australian man in his twenties, paint-splattered beanie, respirator mask hanging from his neck, colourful graffiti wall behind. Row 2 left: a broad Samoan New Zealander man in his late forties, warm grin, flower-print shirt, airport road behind. Row 2 center: a Maori woman in her late twenties, long dark wavy hair, greenstone pendant, black uniform jacket, city seen from a high window behind. Row 2 right: a New Zealander man in his sixties, sun-weathered, grey beard, green ranger shirt, wide hat, grassy volcanic crater behind. Row 3 left: an Afro-Panamanian man in his fifties, greying hair, short-sleeved white shirt, yellow taxi and skyscrapers behind. Row 3 center: a Panamanian woman in her late thirties, wavy dark hair, navy polo, radio on her shoulder, container ship in canal locks behind. Row 3 right: a Panamanian man in his sixties, fine white straw hat, white moustache, linen shirt, stacks of hats behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 20

Archivo: `img/_nuevas/testigos-20.png` (o .jpg), cuadrada 1:1

1. Revisor · Córdoba (ES): `img/cordobaes/testigo-revisor.webp`
2. Guía del templo · Córdoba (ES): `img/cordobaes/testigo-guia-del-templo.webp`
3. Camarero · Córdoba (ES): `img/cordobaes/testigo-camarero.webp`
4. Taxista · Córdoba (AR): `img/cordobaar/testigo-taxista.webp`
5. Guía del recorrido · Córdoba (AR): `img/cordobaar/testigo-guia-del-recorrido.webp`
6. Guía del museo · Córdoba (AR): `img/cordobaar/testigo-guia-del-museo.webp`
7. Banco, cajero 1: `img/comun/cajero-1.webp`
8. Banco, cajero 2: `img/comun/cajero-2.webp`
9. Banco, cajero 3: `img/comun/cajero-3.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a clean-shaven Spanish man in his thirties, prominent ears, easy smile, navy train conductor uniform, sunny platform behind. Row 1 center: a Spanish woman in her fifties, black bob haircut with a grey streak, elegant green scarf, red-and-white striped arches behind. Row 1 right: a young Spanish man in his twenties, messy curly dark hair, cheeky grin, white shirt and apron, old tavern with barrels behind. Row 2 left: an Argentine man in his late thirties, curly brown hair, gap-toothed grin, light blue t-shirt, yellow taxi behind. Row 2 center: an Argentine woman in her twenties, long straight brown hair, round glasses, denim jacket, old Jesuit stone church behind. Row 2 right: an Argentine man in his sixties, full white beard, corduroy jacket, white colonial arcades behind. Row 3 left: a European man in his fifties, thinning hair, half-moon glasses, grey suit and burgundy tie, bank counter behind. Row 3 center: a European woman in her thirties, light brown hair in a low bun, navy blazer, bank counter behind. Row 3 right: a young European man in his twenties, neat blond hair, nervous look, white shirt and thin black tie, bank counter behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```

### Plancha 21

Archivo: `img/_nuevas/testigos-21.png` (o .jpg), cuadrada 1:1

1. Banco, cajero 4: `img/comun/cajero-4.webp`
2. Banco, cajero 5: `img/comun/cajero-5.webp`
3. Banco, cajero 6: `img/comun/cajero-6.webp`
4. Banco, cajero 7: `img/comun/cajero-7.webp`
5. Banco, cajero 8: `img/comun/cajero-8.webp`
6. Banco, cajero 9: `img/comun/cajero-9.webp`
7. Banco, cajero 10: `img/comun/cajero-10.webp`
8. Banco, cajero 11: `img/comun/cajero-11.webp`
9. Banco, cajero 12: `img/comun/cajero-12.webp`

```text
A photographic contact sheet: a perfectly regular 3x3 grid of nine separate square photographs of identical size, divided by thin straight pure white lines, filling the whole image edge to edge. Each square is a photorealistic close head-and-shoulders portrait of a different person, one person per square, face centered and large, eye level, looking into the camera as if answering a detective's question, with a softly blurred background. Row 1 left: a European woman in her late fifties, short dark hair, pearl earrings, stern look, charcoal suit, bank counter behind. Row 1 center: a Latin American woman in her forties, dark shoulder-length hair, red glasses, white blouse, bank counter behind. Row 1 right: a Latin American man in his thirties, short black hair, trimmed beard, blue shirt and striped tie, bank counter behind. Row 2 left: a Black woman in her forties, short natural hair, teal suit, confident smile, bank counter behind. Row 2 center: an East Asian woman in her late twenties, black hair in a ponytail, grey uniform vest with a neck bow, bank counter behind. Row 2 right: a Southeast Asian man in his forties, rimless glasses, short-sleeved white shirt and tie, bank counter behind. Row 3 left: a South Asian man in his fifties, moustache, side-parted hair, sweater vest over a shirt and tie, bank counter behind. Row 3 center: a Middle Eastern man in his forties, trimmed black beard, dark suit without a tie, bank counter behind. Row 3 right: an East African woman in her thirties, long braids tied back, yellow blouse, dark blazer, bank counter behind. Look for all nine: real 35mm documentary photography, soft natural light, natural skin texture with pores and wrinkles, believable ordinary people, not glamorous, not illustrated. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, gentle haze, fine film grain, like stills from a 1970s European detective film. All are fictional people. No text, no captions, no numbers, no readable signs, no logos, no watermarks.
```
