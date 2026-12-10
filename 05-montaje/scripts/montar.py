# Montaje final por código (ffmpeg), con todo lo aprendido en producción:
# - cada pieza con video >= audio (tpad ANTES de trim) para que la voz no se atrase al unir,
# - piezas intermedias en ProRes + PCM 48 kHz estéreo, unidas con concat sin recodificar,
# - audio final con aresample=async=1000:first_pts=0, música bajo la voz con sidechain, loudnorm,
# - marca de agua como imagen con -loop 1 -framerate 30 -t <duración> (no como imagen de un cuadro),
# - intro de impacto de cortes rápidos, miniatura 0,5 s al final, un solo render a la vez, prioridad baja,
#   temporales en <proyecto>/.tmp-render.
# Uso: python montar.py --proyecto <carpeta> --montaje montaje.json [--prueba]
# Ver 05-montaje/montaje-ejemplo.json para el formato del archivo.
import argparse, hashlib, json, os, shutil
from comun import env_proyecto, esperar_turno, correr, duracion, tiene_audio, vaciar_tmp

ap = argparse.ArgumentParser()
ap.add_argument('--proyecto', required=True); ap.add_argument('--montaje', required=True); ap.add_argument('--prueba', action='store_true')
a = ap.parse_args()
P = os.path.abspath(a.proyecto); env, tmp = env_proyecto(P)
M = json.load(open(a.montaje if os.path.isabs(a.montaje) else os.path.join(P, a.montaje), encoding='utf-8'))
W, H = {'9:16': (1080, 1920), '16:9': (1920, 1080), '1:1': (1080, 1080)}[M.get('formato', '9:16')]
FPS = M.get('fps', 30)
PZ = os.path.join(tmp, 'piezas'); os.makedirs(PZ, exist_ok=True)
ruta = lambda r: None if not r else (r if os.path.isabs(r) else os.path.join(P, r))
SALIDA = ruta(M.get('salida', 'final/video.mp4'))
if a.prueba: SALIDA = SALIDA[:-4] + '-PRUEBA.mp4'
if os.path.exists(SALIDA) and not M.get('sobrescribir'): raise SystemExit(f'ya existe {SALIDA}: no se sobrescribe (cambia "salida" o pon "sobrescribir": true)')
os.makedirs(os.path.dirname(SALIDA), exist_ok=True)
PRORES = ['-c:v', 'prores_ks', '-profile:v', '1', '-pix_fmt', 'yuv422p10le', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2']


def pieza(p, nombre):
    """Una toma -> pieza de 'dur' segundos, WxH@FPS, PCM 48k estéreo. Se rehace solo si cambió la receta."""
    clip = ruta(p['clip']); ent = float(p.get('entrada', 0)); dd = float(p['dur'])
    vf = []
    if M.get('delogo'): vf.append('delogo=' + M['delogo'])
    vf.append(f'scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},setsar=1')
    if p.get('vf'): vf.append(p['vf'])
    if p.get('fundido_negro'): vf.append('fade=t=in:st=0:d=0.4')
    vf.append('tpad=stop_mode=clone:stop_duration=3')  # video siempre >= audio; si no, la voz se atrasa al unir
    voz = ruta(p.get('voz')); dl = int(float(p.get('voz_retraso', 0.4)) * 1000); vol = p.get('vol_clip', 0.35 if voz else 1.0)
    receta = json.dumps([p, M.get('delogo'), W, H, FPS, os.path.getmtime(clip), voz and os.path.getmtime(voz)], sort_keys=True)
    out = os.path.join(PZ, f'{nombre}-{hashlib.md5(receta.encode()).hexdigest()[:10]}.mov')
    if os.path.exists(out): return out
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', str(ent), '-i', clip]
    if tiene_audio(clip): a0 = '[0:a]'
    else: cmd += ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo']; a0 = '[1:a]'
    if voz:
        cmd += ['-i', voz]; iv = 2 if a0 == '[1:a]' else 1
        fa = (f'{a0}aresample=48000,volume={vol},apad[amb];[{iv}:a]aresample=48000,adelay={dl}|{dl},apad[nv];'
              f'[amb][nv]amix=inputs=2:normalize=0,atrim=0:{dd},asetpts=PTS-STARTPTS,aformat=channel_layouts=stereo[a]')
    else:
        fa = f'{a0}aresample=48000,volume={vol},apad,atrim=0:{dd},asetpts=PTS-STARTPTS,aformat=channel_layouts=stereo[a]'
    cmd += ['-filter_complex', f'[0:v]{",".join(vf)},trim=0:{dd},setpts=PTS-STARTPTS[v];{fa}', '-map', '[v]', '-map', '[a]'] + PRORES + [out]
    correr(cmd, env); return out


esperar_turno()
piezas, t_antes_voz = [], 0.0
# 1) intro de impacto: cortes rápidos (1,8-2,2 s) de las tomas más fuertes, sin voz, destello blanco cada 3 cortes
for i, q in enumerate(M.get('intro_impacto', [])):
    piezas.append(pieza(dict(q, voz=None, vol_clip=q.get('vol_clip', 0.45), vf=q.get('vf', 'fade=t=in:st=0:d=0.12:color=white' if i % 3 == 0 else None)), f'INTRO{i:02d}'))
    t_antes_voz += float(q['dur'])
# 2) cuerpo
usa = M['piezas'][:6] if a.prueba else M['piezas']
for i, p in enumerate(usa):
    piezas.append(pieza(p, f'P{i:03d}'))
# 3) miniatura 0,5 s al final (cuadro fijo, sin marca de agua encima)
mini = ruta(M.get('miniatura')); extra = 0.0
if mini and os.path.exists(mini) and not a.prueba:
    mp = os.path.join(PZ, f'MINI-{int(os.path.getmtime(mini))}.mov')
    if not os.path.exists(mp):
        correr(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-t', '0.5', '-i', mini, '-f', 'lavfi', '-t', '0.5', '-i', 'anullsrc=r=48000:cl=stereo',
                '-vf', f'scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2,fps={FPS},setsar=1', '-map', '0:v', '-map', '1:a', '-shortest'] + PRORES + [mp], env)
    piezas.append(mp); extra = 0.5
elif not a.prueba:
    print('AVISO: no hay miniatura; el video sale sin los 0,5 s finales (regla: siempre lleva miniatura)')

lst = os.path.join(tmp, 'union.txt')
open(lst, 'w', encoding='utf-8').write(''.join("file '" + x.replace('\\', '/') + "'\n" for x in piezas))
union = os.path.join(tmp, 'union.mov')
correr(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', union], env)
D = duracion(union)
esperado = t_antes_voz + sum(float(p['dur']) for p in usa) + extra
if abs(D - esperado) > 1.0: raise SystemExit(f'duración rara: {D:.2f} s vs {esperado:.2f} s esperados')

# 4) pasada final: voz continua (opcional), música con sidechain, loudnorm, marca de agua, subtítulos
ins = ['-i', union]; n = 1; fc = ['[0:a]aresample=48000:async=1000:first_pts=0[a0]']; voz_lbl = '[a0]'
vc = ruta(M.get('voz_completa'))
if vc:  # una sola pista de voz para todo el video (empieza después de la intro de impacto)
    ins += ['-i', vc]; d = int((t_antes_voz + float(M.get('voz_completa_retraso', 0))) * 1000)
    fc.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={d}|{d},apad[vz];[a0][vz]amix=inputs=2:normalize=0,atrim=0:{D}[a1]'); voz_lbl = '[a1]'; n += 1
mus = M.get('musica')
if mus:
    ins += ['-stream_loop', '-1', '-i', ruta(mus['archivo'])]
    fc.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{D},afade=t=in:d=1.5,afade=t=out:st={max(0, D - 2.5):.2f}:d=2,volume={mus.get("volumen", 0.22)}[m]')
    fc.append(f'{voz_lbl}asplit=2[vo][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[md];[vo][md]amix=inputs=2:normalize=0[mx]')
    voz_lbl = '[mx]'; n += 1
fc.append(f'{voz_lbl}loudnorm=I=-14:TP=-1.5:LRA=11,aresample=192000,alimiter=limit=0.79:level=false,aresample=48000[a]')
v = '[0:v]'
ma = M.get('marca_agua')
if ma:  # imagen en bucle a 30 fps durante TODO el video (una imagen de un solo cuadro desaparece o congela el overlay)
    ins += ['-loop', '1', '-framerate', str(FPS), '-t', f'{D:.2f}', '-i', ruta(ma['imagen'])]
    fc.append(f'[{n}:v]scale={ma.get("ancho", 180)}:-1,format=rgba,colorchannelmixer=aa={ma.get("opacidad", 1.0)}[lg]')
    hasta = D - extra
    desde = 0 if ma.get('todo_el_video', True) else max(0, D - extra - float(ma.get('solo_ultimos_s', 5)))
    fc.append(f"{v}[lg]overlay={ma.get('x', 'W-w-40')}:{ma.get('y', '60')}:enable='between(t,{desde:.2f},{hasta:.2f})'[vm]"); v = '[vm]'; n += 1
cwd = None
if M.get('subtitulos'):
    shutil.copy(ruta(M['subtitulos']), os.path.join(tmp, 'subs.srt')); cwd = tmp  # ruta relativa: evita el escape de rutas de Windows
    estilo = M.get('estilo_subtitulos', 'FontName=Arial,FontSize=16,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=2,Alignment=2,MarginV=90')
    fc.append(f"{v}subtitles=subs.srt:force_style='{estilo}'[vs]"); v = '[vs]'
if v == '[0:v]': fc.append('[0:v]null[vs]'); v = '[vs]'
correr(['ffmpeg', '-v', 'error', '-y'] + ins +
       ['-filter_complex', ';'.join(fc), '-map', v, '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
        '-r', str(FPS), '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-t', f'{D:.2f}', SALIDA], env, cwd)
print('FIN', SALIDA, round(duracion(SALIDA), 2), 's')
print('Siguiente: python ajustar_audio.py y python verificar_sincronia.py (ver procedimiento-montaje.md)')
if not M.get('conservar_piezas'): vaciar_tmp(tmp)
