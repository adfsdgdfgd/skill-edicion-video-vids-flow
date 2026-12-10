# 09 · Montaje final en CapCut (ruta de la editora)

Ruta completa de esta skill para la editora: **clips generados en Google Vids o Google Flow a 1080 → montaje final en CapCut**. Los scripts de `05-montaje/` (ffmpeg y Python) son la ruta alternativa por código; úsalos solo si el computador los tiene instalados y la editora lo pide.

## Reparto del trabajo
- **ChatGPT** planifica, genera la **tabla de montaje** (`tabla-de-montaje-plantilla.md`), escribe los textos en pantalla, los subtítulos (`.srt`), el plan de sonido y las miniaturas, y revisa el resultado con la editora.
- **La editora** ejecuta en CapCut siguiendo `paso-a-paso-capcut.md`, toma una captura cuando algo no coincide y la comparte en el chat.
- Si ChatGPT trabaja en modo agente con navegador, **no** controla CapCut de escritorio (es una aplicación del computador, no una página web). CapCut tiene versión web: que el agente la use es **por verificar** y queda a decisión de la editora.

## Archivos
| Archivo | Para qué |
|---|---|
| `paso-a-paso-capcut.md` | Montaje completo: proyecto, importar, línea de tiempo, voz, subtítulos, keyframes, transiciones, sonido, miniatura, exportar |
| `tabla-de-montaje-plantilla.md` | Lo que ChatGPT entrega antes de montar: qué va en cada segundo |
| `recetas-motion-en-capcut.md` | Cómo recrear en CapCut los motion graphics del estilo Vox y dopamínico (sin código) |
| `checklist-capcut.md` | Revisión antes de exportar y después de exportar |

## Ajustes fijos de la ruta CapCut
- Proyecto en **1080 × 1920 (9:16)** para cortos, **1920 × 1080 (16:9)** para largos. **30 fps**.
- Clips de Vids/Flow descargados en **1080p**. Si alguno vino en 720p, se avisa antes de montar (se nota en pantalla grande).
- Exportar en **1080p, 30 fps**, H.264 (MP4). Velocidad de bits «recomendada» o «alta» (**por verificar** el nombre exacto en la versión de la editora).
- Voz siempre por encima; música unos 20 dB por debajo de la voz; sonoridad final cercana a **-14 LUFS** (CapCut no mide LUFS: ver `11-sonido/mezcla-y-volumenes.md`).
- Miniatura diseñada **0,5 s dentro del video** (al final, cuadro fijo) y `miniatura.jpg` junto al `video.mp4`.
- Un solo render (exportación) a la vez en el computador.
