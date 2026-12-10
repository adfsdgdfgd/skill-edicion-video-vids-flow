# 03 · Convertir clips de Flow al formato del montaje

Un clip de Flow (8 s, normalmente 720p) se lleva al formato de los clips de Vids: 1080 de ancho (o alto), 30 fps, la duración que pide el montaje, audio AAC estéreo.

## Cómo alarga sin cortar movimiento
1. Ralentiza un poco (`setpts=1.15*PTS` → 8 s pasan a 9,2 s; el audio con `atempo=0.8696`).
2. Si aún falta, congela el último cuadro (`tpad=stop_mode=clone`).
3. Corta a la duración exacta (`-t`).
Nunca recortes el inicio del clip para cuadrar: el movimiento del principio es el gancho.

Para duraciones mayores a ~10,5 s, sube el factor de ralentización hasta 1,25 como máximo (más lento se nota) y deja que `tpad` complete el resto.

## Uso
```
python scripts/convertir_flow.py --id A07-t2 --origen "C:/Users/<usuario>/Downloads/flow.mp4" --proyecto <carpeta> --formato 9:16 --duracion 10.17
```
Salida: `<proyecto>/clips/A07/t2.mp4`; el original queda en `<proyecto>/clips-flow/A07/t2_raw.mp4`.
El script espera su turno si ya hay otro ffmpeg corriendo y usa prioridad baja.

## Verificación
`ffprobe` del resultado muestra la resolución, 30 fps y la duración pedida (± 0,05 s).
