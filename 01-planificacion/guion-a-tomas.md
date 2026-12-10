# 01 · Del guion a las tomas

## Pasos
1. Toma el guion aprobado. Si hay voz, mide o estima su duración (≈ 150 palabras por minuto; si ya hay audio, usa `ffprobe`).
2. Divide el guion en tomas. Una toma = un clip = una idea visual.
   - Vids: 10 s por toma. Flow: 8 s por toma (se estira a la duración del montaje en el paso de conversión).
   - Si la voz de una toma pasa de 10 s, parte la toma en dos (sufijo `b`: `t4` y `t4b`).
   - Si la voz de una toma dura 2-4 s, se corta dentro del clip en el montaje; no generes clips cortos.
3. Nombra las tomas así: `<VIDEO>-t<N>` (ejemplo `A01-t1`, `A01-t4b`). Es el nombre del archivo en todo el proceso.
4. Llena `plan-tomas.csv` (una fila por toma) con estas columnas:
   ```
   toma,voz,prompt_imagen,prompt_movimiento,personajes,contacto_fisico,imagen,estado
   A01-t1,"Carmen miraba la silla vacía…","…","…","Carmen","no",imagenes/A01/t1.png,pendiente
   ```
   `estado`: pendiente → enviada → generada → insertada → cortada → REVISAR / OK.
5. Gancho: el segundo 0 a 2 tiene un foco humano claro y movimiento desde el primer cuadro. No uses solo destellos como gancho.
6. Si tienes la voz final, mide los tiempos reales de cada toma (inicio/fin por frase con una transcripción con marcas de tiempo) y anótalos en una tabla «Tiempos reales de cada toma». Los tiempos medidos reemplazan a los estimados.

## Verificación
- Cada frase del guion pertenece a una toma.
- Ninguna toma tiene más de 10 s de voz (o 8 s si el motor es Flow sin estirar).
- `contacto_fisico` lleno en todas las filas (lo usa `reglas-de-contenido.md`).
