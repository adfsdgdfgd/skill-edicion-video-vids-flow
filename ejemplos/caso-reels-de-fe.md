# Ejemplo completo · Tanda de reels de fe (diciembre de 2026)

Caso real, resumido y sin datos privados. Sirve de modelo para cualquier nicho.

## Ficha (resumen)
- Nicho: fe cristiana. Público: personas que pasan por pérdidas, soledad o conflictos familiares.
- Objetivo: inspirar y hacer crecer la cuenta. Plataforma: Reels/Shorts. 72 historias, ~45 s cada una.
- Formato 9:16, 1080x1920. Motor: Vids (Omni, 1080p, 10 s); Flow de respaldo cuando se acabó la cuota.
- Voz IA (narrador), música suave por debajo, miniatura con el dolor de la historia.
- Estilo: «profundidad celestial»: primer término cercano, persona en plano medio, fondo legible; dolly o arco que revela perspectiva; luz blanco-dorada motivada, sombras frías; el efecto crece solo en el giro de la historia. Del segundo 0 a 2, foco humano y movimiento.

## Planificación
- Cada historia: 5 tomas (t1-t5) + tomas `b` cuando la frase pasaba de 10 s (t4b, t5b). Total ≈ 400 tomas.
- Tiempos reales medidos sobre la voz final (ejemplo A01, voz 45,5 s): t1 0-10,06 · t2 10,06-20,02 · t3 20,02-28,68 · t4 28,68-37,7 · t5 37,7-45,48.
- 36 bloques de 12 clips (ejemplo: Bloque 01 = A01 t1-t5, A03 t1-t5, A04 t1-t2).

## Producción (lo que pasó)
- Ritmo: 6-7 tomas enviadas seguidas, cada clip insertado al salir; bloque de 2:00,3 exportado a Drive, descargado (120,5 s), cortado con «ORDEN OK». Se cortó por duración real de escena (~10,04 s), no por 10 s exactos.
- Rechazos por contacto físico: abrazo madre-hija (3 rechazos, se usó la imagen de otra toma), mano en el hombro, abuelo con niña, lágrima de niño. Desde el bloque 16 se suavizó todo antes de generar y casi no hubo rechazos; donde la imagen ya traía el abrazo, Vids lo dibujó igual → REVISAR.
- Trampa de 13 s: 6 clips regenerados tras una desconexión salieron de 13 s y desalinearon el corte; se re-cortó con los inicios reales.
- Desconexiones del navegador: los clips no insertados se perdieron y se regeneraron.
- Cuota: en el bloque 27 apareció «Supera tu cuota restante» y la duración quedó trabada en 3-5 s. Se paró en 3/12 y se anotó el punto exacto para seguir.
- Los cortes esperaron su turno mientras otro render ocupaba el PC; Vids nunca esperó.

## Montaje
- Por reel: piezas con la duración real de cada frase, voz continua, música con sidechain, -14 LUFS / -1 dBTP, logo como marca de agua en bucle, miniatura 0,5 s al final.
- Verificación: `start_time` = 0 y desfase de voz ≤ 40 ms.

## Archivos de ejemplo en esta carpeta
- `plan-tomas-ejemplo.csv`: formato del plan de tomas.
- `../05-montaje/montaje-ejemplo.json`: montaje del reel A01.
