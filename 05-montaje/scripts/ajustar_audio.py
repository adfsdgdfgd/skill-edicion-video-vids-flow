# Ajuste final de sonoridad: -14 LUFS integrados y pico real <= -1 dBTP. El video no se recodifica (copy); solo se rehace el audio.
# Uso: python ajustar_audio.py --proyecto <carpeta> --entrada final/video.mp4 [--salida final/video-audio.mp4]
#   Sin --salida: reemplaza la entrada al terminar y verificar.
import argparse, json, os, re, subprocess
from comun import env_proyecto, esperar_turno, correr, BELOW_NORMAL

ap = argparse.ArgumentParser()
ap.add_argument('--proyecto', required=True); ap.add_argument('--entrada', required=True); ap.add_argument('--salida')
a = ap.parse_args()
P = os.path.abspath(a.proyecto); env, tmp = env_proyecto(P)
src = a.entrada if os.path.isabs(a.entrada) else os.path.join(P, a.entrada)
out = (a.salida if a.salida and os.path.isabs(a.salida) else os.path.join(P, a.salida)) if a.salida else src[:-4] + '.tmp-audio.mp4'


def medir(f):
    e = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', f, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True, env=env, creationflags=BELOW_NORMAL).stderr
    s = e[e.rfind('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+)', s).group(1))


esperar_turno()
I0, P0 = medir(src); print('antes', I0, 'LUFS', P0, 'dBTP')
for intento in range(3):
    g = -14.0 - I0 + intento * 0.25
    af = f'volume={g:.2f}dB,aresample=192000,alimiter=limit={10 ** (-1.3 / 20):.4f}:attack=1:release=60:level=false,aresample=48000'
    correr(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', src, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-af', af,
            '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], env)
    I1, P1 = medir(out); print('después', I1, 'LUFS', P1, 'dBTP')
    if I1 >= -14.4 and P1 <= -1.0: break
else:
    print('AVISO: no llegó a -14 LUFS / -1 dBTP en 3 intentos; revisar la mezcla')
if not a.salida:
    os.replace(out, src); out = src
json.dump({'archivo': out, 'antes': [I0, P0], 'despues': [I1, P1]}, open(out[:-4] + '.audio.json', 'w'), indent=1)
print('OK', out)
