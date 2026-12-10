/**
 * NumberChapter — chapter marker (número gigante + label)
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 03 ("Manual vs IA"), frames sc_034/t_014,
 *   doc 03 §2.1 y plantilla 6.1, pack-disenos.html `.s-nc`.
 * CUÁNDO USARLO: abrir un capítulo o paso numerado del guion. El mapper lo
 *   asigna a líneas que contienen un número (dígito o uno..diez) sin ser cifra
 *   de prueba social ni lista.
 *
 * RECETA LITERAL (doc 03 §2.1, §6.1):
 *   Fondo gradiente #EAF3FF→#B9D6FF + puntos halftone #D9DEE6 desde las esquinas
 *   + luz radial central. Número negro #0B0B0C peso 900 (~360px @1080w). Label
 *   azul-tinta #14243F peso 800 (~64px) en minúsculas. Anillo "Time left" ámbar
 *   #F5A623 abajo-izquierda. Entrada: POP con overshoot 0.8→1.06→1.0 (~14f);
 *   label fade+rise; halftone fade-in.
 */
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, scaleFor } from '../theme';

export interface NumberChapterProps {
  /** El número gigante (p.ej. 2). */
  number: number | string;
  /** Label bajo el número (minúsculas). */
  label?: string;
  numberColor?: string;
  labelColor?: string;
  bgFrom?: string;
  bgTo?: string;
  halftoneColor?: string;
  /** Mostrar el anillo "Time left". */
  showTimeLeft?: boolean;
  /** Progreso del anillo 0-1. */
  timeLeftProgress?: number;
  accent?: string;
  numberFontSize?: number;
  labelFontSize?: number;
}

export const NumberChapter: React.FC<NumberChapterProps> = ({
  number,
  label,
  numberColor = COLORS.ink,
  labelColor = COLORS.inkNavy,
  bgFrom = COLORS.bgBlueTop,
  bgTo = COLORS.bgBlueBot,
  halftoneColor = COLORS.halftone,
  showTimeLeft = true,
  timeLeftProgress = 0.5,
  accent = COLORS.amber,
  numberFontSize = 360,
  labelFontSize = 64,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = scaleFor(width);

  // POP con overshoot (doc 03 §2.1): scale 0.8 → 1.06 → 1.0 en ~14 frames.
  const scale = interpolate(frame, [0, 8, 14], [0.8, 1.06, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const numOpacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  // Label fade + rise (empieza en frame 8).
  const labelP = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const halftoneOpacity = interpolate(frame, [0, 18], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ringPct = Math.round(Math.max(0, Math.min(1, timeLeftProgress)) * 100);

  return (
    <AbsoluteFill style={{ background: `linear-gradient(${bgFrom}, ${bgTo})`, overflow: 'hidden' }}>
      {/* Halftone dots desde las esquinas */}
      <AbsoluteFill
        style={{
          opacity: halftoneOpacity,
          backgroundImage: `radial-gradient(circle, ${halftoneColor} 22%, transparent 24%)`,
          backgroundSize: `${9 * (width / 100)}px ${9 * (width / 100)}px`,
          WebkitMaskImage:
            'radial-gradient(120% 120% at 50% 50%, transparent 40%, #000 78%)',
          maskImage: 'radial-gradient(120% 120% at 50% 50%, transparent 40%, #000 78%)',
        }}
      />
      {/* Número gigante */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            transform: `scale(${scale})`,
            opacity: numOpacity,
            fontFamily: FONTS.black,
            fontWeight: 900,
            color: numberColor,
            fontSize: numberFontSize * k,
            lineHeight: 0.9,
          }}
        >
          {number}
        </div>
      </AbsoluteFill>
      {/* Label */}
      {label && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '16%',
            textAlign: 'center',
            color: labelColor,
            fontFamily: FONTS.poppins,
            fontWeight: 800,
            fontSize: labelFontSize * k,
            textTransform: 'lowercase',
            opacity: labelP,
            transform: `translateY(${interpolate(labelP, [0, 1], [14 * k, 0])}px)`,
          }}
        >
          {label}
        </div>
      )}
      {/* Anillo "Time left" */}
      {showTimeLeft && (
        <>
          <div
            style={{
              position: 'absolute',
              left: `${5 * (width / 100)}px`,
              bottom: `${5 * (width / 100)}px`,
              width: 12 * (width / 100),
              height: 12 * (width / 100),
              borderRadius: '50%',
              background: `conic-gradient(${accent} ${ringPct}%, #cdd7e6 0)`,
              WebkitMaskImage: 'radial-gradient(circle, transparent 54%, #000 56%)',
              maskImage: 'radial-gradient(circle, transparent 54%, #000 56%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: `${4.4 * (width / 100)}px`,
              bottom: `${18 * (width / 100) * 0.16 + 12 * (width / 100)}px`,
              fontSize: 26 * k,
              color: COLORS.inkSoft,
              fontStyle: 'italic',
            }}
          >
            Time left
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
