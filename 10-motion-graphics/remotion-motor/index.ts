/**
 * index.ts — punto de entrada de Remotion.
 * Registra el Root. Referenciado por remotion.config / package.json (studio).
 */
import { registerRoot } from 'remotion';
import { RemotionRoot } from './Root';

registerRoot(RemotionRoot);
