# 08 · Errores reales y cómo se resolvieron

Busca aquí primero. Si no está, describe lo que ves (con captura) y pregunta.

| # | Síntoma | Causa | Solución |
|---|---|---|---|
| 1 | Clips repetidos; se gastó cuota generando lo mismo | Los clips se quedaban en el panel sin insertar y luego se volvían a generar | Insertar cada clip en cuanto sale. Antes de generar, revisar el panel derecho: si ya está, se inserta |
| 2 | Un clip de la línea de tiempo desapareció/cambió | Había un clip seleccionado y el botón decía «Reemplazar» | Escape → «+» → «Insertar en la escena actual». Revisar la línea de tiempo tras cada inserción |
| 3 | «Archivo → Descargar → MP4» dice «Se produjo un error» | Falla de la descarga directa de Vids | Archivo → Exportar a Drive → «Abrir ahora» → `drive.usercontent.google.com/download?id=<ID>&export=download` |
| 4 | Las descargas dejan de llegar, sin ningún error | Chrome bloqueó las descargas múltiples de docs.google.com | `preparar-chrome-descargas.md` (con permiso del usuario) |
| 5 | Clip de 13 s; el corte del bloque se desalinea | Un clic sobre el deslizador de duración lo deja en 13 s | Verificar «10 s» antes de generar. Si ya pasó: cortar con `--inicios` (se usan los primeros 10 s) o cancelar y rehacer a 10 s |
| 6 | «Supera tu cuota restante»; duración trabada en 3 s; baja a 720p | Cuota de Vids agotada | No generar. Anotar dónde se paró. Pasar a Flow (0 créditos) o esperar la renovación y seguir en el mismo doc |
| 7 | Toma rechazada «por las condiciones» | Contacto físico (abrazo, mano en hombro, beso, niño llorando, codazos) | Suavizar antes. Si falla: prompt neutro → imagen de otra toma → máx. 3 intentos → REVISAR y seguir |
| 8 | El prompt dice «lado a lado» pero el clip trae abrazo | La imagen inicial ya tenía el abrazo | Suavizar también la imagen inicial; marcar REVISAR |
| 9 | «Error inesperado» al generar | Falla técnica (no rechazo) | Reintentar igual una vez |
| 10 | Al reconectar el navegador faltan clips | Se recargó la página y los no insertados se perdieron | Contar escenas, regenerar las que falten (verificar 10 s), anotar |
| 11 | Subida de imagen falla o no aparece la miniatura | El campo de archivo oculto se recreó | Abrir «Agregar imagen → Subir» y subir de inmediato; confirmar miniatura sin ruedita |
| 12 | La voz se va atrasando a lo largo del video | Piezas con video más corto que su audio | `tpad` antes de `trim` en cada pieza (ya en `montar.py`); verificar con `verificar_sincronia.py` |
| 13 | La voz arranca corrida desde el inicio | `start_time` de audio ≠ 0 | `aresample=async=1000:first_pts=0` y NO usar `-avoid_negative_ts make_zero` en la pasada final (ya así en `montar.py`) |
| 14 | La marca de agua desaparece o congela el video | Logo entrando como imagen de un solo cuadro | `-loop 1 -framerate 30 -t <duración>` (ya en `montar.py`) |
| 15 | El máster sale a -15 LUFS / -0,7 dBTP | Mezcla sin ajuste final | `ajustar_audio.py` (rehace solo el audio) |
| 16 | CPU al 100 %, gigas de temporales en C: | Varios renders a la vez y temporales fuera del proyecto | Un render a la vez (los scripts esperan turno), prioridad baja, TEMP en `.tmp-render` |
| 17 | La luz cambia dentro del clip (amanecer → tormenta → alba) | El prompt mencionaba cambios de hora | «La luz y el lugar no cambian»; recortar al tramo bueno con `entrada`/`dur` |
| 18 | Aparece algo antes de tiempo (un bebé, una persona que entra) | El prompt pedía que apareciera al final | No pedir apariciones; recortar antes |
| 19 | Personaje distinto entre tomas (más joven, otra ropa) | Deriva del modelo | Hoja de personaje copiada en cada prompt; REVISAR |
| 20 | Salto de imagen entre tomas | Cada clip sale de su propia imagen, no del último cuadro anterior | Cortes en movimiento, fundidos cortos o planos de recurso |
| 21 | La IA dice mal una palabra en el audio del clip | Error de pronunciación del motor | Doblar esa línea con la voz del proyecto o silenciar el tramo |
| 22 | Clip duplicado en el panel | Se envió dos veces | Insertar uno solo; anotar |
| 23 | Cerraste una pestaña y el control del navegador falla | Cerrar pestañas rompe el grupo de pestañas del agente | Reusar la misma pestaña |
| 24 | El navegador conectado tiene otra cuenta (y WhatsApp) | Se eligió el perfil equivocado | Confirmar la cuenta visible antes de empezar; no tocar pestañas ajenas |
| 25 | Flow muestra un costo mayor que 0 | Modelo u opciones con cobro | Parar y preguntar. Nunca «Agregar créditos de IA» |

## Lista «por verificar»
Compruébalo en pantalla la primera vez y anota el resultado en el registro:
1. Flow: dónde se nombra el proyecto; nombres exactos de «Video con imagen inicial / Fotogramas»; si se pueden encolar varias tomas sin que cambie el costo; resoluciones de descarga.
2. Flow: la URL exacta (flow.google.com puede redirigir a otra dirección de Google Labs).
3. Vids: posición de la chispa en 9:16 (en 16:9: x=1693, y=853, 99x99).
4. Vids: si las flechas del teclado mueven el deslizador de duración de a 1 s.
5. Vids: control de marca visible en Herramientas → Preferencias (no se probó en la cuenta).
6. Chrome: si hace falta permitir también `drive.usercontent.google.com` para descargas múltiples.
7. Si el cliente necesita miniatura 1280x720 también para videos verticales.
8. `montar.py` con subtítulos quemados en Mac/Linux (se probó el camino de Windows con ruta relativa).
