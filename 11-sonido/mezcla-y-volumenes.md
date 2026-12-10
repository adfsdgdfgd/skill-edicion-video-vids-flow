# Mezcla y volúmenes

## Objetivos
| Elemento | Nivel |
|---|---|
| Voz | La referencia: clara, siempre por encima |
| Música | ~20 dB por debajo de la voz; baja sola cuando hay voz (ducking/sidechain) |
| Efectos | Audibles pero sin tapar la voz; los impactos no saturan |
| Mezcla final | **-14 LUFS integrados**, pico real **≤ -1 dBTP** |

## En CapCut
CapCut muestra volumen en dB por clip, pero **no mide LUFS** (por verificar en versiones recientes). Procedimiento práctico:
1. Voz a 0 dB (o con «Normalizar volumen», *por verificar* el nombre).
2. Música entre -18 y -22 dB respecto a la voz (empieza en -20 y escucha).
3. Efectos entre -6 y -12 dB; impactos y risers un poco más bajos que los whoosh.
4. Si existe reducción automática de la música bajo la voz (*por verificar*), actívala.
5. Escucha con audífonos y con el parlante del celular: la voz se entiende en ambos.

## Medir LUFS después de exportar (si hay ffmpeg)
```
ffmpeg -i video.mp4 -af ebur128=peak=true -f null -
```
Al final aparece `I:` (LUFS integrados) y `Peak:` (dBTP). Si queda muy lejos de -14 (por ejemplo -20), sube el volumen general en CapCut y exporta otra versión con nombre nuevo. Alternativa sin CapCut: `../05-montaje/scripts/ajustar_audio.py`.
