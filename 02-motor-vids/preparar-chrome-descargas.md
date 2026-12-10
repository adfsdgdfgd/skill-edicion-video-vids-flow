# 02 · Preparar Chrome para las descargas de Vids

Sin esto, Chrome bloquea en silencio las descargas seguidas de docs.google.com (pasó: los clips se frenaron sin ningún error visible).

Es un ajuste de configuración del navegador: **pide permiso al usuario en el chat antes de hacerlo**, o pídele que lo haga él.

## Pasos
1. Abre `chrome://settings/content/automaticDownloads` en el perfil de Chrome que usa Vids.
2. En «Puede descargar múltiples archivos de forma automática» → «Agregar» → escribe `docs.google.com` (y `drive.usercontent.google.com` si las descargas salen de ahí; **por verificar** si hace falta).
3. Atajo si ya está bloqueado: en la barra de direcciones aparece el icono de descarga bloqueada → «Permitir siempre».
4. Relanza la descarga que quedó frenada.

## Verificar
El dominio aparece en la lista y la siguiente descarga llega a la carpeta de Descargas.

## Volver atrás
Misma página → tres puntos junto al dominio → «Quitar».
