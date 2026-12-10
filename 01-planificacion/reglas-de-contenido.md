# 01 · Reglas de contenido (antes de generar)

Las plataformas rechazan tomas con contacto físico, aunque sea inocente (abrazo de madre e hija, mano en el hombro, beso a un niño, lágrimas de un niño en primer plano). En la tanda real de 72 reels hubo más de 10 rechazos por esto.

## 1. Suaviza ANTES de generar
Revisa la columna `contacto_fisico` del plan. En cada «sí», reescribe imagen y prompt:
| Original | Versión suavizada que pasó |
|---|---|
| Madre abraza a su hija | Madre e hija de pie, lado a lado, mirando la misma luz |
| Mano en el hombro del esposo | Esposa sentada junto al esposo, ambos miran la puerta |
| Padre besa al hijo en la cama | Padre sonríe junto a la cama |
| Abuelo y niña juntos | Solo el abuelo revolviendo el café |
| Portero pone la mano en la cabeza | Portero reza con las manos juntas, sin tocar |
| Codazos, empujones | Gestos sin contacto |
| Lágrima de niño en primer plano | Objeto simbólico (cuaderno bajo el foco) |

Ojo: si la **imagen inicial** ya trae el abrazo, el motor lo dibuja aunque el prompt diga «lado a lado». Suaviza la imagen, no solo el prompt.

## 2. Si igual la rechaza
1. Reintenta UNA vez con un prompt neutro y corto (solo cámara y luz, sin personas tocándose).
2. Si vuelve a fallar: usa la imagen de otra toma del mismo video (la más cercana en sentido) con prompt neutro.
3. Máximo 3 intentos por toma. Después: deja la toma en `estado = REVISAR` con una nota («rechazada 3 veces; se usó la imagen de t3») y sigue con la siguiente. No te quedes atascado.
4. Error técnico («error inesperado») no es rechazo: reintenta igual una vez.

## 3. Coherencia de personajes
- Cada personaje recurrente tiene hoja (`hojas-de-personaje.md`). Copia su descripción exacta en cada prompt.
- Revisa cada clip: edad, barba, ropa, peinado. Si el personaje «deriva» (se ve más joven, cambia la ropa), márcalo REVISAR.
- Los clips no salen del último cuadro del anterior: entre tomas puede haber saltos. Se tapan con cortes en movimiento, fundidos cortos o planos de recurso.

## 4. Temas delicados
- Seres malignos o figuras sagradas: sin rostros definidos si el cliente lo pide (rostros de luz, sombras sin forma). Lo que falle se marca REVISAR.
- Nada de texto generado por IA dentro del video (sale deformado): revisa cada clip.
