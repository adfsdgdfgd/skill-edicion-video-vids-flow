/**
 * Root.tsx — registra la composición y mapea un ScenePlan → <Sequence>
 * ===========================================================================
 * Este es el ejemplo de cómo un ScenePlan (JSON del mapper) se convierte en
 * video: por cada clip, un <Sequence> posicionado en `fromFrame` con el
 * componente correcto resuelto por el REGISTRY (component-name → React).
 *
 * El tamaño/fps/duración de la composición se derivan del PROPIO plan vía
 * calculateMetadata, así que el mismo Root sirve para 9:16, 1:1 o 16:9 sin
 * tocar código: solo cambia el plan.
 *
 * Render CLI:
 *   npx remotion render Root.tsx MotorPlan out/video.mp4 \
 *     --props=plan.ejemplo.json
 */
import React from 'react';
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  Sequence,
} from 'remotion';
import { REGISTRY } from './components';
import type { ScenePlan } from './types';
import planExample from './plan.ejemplo.json';

interface MotorProps {
  [key: string]: unknown;
  plan: ScenePlan;
}

/** Renderiza un ScenePlan completo. */
export const MotorComposition: React.FC<MotorProps> = ({ plan }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {plan.clips.map((clip, i) => {
        const Comp = REGISTRY[clip.component];
        if (!Comp) {
          // Componente desconocido: no rompas el render, salta el clip.
          if (typeof console !== 'undefined') {
            console.warn(`[MOTOR] Componente desconocido en el plan: ${clip.component}`);
          }
          return null;
        }
        return (
          <Sequence
            key={i}
            from={clip.fromFrame}
            durationInFrames={clip.durationInFrames}
            name={`${i + 1}·${clip.component}`}
          >
            <Comp {...(clip.props as Record<string, unknown>)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/** Duración/tamaño/fps salen del plan. */
const calculateMetadata: CalculateMetadataFunction<MotorProps> = ({ props }) => {
  const plan = props.plan;
  return {
    durationInFrames: Math.max(1, plan.totalDurationInFrames),
    fps: plan.fps,
    width: plan.width,
    height: plan.height,
  };
};

export const RemotionRoot: React.FC = () => {
  const plan = planExample as unknown as ScenePlan;
  return (
    <Composition
      id="MotorPlan"
      component={MotorComposition}
      // Defaults (se sobreescriben con calculateMetadata a partir del plan).
      durationInFrames={plan.totalDurationInFrames || 300}
      fps={plan.fps || 30}
      width={plan.width || 1080}
      height={plan.height || 1920}
      defaultProps={{ plan } as MotorProps}
      calculateMetadata={calculateMetadata}
    />
  );
};
