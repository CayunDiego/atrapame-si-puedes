# Atrápame si puedes · 20 partidas de prueba

Todas las partidas las jugó un bot el 18/12/2026, en tres rondas:
- **Primera ronda (20 partidas):** la versión con el ladrón con agenda propia.
- **Segunda ronda (20 partidas):** la misma versión, después de aplicar los cambios que salieron de la primera.
- **Tercera ronda (12 partidas):** después de encarecer los vuelos directos.

La ronda más reciente va primero.

## Tercera ronda: precio de la velocidad

**Qué cambió:** el vuelo directo ahora cuesta 75 € + 0,165 € por km. Antes costaba 60 € + 0,13 € por km, es decir, alrededor de un 25 % más (un directo de 1000 km pasa de €190 a €240). Lo demás quedó igual, presupuesto incluido (€1600).

**Primer intento, demasiado caro:** probé el directo a 90 € + 0,19 € por km (un 45 % más).
- El modo Rápido ganó 4 de 5, pero dos veces terminó pidiendo fondos de emergencia.
- El modo Equilibrado ganó solo 1 de 5: dejó de tomar directos y llegaba siempre tarde al escondite.
- Lo bajé al precio intermedio.

Para esta ronda agregué un modo nuevo, **Mixto**: valora cada hora en €30, así que paga un directo solo cuando ahorra muchas horas.

| Modo | Ganó | Ciudad de la captura | Horas promedio | Gasto promedio | Directos tomados | Fondos de emergencia |
|---|---|---|---|---|---|---|
| Rápido (siempre lo que llega antes) | **2 de 4** | 4, 4 | 95 h | €1508 | 12 de 18 viajes | 2 de 4 |
| Mixto (cada hora vale €30) | **4 de 4** | 5, 4, 8, 5 | 82 h | €880 | 4 de 18 viajes | 0 |
| Equilibrado (cada hora vale €12) | **2 de 4** | 6, 6 | 124 h | €1137 | 3 de 23 viajes | 1 de 4 |

**Lo que muestran:**
1. **Volar siempre directo ya no conviene.** Rápido ganó rápido cuando la ruta era corta, pero en las rutas largas se quedó sin plata. Una vez abandonó el caso en la ciudad 7 y otra llegó tarde con los fondos de emergencia gastados.
2. **La mejor estrategia ahora es mezclar.** El modo Mixto ganó las 4 partidas gastando €880 en promedio: usa trenes, buses y escalas, y paga un directo solo cuando ahorra muchas horas. Esa es la tensión entre plata y tiempo que buscábamos.
3. **Ser demasiado ahorrativo sigue sin alcanzar.** Equilibrado ganó la mitad, y en las que perdió llegó al escondite tarde por pocas horas.

Recompensas de las victorias:
- Rápido: €1891 y €1696.
- Mixto: €1621, €2086, €694 y €1524.
- Equilibrado: €1460 y €1361.

## Segunda ronda: después de los cambios

**Qué cambió antes de esta ronda:**
1. **Bug de esperar:** si un testigo dice "todavía no llegó", el lugar no se gasta. Cuando el ladrón llega, aparece el botón "Volver a preguntar".
2. **Ventaja inicial:** el robo es el domingo al mediodía y el aviso llega a la noche. El ladrón arranca con medio día de ventaja.

   Primero probé con un día entero (robo el sábado a la noche): el modo Rápido ganó 2 de 5 y Equilibrado perdió las primeras partidas, así que lo bajé a medio día.
3. **Viajes por tierra:** el ladrón solo va en tren o bus si la distancia es menor a 1400 km.
4. **Escondite:** el ladrón espera 16 horas en el escondite. El mensaje de derrota dice lo que pasó primero: o llegó al escondite, o se terminó el domingo.
5. **Vuelos directos:** salen cada 2 horas, de 7 a 21. Antes salían cada 3.
6. **Pista para volver:** en una ciudad equivocada, el primer testigo dice hacia dónde siguió el ladrón desde la última ciudad buena (norte, sureste…) y si se quedó en el país o cruzó a otro. Si el ladrón todavía no se había ido, te dice dónde sigue.

**Bug nuevo encontrado y arreglado durante esta ronda:** al volver a preguntarle a un testigo, el quinto interrogatorio en la misma ciudad dejaba el reloj roto ("NaN h"). Le pasó a la partida 2, que se descartó y se volvió a jugar con el arreglo.

| Modo | Ganó | Ciudad de la captura | Horas promedio | Gasto promedio | Recompensa promedio (ganadas) | Cómo perdió |
|---|---|---|---|---|---|---|
| Rápido | **5 de 5** (antes 5) | 2, 4, 5, 4, 4 | 44 h | €666 | €1964 | — |
| Equilibrado | **3 de 5** (antes 5) | 8, 5, 8 | 134 h | €1259 | €895 | escondite, escondite |
| Barato | **1 de 5** (antes 1) | 6 | 149 h | €665 | €1460 | escondite ×4 |
| Humano | **1 de 5** (antes 1) | 5 | 133 h | €955 | €1557 | tiempo, escondite ×3 |
| **Total** | **10 de 20** (antes 12) | | | | | |

| Ciudad de la captura | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| Primera ronda | 4 | 6 | 0 | 0 | 1 | 1 | 0 |
| Segunda ronda | 1 | 0 | 3 | 3 | 1 | 0 | 2 |

**Lo que muestran:**
1. **Las capturas ahora son más tarde.** 9 de 10 fueron en la ciudad 4 o más, contra 2 de 12 en la primera ronda. Ningún caso terminó el lunes.
2. **El escondite ahora decide.** 9 de las 10 derrotas fueron porque el ladrón llegó a su escondite entre el viernes y el domingo. Solo una fue por el límite del domingo.
3. **El bug de esperar está arreglado.** En la partida 19 el testigo dijo "todavía no llegó", el bot volvió a preguntar cuando llegó el ladrón y lo atrapó en Cardiff.
4. **La pista para volver se usó 5 veces.** El modo Humano igual ganó 1 de 5: cada error sigue costando entre 20 y 50 horas, y además usa 3 pistas por ciudad y trenes lentos.
5. **Ahora la velocidad paga, quizás demasiado.** Rápido ganó todas gastando €666, menos que Equilibrado (€1259), porque terminar antes ahorra hoteles. Equilibrado sale a las 06:00 con escalas de 15 a 20 horas y llega justo. Si se quiere que la plata pese más, el próximo ajuste sería subir el precio de los vuelos directos o bajar el presupuesto inicial.
6. **Vuelos directos:** los que tomó el bot salieron a las 13:00 (14 veces), a las 15:00 (7), a las 11:00 (3) y en otros horarios (4). Antes salían casi todos a las 13:00.

## Primera ronda: cómo se jugó

- **Presupuesto inicial:** €1600 en todas las partidas.
- **La ruta:** el bot conoce la ruta del ladrón, así que nunca se equivoca salvo en el modo Humano, donde se equivoca a propósito.
- **La orden de arresto:** el bot siempre tiene la orden correcta, así que esa parte no se probó.
- **En cada ciudad** investiga los lugares abiertos en orden. Si no hay ninguno abierto, duerme o espera.

| Modo | Pistas por ciudad antes de viajar | Cómo elige el transporte | Errores |
|---|---|---|---|
| Rápido | 2 | El que llega antes, cueste lo que cueste | Ninguno |
| Equilibrado | 2 | Precio total + €12 por cada hora de viaje | Ninguno |
| Barato | 2 | El más barato | Ninguno |
| Humano | 3 | Igual que Equilibrado | 30% de las veces viaja primero a una ciudad equivocada y vuelve |

## Primera ronda: resumen

| Modo | Ganó | Ciudad de la captura | Horas promedio | Gasto promedio | Recompensa promedio (ganadas) | Cómo perdió |
|---|---|---|---|---|---|---|
| Rápido | **5 de 5** | 2, 3, 7, 2, 3 | 74 h | €776 | €1613 | — |
| Equilibrado | **5 de 5** | 6, 3, 2, 2, 3 | 52 h | €380 | €2030 | — |
| Barato | **1 de 5** | 3 | 156 h | €606 | €1641 | 3 por tiempo (domingo 20:00), 1 por escondite |
| Humano | **1 de 5** | 3 | 150 h | €1375 | €1932 | 3 por tiempo, 1 por escondite; 2 partidas pidieron fondos de emergencia |
| **Total** | **12 de 20** | | | | | |

### Dónde se lo atrapó (12 victorias)

| Ciudad | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| Capturas | 4 | 6 | 0 | 0 | 1 | 1 | 0 |

## Primera ronda: lo que mostró

1. **Casi todas las capturas son muy tempranas.** De 12 victorias, 10 fueron en la ciudad 2 o 3, y cuatro casos se resolvieron el lunes mismo. Así el jugador ve dos o tres países por caso y aprende poca geografía.
2. **Equilibrado le gana a Rápido.** Ganó lo mismo gastando la mitad (€380 contra €776) y cobró más recompensa. Los vuelos directos casi no ahorran tiempo, porque casi todas las salidas son a las 12:00 o 13:00 y el resto del día se espera igual. Pagar por velocidad hoy no conviene.
3. **El modo Barato pierde casi siempre.** Hace autobuses de 30 a 43 horas (Atenas → Málaga, 43 h) y el ladrón le saca más de un día de ventaja. La plata y el tiempo funcionan como tensión, pero el extremo barato no tiene salida.
4. **Una ciudad equivocada suele costar el caso.** En el modo Humano cada error costó entre 25 y 50 horas (ida, vuelta y esperar la próxima salida). Hubo 8 errores en 3 partidas y las 3 se perdieron. La partida 19 no tuvo errores y también perdió, por usar autobuses y 3 pistas por ciudad.
5. **El escondite casi nunca decide.** En 17 de las 20 rutas el ladrón llegaba al escondite después del domingo a las 20:00, así que lo que cierra el juego es el límite del domingo. Las dos partidas "perdidas por escondite" (15 y 17) en realidad ya habían pasado el domingo, pero el mensaje habla del escondite.
6. **El ladrón hace viajes por tierra absurdos.** Toma autobuses de 30 a 40 horas entre ciudades lejanas: Málaga → Estambul, Lisboa → Atenas, Ronda → Viena. Por eso en las partidas 2, 4, 5 y 7 el jugador llegó a la ciudad entre 20 y 37 horas antes que él y tuvo que esperarlo.
7. **Bug: esperar al ladrón gasta los lugares.** Si llegás antes que él, cada testigo te dice "todavía no llegó" y ese lugar queda usado. Cuando el ladrón llega, ya no quedan lugares para verlo y se te escapa en la cara. Pasó en la partida 2 (Estambul) y en la 19 (Ronda, llegó 28 h antes y perdió igual).
8. **Hoteles:** la regla del checkout funcionó. En 6 partidas el bot volvió a dormir en la habitación ya pagada sin que le cobraran.

## Cambios propuestos después de la primera ronda (todos aplicados)

1. **Arreglar el bug de esperar:** que "todavía no llegó" no gaste el lugar, o que al llegar el ladrón los testigos se puedan volver a consultar.
2. **Darle más ventaja al ladrón al principio:** por ejemplo, que el robo sea el sábado a la noche. Así las capturas caen más en las ciudades 4 a 6.
3. **Que el ladrón no haga autobuses eternos:** que vaya por tierra solo si la distancia es menor a unos 1400 km.
4. **Que el escondite decida antes que el domingo:** con 7 ciudades en lugar de 8, o con estadías un poco más cortas al final. También que el mensaje de derrota diga lo que pasó primero.
5. **Que la velocidad valga la plata:** más horarios de vuelos directos (mañana y tarde) para que el directo sí llegue antes que la escala.
6. **Suavizar el castigo por equivocarse:** por ejemplo, que en la ciudad equivocada un testigo te diga "acá no vino, pero escuché que iba al sur" para volver más rápido.

## Primera ronda: partidas una por una

### Partida 1 · Rápido · GANA
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Acorralaste a Kenji Morita, alias «El Fantasma», en Roma. Con la orden en mano, el arresto es tuyo.
- Terminó: Lun 20:00 (20 h) · ciudad 2 de 8 · gastó €197 · le quedó €1403 · recompensa €2442
- Investigaciones: 4 · hoteles pagados: 0 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Atenas Lun 00:00–Lun 03:30 → Roma Lun 09:30–Lun 22:45 → París Mar 04:45–Mar 15:45 → Londres Mar 22:00–Mié 10:45 → Estambul Mié 18:30–Jue 08:00 → Ámsterdam Jue 15:30–Vie 09:00 → Ronda Vie 17:45–Sáb 08:15 → Florencia Sáb 14:45–Dom 02:45
- Viajes:
  - Atenas → Roma · Vuelo directo · Lun 13:00 → Lun 17:00 (6 h) · €197
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Roma -5.7

### Partida 2 · Rápido · GANA
- Ladrón: Valentina Roux «La Condesa»
- Resultado: Acorralaste a Valentina Roux, alias «La Condesa», en Praga. Con la orden en mano, el arresto es tuyo.
- Terminó: Jue 14:30 (86.5 h) · ciudad 3 de 8 · gastó €866 · le quedó €734 · recompensa €1442
- Investigaciones: 10 · hoteles pagados: 3 · noches con la habitación ya pagada: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Málaga Lun 00:00–Lun 03:00 → Estambul Mar 17:30–Mié 08:15 → Praga Jue 05:15–Jue 17:00 → Santorini Jue 23:45–Vie 11:45 → Berlín Vie 19:00–Sáb 08:15 → Londres Sáb 22:00–Dom 08:45 → Sevilla Dom 15:30–Lun 08:00 → Madrid Lun 15:00–Mar 03:00
- Viajes:
  - Málaga → Estambul · Vuelo directo · Lun 13:00 → Lun 19:30 (7.5 h) · €439
  - Estambul → Praga · Vuelo directo · Mié 16:00 → Mié 20:30 (5 h) · €257
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Estambul -36.7, Praga -20.5
- Nota: llegó a Estambul un día y medio antes que el ladrón, gastó los lugares esperándolo y no pudo verlo ahí (bug 7).

### Partida 3 · Rápido · GANA
- Ladrón: Marco Bellini «El Gondolero»
- Resultado: Acorralaste a Marco Bellini, alias «El Gondolero», en Atenas. Con la orden en mano, el arresto es tuyo.
- Terminó: Dom 12:45 (156.75 h) · ciudad 7 de 8 · gastó €1565 · le quedó €35 · recompensa €390
- Investigaciones: 16 · hoteles pagados: 3 · noches con la habitación ya pagada: 3 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Madrid Lun 00:00–Lun 02:45 → Florencia Lun 09:00–Lun 19:30 → Ronda Mar 17:30–Mié 08:30 → York Mié 17:15–Jue 07:45 → Valencia Jue 14:30–Vie 08:15 → Roma Sáb 00:15–Sáb 12:00 → Atenas Dom 03:15–Dom 16:15 → Ámsterdam Dom 23:45–Lun 11:45
- Viajes:
  - Madrid → Florencia · Vuelo directo · Lun 13:00 → Lun 17:15 (5.25 h) · €227
  - Florencia → Ronda · Vuelo directo + bus/tren desde Málaga · Lun 21:00 → Mar 03:15 (7 h) · €282
  - Ronda → York · Vuelo con escala en Madrid + bus/tren desde Málaga y Mánchester · Mié 18:00 → Jue 06:00 (14.75 h) · €186
  - York → Valencia · Vuelo directo + bus/tren desde Mánchester · Jue 13:00 → Jue 19:30 (8.5 h) · €285
  - Valencia → Roma · Vuelo directo · Vie 10:00 → Vie 14:00 (4.5 h) · €205
  - Roma → Atenas · Tren nocturno con litera · Sáb 21:30 → Dom 09:45 (15.75 h) · €135
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Florencia -2.2, Ronda -21.2, York -1.7, Valencia -12.7, Roma -22, Atenas -6.5
- Nota: coincidió con el ladrón en varias ciudades sin poder atraparlo. En Florencia llegó con 2 h de margen, pero el primer testigo tarda 1 h y el segundo 2 h, así que se le fue antes del encuentro. En otras llegó de noche con todo cerrado o antes que él (bug 7).

### Partida 4 · Rápido · GANA
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Acorralaste a Kenji Morita, alias «El Fantasma», en Viena. Con la orden en mano, el arresto es tuyo.
- Terminó: Mar 14:15 (38.25 h) · ciudad 2 de 8 · gastó €452 · le quedó €1148 · recompensa €2132
- Investigaciones: 6 · hoteles pagados: 1 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Ronda Lun 00:00–Lun 02:15 → Viena Mar 07:15–Mar 18:45 → Granada Mié 02:00–Mié 16:00 → París Mié 22:15–Jue 10:15 → Roma Vie 02:00–Vie 13:45 → Nápoles Vie 18:00–Sáb 07:00 → Berlín Sáb 13:15–Dom 08:45 → Atenas Lun 09:15–Lun 21:15
- Viajes:
  - Ronda → Viena · Vuelo directo + bus/tren desde Málaga · Lun 13:00 → Lun 20:15 (8.25 h) · €357
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Viena -22.5

### Partida 5 · Rápido · GANA
- Ladrón: Sofía Lindqvist «La Pianista»
- Resultado: Acorralaste a Sofía Lindqvist, alias «La Pianista», en Viena. Con la orden en mano, el arresto es tuyo.
- Terminó: Mié 20:15 (68.25 h) · ciudad 3 de 8 · gastó €798 · le quedó €802 · recompensa €1659
- Investigaciones: 8 · hoteles pagados: 2 · noches con la habitación ya pagada: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Lisboa Lun 00:00–Lun 02:45 → Atenas Mar 16:30–Mié 07:45 → Viena Mié 14:00–Jue 09:30 → Londres Jue 15:45–Vie 08:15 → Sevilla Vie 15:00–Sáb 08:00 → Barcelona Sáb 13:30–Dom 09:15 → Málaga Dom 14:45–Lun 08:45 → Praga Mar 13:15–Mié 01:15
- Viajes:
  - Lisboa → Atenas · Vuelo directo · Lun 13:00 → Lun 19:15 (7.25 h) · €431
  - Atenas → Viena · Vuelo directo · Mié 13:00 → Mié 17:15 (5 h) · €227
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Atenas -36.5, Viena -16.2

### Partida 6 · Equilibrado · GANA
- Ladrón: Lucía Ferreyra «La Sombra»
- Resultado: Acorralaste a Lucía Ferreyra, alias «La Sombra», en Nápoles. Con la orden en mano, el arresto es tuyo.
- Terminó: Vie 14:00 (110 h) · ciudad 6 de 8 · gastó €918 · le quedó €682 · recompensa €1181
- Investigaciones: 13 · hoteles pagados: 3 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Roma Lun 00:00–Lun 03:00 → Barcelona Lun 08:45–Lun 19:30 → Atenas Mar 02:30–Mar 13:30 → Cardiff Mar 21:30–Mié 08:15 → York Mié 14:00–Jue 09:00 → Nápoles Vie 10:15–Sáb 09:00 → Florencia Sáb 16:00–Dom 07:30 → París Dom 13:15–Lun 01:15
- Viajes:
  - Roma → Barcelona · Vuelo con escala en Florencia · Lun 12:00 → Lun 18:45 (7.75 h) · €86
  - Barcelona → Atenas · Vuelo con escala en Nápoles · Mar 06:00 → Mar 14:30 (16.75 h) · €262
  - Atenas → Cardiff · Vuelo con escala en Venecia · Mar 18:00 → Mié 03:30 (10 h) · €198
  - Cardiff → York · Autobús · Mié 15:00 → Mié 20:45 (6.25 h) · €22
  - York → Nápoles · Vuelo con escala en Florencia + bus/tren desde Mánchester · Jue 18:00 → Vie 04:00 (16.25 h) · €165
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Barcelona -0.7, Atenas 1, Cardiff 3.3, York -12.2, Nápoles -29
- Nota: la persecución más pareja de las 20; estuvo a 1 hora del ladrón en tres ciudades seguidas.

### Partida 7 · Equilibrado · GANA
- Ladrón: Marco Bellini «El Gondolero»
- Resultado: Acorralaste a Marco Bellini, alias «El Gondolero», en Málaga. Con la orden en mano, el arresto es tuyo.
- Terminó: Mié 21:30 (69.5 h) · ciudad 3 de 8 · gastó €411 · le quedó €1189 · recompensa €1840
- Investigaciones: 8 · hoteles pagados: 2 · noches con la habitación ya pagada: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Estambul Lun 00:00–Lun 03:45 → Sevilla Mar 19:30–Mié 08:00 → Málaga Mié 12:00–Jue 07:30 → Florencia Jue 14:00–Vie 08:30 → París Vie 14:15–Sáb 09:15 → Roma Sáb 15:15–Dom 08:45 → Praga Dom 14:30–Lun 08:30 → York Mar 00:45–Mar 12:45
- Viajes:
  - Estambul → Sevilla · Vuelo con escala en Nápoles · Lun 12:00 → Lun 22:15 (11.25 h) · €226
  - Sevilla → Málaga · Autobús · Mié 15:00 → Mié 18:30 (5.25 h) · €15
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Sevilla -33.7, Málaga -13

### Partida 8 · Equilibrado · GANA
- Ladrón: Sofía Lindqvist «La Pianista»
- Resultado: Acorralaste a Sofía Lindqvist, alias «La Pianista», en París. Con la orden en mano, el arresto es tuyo.
- Terminó: Lun 19:45 (19.75 h) · ciudad 2 de 8 · gastó €173 · le quedó €1427 · recompensa €2456
- Investigaciones: 4 · hoteles pagados: 0 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Edimburgo Lun 00:00–Lun 02:15 → París Lun 08:00–Lun 22:00 → Cardiff Mar 06:00–Mar 17:15 → Santorini Mié 01:30–Mié 12:15 → York Mié 22:15–Jue 09:15 → Sevilla Vie 10:45–Sáb 08:30 → Florencia Sáb 15:15–Dom 07:30 → Estambul Lun 04:00–Lun 16:00
- Viajes:
  - Edimburgo → París · Vuelo directo · Lun 13:00 → Lun 16:45 (4.75 h) · €173
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): París -5.2

### Partida 9 · Equilibrado · GANA
- Ladrón: Lucía Ferreyra «La Sombra»
- Resultado: Acorralaste a Lucía Ferreyra, alias «La Sombra», en París. Con la orden en mano, el arresto es tuyo.
- Terminó: Lun 21:45 (21.75 h) · ciudad 2 de 8 · gastó €87 · le quedó €1513 · recompensa €2479
- Investigaciones: 4 · hoteles pagados: 0 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Berlín Lun 00:00–Lun 04:00 → París Lun 17:00–Mar 08:45 → York Mar 18:30–Mié 08:15 → Londres Mié 13:45–Mié 22:45 → Ronda Jue 07:15–Jue 18:30 → Viena Vie 02:00–Vie 12:45 → Lisboa Vie 20:15–Sáb 07:15 → Madrid Sáb 15:30–Dom 03:30
- Viajes:
  - Berlín → París · Vuelo con escala en Ámsterdam · Lun 12:00 → Lun 18:45 (7.75 h) · €87
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): París -14

### Partida 10 · Equilibrado · GANA
- Ladrón: Amara Okafor «La Arquitecta»
- Resultado: Acorralaste a Amara Okafor, alias «La Arquitecta», en Venecia. Con la orden en mano, el arresto es tuyo.
- Terminó: Mar 15:00 (39 h) · ciudad 3 de 8 · gastó €310 · le quedó €1290 · recompensa €2195
- Investigaciones: 6 · hoteles pagados: 1 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Dublín Lun 00:00–Lun 03:00 → Nápoles Lun 10:15–Lun 19:45 → Venecia Mar 04:30–Mar 17:45 → Barcelona Mar 23:30–Mié 11:30 → Berlín Jue 08:15–Jue 21:15 → Granada Sáb 02:15–Sáb 14:15 → Málaga Sáb 17:15–Dom 08:45 → Atenas Dom 16:30–Lun 04:30
- Viajes:
  - Dublín → Nápoles · Vuelo con escala en París · Lun 12:00 → Lun 20:45 (9.75 h) · €165
  - Nápoles → Venecia · Tren de día · Mar 07:00 → Mar 12:00 (12.25 h) · €145
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Nápoles 1, Venecia -5.7

### Partida 11 · Barato · GANA
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Acorralaste a Kenji Morita, alias «El Fantasma», en Santorini. Con la orden en mano, el arresto es tuyo.
- Terminó: Jue 11:15 (83.25 h) · ciudad 3 de 8 · gastó €534 · le quedó €1066 · recompensa €1641
- Investigaciones: 7 · hoteles pagados: 2 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Málaga Lun 00:00–Lun 02:15 → Ámsterdam Mar 03:45–Mar 15:00 → Santorini Mié 23:00–Jue 12:45 → Cardiff Jue 21:00–Vie 09:30 → Praga Sáb 03:00–Sáb 14:00 → Florencia Sáb 19:30–Dom 08:30 → Edimburgo Dom 15:15–Lun 08:45 → Berlín Mar 01:00–Mar 13:00
- Viajes:
  - Málaga → Ámsterdam · Autobús · Lun 15:00 → Mar 21:00 (33 h) · €93
  - Ámsterdam → Santorini · Vuelo con escala en Atenas · Mié 12:00 → Mié 21:15 (10.25 h) · €186
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Ámsterdam 6, Santorini -15.5
- Nota: ganó porque el ladrón también tardó 32 h en llegar a Santorini.

### Partida 12 · Barato · PIERDE
- Ladrón: Sofía Lindqvist «La Pianista»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Lun 08:15 (176.25 h) · ciudad 7 de 8 · gastó €593 · le quedó €1007
- Investigaciones: 12 · hoteles pagados: 1 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Dublín Lun 00:00–Lun 03:00 → Venecia Lun 09:45–Lun 22:15 → Estambul Mar 18:15–Mié 07:30 → Florencia Jue 04:00–Jue 15:30 → Ronda Vie 13:30–Sáb 07:45 → Madrid Sáb 15:00–Dom 09:15 → París Dom 15:15–Lun 08:30 → Ámsterdam Lun 15:45–Mar 03:45
- Viajes:
  - Dublín → Venecia · Vuelo con escala en Londres · Lun 12:00 → Lun 20:00 (9 h) · €134
  - Venecia → Estambul · Autobús · Mar 08:00 → Mié 11:45 (36.75 h) · €222
  - Estambul → Florencia · Autobús · Mié 22:00 → Vie 02:45 (36 h) · €75
  - Florencia → Ronda · Autobús · Vie 15:00 → Sáb 16:30 (29.75 h) · €80
  - Ronda → Madrid · Autobús · Sáb 22:00 → Dom 05:30 (10 h) · €27
  - Madrid → París · Autobús · Dom 15:00 → Lun 08:15 (19.75 h) · €55
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Venecia -2.2, Estambul 4.3, Florencia 11.3, Ronda 8.8, Madrid -3.7, París -0.2
- Nota: estuvo cerca toda la partida (a menos de 12 h), pero el último autobús llegó después del domingo a las 20:00.

### Partida 13 · Barato · PIERDE
- Ladrón: Amara Okafor «La Arquitecta»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Lun 05:45 (173.75 h) · ciudad 6 de 8 · gastó €828 · le quedó €772
- Investigaciones: 10 · hoteles pagados: 3 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Roma Lun 00:00–Lun 02:30 → Sevilla Lun 09:15–Lun 21:45 → Dublín Mar 04:30–Mar 16:00 → Ámsterdam Mar 21:30–Mié 08:30 → Londres Mié 15:00–Jue 09:15 → Atenas Vie 17:15–Sáb 09:00 → París Sáb 16:15–Dom 09:00 → Berlín Dom 22:00–Lun 10:00
- Viajes:
  - Roma → Sevilla · Autobús · Lun 15:00 → Mar 17:30 (30.5 h) · €83
  - Sevilla → Dublín · Vuelo con escala en Madrid · Mié 12:00 → Mié 20:15 (8.75 h) · €145
  - Dublín → Ámsterdam · Vuelo con escala en Londres · Jue 12:00 → Jue 18:45 (7.5 h) · €79
  - Ámsterdam → Londres · Ferry nocturno con camarote · Vie 21:00 → Sáb 09:00 (21.25 h) · €80
  - Londres → Atenas · Autobús · Sáb 15:00 → Lun 05:45 (41.75 h) · €116
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Sevilla 19.8, Dublín 28.3, Ámsterdam 34.3, Londres 47.8, Atenas 44.8

### Partida 14 · Barato · PIERDE
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Dom 23:15 (167.25 h) · ciudad 6 de 8 · gastó €457 · le quedó €1143
- Investigaciones: 10 · hoteles pagados: 1 · noches con la habitación ya pagada: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Atenas Lun 00:00–Lun 02:15 → Málaga Lun 10:00–Mar 09:15 → Ronda Mar 12:00–Mié 08:30 → Ámsterdam Jue 10:15–Vie 09:15 → Cardiff Vie 18:15–Sáb 09:00 → Sevilla Sáb 15:30–Dom 09:15 → Nápoles Lun 09:30–Lun 20:45 → Lisboa Mar 23:45–Mié 11:45
- Viajes:
  - Atenas → Málaga · Autobús · Lun 15:00 → Mié 06:15 (43.25 h) · €120
  - Málaga → Ronda · Autobús · Mié 15:00 → Mié 17:00 (5.75 h) · €11
  - Ronda → Ámsterdam · Autobús · Mié 22:00 → Vie 04:15 (32.25 h) · €94
  - Ámsterdam → Cardiff · Tren de día · Vie 12:00 → Vie 17:15 (6 h) · €63
  - Cardiff → Sevilla · Autobús · Sáb 22:00 → Dom 23:15 (29 h) · €79
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Málaga 21, Ronda 8.5, Ámsterdam -5, Cardiff -15.7, Sevilla 14
- Nota: en Ámsterdam llegó a las 04:15 con el ladrón en la ciudad, pero estaba todo cerrado; durmió y él se fue a las 09:15. En Cardiff llegó una hora antes que él y no lo vio (bug 7).

### Partida 15 · Barato · PIERDE
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Llegaste tarde: Kenji Morita, alias «El Fantasma», llegó a su escondite en Venecia, esperó a su contacto y desapareció.
- Terminó: Lun 10:30 (178.5 h) · ciudad 8 de 8 · gastó €619 · le quedó €981
- Investigaciones: 14 · hoteles pagados: 2 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: York Lun 00:00–Lun 03:30 → Cardiff Lun 09:15–Lun 19:45 → París Mar 03:45–Mar 14:00 → Ronda Mar 22:15–Mié 09:45 → Roma Jue 08:00–Jue 21:00 → Praga Vie 02:45–Vie 14:15 → Londres Sáb 05:15–Sáb 18:30 → Venecia Dom 10:45–Dom 22:45
- Viajes:
  - York → Cardiff · Autobús · Lun 15:00 → Lun 20:45 (9.75 h) · €22
  - Cardiff → París · Vuelo directo · Mar 13:00 → Mar 16:15 (4.5 h) · €124
  - París → Ronda · Autobús · Mar 22:00 → Mié 21:45 (26.5 h) · €75
  - Ronda → Roma · Autobús · Jue 08:00 → Vie 10:00 (33.25 h) · €146
  - Roma → Praga · Autobús · Vie 15:00 → Sáb 06:15 (17.25 h) · €49
  - Praga → Londres · Autobús · Sáb 15:00 → Dom 09:00 (21.75 h) · €54
  - Londres → Venecia · Autobús · Dom 15:00 → Lun 10:30 (22.5 h) · €59
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Cardiff 1, París 2.3, Ronda 12, Roma 13, Praga 16, Londres 14.5, Venecia 11.8
- Nota: llegó al escondite después del domingo 20:00; el mensaje culpa al escondite pero ya había vencido el tiempo.

### Partida 16 · Humano · PIERDE
- Ladrón: Marco Bellini «El Gondolero»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Dom 20:45 (164.75 h) · ciudad 5 de 8 · gastó €1963 · le quedó €37 · pidió fondos de emergencia
- Investigaciones: 14 · hoteles pagados: 4 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 2
- Agenda del ladrón: York Lun 00:00–Lun 03:30 → Santorini Lun 11:45–Mar 08:15 → Roma Mar 14:30–Mié 07:45 → Edimburgo Mié 14:45–Jue 09:00 → Madrid Jue 15:45–Vie 08:15 → Barcelona Vie 16:30–Sáb 08:45 → Dublín Sáb 15:15–Dom 08:00 → Viena Dom 14:45–Lun 02:45
- Viajes:
  - York → Santorini · Vuelo con escala en Atenas + bus/tren desde Mánchester · Lun 18:00 → Mar 05:30 (15.5 h) · €228
  - Santorini → Venecia · Vuelo directo · Mar 13:00 → Mar 17:30 (6 h) · €254 · **ciudad equivocada**
  - Venecia → Santorini · Vuelo con escala en Atenas · Mié 06:00 → Mié 13:45 (19.25 h) · €277
  - Santorini → Roma · Vuelo con escala en Nápoles · Mié 18:00 → Jue 01:30 (11.75 h) · €113
  - Roma → Cardiff · Vuelo directo · Jue 16:00 → Jue 20:45 (5.25 h) · €267 · **ciudad equivocada**
  - Cardiff → Roma · Vuelo con escala en París · Vie 06:00 → Vie 14:00 (16.25 h) · €224
  - Roma → Edimburgo · Autobús · Vie 15:00 → Sáb 21:45 (31.75 h) · €95
  - Edimburgo → Madrid · Vuelo directo · Dom 16:00 → Dom 20:45 (8 h) · €285
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Santorini -2.7, Santorini 29.5, Roma 25.8, Roma 54.3, Edimburgo 60.8, Madrid 60.5
- Nota: llegó a Santorini con el ladrón todavía ahí; el primer error (Venecia) le costó 32 h.

### Partida 17 · Humano · PIERDE
- Ladrón: Marco Bellini «El Gondolero»
- Resultado: Llegaste tarde: Marco Bellini, alias «El Gondolero», llegó a su escondite en Málaga, esperó a su contacto y desapareció.
- Terminó: Lun 15:30 (183.5 h) · ciudad 5 de 8 · gastó €1866 · le quedó €134 · pidió fondos de emergencia
- Investigaciones: 15 · hoteles pagados: 4 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 3
- Agenda del ladrón: Barcelona Lun 00:00–Lun 02:15 → Venecia Lun 08:00–Lun 17:00 → Estambul Lun 23:30–Mar 10:00 → Madrid Mié 22:15–Jue 10:30 → Santorini Jue 18:30–Vie 09:00 → Florencia Vie 15:30–Sáb 08:00 → Praga Sáb 13:30–Dom 08:15 → Málaga Dom 15:30–Lun 03:30
- Viajes:
  - Barcelona → Venecia · Autobús · Lun 15:00 → Mar 06:30 (16.5 h) · €50
  - Venecia → Praga · Vuelo directo · Mar 13:00 → Mar 16:15 (3.75 h) · €130 · **ciudad equivocada**
  - Praga → Venecia · Autobús · Mar 22:00 → Mié 07:15 (14 h) · €32
  - Venecia → Estambul · Vuelo con escala en Florencia · Mié 12:00 → Mié 19:45 (12.5 h) · €123
  - Estambul → Ronda · Vuelo con escala en Granada + bus/tren desde Málaga · Jue 18:00 → Vie 05:45 (15 h) · €238 · **ciudad equivocada**
  - Ronda → Estambul · Vuelo con escala en Granada + bus/tren desde Málaga · Vie 12:00 → Vie 23:45 (14 h) · €238
  - Estambul → Madrid · Vuelo directo · Sáb 10:00 → Sáb 16:15 (8.5 h) · €416
  - Madrid → Ronda · Tren de día · Dom 07:00 → Dom 11:00 (12.75 h) · €126 · **ciudad equivocada**
  - Ronda → Madrid · Vuelo directo + bus/tren desde Málaga · Dom 13:00 → Dom 17:45 (5.75 h) · €131
  - Madrid → Santorini · Vuelo con escala en Valencia · Lun 06:00 → Lun 15:30 (21.75 h) · €272
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Venecia 13.5, Venecia 38.3, Estambul 33.8, Estambul 93.8, Madrid 53.8, Madrid 79.3, Santorini 78.5
- Nota: tres errores; el de Ronda (ida y vuelta desde Estambul) costó 60 h. Terminó después del domingo y el mensaje culpa al escondite.

### Partida 18 · Humano · PIERDE
- Ladrón: Dmitri Kovač «El Relojero»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Lun 04:15 (172.25 h) · ciudad 5 de 8 · gastó €1552 · le quedó €48
- Investigaciones: 18 · hoteles pagados: 2 · noches con la habitación ya pagada: 1 · viajes a ciudad equivocada: 3
- Agenda del ladrón: Florencia Lun 00:00–Lun 02:00 → París Lun 15:00–Mar 08:15 → York Mar 18:00–Mié 08:15 → Venecia Jue 03:00–Jue 12:30 → Estambul Vie 08:30–Vie 20:15 → Lisboa Sáb 05:00–Sáb 18:30 → Valencia Dom 00:00–Dom 12:15 → Praga Lun 11:00–Lun 23:00
- Viajes:
  - Florencia → Nápoles · Vuelo directo · Lun 16:00 → Lun 19:00 (5 h) · €113 · **ciudad equivocada**
  - Nápoles → Florencia · Autobús · Lun 22:00 → Mar 05:15 (9.25 h) · €26
  - Florencia → París · Vuelo con escala en Venecia · Mar 06:00 → Mar 12:45 (7.5 h) · €88
  - París → Cardiff · Autobús · Mié 22:00 → Jue 06:30 (13.75 h) · €30 · **ciudad equivocada**
  - Cardiff → París · Autobús · Jue 08:00 → Jue 16:30 (9 h) · €30
  - París → York · Autobús · Jue 22:00 → Vie 08:30 (16 h) · €36
  - York → Venecia · Tren de día · Vie 17:00 → Sáb 04:45 (14.25 h) · €130
  - Venecia → Estambul · Vuelo directo · Sáb 13:00 → Sáb 17:30 (6.75 h) · €246
  - Estambul → Sevilla · Vuelo directo · Dom 10:00 → Dom 16:30 (9 h) · €452 · **ciudad equivocada**
  - Sevilla → Estambul · Vuelo con escala en Nápoles · Dom 18:00 → Lun 04:15 (10.75 h) · €226
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Florencia 27.3, París 4.5, París 56.3, York 48.3, Venecia 40.3, Estambul 21.3, Estambul 56
- Nota: llegó a París solo 4.5 h después que el ladrón se fuera, pero se equivocó con Cardiff y quedó a 56 h.

### Partida 19 · Humano · PIERDE
- Ladrón: Lucía Ferreyra «La Sombra»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Dom 23:30 (167.5 h) · ciudad 7 de 8 · gastó €1097 · le quedó €503
- Investigaciones: 21 · hoteles pagados: 4 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: París Lun 00:00–Lun 03:00 → Cardiff Lun 11:00–Lun 21:30 → Barcelona Mar 14:30–Mié 08:00 → Granada Mié 13:30–Jue 09:00 → Santorini Jue 17:00–Vie 08:45 → Praga Vie 15:30–Sáb 09:30 → Ronda Dom 14:30–Lun 08:30 → Roma Lun 15:15–Mar 03:15
- Viajes:
  - París → Cardiff · Vuelo directo · Lun 16:00 → Lun 19:15 (5.25 h) · €124
  - Cardiff → Barcelona · Autobús · Mar 15:00 → Mié 10:15 (20 h) · €62
  - Barcelona → Granada · Autobús · Mié 22:00 → Jue 09:30 (17.25 h) · €39
  - Granada → Santorini · Vuelo con escala en Atenas · Jue 18:00 → Vie 03:30 (12 h) · €198
  - Santorini → Praga · Vuelo con escala en Viena · Vie 18:00 → Sáb 02:15 (8.75 h) · €144
  - Praga → Ronda · Vuelo con escala en Barcelona + bus/tren desde Málaga · Sáb 18:00 → Dom 04:30 (12.25 h) · €185
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Cardiff -2.2, Barcelona 2.3, Granada 0.5, Santorini 2.8, Praga -7.2, Ronda -28
- Nota: la derrota más injusta. Llegó a Ronda 10 h antes que el ladrón, gastó los lugares esperándolo y cuando llegó ya no podía verlo (bug 7).

### Partida 20 · Humano · GANA
- Ladrón: Dmitri Kovač «El Relojero»
- Resultado: Acorralaste a Dmitri Kovač, alias «El Relojero», en Venecia. Con la orden en mano, el arresto es tuyo.
- Terminó: Mié 13:00 (61 h) · ciudad 3 de 8 · gastó €397 · le quedó €1203 · recompensa €1932
- Investigaciones: 10 · hoteles pagados: 0 · noches con la habitación ya pagada: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Estambul Lun 00:00–Lun 02:15 → Ronda Lun 12:30–Mar 08:30 → Venecia Mié 08:30–Mié 18:45 → Sevilla Jue 01:30–Jue 12:30 → Valencia Jue 21:15–Vie 08:45 → Praga Vie 15:30–Sáb 08:15 → Atenas Sáb 14:45–Dom 07:30 → Cardiff Dom 15:30–Lun 03:30
- Viajes:
  - Estambul → Ronda · Vuelo con escala en Granada + bus/tren desde Málaga · Lun 18:00 → Mar 05:45 (15.75 h) · €238
  - Ronda → Venecia · Vuelo con escala en Valencia + bus/tren desde Málaga · Mar 18:00 → Mié 04:00 (12.25 h) · €159
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Ronda -2.7, Venecia -14.7

## Segunda ronda: partidas una por una

Mismos modos y mismo bot que en la primera ronda. Los horarios del ladrón en la ciudad del robo son del domingo previo al caso.

### Partida 1 · Rápido · GANA
- Ladrón: Hugo Brandt «El Notario»
- Resultado: Acorralaste a Hugo Brandt, alias «El Notario», en Praga. Con la orden en mano, el arresto es tuyo.
- Terminó: Lun 20:15 (20.25 h) · ciudad 2 de 8 · gastó €236 · le quedó €1364 · recompensa €2420
- Investigaciones: 4 · hoteles pagados: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Barcelona (robo Dom 11:30, sale Dom 14:45) → Praga Lun 09:45–Lun 23:00 → Roma Mar 04:45–Mar 16:15 → Venecia Mar 23:15–Mié 11:45 → Santorini Mié 18:15–Jue 09:15 → Ronda Jue 19:15–Vie 07:45 → Atenas Vie 15:45–Sáb 09:15 → Estambul Sáb 18:15–Dom 10:15
- Viajes:
  - Barcelona → Praga · Vuelo directo · Lun 13:00 → Lun 17:15 (6.25 h) · €236
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Praga -5.7
- Nota: el ladrón tardó en salir hacia Praga (llegó recién el lunes 09:45) y el vuelo directo lo alcanzó. Es la única captura temprana de esta ronda.

### Partida 2 · Rápido · GANA (repetida)
- La primera partida 2 se descartó: tras volver a preguntar tres veces "¿ya llegó?" en Roma, el quinto interrogatorio rompió el reloj del juego (bug ya arreglado). Iba por la ciudad 5 con €674 y fondos de emergencia pedidos.
- Ladrón: Valentina Roux «La Condesa»
- Resultado: Acorralaste a Valentina Roux, alias «La Condesa», en Viena. Con la orden en mano, el arresto es tuyo.
- Terminó: Mar 22:45 (46.75 h) · ciudad 4 de 8 · gastó €870 · le quedó €730 · recompensa €1838
- Investigaciones: 8 · hoteles pagados: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Valencia (robo Dom 11:30, sale Dom 15:00) → Florencia Dom 21:00–Lun 09:00 → Dublín Lun 15:45–Mar 08:15 → Viena Mar 15:00–Mié 08:30 → Londres Mié 14:45–Jue 08:15 → Praga Jue 23:15–Vie 11:45 → Venecia Vie 20:30–Sáb 09:15 → Nápoles Sáb 18:00–Dom 10:00
- Viajes:
  - Valencia → Florencia · Vuelo directo · Lun 13:00 → Lun 17:00 (6 h) · €200
  - Florencia → Dublín · Vuelo directo · Lun 21:00 → Mar 01:45 (5.75 h) · €276
  - Dublín → Viena · Vuelo directo · Mar 15:00 → Mar 19:45 (7 h) · €279
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Florencia 8, Dublín -6.5, Viena -12.7

### Partida 3 · Rápido · GANA
- Ladrón: Dmitri Kovač «El Relojero»
- Resultado: Acorralaste a Dmitri Kovač, alias «El Relojero», en Estambul. Con la orden en mano, el arresto es tuyo.
- Terminó: Mié 21:30 (69.5 h) · ciudad 5 de 8 · gastó €1404 · le quedó €196 · recompensa €1343
- Investigaciones: 10 · hoteles pagados: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Lisboa (robo Dom 11:30, sale Dom 15:00) → Santorini Dom 23:30–Lun 12:15 → York Lun 22:15–Mar 07:30 → Ámsterdam Mar 15:00–Mié 08:15 → Estambul Mié 15:45–Jue 08:45 → Nápoles Vie 02:15–Vie 16:00 → Sevilla Vie 23:00–Sáb 10:00 → Madrid Sáb 17:00–Dom 09:00
- Viajes:
  - Lisboa → Santorini · Vuelo directo · Lun 13:00 → Lun 19:30 (7.5 h) · €456
  - Santorini → York · Vuelo directo + bus/tren desde Mánchester · Mar 07:00 → Mar 15:00 (16.5 h) · €572
  - York → Ámsterdam · Autobús · Mar 22:00 → Mié 05:45 (11.75 h) · €28
  - Ámsterdam → Estambul · Vuelo directo · Mié 13:00 → Mié 18:30 (6.75 h) · €348
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Santorini 7.3, York 7.5, Ámsterdam -2.5, Estambul -14.2
- Nota: en Ámsterdam llegó a las 05:45 con el ladrón todavía en la ciudad, pero estaba todo cerrado y se le fue a las 08:15. Santorini → York costó €572.

### Partida 4 · Rápido · GANA
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Acorralaste a Kenji Morita, alias «El Fantasma», en Dublín. Con la orden en mano, el arresto es tuyo.
- Terminó: Mar 19:00 (43 h) · ciudad 4 de 8 · gastó €302 · le quedó €1298 · recompensa €2159
- Investigaciones: 8 · hoteles pagados: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Berlín (robo Dom 11:30, sale Dom 15:00) → París Lun 04:00–Lun 13:45 → Cardiff Lun 21:45–Mar 07:30 → Dublín Mar 13:15–Mié 07:45 → Nápoles Mié 15:00–Jue 07:30 → Ronda Jue 16:00–Vie 07:45 → Estambul Vie 16:15–Sáb 08:45 → Barcelona Sáb 16:15–Dom 08:15
- Viajes:
  - Berlín → París · Vuelo directo · Lun 13:00 → Lun 16:45 (5.75 h) · €174
  - París → Cardiff · Autobús · Lun 22:00 → Mar 06:30 (10.75 h) · €30
  - Cardiff → Dublín · Vuelo directo · Mar 13:00 → Mar 16:00 (4.5 h) · €98
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): París 3, Cardiff -1, Dublín -15.7

### Partida 5 · Rápido · GANA
- Ladrón: Amara Okafor «La Arquitecta»
- Resultado: Acorralaste a Amara Okafor, alias «La Arquitecta», en Atenas. Con la orden en mano, el arresto es tuyo.
- Terminó: Mar 18:15 (42.25 h) · ciudad 4 de 8 · gastó €520 · le quedó €1080 · recompensa €2058
- Investigaciones: 8 · hoteles pagados: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Berlín (robo Dom 11:30, sale Dom 16:00) → Praga Dom 21:30–Lun 08:15 → Florencia Lun 19:30–Mar 09:15 → Atenas Mar 15:30–Mié 09:30 → Cardiff Mié 17:30–Jue 08:45 → Nápoles Jue 15:45–Vie 07:45 → Santorini Vie 13:45–Sáb 08:00 → Málaga Sáb 16:00–Dom 08:00
- Viajes:
  - Berlín → Praga · Tren de día · Lun 12:00 → Lun 14:45 (3.75 h) · €39
  - Praga → Florencia · Vuelo directo · Lun 19:00 → Lun 22:30 (4.75 h) · €156
  - Florencia → Atenas · Vuelo directo · Mar 11:00 → Mar 15:15 (4.75 h) · €220
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Praga 6.5, Florencia -10.7, Atenas -18.2

### Partida 6 · Equilibrado · GANA
- Ladrón: Lucía Ferreyra «La Sombra»
- Resultado: Acorralaste a Lucía Ferreyra, alias «La Sombra», en París. Con la orden en mano, el arresto es tuyo.
- Terminó: Sáb 22:30 (142.5 h) · ciudad 8 de 8 · gastó €1422 · le quedó €178 · recompensa €604
- Investigaciones: 16 · hoteles pagados: 3 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Berlín (robo Dom 11:30, sale Dom 14:45) → York Dom 22:15–Lun 08:30 → Edimburgo Lun 13:45–Mar 08:00 → Valencia Mar 15:00–Mié 08:15 → Venecia Mié 14:30–Jue 08:15 → Santorini Jue 14:45–Vie 08:30 → Málaga Vie 16:30–Sáb 08:45 → París Sáb 15:15–Dom 07:15
- Viajes:
  - Berlín → York · Tren de día · Lun 12:00 → Lun 20:45 (9.75 h) · €98
  - York → Edimburgo · Vuelo directo + bus/tren desde Mánchester · Mar 13:00 → Mar 17:30 (5.75 h) · €109
  - Edimburgo → Valencia · Autobús · Mar 22:00 → Jue 03:15 (30.75 h) · €91
  - Valencia → Venecia · Vuelo directo · Jue 11:00 → Jue 15:15 (5 h) · €220
  - Venecia → Santorini · Vuelo con escala en Atenas · Vie 06:00 → Vie 13:45 (19.5 h) · €277
  - Santorini → Málaga · Vuelo con escala en Granada · Vie 18:00 → Sáb 03:30 (10.75 h) · €203
  - Málaga → París · Vuelo directo · Sáb 15:00 → Sáb 19:30 (5 h) · €249
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): York 12.3, Edimburgo 9.5, Valencia 19, Venecia 7, Santorini 5.3, Málaga 2.8, París -11.7
- Nota: lo atrapó en el escondite, con 9 horas de margen y €178 en el bolsillo. Fue persiguiéndolo de cerca toda la semana.

### Partida 7 · Equilibrado · GANA
- Ladrón: Sofía Lindqvist «La Pianista»
- Resultado: Acorralaste a Sofía Lindqvist, alias «La Pianista», en Venecia. Con la orden en mano, el arresto es tuyo.
- Terminó: Mié 23:00 (71 h) · ciudad 5 de 8 · gastó €1029 · le quedó €571 · recompensa €1516
- Investigaciones: 10 · hoteles pagados: 2 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Ronda (robo Dom 11:30, sale Dom 16:00) → París Dom 22:30–Lun 09:00 → Praga Lun 14:45–Mar 07:45 → Lisboa Mar 15:15–Mié 08:00 → Venecia Mié 15:00–Jue 09:00 → Sevilla Jue 15:45–Vie 08:45 → Madrid Vie 15:45–Sáb 09:00 → Atenas Sáb 16:45–Dom 08:45
- Viajes:
  - Ronda → París · Vuelo directo + bus/tren desde Málaga · Lun 13:00 → Lun 19:15 (7.25 h) · €267
  - París → Praga · Vuelo con escala en Ámsterdam · Mar 06:00 → Mar 12:45 (14.5 h) · €207
  - Praga → Lisboa · Vuelo con escala en Madrid · Mar 18:00 → Mié 03:00 (11.25 h) · €176
  - Lisboa → Venecia · Vuelo directo · Mié 15:00 → Mié 20:00 (6 h) · €309
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): París 10.3, Praga 5, Lisboa 3, Venecia -13

### Partida 8 · Equilibrado · PIERDE
- Ladrón: Valentina Roux «La Condesa»
- Resultado: Llegaste tarde: Valentina Roux, alias «La Condesa», llegó a su escondite en Nápoles, esperó a su contacto y desapareció.
- Terminó: Dom 16:00 (160 h) · ciudad 7 de 8 · gastó €1027 · le quedó €573
- Investigaciones: 12 · hoteles pagados: 4 · noches con la habitación ya pagada: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: York (robo Dom 11:30, sale Dom 15:45) → Londres Dom 21:15–Lun 09:00 → Roma Lun 15:30–Mar 08:15 → Venecia Mar 15:15–Mié 08:00 → Cardiff Jue 02:30–Jue 12:30 → Lisboa Jue 19:00–Vie 09:00 → Atenas Vie 17:15–Sáb 09:15 → Nápoles Sáb 15:00–Dom 07:00
- Viajes:
  - York → Londres · Tren de día · Lun 12:00 → Lun 15:45 (4.75 h) · €39
  - Londres → Roma · Autobús · Lun 22:00 → Mar 22:00 (27.25 h) · €73
  - Roma → Venecia · Tren de día · Mié 12:00 → Mié 15:45 (6.75 h) · €48
  - Venecia → Cardiff · Autobús · Mié 22:00 → Jue 19:15 (24.5 h) · €68
  - Cardiff → Lisboa · Vuelo directo · Vie 13:00 → Vie 17:30 (6.25 h) · €254
  - Lisboa → Atenas · Vuelo con escala en Valencia · Dom 06:00 → Dom 16:00 (21.5 h) · €285
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Londres 6.8, Roma 13.8, Venecia 7.8, Cardiff 6.8, Lisboa 8.5, Atenas 30.8
- Nota: dos autobuses de 25 horas a principio de semana; nunca bajó de 7 horas de distancia.

### Partida 9 · Equilibrado · GANA
- Ladrón: Hugo Brandt «El Notario»
- Resultado: Acorralaste a Hugo Brandt, alias «El Notario», en Granada. Con la orden en mano, el arresto es tuyo.
- Terminó: Sáb 20:15 (140.25 h) · ciudad 8 de 8 · gastó €1547 · le quedó €53 · recompensa €564
- Investigaciones: 16 · hoteles pagados: 4 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Edimburgo (robo Dom 11:30, sale Dom 14:30) → Lisboa Dom 21:30–Lun 09:30 → Atenas Lun 17:45–Mar 09:00 → Dublín Mar 17:15–Mié 09:15 → Berlín Mié 15:30–Jue 09:30 → Estambul Jue 16:15–Vie 08:30 → Málaga Vie 17:00–Sáb 08:15 → Granada Sáb 11:15–Dom 03:15
- Viajes:
  - Edimburgo → Lisboa · Vuelo directo · Lun 13:00 → Lun 18:00 (6 h) · €316
  - Lisboa → Atenas · Vuelo con escala en Valencia · Mar 06:00 → Mar 16:00 (19 h) · €285
  - Atenas → Dublín · Vuelo con escala en Londres · Mié 06:00 → Mié 16:00 (21 h) · €286
  - Dublín → Berlín · Vuelo con escala en Ámsterdam · Jue 06:00 → Jue 13:30 (18.5 h) · €231
  - Berlín → Estambul · Vuelo con escala en Praga · Jue 18:00 → Vie 02:15 (9.75 h) · €143
  - Estambul → Málaga · Vuelo con escala en Nápoles · Vie 18:00 → Sáb 04:00 (14.75 h) · €219
  - Málaga → Granada · Autobús · Sáb 15:00 → Sáb 17:15 (5.25 h) · €12
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Lisboa 8.5, Atenas 7, Dublín 6.8, Berlín 4, Estambul 1.8, Málaga -4.2, Granada -10
- Nota: la mejor persecución de la ronda. Le fue descontando horas ciudad por ciudad (8.5 → 7 → 6.8 → 4 → 1.8) y lo atrapó en el escondite con €53.

### Partida 10 · Equilibrado · PIERDE
- Ladrón: Valentina Roux «La Condesa»
- Resultado: Llegaste tarde: Valentina Roux, alias «La Condesa», llegó a su escondite en York, esperó a su contacto y desapareció.
- Terminó: Dom 13:30 (157.5 h) · ciudad 7 de 8 · gastó €1270 · le quedó €330
- Investigaciones: 13 · hoteles pagados: 4 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Londres (robo Dom 11:30, sale Dom 14:15) → Viena Dom 20:30–Lun 07:45 → Sevilla Lun 15:15–Mar 07:45 → Cardiff Mar 14:15–Mié 07:30 → Edimburgo Mié 15:45–Jue 08:00 → Ronda Jue 17:00–Vie 08:30 → Florencia Vie 15:00–Sáb 08:30 → York Sáb 16:45–Dom 08:45
- Viajes:
  - Londres → Viena · Vuelo directo · Lun 13:00 → Lun 17:15 (5.25 h) · €221
  - Viena → Sevilla · Vuelo con escala en Barcelona · Mar 06:00 → Mar 14:45 (18.5 h) · €266
  - Sevilla → Cardiff · Autobús · Mar 22:00 → Mié 23:15 (29.5 h) · €79
  - Cardiff → Edimburgo · Vuelo directo · Jue 17:00 → Jue 20:15 (5 h) · €125
  - Edimburgo → Ronda · Vuelo con escala en Cardiff + bus/tren desde Málaga · Vie 06:00 → Vie 16:30 (17.25 h) · €304
  - Ronda → Florencia · Autobús · Vie 22:00 → Sáb 23:30 (28 h) · €80
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Viena 9.5, Sevilla 7, Cardiff 15.8, Edimburgo 12.3, Ronda 8, Florencia 15

### Partida 11 · Barato · PIERDE
- Ladrón: Sofía Lindqvist «La Pianista»
- Resultado: Llegaste tarde: Sofía Lindqvist, alias «La Pianista», llegó a su escondite en Madrid, esperó a su contacto y desapareció.
- Terminó: Dom 15:30 (159.5 h) · ciudad 7 de 8 · gastó €1185 · le quedó €415
- Investigaciones: 12 · hoteles pagados: 4 · viajes a ciudad equivocada: 0
- Agenda del ladrón: York (robo Dom 11:30, sale Dom 14:00) → Londres Dom 19:30–Lun 09:00 → Roma Lun 15:30–Mar 09:00 → Edimburgo Mar 16:00–Mié 07:45 → Estambul Mié 16:00–Jue 08:15 → Granada Jue 16:30–Vie 09:00 → Santorini Vie 17:00–Sáb 08:15 → Madrid Sáb 16:15–Dom 08:15
- Viajes:
  - York → Londres · Tren de día · Lun 12:00 → Lun 15:45 (4.75 h) · €39
  - Londres → Roma · Autobús · Lun 22:00 → Mar 22:00 (27.25 h) · €73
  - Roma → Edimburgo · Autobús · Mié 15:00 → Jue 21:45 (36.75 h) · €95
  - Edimburgo → Estambul · Vuelo con escala en Praga · Vie 06:00 → Vie 16:00 (15.25 h) · €336
  - Estambul → Granada · Vuelo con escala en Nápoles · Sáb 06:00 → Sáb 15:45 (20.75 h) · €269
  - Granada → Santorini · Vuelo con escala en Atenas · Dom 06:00 → Dom 15:30 (20.75 h) · €273
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Londres 6.8, Roma 13, Edimburgo 38, Estambul 31.8, Granada 30.8, Santorini 31.3
- Nota: el modo barato, cuando no hay bus (islas, Estambul), igual tiene que pagar vuelos con escala.

### Partida 12 · Barato · PIERDE
- Ladrón: Hugo Brandt «El Notario»
- Resultado: Llegaste tarde: Hugo Brandt, alias «El Notario», llegó a su escondite en Praga, esperó a su contacto y desapareció.
- Terminó: Dom 21:00 (165 h) · ciudad 7 de 8 · gastó €558 · le quedó €1042
- Investigaciones: 12 · hoteles pagados: 1 · viajes a ciudad equivocada: 0 · testigos con "todavía no llegó": 1
- Agenda del ladrón: Dublín (robo Dom 11:30, sale Dom 16:00) → Granada Dom 23:00–Lun 12:30 → Sevilla Lun 17:15–Mar 08:45 → Ronda Mar 12:00–Mar 21:15 → Londres Mié 04:00–Mié 14:45 → Atenas Mié 22:30–Jue 07:30 → Barcelona Jue 14:30–Vie 08:00 → Praga Sáb 03:00–Sáb 19:00
- Viajes:
  - Dublín → Granada · Vuelo con escala en Madrid · Lun 12:00 → Lun 20:15 (9.25 h) · €148
  - Granada → Sevilla · Autobús · Mar 08:00 → Mar 12:15 (13 h) · €93
  - Sevilla → Ronda · Tren de día · Mar 17:00 → Mar 18:15 (3 h) · €24
  - Ronda → Londres · Autobús · Mar 22:00 → Jue 02:00 (28.75 h) · €84
  - Londres → Atenas · Autobús · Jue 15:00 → Sáb 05:45 (42.75 h) · €116
  - Atenas → Barcelona · Autobús · Sáb 15:00 → Dom 21:00 (34.25 h) · €93
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Granada 7.8, Sevilla 3.5, Ronda -3, Londres 11.3, Atenas 46.3, Barcelona 61
- Nota: en Ronda llegó con el ladrón en la ciudad (se iba en 3 h) a las 18:15, pero los lugares abiertos no alcanzaron para el encuentro. Después, 42 h de bus a Atenas.

### Partida 13 · Barato · PIERDE
- Ladrón: Hugo Brandt «El Notario»
- Resultado: Llegaste tarde: Hugo Brandt, alias «El Notario», llegó a su escondite en Granada, esperó a su contacto y desapareció.
- Terminó: Lun 03:45 (171.75 h) · ciudad 8 de 8 · gastó €529 · le quedó €1071
- Investigaciones: 14 · hoteles pagados: 0 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Ámsterdam (robo Dom 11:30, sale Dom 14:45) → Berlín Lun 00:00–Lun 11:30 → Madrid Lun 18:30–Mar 07:45 → Barcelona Mar 16:00–Mié 07:30 → Nápoles Mié 13:15–Mié 23:00 → Venecia Jue 07:45–Jue 16:45 → York Vie 11:30–Sáb 09:15 → Granada Sáb 16:15–Dom 08:15
- Viajes:
  - Ámsterdam → Berlín · Tren de día · Lun 12:00 → Lun 17:15 (6.25 h) · €64
  - Berlín → Madrid · Autobús · Lun 22:00 → Mié 03:45 (31.5 h) · €92
  - Madrid → Barcelona · Vuelo directo · Mié 13:00 → Mié 16:15 (4.5 h) · €126
  - Barcelona → Nápoles · Autobús · Mié 22:00 → Jue 14:30 (19.25 h) · €54
  - Nápoles → Venecia · Autobús · Jue 22:00 → Vie 07:15 (13.75 h) · €32
  - Venecia → York · Autobús · Vie 15:00 → Sáb 12:45 (26.5 h) · €69
  - York → Granada · Autobús · Sáb 22:00 → Lun 03:45 (36 h) · €92
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Berlín 5.8, Madrid 20, Barcelona 8.8, Nápoles 15.5, Venecia 14.5, York 3.5, Granada 19.5
- Nota: durmió siempre a bordo (cero hoteles) y llegó al escondite, pero 19 horas tarde.

### Partida 14 · Barato · PIERDE
- Ladrón: Valentina Roux «La Condesa»
- Resultado: Llegaste tarde: Valentina Roux, alias «La Condesa», llegó a su escondite en Londres, esperó a su contacto y desapareció.
- Terminó: Dom 09:30 (153.5 h) · ciudad 6 de 8 · gastó €387 · le quedó €1213
- Investigaciones: 10 · hoteles pagados: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Praga (robo Dom 11:30, sale Dom 15:15) → Edimburgo Lun 10:00–Lun 19:30 → París Mar 01:15–Mar 13:45 → Ámsterdam Mar 21:00–Mié 08:15 → Granada Mié 15:15–Jue 09:15 → Nápoles Jue 16:00–Vie 08:30 → Venecia Vie 17:15–Sáb 08:00 → Londres Sáb 14:00–Dom 06:00
- Viajes:
  - Praga → Edimburgo · Autobús · Lun 15:00 → Mar 12:45 (25.75 h) · €68
  - Edimburgo → París · Autobús · Mar 22:00 → Mié 12:30 (20.75 h) · €47
  - París → Ámsterdam · Autobús · Mié 22:00 → Jue 05:30 (14 h) · €27
  - Ámsterdam → Granada · Autobús · Jue 15:00 → Vie 20:00 (32.5 h) · €90
  - Granada → Nápoles · Autobús · Sáb 08:00 → Dom 09:30 (34.5 h) · €155
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Edimburgo 17.3, París 22.8, Ámsterdam 21.3, Granada 34.8, Nápoles 49
- Nota: gastó solo €387 en toda la semana, pero en ningún momento estuvo a menos de 17 horas.

### Partida 15 · Barato · GANA
- Ladrón: Dmitri Kovač «El Relojero»
- Resultado: Acorralaste a Dmitri Kovač, alias «El Relojero», en Viena. Con la orden en mano, el arresto es tuyo.
- Terminó: Jue 22:45 (94.75 h) · ciudad 6 de 8 · gastó €666 · le quedó €934 · recompensa €1460
- Investigaciones: 12 · hoteles pagados: 1 · viajes a ciudad equivocada: 0
- Agenda del ladrón: Venecia (robo Dom 11:30, sale Dom 15:15) → Barcelona Dom 21:00–Lun 09:00 → Madrid Lun 17:15–Mar 09:30 → Dublín Mar 16:00–Mié 09:00 → Santorini Mié 17:30–Jue 08:15 → Viena Jue 14:45–Vie 09:00 → Florencia Vie 19:00–Sáb 07:30 → Berlín Sáb 21:45–Dom 13:45
- Viajes:
  - Venecia → Barcelona · Autobús · Lun 15:00 → Mar 06:30 (19.5 h) · €50
  - Barcelona → Madrid · Tren de día · Mar 12:00 → Mar 16:45 (6.25 h) · €58
  - Madrid → Dublín · Vuelo con escala en Cardiff · Mié 06:00 → Mié 13:45 (18 h) · €199
  - Dublín → Santorini · Vuelo con escala en Londres · Mié 18:00 → Jue 04:15 (11.5 h) · €231
  - Santorini → Viena · Vuelo con escala en Atenas · Jue 12:00 → Jue 19:45 (11.5 h) · €128
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Barcelona 21.5, Madrid 7.3, Dublín 4.8, Santorini -4, Viena -13.2
- Nota: ganó porque la segunda mitad de la ruta (Dublín, Santorini) no tiene buses y el bot tuvo que volar.

### Partida 16 · Humano · PIERDE
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Se acabó el tiempo. El sospechoso cruzó la frontera y desapareció.
- Terminó: Dom 20:15 (164.25 h) · ciudad 6 de 8 · gastó €1188 · le quedó €412
- Investigaciones: 16 · hoteles pagados: 3 · viajes a ciudad equivocada: 1 · pistas para volver: 1
- Agenda del ladrón: York (robo Dom 11:30, sale Dom 15:00) → Florencia Dom 21:30–Lun 10:30 → Cardiff Mar 05:45–Mar 19:15 → Praga Mié 12:45–Jue 09:15 → Granada Jue 16:30–Vie 08:00 → París Sáb 03:15–Sáb 14:30 → Dublín Sáb 20:00–Dom 09:00 → Roma Dom 16:00–Lun 08:00
- Viajes:
  - York → Florencia · Tren de día · Lun 17:00 → Mar 05:30 (15.5 h) · €138
  - Florencia → Cardiff · Vuelo directo · Mar 15:00 → Mar 19:15 (5.75 h) · €239
  - Cardiff → Praga · Autobús · Mié 15:00 → Jue 11:15 (21 h) · €64
  - Praga → Madrid · Vuelo con escala en Barcelona · Jue 18:00 → Vie 02:15 (9 h) · €145 · **ciudad equivocada**
  - Madrid → Praga · Vuelo con escala en Barcelona · Vie 12:00 → Vie 20:15 (9 h) · €145
  - Praga → Granada · Vuelo con escala en Valencia · Sáb 06:00 → Sáb 14:30 (18.25 h) · €222
  - Granada → París · Autobús · Sáb 22:00 → Dom 20:15 (23.75 h) · €70
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Florencia 19, Cardiff 0, Praga 2, Praga 35, Granada 30.5, París 29.8
- Nota: llegó a Cardiff justo cuando se iba y a Praga 2 horas tarde. El único error (Madrid, ida y vuelta) le costó 33 horas.

### Partida 17 · Humano · PIERDE
- Ladrón: Kenji Morita «El Fantasma»
- Resultado: Llegaste tarde: Kenji Morita, alias «El Fantasma», llegó a su escondite en Madrid, esperó a su contacto y desapareció.
- Terminó: Sáb 13:45 (133.75 h) · ciudad 5 de 8 · gastó €806 · le quedó €794
- Investigaciones: 17 · hoteles pagados: 3 · viajes a ciudad equivocada: 2 · pistas para volver: 2
- Agenda del ladrón: Barcelona (robo Dom 11:30, sale Dom 16:00) → Valencia Dom 21:45–Lun 08:45 → Sevilla Lun 17:30–Mar 09:15 → Ronda Mar 12:30–Mar 22:45 → Florencia Mié 05:15–Mié 16:00 → Roma Mié 21:00–Jue 10:00 → Berlín Vie 02:45–Vie 14:45 → Madrid Vie 21:45–Sáb 13:45
- Viajes:
  - Barcelona → Málaga · Vuelo directo · Lun 15:00 → Lun 18:30 (4.5 h) · €160 · **ciudad equivocada**
  - Málaga → Barcelona · Autobús · Lun 22:00 → Mar 10:45 (15.25 h) · €43
  - Barcelona → Valencia · Tren de día · Mar 12:00 → Mar 15:00 (4.25 h) · €41
  - Valencia → Madrid · Tren de día · Mié 12:00 → Mié 15:00 (4 h) · €41 · **ciudad equivocada**
  - Madrid → Valencia · Tren de día · Mié 17:00 → Mié 20:00 (4 h) · €41
  - Valencia → Sevilla · Tren de día · Jue 07:00 → Jue 12:00 (8 h) · €61
  - Sevilla → Ronda · Tren de día · Vie 07:00 → Vie 08:15 (6.25 h) · €24
  - Ronda → Florencia · Tren de día · Vie 17:00 → Sáb 06:45 (15.5 h) · €150
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Barcelona 42.8, Valencia 30.3, Valencia 67.3, Sevilla 50.8, Ronda 57.5, Florencia 62.8
- Nota: la ruta empezaba por España y el bot se equivocó dos veces con ciudades españolas (las trampas del mismo país funcionan). Con el ladrón a 40-60 horas, no había forma de alcanzarlo.

### Partida 18 · Humano · PIERDE
- Ladrón: Dmitri Kovač «El Relojero»
- Resultado: Llegaste tarde: Dmitri Kovač, alias «El Relojero», llegó a su escondite en Valencia, esperó a su contacto y desapareció.
- Terminó: Dom 06:15 (150.25 h) · ciudad 4 de 8 · gastó €1012 · le quedó €588
- Investigaciones: 14 · hoteles pagados: 2 · viajes a ciudad equivocada: 2 · pistas para volver: 1
- Agenda del ladrón: Estambul (robo Dom 11:30, sale Dom 15:15) → Granada Dom 23:30–Lun 11:30 → Roma Lun 18:00–Mar 08:45 → York Mar 17:15–Mié 08:45 → Ámsterdam Mié 16:15–Jue 08:30 → Venecia Jue 14:15–Vie 08:45 → Barcelona Vie 14:30–Sáb 08:00 → Valencia Sáb 13:45–Dom 05:45
- Viajes:
  - Estambul → Granada · Vuelo con escala en Nápoles · Lun 18:00 → Mar 03:45 (13.75 h) · €214
  - Granada → Roma · Vuelo con escala en Valencia · Mié 06:00 → Mié 13:45 (20 h) · €126
  - Roma → Cardiff · Autobús · Mié 22:00 → Jue 23:30 (27.75 h) · €80 · **ciudad equivocada**
  - Cardiff → Roma · Vuelo con escala en París · Vie 06:00 → Vie 14:00 (13.5 h) · €224
  - Roma → York · Tren de día · Vie 17:00 → Sáb 07:30 (17.5 h) · €157
  - York → Barcelona · Tren de día · Sáb 17:00 → Dom 05:15 (14.75 h) · €136 · **ciudad equivocada**
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Granada 24.3, Roma 29, Roma 77.3, York 70.8
- Nota: el error de Cardiff (autobús de 28 h de ida) fue el peor de la ronda: 48 horas perdidas.

### Partida 19 · Humano · GANA
- Ladrón: Valentina Roux «La Condesa»
- Resultado: Acorralaste a Valentina Roux, alias «La Condesa», en Cardiff. Con la orden en mano, el arresto es tuyo.
- Terminó: Jue 11:15 (83.25 h) · ciudad 5 de 8 · gastó €701 · le quedó €899 · recompensa €1557
- Investigaciones: 15 · hoteles pagados: 2 · viajes a ciudad equivocada: 0 · testigos con "todavía no llegó": 1
- Agenda del ladrón: Roma (robo Dom 11:30, sale Dom 14:45) → Málaga Dom 21:15–Lun 10:45 → Ronda Lun 13:30–Mar 09:00 → Madrid Mar 16:15–Mié 08:45 → Cardiff Jue 02:15–Jue 14:45 → Praga Jue 21:00–Vie 09:45 → Estambul Vie 16:15–Sáb 08:45 → Ámsterdam Sáb 16:15–Dom 08:15
- Viajes:
  - Roma → Málaga · Vuelo directo · Lun 15:00 → Lun 19:30 (5.5 h) · €263
  - Málaga → Ronda · Tren de día · Mar 12:00 → Mar 13:00 (1.5 h) · €21
  - Ronda → Madrid · Autobús · Mar 22:00 → Mié 05:30 (10.5 h) · €27
  - Madrid → Cardiff · Vuelo directo · Mié 15:00 → Mié 19:15 (4.75 h) · €220
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): Málaga 8.8, Ronda 4, Madrid -3.2, Cardiff -19.5
- Nota: llegó a Cardiff 7 horas antes que el ladrón. Un testigo dijo "todavía no llegó, hay una reserva", el bot esperó, volvió a preguntar cuando llegó y lo atrapó. Es el caso que antes perdía por el bug.

### Partida 20 · Humano · PIERDE
- Ladrón: Lucía Ferreyra «La Sombra»
- Resultado: Llegaste tarde: Lucía Ferreyra, alias «La Sombra», llegó a su escondite en Berlín, esperó a su contacto y desapareció.
- Terminó: Sáb 12:00 (132 h) · ciudad 5 de 8 · gastó €1067 · le quedó €533
- Investigaciones: 16 · hoteles pagados: 2 · viajes a ciudad equivocada: 1 · pistas para volver: 1
- Agenda del ladrón: Atenas (robo Dom 11:30, sale Dom 15:30) → York Lun 01:15–Lun 12:45 → Florencia Lun 19:15–Mar 07:15 → Londres Mar 13:15–Mar 22:30 → París Mié 04:45–Mié 14:00 → Ámsterdam Mié 21:15–Jue 07:30 → Sevilla Jue 14:30–Vie 09:15 → Berlín Vie 16:45–Sáb 08:45
- Viajes:
  - Atenas → York · Vuelo con escala en Ámsterdam + bus/tren desde Mánchester · Lun 18:00 → Mar 05:15 (15.25 h) · €213
  - York → Florencia · Tren de día · Mar 17:00 → Mié 05:30 (15.25 h) · €138
  - Florencia → Londres · Vuelo directo · Mié 15:00 → Mié 19:00 (5.5 h) · €217
  - Londres → París · Autobús · Jue 15:00 → Jue 22:15 (8.25 h) · €23
  - París → Venecia · Vuelo directo · Vie 13:00 → Vie 16:45 (4.5 h) · €170 · **ciudad equivocada**
  - Venecia → París · Autobús · Vie 22:00 → Sáb 12:00 (18.25 h) · €46
- Al llegar a cada ciudad de la ruta, el ladrón se había ido hace (h; negativo = seguía ahí o no había llegado): York 16.5, Florencia 22.3, Londres 20.5, París 40.3, París 70
- Nota: este ladrón fue de los más rápidos (escondite el sábado a la mañana). El bot nunca estuvo a menos de 16 horas.
