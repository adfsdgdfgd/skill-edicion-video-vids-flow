/**
 * assets.ts — resolución de rutas de assets para Remotion.
 * ---------------------------------------------------------------------------
 * Copiado del patrón probado de OpenMontage/remotion-composer (Explainer.tsx):
 * acepta URLs, data-URIs, rutas absolutas (Windows/Unix) y rutas relativas a
 * public/. `staticFile()` SOLO admite rutas relativas dentro de public/, así
 * que las rutas absolutas se convierten a file:// manualmente.
 */
import { staticFile } from 'remotion';

export function resolveAsset(src: string): string {
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:')
  ) {
    return src;
  }
  const clean = src.replace(/^file:\/\/\/?/, '');
  if (clean.startsWith('/') || /^[A-Za-z]:[\\/]/.test(clean)) {
    const posix = clean.replace(/\\/g, '/');
    // POSIX absolutos ya llevan "/" inicial → file:// + posix = 3 slashes.
    // Windows (C:/…) necesita el slash extra explícito.
    if (posix.startsWith('/')) return `file://${posix}`;
    return `file:///${posix}`;
  }
  return staticFile(clean);
}
