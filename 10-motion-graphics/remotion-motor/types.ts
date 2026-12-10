/**
 * types.ts — contratos compartidos del MOTOR-REMOTION
 * ===========================================================================
 * El flujo es:  transcript.json  ──planFromTranscript()──▶  ScenePlan (JSON)
 *               ──Root.tsx/<Sequence>──▶  MP4
 *
 * Un ScenePlan es 100% serializable (JSON): puede guardarse, versionarse,
 * revisarse a mano y renderizarse con `remotion render --props=plan.json`.
 */
import type { ComponentName } from './components';

/** Una palabra del transcript con timecodes en SEGUNDOS (ElevenLabs / whisper). */
export interface TranscriptWord {
  word: string;
  /** Inicio en segundos. */
  start: number;
  /** Fin en segundos. */
  end: number;
}

/** Un clip = una escena en la línea de tiempo. */
export interface SceneClip {
  /** Nombre del componente en el REGISTRY (component-name → React component). */
  component: ComponentName;
  /** Props que se pasan tal cual al componente React. */
  props: Record<string, unknown>;
  /** Frame de inicio (absoluto) dentro de la composición. */
  fromFrame: number;
  /** Duración del clip en frames. */
  durationInFrames: number;
  /** Acento único de la escena (regla "un solo acento por escena"). */
  accent: string;
  /** VALOR (componente que explica) o RESPIRO (solo caption). Documental. */
  role?: 'value' | 'breath';
  /** Texto original de la línea que originó la escena (trazabilidad/debug). */
  sourceText?: string;
}

/** Nota de mezcla de música (la música va a −20 dB bajo la voz). */
export interface MusicNote {
  /** Ganancia en dB relativa a la voz (regla del sistema: −20). */
  gainDb: number;
  /** Nota legible para el editor/render. */
  note: string;
  /** Ruta opcional del track (si ya se conoce). */
  src?: string;
}

/** El plan completo que consume Root.tsx. */
export interface ScenePlan {
  fps: number;
  width: number;
  height: number;
  /** Duración total en frames (último clip.fromFrame + durationInFrames). */
  totalDurationInFrames: number;
  /** Mezcla de música (−20 dB). */
  music: MusicNote;
  /** Escenas en orden temporal. */
  clips: SceneClip[];
}
