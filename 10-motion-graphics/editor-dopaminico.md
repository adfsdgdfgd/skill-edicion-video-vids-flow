# Editor dopamínico (cómo piensa un editor viral)

## Flujo
1. **Entrada**: guion o transcripción con tiempos por palabra (si hay video con voz, se transcribe; CapCut y otras herramientas dan subtítulos automáticos que sirven de base).
2. **Plan línea por línea**: para cada frase, pregunta «¿esta línea es crucial para entender?».
   - Sí → **VALOR**: motion graphic que la explique.
   - No → **RESPIRO**: solo la imagen + subtítulos (el espectador descansa y conecta con quien habla).
3. **Elegir el diseño** con estas heurísticas, en este orden de prioridad:
   tiempo/plazo → `timerBadge` · comparación → `vsCompare` · cifra social (vistas, seguidores) → `numberRevealGlow` · lista de 2+ cosas → `checklistPills` / `numberedStepChips` · dato que hay que señalar → `arrowCallout` / `highlightBox` · número → `numberChapter` · golpe rítmico → `bigWordBeat` · «mira/aquí» → `arrowCallout` · objeto concreto → `objectHero` · emoción → palabra en cursiva de acento · todo lo demás → `captionKelly` (respiro).
4. **Documento legible** junto a la tabla de montaje: `tiempo · línea · diseño · por qué funciona · efecto psicológico · sonido`.
5. **Veeduría**: línea de tiempo sin huecos, promedio de 4-6 s por cambio, VALOR y RESPIRO alternados, un solo acento por escena.

## Reglas duras
- Cambio cada 4-6 s; en el gancho, cada 1,5-2,5 s.
- Alternar VALOR / RESPIRO; nunca dos inserciones seguidas sin volver al rostro o a la toma base.
- Un solo acento por escena.
- Subtítulos siempre encendidos de base.
- Música -20 dB bajo la voz.
- En videos con persona hablando: la inserción entra **cortada exactamente sobre la palabra** que ilustra y dura 5-10 s.

## Patrones del talking-head viral
- Gancho 0-3 s con subtítulo.
- ~1 inserción cada 8-12 s en un corto de 60 s.
- Transiciones: zoom-punch con desenfoque y destellos blancos de 2-4 cuadros. Sin fundidos cruzados.
- Memes y cortes cómicos solo como puntuación (0,5-1,5 s), nunca de relleno, y siempre con material con derechos claros.

## Marca
Cada marca define 5 colores: fondo, acento principal, secundario, terciario y resaltado. Escríbelos en la ficha del proyecto y úsalos igual en CapCut y en Remotion (`remotion-motor/theme.ts`).
