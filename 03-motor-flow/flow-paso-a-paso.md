# 03 · Motor B · Google Flow (solo con 0 créditos)

Se usa cuando la cuota de Vids se agotó o cuando la ficha lo pide. Flow entrega clips de **8 s** (en la práctica salieron de 720x1280 en vertical); luego se convierten a 1080 y a la duración del montaje.

Fuente: reglas del equipo y el script de conversión usado en producción. Los nombres exactos de botones marcados «por verificar» se comprueban en pantalla la primera vez y se anotan en el registro.

## Regla de oro del costo
- Modelo: **«Veo 3.1 - Lite [Lower Priority]»**.
- Antes de CADA generación, lee el texto de costo. Solo generas si dice exactamente **«La generación usará 0 créditos»**.
- Si dice cualquier número mayor que 0: **detente**, no generes, y pregunta al usuario en el chat.
- Nunca hagas clic en **«Agregar créditos de IA»** ni en nada que compre, suscriba o acepte cargos.

## Pasos
1. En tu pestaña propia abre `https://flow.google.com` (si redirige a otra dirección de Google Labs, sigue la redirección y anótala). Si pide iniciar sesión, el usuario lo hace él.
2. Crea un proyecto nuevo y nómbralo `<PROYECTO>-FLOW-<fecha>` (**por verificar** dónde se nombra).
3. Elige el modo **Video** con **imagen inicial** («Fotogramas» / frames a video).
4. Sube la imagen inicial de la toma. Verifica que la miniatura cargó completa y que es la imagen correcta.
5. Relación de aspecto: **9:16** o **16:9** (la de la ficha).
6. Modelo: **Veo 3.1 - Lite [Lower Priority]**.
7. Duración: **8 s**. Cantidad de resultados: **x1**.
8. Escribe el prompt de movimiento de la toma.
9. Lee el costo: «La generación usará 0 créditos» → Generar. Otro valor → parar y preguntar.
10. «Lower Priority» puede tardar: mientras tanto prepara la siguiente toma (**por verificar** si Flow admite varias en cola sin cobrar; si el costo cambia al encolar, no lo hagas).
11. Cuando el clip esté listo, revísalo completo (personajes, texto raro, contacto físico). Si está bien, descárgalo (botón de descarga del clip; **por verificar** si ofrece varias resoluciones: elige la mayor que no cueste créditos).
12. Renombra y convierte: `python scripts/convertir_flow.py --id <TOMA> --origen <mp4 descargado> --proyecto <carpeta> --formato 9:16 --duracion <s>` (ver `convertir-clips-flow.md`).
13. Marca la toma en el plan: «generada (Flow)» → «cortada». Anota en el registro.

## Verificación
Cada clip convertido: 1080x1920 (o 1920x1080), 30 fps, duración pedida, con pista de audio, y el movimiento no se corta antes de tiempo.
