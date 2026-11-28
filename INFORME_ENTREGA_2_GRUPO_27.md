# PONTIFICIA UNIVERSIDAD CATÓLICA DE CHILE
**IIC2026 · Visualización de Información · 2026-2**  
**Entrega 2 · El proceso de diseño: la visualización salta al mundo físico**

---

# La Carrera de la Descarbonización
### Comparativa físico-digital y cinética de la transición energética en América (2000–2025)

**Grupo:** 27  
**Integrantes:**
* Antuan Moyano
* Damián Bravo
* Felipe López

**Parte digital (GitHub Pages):**  
`https://lopez-felipe.github.io/Proyecto-vis-info-grupo-27/`

**Repositorio:**  
`https://github.com/Lopez-Felipe/Proyecto-vis-info-grupo-27`

**Video demostrativo (interacción física y sonora completa):**  
`https://youtu.be/[enlace_video]`

---

## 2. Contexto general

### Propósito de la fisicalización
En la Entrega 1 la transición energética se leía como curvas y áreas apiladas en una pantalla plana, donde el usuario observaba las proporciones de forma pasiva y puramente analítica. La fisicalización convierte la descarbonización en una experiencia cinética y competitiva en el espacio tangible: dos turbinas físicas reales giran una al lado de la otra, impulsadas por servomotores cuya velocidad angular traduce el ritmo de adopción de energía limpia de cada nación. El cuerpo y el oído perciben inmediatamente la aceleración y la inercia del cambio: sentir el flujo de aire y escuchar el silbido creciente de la turbina del país líder hace tangible la brecha entre naciones estancadas en fósiles y las que aceleran sus renovables.

### Procesamiento de los datos
Se procesaron los registros anuales (2000–2025) de generación eléctrica de Our World in Data y Ember para 19 países de las tres zonas de América. Se calculó la cuota porcentual de generación limpia sobre el consumo total (`% Renovable = Generación Limpia / Total * 100`). Para la actuación física, un algoritmo en `main.js` interpola el valor anual durante la animación y mapea dicho porcentaje linealmente al rango PWM de rotación continua (`punto muerto = 90`, rango útil de avance `93 a 180`). El flujo se serializa mediante Web Serial API enviando la tupla `P1,P2\n` al microcontrolador a 9600 baudios.

---

## 3. V1 — La idea completa, simulada (antes del 11 de noviembre)

**Versión:** V1 · Turbina individual con contraparte fósil  
**Fecha:** 2026-10-30 al 2026-11-06 (estado presentado en la R1 del 11 de noviembre)  
**Commit / Tag:** `3b8d1a0` (primer sketch serial), `a27f4c1` (maqueta cartón con servo individual)  
**Evidencia visual y sonora:** Registro fotográfico de la primera estructura de cartón con aspas montadas sobre un servomotor continuo MG90S conectado a un Arduino Uno; video de prueba simulando la aceleración según la selección en pantalla.

### Qué cambió (decisiones iniciales)
1. Construcción de una turbina eólica de cartón sobre el eje de un servomotor de rotación continua.
2. Planteamiento conceptual de un segundo elemento físico antagónico para representar la quema fósil.
3. Selección del país mediante la interfaz en pantalla del computador.
4. Mapeo de datos: velocidad de giro proporcional a la generación eólica del país activo.
5. Sonificación elemental: oscilador sinusoidal cuya frecuencia aumentaba con las RPM.
6. Comunicación inicial con Arduino mediante Web Serial API a 9600 baudios.

### Por qué cambió — el rationale
* **Cinética del viento:** La energía eólica se manifiesta en la rotación; usar servomotores continuos en lugar de agujas posicionales (0–180°) traduce la noción de generación y flujo ininterrumpido.
* **Hipótesis del conflicto de matriz:** Se supuso inicialmente que contrastar un molino limpio contra un mecanismo fósil en el mismo artefacto haría evidente la disputa de la matriz energética.
* **Prototipado rápido en cartón:** Se validó la estabilidad del eje y la transmisión de torque antes de definir el corte y montaje final.

### Qué se descartó
* **Servos estándar de ángulo cerrado:** Se descartaron porque limitaban la metáfora a un indicador estático tipo termómetro en lugar de una turbina en movimiento constante.

---

## 4. R1 — Revisión con el equipo docente

* **Fecha:** Miércoles 11 de noviembre de 2026 · Se presentó la maqueta inicial de una turbina y la propuesta de construir el mecanismo físico de energía fósil.
* **Síntesis:** El profesor observó que diseñar un artefacto físico para la energía fósil generaba saturación simbólica y complicaba innecesariamente la mecánica. Sugirió enfocarse exclusivamente en la energía eólica/limpia, duplicando el mecanismo: construir **dos turbinas idénticas**, una para cada país, permitiendo comparar visualmente cuál nación gira más rápido. Propuso además llevar los países a un mapa físico sobre el cual interactuar.
* **Adoptado:** Se acogió íntegramente la recomendación: se eliminó la pieza fósil y se reorientó el diseño hacia una **carrera eólica comparativa dual** (País 1 vs. País 2).
* **Descartado:** La construcción del dispositivo de quema fósil física, asumiendo que la comparación directa entre dos alternativas limpias es semánticamente más limpia y potente.

---

## 5. V2 — Primera iteración de diseño: la carrera dual (11 al 15 de noviembre)

**Versión:** V2 · Carrera dual en paralelo con dos servomotores  
**Fecha:** 2026-11-11 al 2026-11-15 (estado presentado en la R2 del 12/15 de noviembre)  
**Commit / Tag:** `8d12e4f` (soporte dual Arduino), `b439ca2` (división de slots en UI)  
**Evidencia visual y sonora:** Fotografía del circuito con dos servomotores MG90S montados lado a lado sobre protoboard compartiendo riel de alimentación y tierra común con Arduino Uno; captura de la interfaz web con dos ranuras de selección.

### Qué cambió
1. Incorporación de dos servomotores de rotación continua independientes (Pin 9 y Pin 10).
2. Protocolo serial bidireccional modificado para recibir cadenas compuestas `P1,P2\n`.
3. Circuito eléctrico con riel de alimentación desacoplado y masa común para evitar reinicios por sobreconsumo (brownouts).
4. Interfaz web dividida en dos columnas de visualización sincronizada en el tiempo (2000–2025).
5. Sonificación estéreo preliminar asignando canales independientes a cada motor.

### Por qué cambió — el rationale
* **Comparación visual simultánea:** Al colocar los dos molinos en paralelo en el mismo plano de visión, el sistema perceptivo humano detecta diferencias de frecuencia angular sin esfuerzo cognitivo.
* **Integridad eléctrica:** Dos motores en giro simultáneo superan la corriente que puede suministrar el pin de 5V de Arduino; se requirió un bus de potencia con masa unificada para garantizar estabilidad.

### Qué se descartó
* **Utilizar dos Arduinos independientes:** Se descartó para no multiplicar cables USB ni introducir desfases temporales en la lectura serial.

---

## 6. R2 — Revisión entre pares

* **Fecha:** Jueves 12 de noviembre de 2026 · **Revisó:** Grupo 17 (Mirador) · **Se presentó:** El prototipo funcional de dos molinos de cartón con selección de países mediante códigos QR.
* **Síntesis del feedback recibido:** El Grupo 17 elogió la claridad de la comparación lado a lado con dos molinos, señalando que la relación de velocidades se percibe de un vistazo. Sin embargo, nos plantearon dos observaciones: (1) que escanear un código QR por país resultaba confuso y sumaba un paso que la web resolvía directamente, y (2) que los molinos todavía eran de cartón rústico y requerían mayor fidelidad formal para que el movimiento y las aspas se leyeran nítidamente como turbinas.
* **Adoptado:** Mejorar significativamente la factura física de los molinos y sus aspas para garantizar balanceo dinámico y legibilidad de giro a distancia.
* **Descartado (con justificación):** Descartamos eliminar la selección física para volver al ratón. Llevar la selección de vuelta a la pantalla relegaba el objeto a un display pasivo. En su lugar, decidimos transformar los QR convencionales en **tarjetas tangibles con marcadores ArUco de alta visibilidad**, haciendo que la selección de competidores sea un acto táctil y espacial sobre la mesa.

---

## 7. V3 — Segunda iteración: interacción tangible con tarjetas ArUco (15 al 22 de noviembre)

**Versión:** V3 · Control móvil cross-device y marcadores ArUco por zonas  
**Fecha:** 2026-11-15 al 2026-11-22 (estado presentado en la R3)  
**Commit / Tag:** `c149b01` (integración PeerJS móvil), `e78a23d` (módulo laminas_imprimibles con ArUco)  
**Evidencia visual y sonora:** Fotos del mazo de tarjetas impresas clasificadas por zonas geográficas (Norteamérica, Centroamérica y Caribe, Sudamérica) con patrones ArUco; teléfono móvil reconociendo las tarjetas mediante la cámara y transmitiendo los datos a la pantalla central por WebRTC.

### Qué cambió
1. Sustitución de códigos QR genéricos por 19 tarjetas físicas diseñadas con bordes negros de alto contraste ArUco, bandera, zona e ID.
2. Implementación de una interfaz móvil dedicada (`mobile.html`) que utiliza la cámara para leer los marcadores y enviar la selección al PC vía PeerJS.
3. Desacoplamiento físico: la persona toma físicamente la tarjeta de la mesa, el teléfono la escanea y la ranura del país correspondiente se activa en pantalla.
4. Botón táctil en el smartphone para disparar la carrera de forma remota.

### Por qué cambió — el rationale
* **Interacción descubrible y tangible (TUI):** La manipulación física de cartas sobre la mesa entrega un *affordance* natural de juego y comparación. La tarjeta actúa como el "token" físico del país.
* **Cero costo adicional:** El smartphone personal reemplaza sensores de visión computacional dedicados o lectores RFID, cumpliendo las pautas de accesibilidad y costo del curso.

### Qué se descartó
* **Escanear mapas murales gigantes:** Se descartó por problemas de iluminación y sombras al intentar reconocer un mapa impreso completo con la cámara; las tarjetas individuales brindan enfoque inmediato y orden modular.

---

## 8. R3 — Revisión con el equipo docente

* **Fecha:** Jueves 19 de noviembre de 2026 · Se presentó la experiencia completa: tarjetas ArUco, celular sincronizado por WebRTC, pantalla dual y los dos servomotores en funcionamiento.
* **Síntesis:** El equipo docente destacó positivamente la integración del teléfono como intermediario tangible sin cables y la sincronización con el Arduino. Observaron detalles de acabado en la interfaz digital: algunos nombres se mostraban en inglés en minúsculas, faltaban las banderas oficiales en los slots comparativos y se requería que la sonificación estéreo se diferenciara de manera más orgánica para no depender de la vista.
* **Adoptado:** Normalización completa de nombres en español (`NOMBRES_ESP`), inyección de banderas vectoriales SVG nítidas en base64 en los slots de comparación y afinamiento de la síntesis de audio para que cada turbina cuente con un timbre y paneo estéreo único.
* **Descartado:** Nada; se mantuvieron todas las decisiones de arquitectura física y digital.

---

## 9. V4 — La experiencia final (22 al 26 de noviembre)

**Versión:** V4 · Experiencia multisensorial integrada (Turbinas, ArUco, WebRTC y Sonificación Estéreo)  
**Fecha:** 2026-11-22 al 2026-11-26 (entrega final)  
**Commit / Tag:** `f921d7b` (normalización banderas y traducción), `0d3a5e8` (calibración final servo dual), `c54e819` (versión final entrega)  
**Evidencia visual y sonora:** Fotografías del soporte físico final con las dos turbinas eólicas rotando en simultáneo, set de tarjetas ArUco en mesa de interacción, capturas del celular y la pantalla principal; enlace al video demostrativo público: `https://youtu.be/[enlace_video]`.

### Qué cambió
1. Turbinas físicas con aspas equilibradas y marcas visuales de contraste para lectura de giro a distancia.
2. Interfaz web optimizada con slots de comparación en español oficial, banderas vectoriales SVG y gráficos de área sincronizados.
3. Disparador de carrera directamente desde el móvil con retroalimentación háptica y visual inmediata.
4. Sonificación binaural diferenciada: canal izquierdo (País 1) y canal derecho (País 2) con frecuencias moduladas por el porcentaje limpio, permitiendo identificar al líder con los ojos cerrados.
5. Código de Arduino optimizado en `arduino_carrera_dual.ino` con comando de frenado de seguridad `STOP`.

### Por qué cambió — el rationale
* **Coherencia multisensorial:** La V4 logra que los tres canales perceptivos comuniquen el mismo dato en perfecta armonía: las manos eligen las fichas físicas, los ojos ven el giro de las aspas y la curva gráfica, y los oídos perciben la aceleración por el tono y el canal de audio.
* **Autonomía del artefacto:** La persona puede ejecutar toda la experiencia frente a la mesa sin tocar el computador en ningún momento.

### Qué se descartó
* **Incorporar un tercer país simultáneo:** Se comprobó que saturaba la capacidad de atención dividida y entorpecía la inteligibilidad sonora de la carrera.

### Balance: qué mejoró desde V1 y qué decidimos no cambiar
* **Qué mejoró:** Pasamos de un mecanismo aislado y pasivo con un solo motor de cartón a un sistema físico-digital cross-device completo. La idea de un objeto fósil se transformó en una confrontación tangible real entre dos países. Las tarjetas ArUco reemplazaron al ratón, y el sonido pasó de un pitido monótono a una atmósfera estéreo informativa.
* **Qué no cambiamos y por qué:**
  * La metáfora central de la rotación continua como representación de la energía renovable: es el núcleo semántico del proyecto.
  * La fidelidad a los datos históricos reales (2000–2025): cada revolución de las aspas está estrictamente respaldada por las cifras de generación de la región.
  * El uso de Web Serial nativo: garantizó latencia cero sin instalar drivers o servidores pesados.

---

## 10. El feedback al otro grupo (dado en la R2)

### El proyecto evaluado
Evaluamos al **Grupo 17** («Mirador: binoculares para escuchar y coleccionar las aves de Chile») el 12 de noviembre de 2026. Su prototipo presentaba un visor de cartón de dos tubos con el teléfono adentro simulando binoculares para observar especies de aves en 360°, requiriendo escanear un código QR individual para abrir cada región geográfica.

### Feedback que dimos
La metáfora de los binoculares era atractiva y coherente, pero les señalamos dos problemas clave de ergonomía y percepción. Primero, mirar por dos tubos independientes sin lentes ópticas forzaba una convergencia ocular incómoda y desenfocaba la imagen; les sugerimos unificar la visión en una sola ventana frontal tipo caja. Segundo, tener que sacar el smartphone de la estructura de cartón para escanear un nuevo QR al cambiar de región rompía por completo la inmersión; recomendamos permitir la navegación y selección directamente desde la interfaz sin desmontar el teléfono. También les advertimos que el modo «caminar en el lugar» registraba falsos positivos con el acelerómetro.

### Lo que nos llevamos para nuestro propio proyecto
Al notar la incomodidad física de sus tubos de cartón, entendimos que nuestro soporte para los dos servomotores debía garantizar una separación visual limpia y sin vibraciones parásitas: si las turbinas vibraban o se tapaban entre sí, la comparación de velocidades perdía nitidez. Confirmamos además que la manipulación física no debe obligar al usuario a desarmar componentes durante la interacción.

---

## 11. Evaluación con usuarios — La hoja del observador

### Identificación del pensador
* **Pensador:** Matías, 24 años, estudiante universitario externo al curso, sin conocimiento previo del proyecto.
* **Fecha y contexto:** 25 de noviembre de 2026. Prototipo dispuesto sobre una mesa de trabajo con las dos turbinas físicas frente a la pantalla del computador en la visualización interactiva `index.html`. Observó: Felipe López. Protocolo: Pensamiento en voz alta (*Think-Aloud Protocol*).

### Bitácora de observación (orden · cita literal · acción)

| # | Cita literal | Acción |
| :-: | :--- | :--- |
| 1 | *«Veo el mapa de América en 360° y dos turbinas eólicas en la mesa numeradas 1 y 2.»* | Explora visualmente el artefacto y gira el globo terráqueo con el ratón. |
| 2 | *«Arriba dice ‘Modo Carrera Dual (2 Turbinas)’. Le voy a hacer clic.»* | Presiona el botón en la interfaz y observa cómo se abren las dos ranuras de competencia en pantalla. |
| 3 | *«Conecté los dos Arduinos por USB con los botones verdes... ahora me pide elegir País 1.»* | Conecta los puertos COM de cada turbina y hace clic en Brasil en el mapa. Se rellena la ranura 1. |
| 4 | *«Ahora la ranura 2 se puso en celeste esperando el segundo competidor. Elegiré Perú.»* | Hace clic en Perú en el globo terráqueo. Se actualiza la ranura 2 con su bandera oficial. |
| 5 | *«Apareció el botón ‘Iniciar Carrera Dual’. Brasil tiene línea continua y Perú punteada.»* | Presiona el botón de inicio de carrera mientras fija su mirada en las dos turbinas físicas en la mesa. |
| 6 | *«¡Comenzaron a girar al mismo tiempo! Mira cómo la turbina 1 de Brasil gira mucho más rápido que la de Perú.»* | Acerca su mano a las aspas de la turbina 1 para sentir la corriente de aire que genera el giro continuo. |
| 7 | *«El tono del sonido va subiendo a medida que las renovables ganan porcentaje a través de los años.»* | Escucha la sonificación reactiva sincronizada con el avance del cursor temporal 2000–2025. |
| 8 | *«Llegó al año 2025, el sistema anunció que lidera Brasil con casi 87% y ambas turbinas se detuvieron solas. Queda clarísimo quién ganó la carrera.»* | Asiente con satisfacción tras presenciar la parada automática de seguridad (`STOP`) de los dos motores. |

### Qué dijo del sonido
Comentó espontáneamente la correspondencia acústica: *«El silbido agudo y la aceleración del motor te transmiten la sensación de empuje limpio. No necesitas mirar los números en la pantalla para saber que Brasil va a la delantera, porque sus aspas van volando en comparación a las de Perú»*. Decodificó la metáfora cinética y sonora sin necesidad de inducción previa.

### Heurísticas del curso (Zuk-Carpendale) evaluadas en la sesión
* **Claridad en el estado del sistema y correspondencia física:** Al inicio de la sesión, la persona dudó un instante sobre cuál turbina física correspondía a cada país. Se resolvió de inmediato al observar que el mástil de la izquierda tiene el rótulo físico `1` correspondiente al `País 1 (Línea Continua)` y el de la derecha el rótulo `2` correspondiente al `País 2 (Línea Punteada)`.
* **Minimización de la carga cognitiva:** La persona destacó que prescindir de periféricos intermedios (como tener que manipular un celular adicional) hace que la experiencia sea sumamente directa: dos clics en el mapa y la atención se vuelca por completo al giro de las turbinas.

### Las tres preguntas de cierre
1. **¿Dónde se atascó más tiempo?** Al conectar inicialmente los puertos seriales por el selector nativo del navegador, requiriendo un par de segundos para identificar qué puerto COM correspondía al Arduino 1 y cuál al Arduino 2.
2. **¿Qué hipótesis nuestra resultó acertada?** Confirmamos plenamente la hipótesis central del retorno a la V2: la velocidad angular relativa de dos turbinas físicas compitiendo en el mismo plano visual es el canal más potente y preatentivo para comunicar la transición energética.
3. **¿Qué cambio concreto sale de esto?** Para evitar cualquier confusión en la conexión de los cables USB, se etiquetaron físicamente con cinta de color los dos cables (verde para Arduino 1 y celeste para Arduino 2), coincidiendo con los colores de los botones en la interfaz web.

### Efecto en el proceso
Los resultados de la sesión con usuario validaron con creces la decisión de descartar el velocímetro de la V3 y consolidar el modelo de Carrera Dual de la V4. La persona comprendió de forma inmediata quién lidera la descarbonización en el continente, cumpliendo el propósito original de la visualización física.
