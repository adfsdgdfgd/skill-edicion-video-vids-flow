/**
 * TimerBadge — pill lower-third con contador descendente
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 03 ("Manual vs IA"), frames t_007/t_008 y
 *   pack-disenos.html `.s-timer`. Plantilla 6.6 del doc 03.
 * CUÁNDO USARLO: overlay sobre el talking-head para marcar urgencia/tiempo o
 *   como contador de reto ("cuánto tarda el montaje manual"). El mapper lo
 *   asigna a líneas que nombran tiempo (minutos/horas/segundos/reloj).
 *
 * RECETA LITERAL: pill negro #161616 rounded-full centrado abajo, halo ámbar
 *   #F5A623 (box-shadow glow), reloj con borde amarillo, dígitos mono #FFC400
 *   tabular. Entrada spring-pop (doc 03 §6.6). Cuenta de `fromLabel`→`toLabel`.
 */
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SPRINGS, scaleFor } from '../theme';

export interface TimerBadgeProps {
  /** Segundos iniciales del contador (o usa fromLabel). Default 27:59. */
  fromSeconds?: number;
  /** Segundos finales del contador. Default 24:59. */
  toSeconds?: number;
  /** Etiqueta opcional arriba ("montaje manual…"). */
  label?: string;
  /** Relleno del pill. */
  pillColor?: string;
  /** Color del halo (glow). */
  haloColor?: string;
  /** Color de los dígitos y del reloj. */
  digitColor?: string;
  /** 0-1 posición vertical del pill (default 0.9 = lower-third). */
  positionY?: number;
  fontFamily?: string;
}

function mmss(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export const TimerBadge: React.FC<TimerBadgeProps> = ({
  fromSeconds = 27 * 60 + 59,
  toSeconds = 24 * 60 + 59,
  label,
  pillColor = COLORS.pillDark,
  haloColor = COLORS.amber,
  digitColor = COLORS.gold,
  positionY = 0.9,
  fontFamily = FONTS.mono,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width } = useVideoConfig();
  const k = scaleFor(width);

  // Entrada spring-pop.
  const pop = spring({ frame, fps, config: SPRINGS.pop });
  const scale = interpolate(pop, [0, 1], [0.6, 1]);
  const opacity = interpolate(pop, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });

  // Contador descendente a lo largo del clip.
  const t = interpolate(frame, [0, durationInFrames], [fromSeconds, toSeconds], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {label && (
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: 0,
            right: 0,
            textAlign: 'center',
            color: '#E7D9B8',
            fontFamily: FONTS.black,
            fontSize: 46 * k,
            opacity: 0.85 * opacity,
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          position: 'absolute',
          top: `${positionY * 100}%`,
          left: '50%',
          transform: `translate(-50%, -50%) scale(${scale})`,
          opacity,
          display: 'flex',
          alignItems: 'center',
          gap: 20 * k,
          background: pillColor,
          borderRadius: 999,
          padding: `${18 * k}px ${40 * k}px`,
          boxShadow: `0 0 ${50 * k}px ${haloColor}80`,
        }}
      >
        <div
          style={{
            width: 40 * k,
            height: 40 * k,
            borderRadius: '50%',
            border: `${6 * k}px solid ${digitColor}`,
          }}
        />
        <div
          style={{
            fontFamily,
            fontWeight: 700,
            color: digitColor,
            fontSize: 50 * k,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {mmss(t)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
