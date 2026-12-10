# 00 · Revisar la carpeta del cliente (antes de preguntar nada)

Objetivo: saber qué ya existe para no preguntar lo que la carpeta responde.

## Pasos
1. Lista la carpeta completa (con subcarpetas). Anota cantidad y tipo de archivos.
2. Busca y clasifica:
   | Busca | Nombres típicos | Qué anotas |
   |---|---|---|
   | Logo | `logo*.png/svg`, `marca/` | ruta, si tiene fondo transparente (PNG con alfa) y tamaño |
   | Paleta | `brand*`, `colores*`, `manual*` | códigos HEX; si no hay, extrae 3-5 colores del logo |
   | Tipografías | `*.ttf`, `*.otf`, manual de marca | nombre de cada fuente y uso (títulos, texto) |
   | Guiones | `guion*`, `script*`, `.docx`, `.txt` | cuántos, duración estimada (≈ 150 palabras por minuto) |
   | Referencias | enlaces, `referencias/`, capturas | estilo de edición que piden |
   | Videos previos | `*.mp4`, `*.mov` | formato (9:16, 16:9, 1:1), duración, si llevan subtítulos, logo y su posición |
   | Voces y música | `*.mp3`, `*.wav` | si hay voz grabada del cliente o música con licencia |
   | Personajes | fotos, `personajes/` | quién aparece; base de las hojas de personaje |
3. Para medir un video previo: `ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of compact <video>`.
4. Escribe un resumen de 5-8 líneas: qué hay, qué falta y qué deduces (por ejemplo «todos los videos previos son 9:16 con logo arriba a la derecha»).
5. Marca en la ficha como «deducido de la carpeta» lo que ya sabes; en la entrevista solo lo confirmas con un sí/no.

## Verificación
El resumen menciona logo, paleta, tipografías, guiones, referencias y videos previos (aunque sea «no hay»).
