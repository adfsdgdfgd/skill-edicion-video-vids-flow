# Espera la descarga de un bloque de Vids y la mueve a <proyecto>/bloques/<NOMBRE>-BNN.mp4
# Uso: python mover_bloque.py --proyecto <carpeta> --nombre REELS --bloque 7 [--descargas <carpeta de Descargas>]
import argparse, glob, os, shutil, time
from comun import duracion

ap = argparse.ArgumentParser()
ap.add_argument('--proyecto', required=True); ap.add_argument('--nombre', required=True)
ap.add_argument('--bloque', type=int, required=True)
ap.add_argument('--descargas', default=os.path.join(os.path.expanduser('~'), 'Downloads'))
a = ap.parse_args()
nn = f'{a.bloque:02d}'; patron = os.path.join(a.descargas, f'{a.nombre}-B{nn}*.mp4')
print('esperando', patron)
while not glob.glob(patron) or glob.glob(os.path.join(a.descargas, '*.crdownload')):
    time.sleep(3)
dest_dir = os.path.join(a.proyecto, 'bloques'); os.makedirs(dest_dir, exist_ok=True)
f = sorted(glob.glob(patron), key=os.path.getmtime)[-1]
dest = os.path.join(dest_dir, f'{a.nombre}-B{nn}.mp4')
shutil.move(f, dest)
d = duracion(dest)
print(f'B{nn}: {d:.1f} s -> {dest}' + ('' if abs(d - 120.5) < 3 else '  AVISO: se esperaban ~120,5 s'))
