# Utilidades compartidas: turno de render (uno a la vez), prioridad baja y temporales dentro del proyecto.
import os, subprocess, sys, time, shutil

ES_WIN = os.name == 'nt'
BELOW_NORMAL = 0x00004000 if ES_WIN else 0


def env_proyecto(proyecto):
    """TEMP/TMP dentro de <proyecto>/.tmp-render (regla: nada fuera de la carpeta del proyecto)."""
    tmp = os.path.join(os.path.abspath(proyecto), '.tmp-render')
    os.makedirs(tmp, exist_ok=True)
    return dict(os.environ, TEMP=tmp, TMP=tmp, TMPDIR=tmp), tmp


def hay_render():
    """True si ya corre ffmpeg o remotion en el PC."""
    try:
        if ES_WIN:
            out = subprocess.run(['tasklist'], capture_output=True).stdout.decode('utf-8', 'ignore').lower()
            return 'ffmpeg.exe' in out or 'remotion' in out
        return subprocess.run(['pgrep', '-f', 'ffmpeg|remotion'], capture_output=True).returncode == 0
    except Exception:
        return False


def esperar_turno(seg=20):
    avisado = False
    while hay_render():
        if not avisado:
            print('Hay otro render corriendo: espero mi turno…', flush=True); avisado = True
        time.sleep(seg)


def correr(cmd, env=None, cwd=None):
    """Ejecuta con prioridad baja. En Mac/Linux antepone nice."""
    if not ES_WIN and shutil.which('nice'):
        cmd = ['nice', '-n', '10'] + cmd
    p = subprocess.Popen(cmd, env=env, cwd=cwd, creationflags=BELOW_NORMAL)
    if p.wait():
        sys.exit('falló: ' + ' '.join(str(c) for c in cmd[:14]))


def duracion(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)


def tiene_audio(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f], capture_output=True, text=True)
    return bool(r.stdout.strip())


def vaciar_tmp(tmp):
    for n in os.listdir(tmp):
        p = os.path.join(tmp, n)
        try:
            shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
        except OSError:
            pass
