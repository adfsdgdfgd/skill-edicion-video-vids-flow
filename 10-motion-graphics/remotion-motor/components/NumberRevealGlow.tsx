/**
 * NumberRevealGlow — reveal de cifras con glow tras "curiosity gap"
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 05 ("all-in-one"), frames sc_009-016/t_001,
 *   doc 05 §2 y §4, pack-disenos.html `.s-reveal`.
 * CUÁNDO USARLO: el dato-gancho del inicio. Intriga primero (silueta "?"),
 *   cifra después. El mapper lo asigna a líneas con cifras de PRUEBA SOCIAL
 *   (millones/mil/views/subs/seguidores).
 *
 * RECETA LITERAL (doc 05 §2, regla 3-4):
 *   Sobre captura desenfocada (prueba social). "?" con contorno neón verde
 *   #7CFC00 aparece 0.5-1s (curiosity gap) y se va. Luego cifra primaria con
 *   glow amarillo #F5C518 (views) y secundaria roja #E01010 (subs), cada una
 *   entra con scale 0.6→1 + overshoot.
 */
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, scaleFor } from '../theme';
import { resolveAsset } from '../assets';

export interface NumberRevealGlowProps {
  /** Silueta / signo de intriga. Default "?". */
  question?: string;
  primaryValue: string;
  primaryLabel?: string;
  primaryColor?: string;
  secondaryValue?: string;
  secondaryLabel?: string;
  secondaryColor?: string;
  questionColor?: string;
  /** Captura de fondo desenfocada (prueba social). Opcional. */
  backgroundSrc?: string;
  /** Frame en que termina la intriga y entra la cifra (default ~0.4*dur). */
  revealAtFrame?: number;
}

export const NumberRevealGlow: React.FC<NumberRevealGlowProps> = ({
  question = '?',
  primaryValue,
  primaryLabel = 'VIEWS',
  primaryColor = COLORS.glowYellow,
  secondaryValue,
  secondaryLabel = 'SUBS',
  secondaryColor = COLORS.glowRed,
  questionColor = COLORS.lime,
  backgroundSrc,
  revealAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width } = useVideoConfig();
  const k = scaleFor(width);
  const reveal = revealAtFrame ?? Math.round(durationInFrames * 0.4);

  // "?" curiosity gap: entra y se va antes del reveal.
  const qOpacity = interpolate(
    frame,
    [0, 6, reveal - 6, reveal],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const qScale = interpolate(frame, [0, 8], [0.9, 1], { extrapolateRight: 'clamp' });

  // Cifra primaria (scale 0.6→1 con overshoot).
  const p1 = spring({ frame: frame - reveal, fps, config: { damping: 11, stiffness: 180 } });
  const p1Scale = interpolate(p1, [0, 0.6, 1], [0.6, 1.08, 1]);
  const p1Opacity = interpolate(p1, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });

  // Cifra secundaria (ligeramente después).
  const p2 = spring({ frame: frame - reveal - 10, fps, config: { damping: 11, stiffness: 180 } });
  const p2Scale = interpolate(p2, [0, 0.6, 1], [0.6, 1.08, 1]);
  const p2Opacity = interpolate(p2, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#07131a', overflow: 'hidden' }}>
      {/* Captura desenfocada (prueba social) */}
      {backgroundSrc ? (
        <Img
          src={resolveAsset(backgroundSrc)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(.55)',
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            filter: 'blur(3px) brightness(.55)',
            background: `linear-gradient(180deg,#0c2733,#07131a),
              repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 6%,transparent 6% 12%)`,
          }}
        />
      )}

      {/* "?" curiosity gap */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            fontFamily: FONTS.black,
            fontSize: 22 * (width / 100),
            color: 'transparent',
            WebkitTextStroke: `${0.5 * (width / 100)}px ${questionColor}`,
            textShadow: `0 0 ${3 * (width / 100)}px ${questionColor}`,
            opacity: qOpacity,
            transform: `scale(${qScale})`,
          }}
        >
          {question}
        </div>
      </AbsoluteFill>

      {/* Cifra primaria (arriba-izquierda) */}
      <div
        style={{
          position: 'absolute',
          left: '8%',
          top: '34%',
          fontFamily: FONTS.black,
          color: primaryColor,
          fontSize: 86 * k,
          lineHeight: 0.9,
          textShadow: `0 0 ${3 * (width / 100)}px ${primaryColor}`,
          opacity: p1Opacity,
          transform: `scale(${p1Scale})`,
          transformOrigin: 'left top',
        }}
      >
        {primaryValue}
        <small style={{ display: 'block', fontSize: 28 * k, color: '#ffe680', letterSpacing: '.1em' }}>
          {primaryLabel}
        </small>
      </div>

      {/* Cifra secundaria (abajo-derecha) */}
      {secondaryValue && (
        <div
          style={{
            position: 'absolute',
            right: '8%',
            bottom: '20%',
            textAlign: 'right',
            fontFamily: FONTS.black,
            color: secondaryColor,
            fontSize: 64 * k,
            lineHeight: 0.9,
            textShadow: `0 0 ${3 * (width / 100)}px ${secondaryColor}`,
            opacity: p2Opacity,
            transform: `scale(${p2Scale})`,
            transformOrigin: 'right bottom',
          }}
        >
          {secondaryValue}
          <small style={{ display: 'block', fontSize: 26 * k, color: '#ff7a7a', letterSpacing: '.1em' }}>
            {secondaryLabel}
          </small>
        </div>
      )}

      {/* Viñeta */}
      <AbsoluteFill
        style={{
          boxShadow: 'inset 0 0 60px rgba(0,0,0,.55), inset 0 0 140px rgba(0,0,0,.35)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
