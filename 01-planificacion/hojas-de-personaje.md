# 01 · Hojas de personaje (plantilla)

Una hoja por personaje recurrente. Se guarda en `<proyecto>/hojas/<NOMBRE>.md` con una imagen de referencia `<NOMBRE>.png` (frente, cuerpo entero, fondo neutro).

```
# Hoja de personaje · <NOMBRE>
- Descripción exacta (se copia en cada prompt): <edad> años, <complexión>, <piel>, <cabello: color, largo, peinado>,
  <barba/sin barba>, <ojos>, viste <ropa exacta con colores>, <accesorio fijo>.
- Rasgos que NO cambian: <lista corta>
- Prohibido: <lo que no debe aparecer, ej. «sin mangas», «sin barba larga»>
- Imagen de referencia: hojas/<NOMBRE>.png
- Tomas donde aparece: A01-t1, A01-t3, …
```

## Cómo se usa
1. Genera la imagen de referencia primero y que el usuario la apruebe.
2. Cada prompt de imagen inicial con ese personaje copia la «Descripción exacta» y, si la herramienta lo permite, adjunta la imagen de referencia.
3. Al revisar los clips, compara con la hoja. Si no coincide: REVISAR.
