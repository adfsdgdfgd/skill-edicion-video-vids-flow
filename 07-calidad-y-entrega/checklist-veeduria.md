# 07 · Checklist de veeduría (antes de entregar)

Marca cada casilla en el registro. Una sola casilla abierta = no se entrega.

## Formato
- [ ] Resolución correcta (1080x1920 / 1920x1080 / 1080x1080) y 30 fps (`ffprobe`).
- [ ] Duración dentro de lo pedido en la ficha (± 2 s).
- [ ] `start_time` de audio y video = 0.

## Sonido
- [ ] `verificar_sincronia.py` dice «SINCRONÍA OK» (desfase ≤ 40 ms en todos los tramos).
- [ ] -14 LUFS (± 0,5) y pico ≤ -1 dBTP.
- [ ] La música baja cuando hay voz; no tapa ninguna palabra.
- [ ] La voz dice exactamente el guion (sin palabras cambiadas ni repetidas; compara con una transcripción).

## Imagen
- [ ] Cada toma corresponde a su frase (orden verificado; bloques «ORDEN OK»).
- [ ] Sin texto raro generado por IA en ningún cuadro.
- [ ] Sin contacto físico que el cliente no quiera; tomas marcadas REVISAR revisadas una por una.
- [ ] Personajes coherentes con su hoja (edad, ropa, barba).
- [ ] La chispa de Vids tapada o cubierta (si la ficha lo pide).
- [ ] Gancho: del segundo 0 a 2 hay un foco humano claro y movimiento.

## Marca y texto
- [ ] Logo o marca de agua en la posición de la ficha, visible todo el tiempo indicado, sin tapar caras.
- [ ] Subtítulos (si van): sincronizados, sin faltas, dentro de la zona segura (lejos de los bordes donde la app pone botones).
- [ ] CTA según la ficha. Sin número de teléfono ni hashtags si la ficha lo prohíbe.

## Miniaturas
- [ ] 3-4 variaciones en `miniaturas/`, máximo 3 elementos, centradas, muestran el dolor.
- [ ] Últimos 0,5 s del video = `miniatura.jpg`.

## Archivos
- [ ] `final/<VIDEO>/video.mp4` + `miniatura.jpg` (+ `miniatura-16x9.jpg` si aplica) en la carpeta de entrega.
- [ ] `.tmp-render` vacío.
- [ ] Registro de avances actualizado con todo lo marcado REVISAR.
- [ ] Nada publicado ni enviado sin permiso.
