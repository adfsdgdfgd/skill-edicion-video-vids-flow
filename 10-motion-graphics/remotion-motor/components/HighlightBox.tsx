/**
 * HighlightBox — caja de resalte con feather que se dibuja
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 05 ("all-in-one"), frame t_007/t_011,
 *   doc 05 §4 (regla 5) y pack-disenos.html `.s-hl`.
 *   El "cómo" técnico literal: Premiere Mask Feather = 10.0, Mask Opacity = 100%.
 * CUÁNDO USARLO: señalar el número/palabra EXACTA dentro de una captura,
 *   mientras el resto se atenúa. El mapper lo asigna a líneas deícticas de dato
 *   ("este número", "exacto", "justo aquí").
 *
 * RECETA LITERAL (doc 05 regla 5):
 *   Caja roja #E01010 con borde suave (feather ~10px) cuyo trazado se DIBUJA
 *   (scaleX 0→1 en 6-10f) alrededor del dato; el resto del frame se atenúa
 *   al 40-60%. El dato (número) brilla amarillo #F5C518.
 */
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, scaleFor } from '../theme';
import { resolveAsset } from '../assets';

export interface HighlightBoxProps {
  /** El dato exacto a resaltar (número/palabra). */
  targetText: string;
  targetColor?: string;
  boxColor?: string;
  /** Feather del borde en px (doc 05: 10). */
  featherPx?: number;
  /** Opacidad del atenuado del resto (0-1). Default 0.5. */
  dimOpacity?: number;
  /** Frame en que empieza a dibujarse la caja. */
  drawStartFrame?: number;
  /** Captura de fondo. Opcional (si falta, panel simulado). */
  backgroundSrc?: string;
  targetFontSize?: number;
}

export const HighlightBox: React.FC<HighlightBoxProps> = ({
  targetText,
  targetColor = COLORS.glowYellow,
  boxColor = COLORS.glowRed,
  featherPx = 10,
  dimOpacity = 0.5,
  drawStartFrame = 12,
  backgroundSrc,
  targetFontSize = 240,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = scaleFor(width);

  // La caja se dibuja: scaleX 0 → 1 (6-10 frames).
  const draw = interpolate(frame, [drawStartFrame, drawStartFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // El resto se atenúa una vez dibujada la caja.
  const dim = interpolate(
    frame,
    [drawStartFrame + 8, drawStartFrame + 18],
    [0, dimOpacity],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  // El dato intensifica su glow al resaltarse.
  const glow = interpolate(frame, [drawStartFrame + 6, drawStartFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: '#0f1420', overflow: 'hidden' }}>
      {/* Panel / captura */}
      <AbsoluteFill style={{ padding: `${8 * (width / 100)}px` }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 2 * (width / 100), overflow: 'hidden', boxShadow: 'inset 0 0 0 1px #22314a' }}>
          {backgroundSrc ? (
            <Img
              src={resolveAsset(backgroundSrc)}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(1px)' }}
            />
          ) : (
            <AbsoluteFill
              style={{
                opacity: 0.5,
                filter: 'blur(1px)',
                background: 'repeating-linear-gradient(0deg,#1c2740 0 7%,#161f33 7% 14%)',
              }}
            />
          )}

          {/* Dato resaltado */}
          <div
            style={{
              position: 'absolute',
              left: '9%',
              top: '24%',
              fontFamily: FONTS.black,
              fontSize: targetFontSize * k,
              color: targetColor,
              textShadow: `0 0 ${3 * (width / 100) * glow}px ${targetColor}`,
            }}
          >
            {targetText}
          </div>

          {/* Caja de resalte (feather + draw) */}
          <div
            style={{
              position: 'absolute',
              left: '6.5%',
              top: '20%',
              width: '26%',
              height: '34%',
              borderRadius: 1.4 * (width / 100),
              boxShadow: `0 0 0 ${0.8 * (width / 100)}px ${boxColor}, 0 0 ${2 * (width / 100)}px ${boxColor}`,
              filter: `blur(${featherPx * 0.03 * (width / 100)}px)`,
              transformOrigin: 'left center',
              transform: `scaleX(${draw})`,
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Atenuado del resto */}
      <AbsoluteFill style={{ background: `rgba(6,10,18,${dim})`, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
