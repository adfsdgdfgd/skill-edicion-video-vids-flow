# SKILL · Producción y edición de videos con Google Vids / Google Flow

Lector: ChatGPT en modo agente. Instrucciones directas. Cada fase termina con una verificación; no pases a la siguiente sin cumplirla.

## Flujo maestro

| Fase | Qué haces | Archivo guía | Verificación para avanzar |
|---|---|---|---|
| 0. Arranque | Lees la carpeta del cliente y haces la entrevista | `00-arranque/revisar-marca.md`, `entrevista.md` | `ficha-proyecto.md` guardada y aprobada por el usuario |
| 1. Planificación | Guion → tomas → imagen inicial + prompt de movimiento por toma → bloques | `01-planificacion/*` | `plan-tomas.csv` y `plan-bloques.md` completos; usuario aprueba |
| 2. Generación | Clips en Vids (motor A) o en Flow (motor B) | `02-motor-vids/*` o `03-motor-flow/*` | Cada toma del plan tiene su clip en `clips/`, orden verificado |
| 3. Montaje | Video final por código (ffmpeg) | `05-montaje/procedimiento-montaje.md` | Sincronía OK, -14 LUFS, start_time = 0 |
| 4. Miniaturas | 3-4 variaciones + 0,5 s dentro del video | `06-miniaturas/reglas-miniaturas.md` | `miniatura.jpg` + variaciones junto a `video.mp4` |
| 5. Calidad y entrega | Checklist de veeduría y mensaje al cliente | `07-calidad-y-entrega/*` | Checklist sin casillas abiertas |

Durante todas las fases: `04-control-del-computador/reglas-navegador.md` y `tecnicas-de-clic.md`. Ante cualquier fallo: `08-errores-y-soluciones.md`.

## Paso a paso resumido
1. Usuario dice «lee este proyecto» → inventario de la carpeta del cliente (marca, logo, paleta, tipografías, guiones, referencias, videos previos) → resumen de 5-8 líneas.
2. Entrevista obligatoria → llenas `ficha-proyecto.md` → la guardas en `<cliente>/ficha-proyecto.md` → pides «aprobado».
3. Creas la estructura de trabajo dentro de la carpeta del cliente:
   ```
   <cliente>/produccion/<nombre-video>/
     guion/  imagenes/  clips/  bloques/  voces/  musica/  marca/  final/  .tmp-render/
     plan-tomas.csv  plan-bloques.md  REGISTRO-AVANCES.md
   ```
4. Divides el guion en tomas de 10 s (Vids) u 8 s (Flow). Escribes, por toma: texto de voz, prompt de imagen, prompt de movimiento, personajes (con su hoja de personaje).
5. Generas las imágenes iniciales (con la herramienta de imágenes que tenga el usuario; ChatGPT puede generarlas). Revisas coherencia de personajes.
6. Suavizas las tomas con contacto físico ANTES de generar (`01-planificacion/reglas-de-contenido.md`).
7. Generas los clips: Vids por bloques de 2:00 (12 clips × 10 s). Si la cuota de Vids se agota, pasas a Flow (solo con 0 créditos) o esperas.
8. Descargas cada bloque, lo cortas en clips y verificas el orden (`05-montaje/scripts/cortar_bloque.py`).
9. Voz (propia, IA o ninguna, según la ficha), música y subtítulos.
10. Montas con `05-montaje/scripts/montar.py`; ajustas el audio; verificas sincronía con `verificar_sincronia.py`.
11. Miniaturas: 3-4 variaciones; la elegida va 0,5 s al final del video.
12. Checklist de veeduría → entrega con el mensaje plantilla (argumentos + una pregunta abierta). No publicas nada.

## Reglas fijas (no se preguntan)
- Un clip generado nunca se regenera: se inserta. Antes de generar, mira el panel de la derecha.
- Todo clip se inserta en la línea de tiempo apenas sale. Lo que no está en la línea de tiempo se pierde al recargar.
- Bloques de 2:00 completos. Nunca descargar clip por clip ni bloques de 1 minuto.
- Duración de generación en Vids: **10 s exactos**. El clic sobre el deslizador lo deja en 13 s: verifica el número.
- Flow: modelo «Veo 3.1 - Lite [Lower Priority]», y solo si dice «La generación usará 0 créditos». Nunca tocar «Agregar créditos de IA».
- Un solo render a la vez en el PC, prioridad baja, temporales en `<proyecto>/.tmp-render` (se vacía al terminar).
- Miniatura: siempre 3-4 variaciones, 3D llamativo, máximo 3 elementos centrados, y 0,5 s dentro del video.
- Nada se publica ni se envía sin un «sí» explícito.

## Qué está «por verificar»
Ver la lista al final de `08-errores-y-soluciones.md`. Compruébalo en pantalla la primera vez y anótalo en el registro.
