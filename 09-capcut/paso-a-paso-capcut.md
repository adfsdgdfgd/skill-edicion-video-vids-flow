# CapCut paso a paso (escritorio)

> Los nombres de menús y botones de CapCut cambian entre versiones y entre idiomas. Todo lo marcado **«por verificar»** se comprueba en pantalla la primera vez y se anota en `REGISTRO-AVANCES.md` con el nombre real que vio la editora.

## 0. Antes de abrir CapCut
1. Carpeta del video lista: `clips/` (numerados `t01.mp4`, `t02.mp4`…), `voces/`, `musica/`, `sfx/`, `subtitulos/video.srt`, `marca/` (logo PNG transparente), `final/miniaturas/`.
2. Tabla de montaje aprobada (`tabla-de-montaje-plantilla.md`).
3. Clips revisados: 1080p, orden correcto, sin la marca de Vids sin tapar (ver `02-motor-vids/marca-de-vids.md`).

## 1. Crear el proyecto
1. CapCut → **Nuevo proyecto** (*por verificar*: «Crear proyecto» en algunas versiones).
2. Formato del lienzo: en el panel del reproductor, **Proporción → 9:16** (o 16:9). *Por verificar* la ubicación: suele estar bajo la vista previa o en «Ajustes del proyecto».
3. Ajustes del proyecto (*por verificar*: icono de engranaje o «Modificar» junto a «Detalles»): **30 fps**, resolución 1080p.
4. Renombra el proyecto igual que la carpeta del video.

## 2. Importar
1. **Importar** → selecciona toda la carpeta `clips/` + voz + música + sfx + logo.
2. Arrastra los clips a la pista principal **en el orden de la tabla** (t01, t02…). Ordenar por nombre en el panel de medios evita errores.
3. Comprueba que la duración total se parece a la de la tabla (±2 s). Si no, falta o sobra un clip.

## 3. Línea de tiempo (pistas)
Orden de pistas de arriba abajo:
```
Textos / títulos / flechas      (motion graphics)
Superposiciones (logo, PNG, b-roll encima)
Pista principal: clips de Vids/Flow
Voz
Música
Efectos de sonido
```
- Cortes dentro de una escena: **secos** (sin transición).
- Cambio de escena o de idea: transición corta (ver paso 7).
- Si un clip dura más que su frase: **Dividir** (atajo Ctrl+B, *por verificar*) y borra el sobrante. Nunca estires un clip con «velocidad» a menos de 0,8× (se nota).

## 4. Voz
1. Voz propia o generada: arrástrala a la pista de audio, empezando en 0 (o después de la intro de impacto si la hay).
2. Alinea cada clip con su frase según la tabla.
3. Voz con IA dentro de CapCut («Texto a voz», *por verificar* disponibilidad y si cuesta): solo si la ficha lo permite. Nunca pagues ni actives prueba sin un «sí» del dueño de la cuenta.
4. Mejora de voz / reducción de ruido (*por verificar*: «Mejorar voz», «Reducir ruido» en el panel de audio).

## 5. Subtítulos
Opción A (recomendada): importa `subtitulos/video.srt` que preparó ChatGPT (*por verificar*: «Texto → Importar subtítulos» o «Subtítulos → Importar archivo»).
Opción B: **Subtítulos automáticos** (*por verificar*: «Texto → Subtítulos automáticos», idioma Español). Revisa palabra por palabra: nombres, tildes, cifras.

Estilo base (copiado del estilo «Kelly» de los reels virales, ver `10-motion-graphics/`):
- 3-4 palabras por pantalla, minúsculas tal como se habla, fuente sans redondeada tipo Poppins (si no está, Montserrat o la que tenga la marca).
- Blanco, sin borde, sombra pequeña negra. Posición vertical ≈ 54 % (justo debajo del centro), nunca pegado abajo (lo tapa la interfaz de la red).
- Una palabra clave por frase en el color de acento de la marca.
- Animación de entrada suave palabra por palabra (*por verificar*: «Animación → Entrada → Karaoke / Aparecer»).
- Aplica el estilo a todos: *por verificar* la casilla «Aplicar a todos los subtítulos».

## 6. Keyframes (movimiento)
Para que la imagen nunca quede quieta:
1. Selecciona el clip → coloca el cabezal al inicio → en **Video → Básico** pulsa el rombo de keyframe junto a **Escala** y **Posición** (*por verificar* ubicación).
2. Mueve el cabezal al final del clip → cambia Escala de 100 % a 105-110 % (zoom lento). CapCut crea el segundo keyframe solo.
3. **Punch-in** en palabra clave: dos keyframes con 2-3 cuadros de distancia, escala 100 % → 115 %. Pon un whoosh cuyo pico caiga ahí (`11-sonido/`).
4. Curva de velocidad entre keyframes (*por verificar*: clic derecho sobre el keyframe o «Curva» / «Ease»): usa «suavizar salida» para que arranque rápido y frene al final.

## 7. Transiciones
- Permitidas: **corte seco**, **zoom/punch con desenfoque de movimiento**, **destello blanco de 2-4 cuadros**, **barrido (whip)**, **desplazamiento** (slide) en el estilo Vox.
- Prohibidas en estilo Vox y dopamínico: fundidos cruzados largos, giros 3D de presentación, transiciones de «página».
- Duración: 0,2-0,4 s. Se arrastran desde **Transiciones** al punto de corte (*por verificar* nombres: «Zoom», «Desenfoque», «Flash», «Deslizar»).
- Cada transición lleva su sonido (whoosh) con el pico justo en el corte.

## 8. Efectos de sonido y música
Sigue `11-sonido/reglas-sfx.md`. En CapCut:
1. Arrastra los sfx propios desde `sfx/` (preferible) o desde la biblioteca de CapCut (*por verificar* las condiciones de uso comercial de cada sonido; si no está claro, no lo uses en trabajos de clientes).
2. Música: solo con licencia clara. Volumen ≈ -20 dB respecto a la voz (en CapCut, bajar el volumen de la pista de música hasta que la voz se entienda sin esfuerzo; ver números en `11-sonido/mezcla-y-volumenes.md`).
3. Fundido de entrada/salida de la música: 0,5-1 s (*por verificar*: «Fundido de entrada/salida» en el panel de audio).
4. Si existe «Ducking» / «Reducción automática» (*por verificar*), actívalo en la música para que baje cuando habla la voz.

## 9. Motion graphics
- Si la editora tiene clips de motion hechos en Remotion (`10-motion-graphics/remotion-opcional.md`): se importan como un clip más (MP4 o MOV con transparencia) en la pista de superposición.
- Si no: se recrean en CapCut con `recetas-motion-en-capcut.md`.

## 10. Miniatura dentro del video
1. Importa `final/miniatura.jpg` (la elegida de las 3-4 variaciones de `06-miniaturas/`).
2. Ponla al **final** de la pista principal, duración **0,5 s** (15 cuadros a 30 fps). Sin textos, logo ni subtítulos encima.
3. Sin transición hacia ella (corte seco) y sin sonido.

## 11. Exportar
1. **Exportar** → Resolución **1080p**, **30 fps**, formato **MP4**, códec H.264 (*por verificar*: algunas versiones ofrecen HEVC; elige H.264 por compatibilidad).
2. Velocidad de bits: recomendada o alta (*por verificar* nombres).
3. Nombre: `video.mp4`, en `final/`. Nunca sobrescribas una versión anterior: `video-v2.mp4`, `video-v3.mp4`…
4. Desactiva marcas de agua o finales de CapCut si aparecen (*por verificar*: en planes gratuitos puede añadirse un cierre con el logo de CapCut; se quita borrándolo de la línea de tiempo antes de exportar).
5. Exporta una sola cosa a la vez.

## 12. Después de exportar
Pasa `checklist-capcut.md`. Si hay ffmpeg en el computador, verifica también con los comandos de `05-montaje/procedimiento-montaje.md` (resolución, fps, duración, LUFS).
