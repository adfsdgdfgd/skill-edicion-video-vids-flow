# Verifica la sincronía de la voz en el video final.
# 1) start_time de audio y video = 0 (si no, la voz va corrida desde el inicio).
# 2) Correlación de envolventes de audio: compara la pista de voz original (wav/mp3) con el audio del máster
#    y calcula el desfase en ms. Aceptable: |desfase| <= 40 ms. Se puede revisar por tramos (--tramos) para detectar
#    deriva (la voz que se va atrasando a lo largo del video).
# Uso: python verificar_sincronia.py --video final/video.mp4 --voz voces/voz-completa.wav [--inicio-voz 0.0] [--tramos 4]
#   --inicio-voz: segundo del máster donde empieza la voz (ej. si hay intro de impacto de 8 s, pon 8).
# Requiere: ffmpeg, ffprobe, numpy.
import argparse, json, subprocess, sys
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('--video', required=True); ap.add_argument('--voz', required=True)
ap.add_argument('--inicio-voz', type=float, default=0.0); ap.add_argument('--tramos', type=int, default=4)
ap.add_argument('--max-desfase', type=float, default=1.0, help='búsqueda máxima en segundos')
a = ap.parse_args()
SR = 1000  # envolvente a 1 kHz -> resolución de 1 ms


def start_times(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,start_time', '-of', 'json', f], capture_output=True, text=True)
    return {s['codec_type']: float(s.get('start_time', 0) or 0) for s in json.loads(r.stdout)['streams']}


def envolvente(f, ini=0.0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(ini), '-i', f] + (['-t', str(dur)] if dur else []) + ['-map', '0:a:0', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, dtype=np.float32)
    x = np.abs(x)[: len(x) // 16 * 16].reshape(-1, 16).mean(axis=1)  # 16 kHz -> 1 kHz
    x = x - x.mean()
    return x / (x.std() + 1e-9)


def desfase(ref, otra, max_s):
    n = min(len(ref), len(otra)); ref, otra = ref[:n], otra[:n]
    m = min(int(max_s * SR), n - 1)
    L = 1 << int(np.ceil(np.log2(2 * n)))  # correlación cruzada por FFT (rápida en videos largos)
    corr = np.fft.irfft(np.fft.rfft(otra, L) * np.conj(np.fft.rfft(ref, L)), L)
    ventana = np.concatenate([corr[-m:], corr[:m + 1]])  # lags -m..+m
    lag = int(np.argmax(ventana)) - m
    return lag, float(ventana.max() / n)


st = start_times(a.video)
ok = True
print('start_time:', st)
# Regla: audio en 0 exacto; video en 0 o, como máximo, el corrimiento de un cuadro que deja el codificador
# (lista de edición de x264 con B-frames, típico 0,021-0,033 s). Más que eso = la voz arranca corrida.
if abs(st.get('audio', 0)) > 0.001:
    print(f"  FALLA: start_time de audio = {st['audio']} (debe ser 0). Rehacer con aresample=async=1000:first_pts=0 y sin -avoid_negative_ts en la pasada final."); ok = False
if abs(st.get('video', 0) - st.get('audio', 0)) > 0.034:
    print(f"  FALLA: video y audio arrancan separados {abs(st['video'] - st.get('audio', 0)):.3f} s (máx. 0,034)."); ok = False
elif abs(st.get('video', 0)) > 0.001:
    print(f"  nota: start_time de video = {st['video']:.4f} s (menos de 1 cuadro, normal del codificador): OK")
dur_voz = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.voz], capture_output=True, text=True).stdout)
largo = dur_voz / a.tramos
for i in range(a.tramos):
    t0 = i * largo
    ref = envolvente(a.voz, t0, largo)
    mas = envolvente(a.video, a.inicio_voz + t0, largo)
    lag, c = desfase(ref, mas, a.max_desfase)
    estado = 'OK' if abs(lag) <= 40 else 'DESFASADO'
    if abs(lag) > 40: ok = False
    print(f'tramo {i + 1}/{a.tramos} ({t0:.0f}-{t0 + largo:.0f} s de voz): desfase {lag:+d} ms (positivo = el video va atrasado), correlación {c:.2f} -> {estado}')
    if c < 0.2: print('  ojo: correlación baja (mucha música o voz distinta); confirmar escuchando')
print('SINCRONÍA OK' if ok else 'REVISAR SINCRONÍA')
sys.exit(0 if ok else 1)
