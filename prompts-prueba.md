# Tanda de prueba: 6 imágenes

Para probar el estilo propio del juego antes de generar las 142. Son lugares de Madrid, París y Roma, así que las vas a ver en casos que pasen por esas ciudades.

## El estilo

Fotos **reales y reconocibles** del lugar (como la foto de la T4 de Barajas), pero todas con la misma mirada: luz suave de la mañana, gradación cálida ámbar con sombras verde azuladas, un poco de bruma, grano de película y viñeta, como un fotograma de una película de detectives europea de los años 70. Ese bloque va al final de cada prompt.

## Cómo hacerlo

1. Pegá cada prompt en Flow, en 16:9.
2. Si una sale con carteles legibles, gente en primer plano o el lugar no se parece al real, generala de nuevo.
3. Cuando tengas la primera que te guste (te recomiendo empezar por Barajas), si Flow te deja usar una imagen de referencia, usala para las demás: así el estilo queda más parejo.
4. Guardalas con el nombre que dice cada una y **mandámelas acá en el chat**: yo las recorto a 1600×900, las paso a WebP y las pongo en su lugar. Si las tenés en tu copia del repo, también podés correr `node herramientas/importar-imagenes.js` (ver abajo).

### 1. Aeropuerto de Barajas · Madrid

Nombre al guardar: `madrid-aeropuerto.png` (o .jpg)

```text
Madrid-Barajas Airport Terminal 4S check-in hall, the long undulating bamboo-slat ceiling with round skylights, held by bright yellow Y-shaped steel columns on angled concrete bases, rows of check-in counters and a polished stone floor, symmetrical view down the hall. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 2. Museo del Prado · Madrid

Nombre al guardar: `madrid-museo-del-prado.png` (o .jpg)

```text
The Prado Museum in Madrid, neoclassical facade with columns and the bronze statue of Velázquez in front, tree-lined Paseo del Prado. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 3. Aeropuerto Charles de Gaulle · París (llegada)

Nombre al guardar: `paris-aeropuerto.png` (o .jpg)

```text
Paris Charles de Gaulle Airport Terminal 1, the circular concrete building with crisscrossing glass tube escalators. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 4. Museo del Louvre · París

Nombre al guardar: `paris-museo-del-louvre.png` (o .jpg)

```text
The Louvre Museum in Paris, the glass pyramid in the Cour Napoléon framed by the palace wings. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 5. Coliseo · Roma

Nombre al guardar: `roma-coliseo.png` (o .jpg)

```text
The Colosseum in Rome, the ancient amphitheater with its arched tiers, warm stone. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

### 6. Estación Termini · Roma

Nombre al guardar: `roma-estacion.png` (o .jpg)

```text
Roma Termini station, the long modernist facade with its wave-like concrete canopy. Style: the Atrapame house look. A real, accurate photograph of the place exactly as it exists today, framed like a high-end architecture and travel photo: full-frame camera, 24mm wide lens, eye level, strong symmetry or leading lines. Soft early-morning light. Signature color grade: warm amber highlights, slightly desaturated olive-teal shadows, lifted blacks, a gentle haze, fine 35mm film grain and a soft vignette, like a still from a 1970s European detective film. Clean and uncluttered, no people in the foreground (only a few small, blurred figures far away). No text, no readable signs or logos, no watermarks, no borders. Landscape 16:9, 1920x1080.
```

## Pasarlas al juego vos

Poné los archivos en `img/_nuevas/` con el nombre `ciudad-lugar` (por ejemplo `madrid-aeropuerto.png`) y corré:

```
node herramientas/importar-imagenes.js
```

Necesita ffmpeg. Recorta al centro, las deja en 1600×900 (los retratos en 512×512), las guarda como WebP en `img/<ciudad>/<lugar>.webp` y mueve los originales a `img/_nuevas/hechas/`.
