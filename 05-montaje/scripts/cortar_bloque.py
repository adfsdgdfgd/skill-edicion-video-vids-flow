# Corta un bloque descargado de Vids (12 escenas de ~10 s) en clips por video y toma, sin recodificar (cortes en keyframes),
# y verifica el ORDEN comparando un cuadro de cada tramo con la imagen inicial de su toma.
# Uso: python cortar_bloque.py --proyecto <carpeta> --bloque 3 --mp4 bloques/X-B03.mp4 [--inicios 0,10.03,20.07,...]
#   --inicios: inicios reales de cada escena, cuando alguna salió de 13 s (trampa del deslizador). Se usan los primeros 10 s.
# Requiere: ffmpeg, ffprobe, Pillow. Salida: <proyecto>/clips/<VIDEO>/<tN>.mp4
import argparse, json, os, subprocess
from PIL import Image, ImageChops, ImageStat
from comun import env_proyecto, esperar_turno, correr, duracion, vaciar_tmp

ap = argparse.ArgumentParser()
ap.add_argument('--proyecto', required=True); ap.add_argument('--bloque', type=int, required=True)
ap.add_argument('--mp4', required=True); ap.add_argument('--inicios')
a = ap.parse_args()
P = os.path.abspath(a.proyecto)
plan = next(b for b in json.load(open(os.path.join(P, 'plan-bloques.json'), encoding='utf-8')) if b['bloque'] == a.bloque)['clips']
env, tmp = env_proyecto(P)
mp4 = a.mp4 if os.path.isabs(a.mp4) else os.path.join(P, a.mp4)
esperar_turno()
dur = duracion(mp4)
print(f'bloque {a.bloque}: {dur:.2f} s, esperado ~{10 * len(plan)} s')
if abs(dur - 10 * len(plan)) > 2 and not a.inicios:
    print('AVISO: la duración no cuadra con el plan (¿escenas de 13 s?). Revisa la línea de tiempo y usa --inicios.')
inicios = [float(x) for x in a.inicios.split(',')] if a.inicios else None
seg = dur / len(plan)  # Vids deja cada escena en ~10,03-10,04 s: se corta por duración real


def huella(p):
    return Image.open(p).convert('L').resize((36, 64))


malos = []
for i, c in enumerate(plan):
    if inicios:
        ini = inicios[i]; fin = inicios[i + 1] if i + 1 < len(inicios) else dur; largo = min(10.03, fin - ini)
    else:
        ini, largo = i * seg, seg
    video, toma = c['clip'].split('-', 1)
    out = os.path.join(P, 'clips', video, f'{toma}.mp4'); os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out):  # nunca pisar: lo viejo pasa a _v1
        v1 = os.path.join(P, 'clips', video, '_v1'); os.makedirs(v1, exist_ok=True); os.replace(out, os.path.join(v1, f'{toma}.mp4'))
    correr(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ini:.3f}', '-i', mp4, '-t', f'{largo:.3f}', '-c', 'copy', '-avoid_negative_ts', 'make_zero', out], env)
    d = duracion(out)
    if abs(d - largo) > 0.3:  # el keyframe quedó lejos del corte: se recodifica solo este tramo
        print(f'  {c["clip"]}: sin recodificar salió de {d:.2f} s; recodifico este tramo')
        correr(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ini:.3f}', '-i', mp4, '-t', f'{largo:.3f}', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-c:a', 'aac', out], env)
    fr = os.path.join(tmp, f'cuadro{i}.png')
    correr(['ffmpeg', '-v', 'error', '-y', '-ss', '0.5', '-i', out, '-frames:v', '1', fr], env)
    img = c['imagen'] if os.path.isabs(c['imagen']) else os.path.join(P, c['imagen'])
    if not os.path.exists(img):
        print(f'{c["clip"]:>9} -> {out} | sin imagen para comparar: REVISAR a ojo'); continue
    dif = ImageStat.Stat(ImageChops.difference(huella(fr), huella(img))).mean[0]
    otros = sorted((ImageStat.Stat(ImageChops.difference(huella(fr), huella(x['imagen'] if os.path.isabs(x['imagen']) else os.path.join(P, x['imagen'])))).mean[0], x['clip'])
                   for x in plan if os.path.exists(x['imagen'] if os.path.isabs(x['imagen']) else os.path.join(P, x['imagen'])))
    base = lambda s: s.rstrip('b')
    ok = base(otros[0][1]) == base(c['clip']) or dif < 25
    if not ok: malos.append((c['clip'], otros[0][1]))
    print(f'{c["clip"]:>9} -> {os.path.relpath(out, P)} | parecido a su imagen: {dif:.1f} | ' + ('OK' if ok else f'REVISAR (se parece más a {otros[0][1]})'))
vaciar_tmp(tmp)
print('ORDEN OK' if not malos else f'REVISAR ORDEN: {malos}')
