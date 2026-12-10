/**
 * VsCompare — split-screen "Humano vs IA" con marcos neón retro
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 03 ("Manual vs IA"), frames sc_015/016,
 *   doc 03 §2.5 y plantilla 6.5, pack-disenos.html `.s-vs`.
 * CUÁNDO USARLO: contraste antes/después o "lo viejo vs lo nuevo". El mapper
 *   lo asigna a líneas con "vs"/"versus" (dos lados explícitos).
 *
 * RECETA LITERAL (doc 03 §2.5, §6.5):
 *   Split vertical 50/50. Izq claro (humano, cian #31E0F0) vs der oscuro (IA,
 *   rojo #FF2D2D). "VS" central azul #3A6BFF con glow. Scanlines retro. Los
 *   lados barren desde fuera hacia el centro; el "VS" hace glitch-pop.
 *   Fuente pixel (Press Start 2P) con fallback mono.
 */
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, scaleFor } from '../theme';

export interface VsSide {
  title: string;
  caption?: string;
}

export interface VsCompareProps {
  left: VsSide;
  right: VsSide;
  leftColor?: string;
  rightColor?: string;
  vsColor?: string;
  leftBg?: string;
  rightBg?: string;
  vsText?: string;
  fontFamily?: string;
}

export const VsCompare: React.FC<VsCompareProps> = ({
  left,
  right,
  leftColor = COLORS.neonCyan,
  rightColor = COLORS.neonRed,
  vsColor = COLORS.neonBlue,
  leftBg = COLORS.splitLight,
  rightBg = COLORS.splitDark,
  vsText = 'VS',
  fontFamily = FONTS.pixel,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const k = scaleFor(width);

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 90, mass: 1 } });
  const leftX = interpolate(enter, [0, 1], [-30, 0]);
  const rightX = interpolate(enter, [0, 1], [30, 0]);
  const sideOpacity = interpolate(enter, [0, 0.7], [0, 1], { extrapolateRight: 'clamp' });

  // "VS" glitch-pop tras el barrido.
  const vsP = spring({ frame: frame - 14, fps, config: { damping: 9, stiffness: 200 } });
  const vsScale = interpolate(vsP, [0, 0.6, 1], [0.6, 1.12, 1]);
  const vsOpacity = interpolate(vsP, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });

  const Half: React.FC<{ side: VsSide; color: string; bg: string; align: 'L' | 'R'; tx: number }> = ({
    side,
    color,
    bg,
    align,
    tx,
  }) => {
    const light = align === 'L';
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          [align === 'L' ? 'left' : 'right']: 0,
          width: '50%',
          background: light ? `linear-gradient(160deg, ${bg}, #f4f9ff)` : bg,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3.5 * (width / 100),
          opacity: sideOpacity,
          transform: `translateX(${tx}%)`,
        }}
      >
        <div
          style={{
            fontFamily,
            fontWeight: 700,
            fontSize: 60 * k,
            letterSpacing: '.06em',
            color,
            textShadow: `0 0 ${2 * (width / 100)}px ${color}`,
          }}
        >
          {side.title}
        </div>
        <div
          style={{
            width: 16 * (width / 100),
            height: 16 * (width / 100),
            borderRadius: 1.4 * (width / 100),
            background: light ? '#bfe9ff' : '#3a0f10',
            boxShadow: `0 0 0 ${0.7 * (width / 100)}px ${color}, 0 0 ${3 * (width / 100)}px ${color}`,
          }}
        />
        {side.caption && (
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24 * k,
              color: light ? '#2b7c93' : color,
              textAlign: 'center',
              padding: `0 ${width * 0.04}px`,
            }}
          >
            {side.caption}
          </div>
        )}
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ background: COLORS.splitDark, overflow: 'hidden' }}>
      <Half side={left} color={leftColor} bg={leftBg} align="L" tx={leftX} />
      <Half side={right} color={rightColor} bg={rightBg} align="R" tx={rightX} />

      {/* "VS" central */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            fontFamily: FONTS.black,
            color: vsColor,
            fontSize: 130 * k,
            opacity: vsOpacity,
            transform: `scale(${vsScale})`,
            textShadow: `0 0 ${3 * (width / 100)}px ${vsColor}, 0 0 ${1 * (width / 100)}px #fff`,
          }}
        >
          {vsText}
        </div>
      </AbsoluteFill>

      {/* Scanlines retro */}
      <AbsoluteFill
        style={{
          opacity: 0.35,
          pointerEvents: 'none',
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,.5) 0 1px, transparent 1px 3px)',
        }}
      />
    </AbsoluteFill>
  );
};
