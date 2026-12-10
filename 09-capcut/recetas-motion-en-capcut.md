# Recetas: motion graphics del estilo Vox y dopamínico hechos en CapCut

Equivalencias entre los componentes del motor Remotion (`10-motion-graphics/catalogo-componentes.md`) y lo que se puede hacer a mano en CapCut con texto, formas, PNG y keyframes. Todo con keyframes de escala/posición/opacidad; los nombres de menús son **por verificar**.

| # | Componente (nombre del motor) | Qué es | Receta en CapCut |
|---|---|---|---|
| 1 | hookCaption | Título gancho de 2 líneas, una en color de acento, entra palabra por palabra | Dos capas de texto. Animación de entrada «Escribir» o «Aparecer por palabra». La palabra clave en acento y 1,5× más grande. Sale hacia arriba a los ~5 s (keyframe de posición). |
| 2 | captionKelly | Subtítulo base 3-4 palabras, palabra activa blanca, resto gris | Subtítulos automáticos o `.srt` + plantilla de karaoke. Siempre encendido, es la base de todo. |
| 3 | bigWordBeat | Una palabra gigante que golpea en el ritmo | Texto en mayúsculas muy grande, keyframes escala 130 % → 100 % en 4 cuadros. Sonido: impacto. |
| 4 | numberChapter | Número grande de capítulo (1, 2, 3) con luz radial | Fondo de color sólido + texto número enorme + forma circular difuminada detrás. Pop: escala 80 → 106 → 100 %. |
| 5 | checklistPills | Lista de 2-4 puntos en «píldoras» que entran una a una | Forma rectángulo redondeado + texto, duplicada por cada punto; entrada desplazada 6-8 cuadros entre una y otra. Sonido: pop por píldora. |
| 6 | numberRevealGlow | Cifra con brillo que crece | Texto ultra negrita en amarillo o acento + efecto de brillo/resplandor (*por verificar* «Brillo» en efectos de texto) + keyframe de escala lento. Sonido: campanita. |
| 7 | vsCompare | Comparación A vs B en dos tarjetas | Pantalla dividida: dos formas, «VS» en el centro con pop. Cada lado entra desde su borde. |
| 8 | highlightBox | Caja de color que se dibuja sobre una palabra | Forma rectángulo detrás del texto con keyframe de ancho 0 → 100 % (o máscara lineal que se desplaza). Sonido: swipe. |
| 9 | arrowCallout | Flecha curva que señala algo | PNG de flecha propia o sticker de flecha + keyframe de posición y rotación leve. Sonido: whoosh corto. |
| 10 | timerBadge | Cronómetro / cuenta regresiva | Texto monoespaciado que cambia por segmentos (divide el texto cada segundo) dentro de una píldora. Sonido: tic. |
| 11 | numberedStepChips | Pasos numerados en fichas | Igual que checklistPills con número en círculo. |
| 12 | objectHero | Objeto recortado que entra grande | PNG sin fondo (quita el fondo con la herramienta de recorte de CapCut, *por verificar*, o genera la imagen ya sin fondo) + escala 0 → 110 → 100 %. |
| 13 | brollCine | Corte a toma cinematográfica con la palabra encima | Clip de b-roll a pantalla completa + palabra en mayúsculas centrada. |
| 14 | outOfScreenZoom | La imagen se encoge a tarjeta y aparece texto arriba | Keyframes del clip: escala 100 → 70 % + bordes redondeados (*por verificar* «Máscara → Rectángulo» con esquinas) + texto arriba. |
| 15 | kineticKnockout | Palabra que «recorta» el video (el video se ve dentro de las letras) | *Por verificar*: «Máscara → Texto» o modo de fusión. Si no existe, sustituir por bigWordBeat. |
| 16 | lowerThirdMarca | Rótulo inferior con @usuario de la marca | Forma + texto en la esquina inferior izquierda, entra con slide. |
| 17 | flashToWhite | Destello blanco entre dos ideas | Capa de color blanco de 2-4 cuadros, opacidad 0 → 100 → 0. |
| 18 | texturedBackdropRotator | Cambia el fondo texturizado en cada golpe | Imágenes de textura propias (papel, carbón, cuadriculado) alternadas cada frase, con corte seco. |
| 19 | halftoneInteractive | Trama de puntos tipo cómic sobre una palabra | Superposición PNG de trama propia + modo de fusión «Multiplicar» (*por verificar*). |

## Estilo Vox «papel» en CapCut
1. Fondo: imagen de **papel crema con textura** (genérala con IA o usa una propia) a pantalla completa en la pista principal.
2. Recortes tipo sticker: imágenes generadas sobre fondo verde liso → quitar fondo (*por verificar* «Quitar fondo» o «Croma» en CapCut) → borde blanco grueso (*por verificar* «Contorno» en imagen; si no existe, generar el recorte ya con borde blanco).
3. Entradas con **rebote** y **desplazamiento**, nunca fundidos: keyframes de posición desde fuera del cuadro + escala 0 → 110 → 100 %.
4. Tipografía gruesa condensada (tipo Anton o similar libre) + subrayado de marcador (forma con keyframe de ancho).
5. Movimiento constante después de asentarse: deriva lenta de 1-2 % de posición («paper float»).
6. Look stop-motion opcional: *por verificar* si CapCut permite bajar la tasa de cuadros de un clip (efecto «Stop motion» o «Cuadros bajos»).
