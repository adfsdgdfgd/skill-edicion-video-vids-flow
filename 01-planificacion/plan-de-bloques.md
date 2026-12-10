# 01 · Plan de bloques (solo motor Vids)

Un bloque = un documento de Vids = **12 clips de 10 s = 2:00**. Se descarga el bloque entero y se corta en local.

## Pasos
1. Ordena todas las tomas de todos los videos en una sola lista (A01-t1, A01-t2 … A02-t1 …).
2. Pártela en grupos de 12 → Bloque 01, Bloque 02… Un bloque puede contener el final de un video y el inicio del siguiente.
3. Escribe `plan-bloques.md` y `plan-bloques.json`:
   ```markdown
   - **Bloque 01:** A01-t1, A01-t2, A01-t3, A01-t4, A01-t5, A03-t1, A03-t2, A03-t3, A03-t4, A03-t5, A04-t1, A04-t2
   ```
   ```json
   [{"bloque": 1, "clips": [{"clip": "A01-t1", "video": "A01", "imagen": "imagenes/A01/t1.png"}, ...]}]
   ```
   El script `05-montaje/scripts/plan_bloques.py` lo genera desde `plan-tomas.csv`.
4. Nombre del documento de Vids: `<PROYECTO>-B<NN>` (ejemplo `REELS-v2-B01`). El último bloque puede tener menos de 12.

## Verificación
La suma de clips de todos los bloques = número de filas de `plan-tomas.csv`, sin repetidos.
