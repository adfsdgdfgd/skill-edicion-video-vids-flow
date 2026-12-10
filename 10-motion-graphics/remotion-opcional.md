# Remotion (opcional, solo si el computador lo permite)

Remotion crea videos con código (React). Aquí sirve para fabricar **clips de motion graphics** que luego se importan a CapCut. No es obligatorio: todo tiene receta en CapCut.

## Licencia (léelo antes)
Remotion es gratis para personas y empresas pequeñas; las empresas más grandes necesitan licencia de empresa. Revisa las condiciones vigentes en su repositorio antes de usarlo en trabajos de clientes (enlace en `../REPOS-EXTERNOS.md`).

## ¿Lo aguanta el computador? (por verificar en el equipo de la editora)
- Node.js 18 o superior (`node -v`).
- 8 GB de RAM o más, 2 GB libres en disco.
- Un render de Remotion usa casi todo el procesador: **un solo render a la vez**, con prioridad baja, y sin otro render (CapCut exportando) al mismo tiempo.
Si algo de esto falla, usa la vía CapCut.

## Instalar el motor incluido
```
cd remotion-motor
npm install
npm run typecheck        # debe terminar sin errores
npm run studio           # vista previa en el navegador (no se edita a mano ahí)
```
`node_modules/` no se sube a git (está en `.gitignore`).

## Usarlo
1. ChatGPT escribe `plan.json` con el formato de `remotion-motor/plan.ejemplo.json` (lista de escenas con tiempo de inicio, duración, componente y sus props). Puede partir de una transcripción con tiempos por palabra (`transcript.ejemplo.json`) y del mapper (`mapper.ts`).
2. Colores de la marca en `theme.ts`.
3. Render de prueba corto antes del completo:
   ```
   npx remotion render index.ts MotorPlan .tmp-render/prueba.mp4 --props=plan.json --frames=0-150
   ```
4. Render completo a `out/` y verificación de duración. Para importar en CapCut encima de las tomas, exporta con fondo transparente (**por verificar** formato y códec con la versión de Remotion instalada; ProRes 4444 o WebM con alfa son las opciones habituales) o con el fondo propio del estilo.
5. Windows: corre el render con prioridad baja, por ejemplo desde PowerShell
   `Start-Process npx -ArgumentList 'remotion render ...' -Priority BelowNormal` (**por verificar** la sintaxis en su equipo; alternativa: bajar la prioridad en el Administrador de tareas).
6. Temporales dentro de la carpeta del proyecto (`.tmp-render/`), que se vacía al terminar.

## Estado del motor
- Pasa la revisión de tipos con Remotion 4 y React 18.
- El render real a MP4 y la fidelidad visual fina **no se han validado** en el computador de la editora: **por verificar** con una prueba corta.
- Fuentes: si no se instalan con `@remotion/google-fonts`, se usan alternativas del sistema y el render no se rompe.
