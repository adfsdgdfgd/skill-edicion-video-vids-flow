# LEEME PRIMERO · Skill «Edición de videos con Google Vids y Google Flow»

## Qué es
Un manual operativo para ChatGPT en modo agente (uso del computador). Con él, ChatGPT produce y edita videos para cualquier cliente y cualquier nicho, siempre con los mismos pasos:

1. Lee la carpeta del cliente y hace una entrevista corta (ficha del proyecto).
2. Planifica guion → tomas → imágenes iniciales → prompts de movimiento → bloques.
3. Genera los clips en **Google Vids** (motor A) o en **Google Flow** (motor B).
4. Descarga los clips a 1080p y prepara la tabla de montaje; la editora monta el video final en **CapCut** (motion graphics estilo Vox/dopamínico, subtítulos, sonido). Alternativa: montaje por código con ffmpeg.
5. Hace miniaturas (3-4 variaciones), revisa calidad y entrega.

Está destilado de producciones reales (serie bíblica de 132 tomas y una tanda de 72 reels de fe, diciembre de 2026). Lo que no se ha comprobado en la práctica está marcado **«por verificar»**.

## Cómo instalarla en ChatGPT
1. Opción A (Proyecto de ChatGPT): crea un Proyecto, sube **todos** los archivos de esta carpeta como archivos del proyecto (o el `.zip` si tu plan lo admite), y pega el contenido de `PROMPT-DE-ARRANQUE-CHATGPT.md` en las instrucciones del proyecto.
2. Opción B (GPT personalizado): en «Conocimiento» sube los archivos; en «Instrucciones» pega `PROMPT-DE-ARRANQUE-CHATGPT.md`. Activa «Intérprete de código» y, si está disponible, el modo agente.
3. En el computador de la editora deben existir: Google Chrome con la cuenta de Google que tenga Vids o Flow, y **CapCut** (escritorio). Opcionales: `ffmpeg`/`ffprobe` y Python 3.10+ con `numpy` y `Pillow` (ruta por código y mediciones), Node.js 18+ (Remotion) y Python con `venv` (rea-video).
4. Para empezar, escribe en el chat: **«lee este proyecto»** y la ruta de la carpeta del cliente.

## Orden de lectura para ChatGPT
`SKILL.md` (flujo maestro) → `00-arranque` → `01-planificacion` → `02-motor-vids` o `03-motor-flow` → `04-control-del-computador` (léelo antes de cualquier clic) → `09-capcut` (+ `10-motion-graphics`, `11-sonido`) → `06-miniaturas` → `07-calidad-y-entrega` → `08-errores-y-soluciones.md` cuando algo falle → `ejemplos/`. Cuando haya un video de referencia: `12-desglose-videos-rea`. Para el estilo según el nicho: `13-estilos-por-nicho`.

## Mapa de carpetas
```
LEEME-PRIMERO.md                 este archivo
PROMPT-DE-ARRANQUE-CHATGPT.md    texto exacto para activar la skill
SKILL.md                         índice y flujo maestro paso a paso
00-arranque/                     entrevista, ficha del proyecto, revisión de marca
01-planificacion/                guion→tomas, prompts, plan de bloques, hojas de personaje
02-motor-vids/                   Google Vids paso a paso y cuota
03-motor-flow/                   Google Flow paso a paso (0 créditos)
04-control-del-computador/       reglas de navegador y técnica de clic
05-montaje/                      alternativa por código: procedimiento + scripts/ (ffmpeg y Python)
06-miniaturas/                   reglas y prompts de miniatura
07-calidad-y-entrega/            checklist, registro de avances, mensaje al cliente
08-errores-y-soluciones.md       fallas reales y cómo se resolvieron
09-capcut/                       montaje final en CapCut paso a paso (ruta por defecto)
10-motion-graphics/              estilo Vox, editor dopamínico, catálogo de 19 diseños, Remotion opcional
11-sonido/                       efectos, música, mezcla y licencias
12-desglose-videos-rea/          desglose de referencias con rea-video (enlace, no copia)
13-estilos-por-nicho/            fe, educativo, persona hablando, anuncios
REPOS-EXTERNOS.md                herramientas externas: enlace + licencia + uso
ejemplos/                        caso completo: reels de fe
```

## Límites que no cambian
ChatGPT nunca escribe contraseñas, nunca paga ni compra créditos, nunca publica ni envía mensajes sin un «sí» explícito del dueño de la cuenta, y nunca toca pestañas que no abrió.
