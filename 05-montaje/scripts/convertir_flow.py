# Convierte un clip de Flow (8 s, a menudo 720p) al formato de los clips del montaje: 1080, 30 fps, duración pedida, AAC estéreo.
# Alarga sin cortar movimiento: ralentiza (máx. 1,25x) y congela el último cuadro (tpad) hasta la duración.
# Uso: python convertir_flow.py --id A07-t2 --origen <mp4 descargado> --proyecto <carpeta> --formato 9:16 --duracion 10.17
import argparse, os, shutil
from comun import env_proyecto, esperar_turno, correr, duracion, tiene_audio

ap = argparse.ArgumentParser()
ap.add_argument('--id', required=True); ap.add_argument('--origen', required=True); ap.add_argument('--proyecto', required=True)
ap.add_argument('--formato', choices=['9:16', '16:9', '1:1'], default='9:16'); ap.add_argument('--duracion', type=float, default=10.0)
a = ap.parse_args()
P = os.path.abspath(a.proyecto); env, tmp = env_proyecto(P)
video, toma = a.id.split('-', 1)
raw = os.path.join(P, 'clips-flow', video, f'{toma}_raw.mp4'); os.makedirs(os.path.dirname(raw), exist_ok=True)
shutil.move(a.origen, raw)
out = os.path.join(P, 'clips', video, f'{toma}.mp4'); os.makedirs(os.path.dirname(out), exist_ok=True)
W, H = {'9:16': (1080, 1920), '16:9': (1920, 1080), '1:1': (1080, 1080)}[a.formato]
d0 = duracion(raw)
factor = max(1.0, min(1.25, a.duracion / d0 * 0.92))  # deja ~8 % para el congelado final
vf = (f'setpts={factor:.4f}*PTS,scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},'
      f'fps=30,setsar=1,tpad=stop_mode=clone:stop_duration={a.duracion:.2f}')
esperar_turno()
if tiene_audio(raw):
    cmd = ['ffmpeg', '-y', '-v', 'error', '-i', raw, '-vf', vf, '-af', f'atempo={1 / factor:.4f},apad', '-map', '0:v', '-map', '0:a']
else:
    cmd = ['ffmpeg', '-y', '-v', 'error', '-i', raw, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-vf', vf, '-map', '0:v', '-map', '1:a']
cmd += ['-t', f'{a.duracion:.3f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-ar', '48000', '-ac', '2', '-b:a', '192k', '-movflags', '+faststart', out]
correr(cmd, env)
print(f'{a.id}: {d0:.2f} s x{factor:.3f} -> {duracion(out):.2f} s, {W}x{H} -> {out}')
