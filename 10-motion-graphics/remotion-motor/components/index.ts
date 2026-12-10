/**
 * components/index.ts — barrel + REGISTRY (component-name → React component)
 * ===========================================================================
 * El REGISTRY es el puente entre el `ScenePlan` (JSON, strings) y los
 * componentes React. El mapper produce clips con `component: "captionKelly"`,
 * y Root.tsx resuelve el componente correcto vía este mapa. Añadir un
 * componente nuevo = 1 archivo .tsx + 1 línea aquí.
 */
import type React from 'react';
import { CaptionKelly } from './CaptionKelly';
import { TimerBadge } from './TimerBadge';
import { HookCaption } from './HookCaption';
import { ObjectHero } from './ObjectHero';
import { NumberChapter } from './NumberChapter';
import { ChecklistPills } from './ChecklistPills';
import { NumberedStepChips } from './NumberedStepChips';
import { VsCompare } from './VsCompare';
import { NumberRevealGlow } from './NumberRevealGlow';
import { HighlightBox } from './HighlightBox';
import { ArrowCallout } from './ArrowCallout';
import { BigWordBeat } from './BigWordBeat';

export {
  CaptionKelly,
  TimerBadge,
  HookCaption,
  ObjectHero,
  NumberChapter,
  ChecklistPills,
  NumberedStepChips,
  VsCompare,
  NumberRevealGlow,
  HighlightBox,
  ArrowCallout,
  BigWordBeat,
};

export type { CaptionKellyProps } from './CaptionKelly';
export type { TimerBadgeProps } from './TimerBadge';
export type { HookCaptionProps } from './HookCaption';
export type { ObjectHeroProps } from './ObjectHero';
export type { NumberChapterProps } from './NumberChapter';
export type { ChecklistPillsProps, ChecklistItem } from './ChecklistPills';
export type { NumberedStepChipsProps, StepChip } from './NumberedStepChips';
export type { VsCompareProps, VsSide } from './VsCompare';
export type { NumberRevealGlowProps } from './NumberRevealGlow';
export type { HighlightBoxProps } from './HighlightBox';
export type { ArrowCalloutProps } from './ArrowCallout';
export type { BigWordBeatProps } from './BigWordBeat';

/** Nombres válidos de componente en un ScenePlan. */
export type ComponentName =
  | 'captionKelly'
  | 'timerBadge'
  | 'hookCaption'
  | 'objectHero'
  | 'numberChapter'
  | 'checklistPills'
  | 'numberedStepChips'
  | 'vsCompare'
  | 'numberRevealGlow'
  | 'highlightBox'
  | 'arrowCallout'
  | 'bigWordBeat';

/**
 * Mapa name → componente. `React.FC<any>` es deliberado: cada componente tiene
 * su propia interfaz de props y el ScenePlan las trae como JSON; la validación
 * fina se recomienda con zod en el borde (ver README → "Validación").
 */
export const REGISTRY: Record<ComponentName, React.FC<any>> = {
  captionKelly: CaptionKelly,
  timerBadge: TimerBadge,
  hookCaption: HookCaption,
  objectHero: ObjectHero,
  numberChapter: NumberChapter,
  checklistPills: ChecklistPills,
  numberedStepChips: NumberedStepChips,
  vsCompare: VsCompare,
  numberRevealGlow: NumberRevealGlow,
  highlightBox: HighlightBox,
  arrowCallout: ArrowCallout,
  bigWordBeat: BigWordBeat,
};
