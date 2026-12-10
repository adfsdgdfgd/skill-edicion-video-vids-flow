# 01 · Prompts de imagen inicial y de movimiento

Cada clip sale de una **imagen inicial** (fotograma) + un **prompt de movimiento**. La imagen fija el contenido; el prompt solo describe qué se mueve.

## Imagen inicial
- Formato igual al del video: 9:16 (1080x1920) o 16:9 (1920x1080).
- Composición de profundidad (estilo que funcionó): primer término cercano, persona en plano medio, fondo legible.
- Luz motivada desde un punto (ventana, lámpara, cielo); sombras coherentes. El efecto especial crece solo en el giro de la historia.
- Personajes: copia la descripción de su hoja de personaje (`hojas-de-personaje.md`) palabra por palabra en cada prompt. Usa la hoja como imagen de referencia si la herramienta lo permite.
- Sin texto escrito dentro de la imagen (la IA lo deforma). El texto va en el montaje.
- Sin contacto físico entre personas si la toma lo tenía (ver `reglas-de-contenido.md`).

Plantilla:
```
[Formato vertical 9:16]. [Plano: medio/primer plano/general]. [Personaje: descripción exacta de la hoja]
[acción quieta], en [lugar], [hora y luz]. Primer término: [objeto cercano]. Fondo: [fondo legible].
Estilo: [estilo de la ficha, ej. cinematográfico realista / 3D celestial]. Paleta: [HEX o colores]. Sin texto.
```

## Prompt de movimiento (máximo 2-3 frases)
- Describe UNA acción y UN movimiento de cámara: dolly lento hacia adelante, arco suave, paneo, travelling lateral.
- Mantén la misma luz de la imagen («la luz no cambia»): si el prompt menciona cambio de hora, el clip mezcla amanecer, tormenta y alba.
- No pidas que aparezcan personas u objetos nuevos al final: la IA los adelanta.
- Si hay diálogo que el motor deba decir, ponlo entre comillas y corto (Vids genera audio; verifica que lo diga bien).

Plantilla:
```
Cámara: [dolly lento hacia adelante / arco suave a la derecha]. [Personaje] [acción simple y lenta].
[Detalle ambiental: polvo en la luz, cortina que se mueve]. La luz y el lugar no cambian. Sin texto.
```

## Verificación
Cada fila de `plan-tomas.csv` tiene ambos prompts y ningún prompt de movimiento pasa de 3 frases.
