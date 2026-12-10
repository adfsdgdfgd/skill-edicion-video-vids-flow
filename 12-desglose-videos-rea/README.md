# 12 · Desglose de videos de referencia con rea-video

Todo video de referencia que haya que **clonar, analizar o reconstruir** se desglosa con **rea-video**, un proyecto de código abierto (Apache-2.0): https://github.com/JuneYaooo/rea-video

No se copia su código a esta skill: se instala desde su repositorio. Ver también `../REPOS-EXTERNOS.md`.

## Qué hace
Analiza un video toma por toma y dice si cada toma fue **grabada**, **generada con IA** o **hecha con código**, y cómo rehacerla (plan de rodaje, prompts o enfoque de código). Escribe un `VIDEO.md` con el desglose. No renderiza video.

## Requisitos
ffmpeg y Python 3.10 o superior en el computador. Funciona mejor si lo ejecuta un agente que puede correr comandos (si ChatGPT no puede ejecutar comandos en el computador de la editora, la editora corre los comandos y pega la salida en el chat).

## Instalación (entorno aislado dentro del proyecto)
1. Lee primero, en el repositorio, **`AGENTS.md`** y **`skills/rea-video/SKILL.md`**: mandan sobre esta guía si algo cambió.
2. Dentro de la carpeta del proyecto (no en el sistema):
   ```
   git clone https://github.com/JuneYaooo/rea-video .herramientas/rea-video
   python -m venv .venv-rea
   # Windows:  .venv-rea\Scripts\activate      macOS/Linux:  source .venv-rea/bin/activate
   pip install -e .herramientas/rea-video
   rea-video prefs lang en
   ```
   **Por verificar**: el comando exacto de instalación puede variar; sigue el que diga su `AGENTS.md`.
3. Añade `.venv-rea/` y `.herramientas/` al `.gitignore` del proyecto.

## Flujo (siempre el video completo, de principio a fin)
```
survey  →  decompose --lang en  →  review / apply-review (mirando las imágenes)  →  summary
```
1. **survey**: primera pasada; detecta tomas y tiempos.
2. **decompose --lang en**: desglose detallado de cada toma.
3. **review** y **apply-review**: revisar los cuadros extraídos **mirando las imágenes** y corregir lo que el análisis automático clasificó mal; aplicar las correcciones.
4. **summary**: resumen final y `VIDEO.md`.
Los argumentos exactos (ruta del video, carpeta de salida) son **por verificar** en `rea-video --help` y en su documentación.

**Pasos de pago** del proyecto (generación o «remake» automático con servicios externos): nunca sin aprobación explícita; primero en modo de prueba si lo ofrecen.

## Qué entregar (en español)
Un informe `informe-desglose.md` junto al `VIDEO.md`, con plantilla en `plantilla-informe-desglose.md`:
1. Estructura narrativa y gancho.
2. Desglose de cada toma con tiempos.
3. Textos, composición, colores y tipografía.
4. Movimientos, transiciones y capas.
5. Voz, música y efectos.
6. Recursos y plan para reconstruirlo con motion graphics (en CapCut y, si aplica, Remotion).

Separa siempre lo **observado** (se ve o se oye) de lo **inferido** (deducido).

## Derechos
Se clona la **idea, la estructura y el ritmo**, nunca el contenido. Prohibido reutilizar metraje, música, voz, personajes, logotipos o marca de la referencia, ni siquiera como relleno provisional. La referencia descargada queda solo para análisis interno, fuera de git, y se pide permiso antes de descargarla si el usuario no lo pidió.
