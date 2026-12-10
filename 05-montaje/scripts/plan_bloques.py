# Arma plan-bloques.json y plan-bloques.md (12 clips de 10 s por bloque) desde plan-tomas.csv.
# Uso: python plan_bloques.py --proyecto <carpeta> [--por-bloque 12] [--nombre REELS]
# plan-tomas.csv necesita las columnas: toma (ej. A01-t1) e imagen (ruta relativa al proyecto).
import argparse, csv, json, os

ap = argparse.ArgumentParser()
ap.add_argument('--proyecto', required=True)
ap.add_argument('--por-bloque', type=int, default=12)
ap.add_argument('--nombre', default='PROYECTO')
a = ap.parse_args()

filas = list(csv.DictReader(open(os.path.join(a.proyecto, 'plan-tomas.csv'), encoding='utf-8-sig')))
vistos = set(); clips = []
for f in filas:
    t = f['toma'].strip()
    if t in vistos: raise SystemExit(f'toma repetida en plan-tomas.csv: {t}')
    vistos.add(t)
    clips.append({'clip': t, 'video': t.split('-')[0], 'imagen': f['imagen'].strip()})

bloques = [{'bloque': i // a.por_bloque + 1, 'clips': clips[i:i + a.por_bloque]} for i in range(0, len(clips), a.por_bloque)]
json.dump(bloques, open(os.path.join(a.proyecto, 'plan-bloques.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
md = [f'# Plan de bloques ({a.por_bloque} clips de 10 s por bloque)', '',
      'Un documento de Vids por bloque, nombre `' + a.nombre + '-BNN`. Cada clip se inserta al salir; nunca se regenera lo que ya está.', '']
md += [f"- **Bloque {b['bloque']:02d}** (`{a.nombre}-B{b['bloque']:02d}`): " + ', '.join(c['clip'] for c in b['clips']) for b in bloques]
open(os.path.join(a.proyecto, 'plan-bloques.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
print(f'{len(clips)} tomas -> {len(bloques)} bloques')
