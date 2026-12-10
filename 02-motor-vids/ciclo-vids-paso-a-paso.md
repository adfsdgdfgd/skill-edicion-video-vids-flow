# 02 · Motor A · Google Vids: ciclo por bloques de 2:00

Antes de empezar: lee `04-control-del-computador/reglas-navegador.md` y `preparar-chrome-descargas.md`. Ten abierto `plan-bloques.md` y el `REGISTRO-AVANCES.md`.

## A. Crear el documento del bloque
1. En tu pestaña propia abre `https://docs.google.com/videos/` (Google Vids) con la cuenta del cliente. Si pide iniciar sesión, **detente**: el usuario inicia sesión él mismo.
2. Crea un video nuevo en blanco.
3. Formato: 9:16 (vertical) o 16:9 (horizontal), el de la ficha. Verifica en pantalla que el lienzo tenga la forma correcta.
4. Ponle nombre: `<PROYECTO>-B<NN>` (clic en el título arriba a la izquierda, escribe, Enter).
5. Anota la URL del documento en el registro.

## B. Antes de cada toma: revisar el panel
6. Mira el panel de la derecha (clips generados). **Si la toma ya está generada, se inserta. No se vuelve a crear.**

## C. Enviar una toma (Animar)
7. Abre el panel «Generación de video con IA» → modo **Animar** (imagen a video).
8. Clic en «Agregar imagen» → «Subir». El campo de archivo oculto **se recrea** a menudo (por ejemplo cuando termina otro clip o tras «Borrar»):
   - Sube el archivo **de inmediato** después de abrir «Subir», en dos pasos rápidos (abrir → subir), sin hacer nada en medio.
   - Si la subida falla, vuelve a abrir «Agregar imagen» → «Subir» y súbelo otra vez.
   - Verifica que aparezca la **miniatura de la imagen sin ruedita de carga**. Con ruedita aún no está subida: espera.
   - Verifica que la miniatura sea la imagen correcta (la de esa toma).
9. Escribe el prompt de movimiento de la toma (de `plan-tomas.csv`).
10. Configuración (verifica cada valor en pantalla, cada vez):
    - Modelo: **Omni**
    - Calidad: **1080p**
    - Orientación: **Vertical** (9:16) u **Horizontal** (16:9)
    - Duración: **10 s**. **Trampa:** hacer clic directo sobre el deslizador lo deja en **13 s**. Ajusta hasta leer «10 s». Si un clip salió de 13 s, el corte del bloque se desalinea (ver 08-errores).
    - Que no indique cobro. Si aparece un costo o «Supera tu cuota restante», ve a la sección F.
11. Generar. Cambia `estado` a «enviada» en el plan.
12. **No esperes**: manda la siguiente toma. Envía 6-7 tomas seguidas.

## D. Insertar en cuanto sale (en orden)
13. Cuando un clip termina, insértalo en la línea de tiempo **en su orden** antes de seguir:
    1. Pulsa **Escape** (que no haya ningún clip seleccionado en la línea de tiempo).
    2. Clic en **«+»** de la línea de tiempo (escena nueva vacía).
    3. En la vista previa del clip, flecha → **«Insertar en la escena actual»**.
    - **Trampa:** si había un clip seleccionado, el botón dice **«Reemplazar»** y PISA ese clip. Nunca pulses «Reemplazar».
14. Después de cada inserción revisa la línea de tiempo: cuántas escenas hay y qué tiene cada una. Cambia `estado` a «insertada».
15. Mientras salen, manda la siguiente tanda de 6-7 y sigue insertando.
16. Ningún clip se queda suelto en el panel: lo que no está en la línea de tiempo se pierde al recargar y luego se genera repetido.

## E. Bloque completo → exportar, descargar, cortar
17. Cuando la línea de tiempo tenga **12 escenas (≈ 2:00)**, exporta el BLOQUE COMPLETO. Nunca clip por clip, nunca bloques de 1 minuto.
18. Método que funciona: **Archivo → Exportar a Drive** → espera → **«Abrir ahora»** → en esa pestaña de Drive toma el ID del archivo (la parte de la URL entre `/d/` y `/view`) y abre:
    `https://drive.usercontent.google.com/download?id=<ID>&export=download` → el MP4 llega a Descargas.
    - «Archivo → Descargar → MP4» puede fallar con «Se produjo un error»; si pasa, usa Exportar a Drive.
    - El archivo en Drive queda privado. No lo compartas.
19. Mueve la descarga a `<proyecto>/bloques/<PROYECTO>-B<NN>.mp4`: `python scripts/mover_bloque.py --proyecto . --nombre <PROYECTO> --bloque NN`. Verifica duración ≈ 120,5 s.
20. Corta: `python scripts/cortar_bloque.py --proyecto . --bloque NN --mp4 bloques/<PROYECTO>-B<NN>.mp4`. Debe terminar en «ORDEN OK». Si algún clip salió de 13 s, mide los inicios reales de cada escena y pásalos con `--inicios 0,10.03,…`. El corte espera su turno si hay otro render; mientras tanto sigue generando el bloque siguiente.
21. Anota en el registro: bloque, clips, URL del doc, rechazos, REVISAR. Sigue con el bloque siguiente en un documento nuevo.

## F. Cuota agotada
Síntomas exactos (cualquiera):
- Mensaje **«Supera tu cuota restante»**.
- El deslizador de duración se traba en **3 s** (o solo deja 3-5 s).
- La calidad baja sola a **720p**.

Qué hacer:
1. No generes con esos valores (clips de 3 s o 720p no sirven).
2. No compres nada ni aceptes planes.
3. Anota en el registro el bloque y la toma exacta donde paraste (ejemplo «B27 parcial 3/12, sigue en C07-t2 en el mismo doc»).
4. Elige con el usuario: pasar a Flow (`03-motor-flow`) para las tomas restantes, o esperar a que la cuota se renueve y seguir en el mismo documento.

## Verificación por bloque
12 escenas en orden en la línea de tiempo · MP4 de ≈ 120,5 s en `bloques/` · `cortar_bloque.py` dice «ORDEN OK» · registro actualizado.
