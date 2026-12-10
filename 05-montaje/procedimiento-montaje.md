# 05 · Montaje del video final (por código)

Herramientas: `ffmpeg` + `ffprobe` + Python 3 con `numpy` y `Pillow`. Scripts en `05-montaje/scripts/` (cópialos a `<proyecto>/scripts/` y córrelos desde ahí). Si el cliente ya usa Remotion, puedes montar con Remotion respetando las mismas reglas de audio y turnos; esta skill documenta el camino con ffmpeg.

## Reglas técnicas (cada una salió de un error real)
1. **Un solo render a la vez** en todo el PC y con **prioridad baja**. Los scripts esperan su turno solos (`comun.py`).
2. **Temporales dentro del proyecto**: `<proyecto>/.tmp-render`, que se vacía al terminar. Nunca en otros discos ni en carpetas de otros proyectos.
3. **Video ≥ audio en cada pieza**: se aplica `tpad=stop_mode=clone` **antes** de `trim`. Si el video de una pieza es más corto que su audio, al unir las piezas la voz se va atrasando.
4. **Piezas intermedias iguales** (ProRes, mismo tamaño, 30 fps, PCM 48 kHz estéreo) y unión con `concat` sin recodificar.
5. **Audio final** con `aresample=async=1000:first_pts=0` y **sin** `-avoid_negative_ts make_zero` en la pasada final (en la prueba corría el audio 45 ms y el video 67 ms): audio y video deben arrancar en `start_time = 0`.
6. **Marca de agua como imagen en bucle**: `-loop 1 -framerate 30 -t <duración> -i logo.png`. Si entra como imagen de un solo cuadro, el overlay se congela o desaparece.
7. **Música bajo la voz con sidechain** (`sidechaincompress`): baja sola cuando hay voz.
8. **Sonoridad final**: -14 LUFS integrados, pico real ≤ -1 dBTP (`ajustar_audio.py`).
9. **Intro de impacto**: 4-10 cortes rápidos (1,8-2,2 s) de las tomas más fuertes, sin voz, con destello blanco cada 3 cortes. Va antes del cuerpo.
10. **Miniatura 0,5 s al final** como cuadro fijo, sin marca de agua encima.
11. **Nunca sobrescribir un máster**: cada versión con nombre nuevo (`--salida` o campo `salida`).
12. Cortes dentro de una escena: secos. Fundido desde negro solo en cambios de escena.

## Pasos
1. Verifica que todos los clips del video existan en `clips/<VIDEO>/` y que cada bloque dijo «ORDEN OK».
2. Voz:
   - Propia: archivo del cliente en `voces/`.
   - IA: genera con el servicio de la ficha (la llave o sesión la pone el usuario; tú nunca la escribes en un archivo). Revisa con una transcripción que diga exactamente el guion.
   - Ninguna: omite `voz_completa` y deja `vol_clip` en 1.0.
3. Mide los tiempos reales de cada frase (transcripción con marcas de tiempo) y pon esos valores como `dur` de cada pieza. Si una frase pasa de 10 s, usa dos tomas (`t4` + `t4b`).
4. Música: solo con licencia clara (de la ficha) o libre de derechos. Va en `musica/`.
5. Subtítulos: archivo `.srt` sincronizado con la voz (desde la transcripción). Revisa ortografía y nombres. Sin número de teléfono ni hashtags si la ficha lo prohíbe.
6. Escribe `montaje.json` (modelo: `montaje-ejemplo.json`).
7. Prueba corta: `python scripts/montar.py --proyecto . --montaje montaje.json --prueba` (solo 6 piezas). Revísala.
8. Render completo: `python scripts/montar.py --proyecto . --montaje montaje.json`.
9. Sonoridad: `python scripts/ajustar_audio.py --proyecto . --entrada final/<VIDEO>/video.mp4`.
10. Sincronía: `python scripts/verificar_sincronia.py --video final/<VIDEO>/video.mp4 --voz voces/<VIDEO>.wav --inicio-voz <segundos de intro de impacto>`. Debe decir «SINCRONÍA OK» (desfase ≤ 40 ms en todos los tramos y `start_time` = 0).
11. Mira el video completo una vez (o al menos inicio, medio, final y cada corte de escena) buscando: texto raro de IA, contacto físico, personajes que cambian, la chispa de Vids sin tapar.
12. Anota en el registro: versión, duración, LUFS, desfase.

## Comandos de verificación sueltos
```
ffprobe -v error -show_entries stream=codec_type,start_time,width,height,r_frame_rate -show_entries format=duration -of compact final/<VIDEO>/video.mp4
ffmpeg -i final/<VIDEO>/video.mp4 -af ebur128=peak=true -f null -  (al final: I = LUFS, Peak = dBTP)
```
