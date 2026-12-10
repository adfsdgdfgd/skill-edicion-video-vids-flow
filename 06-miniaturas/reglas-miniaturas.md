# 06 · Miniaturas (regla fija, no se pregunta)

## Reglas
1. Todo video lleva miniatura **diseñada**. Nunca un cuadro sacado del video.
2. Siempre **3 o 4 variaciones**.
3. Estilo **3D llamativo**. **Máximo 3 elementos**, todo **centrado**.
4. Gestalt: figura-fondo (el elemento principal se separa del fondo por luz y contraste), cierre (una forma incompleta que el ojo completa y genera curiosidad), contraste (color cálido contra frío, claro contra oscuro).
5. Debe dejar ver de inmediato un **dolor profundo del cliente** (de la ficha) y generar curiosidad. No vender ni solo agradecer.
6. Basada en miniaturas reales que funcionan en YouTube en ese nicho: antes de diseñar, mira 5-10 miniaturas exitosas del nicho y anota qué patrón repiten (sin copiarlas).
7. Texto opcional: máximo 3-4 palabras, grandes, legibles en el celular. Ningún texto generado por IA sin revisar letra por letra.
8. Tamaños: `miniatura.jpg` en el formato del video; si el video es horizontal, también `miniatura-16x9.jpg` de 1280x720. Para videos verticales que vayan a YouTube, haz además una de 1280x720 (**por verificar** si el cliente la necesita).
9. La miniatura elegida va **dentro del video**: 0,5 s al final (cuadro fijo), para poder tomarla en YouTube. `montar.py` lo hace solo si existe `final/<VIDEO>/miniatura.jpg`.

## Pasos
1. Escribe 4 conceptos (una línea cada uno): elemento 1, 2, 3, dolor que muestra, qué genera curiosidad.
2. Genera cada variación con la herramienta de imágenes (ChatGPT puede generarlas). Prompt base:
   ```
   Miniatura de YouTube [16:9 / 9:16], estilo 3D cinematográfico muy llamativo, composición centrada,
   máximo 3 elementos: [1], [2], [3]. Figura-fondo fuerte: [elemento principal] iluminado contra fondo [oscuro/frío].
   Muestra el dolor: [dolor del cliente]. Detalle que intriga: [cierre/forma incompleta]. Alto contraste, colores [paleta].
   Sin texto. Sin logos de terceros.
   ```
3. Guarda: `final/<VIDEO>/miniaturas/A.jpg … D.jpg`. Copia la elegida (o la A si el cliente no eligió) como `final/<VIDEO>/miniatura.jpg`.
4. Revisa en tamaño pequeño (320 px de ancho): ¿se entiende en 1 segundo? ¿se ve el dolor?

## Verificación
3-4 archivos en `miniaturas/`, `miniatura.jpg` existe, y los últimos 0,5 s del video son esa imagen.
