/**
 * ArrowCallout — flecha roja curva que se dibuja ("show don't tell")
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 05 ("all-in-one"), frames sc_014/025/026,
 *   doc 05 §1 y §5 (regla 10), pack-disenos.html `.s-arrow`.
 * CUÁNDO USARLO: cuando la voz nombra algo que se puede SEÑALAR en pantalla
 *   ("mira", "aquí", "esto", "observa"). Regla dura: toda keyword dispara su
 *   visual en <1s. El mapper lo asigna a líneas deícticas.
 *
 * RECETA LITERAL (doc 05 §1, §5):
 *   Texto grande blanco (Archivo Black) a la izquierda; recuadro "demo" con
 *   glow verde #16C46A a la derecha; flecha roja #FF2D2D curva que se DIBUJA
 *   (strokeDashoffset) apuntando al demo, con punta que aparece al final.
 */
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, scaleFor } from '../theme';

export interface ArrowCalloutProps {
  /** Texto principal (puede llevar \n para varias líneas). */
  text: string;
  /** Etiqueta dentro del recuadro demo. */
  demoLabel?: string;
  textColor?: string;
  arrowColor?: string;
  demoColor?: string;
  /** Frame en que empieza a dibujarse la flecha. */
  arrowStartFrame?: number;
  fontSize?: number;
}

export const ArrowCallout: React.FC<ArrowCalloutProps> = ({
  text,
  demoLabel = 'WAIT',
  textColor = '#FFFFFF',
  arrowColor = COLORS.arrowRed,
  demoColor = COLORS.demoGreen,
  arrowStartFrame = 8,
  fontSize = 64,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = scaleFor(width);

  // Texto y demo entran (fade + rise).
  const txtP = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const demoP = interpolate(frame, [9, 21], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Flecha: strokeDashoffset 220 → 0 (se dibuja).
  const dash = 220;
  const drawP = interpolate(frame, [arrowStartFrame, arrowStartFrame + 16], [dash, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Punta aparece cuando la flecha casi termina.
  const headOpacity = interpolate(frame, [arrowStartFrame + 12, arrowStartFrame + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lines = text.split('\n');

  return (
    <AbsoluteFill style={{ background: 'linear-gradient(150deg,#141019,#241226)', overflow: 'hidden' }}>
      {/* Texto principal */}
      <div
        style={{
          position: 'absolute',
          left: '7%',
          top: '20%',
          fontFamily: FONTS.black,
          color: textColor,
          fontSize: fontSize * k,
          lineHeight: 1,
          maxWidth: '52%',
          textShadow: '0 4px 10px rgba(0,0,0,.6)',
          opacity: txtP,
          transform: `translateY(${interpolate(txtP, [0, 1], [14 * k, 0])}px)`,
        }}
      >
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>

      {/* Recuadro demo */}
      <div
        style={{
          position: 'absolute',
          right: '7%',
          bottom: '16%',
          width: '30%',
          height: '34%',
          borderRadius: 2 * (width / 100),
          background: 'radial-gradient(circle at 50% 40%,#0f5132,#05130c)',
          boxShadow: `0 0 ${3 * (width / 100)}px ${demoColor}, inset 0 0 0 ${0.5 * (width / 100)}px ${demoColor}`,
          display: 'grid',
          placeItems: 'center',
          color: COLORS.lime,
          fontFamily: FONTS.black,
          fontSize: 40 * k,
          opacity: demoP,
          transform: `scale(${interpolate(demoP, [0, 1], [0.9, 1])})`,
        }}
      >
        {demoLabel}
      </div>

      {/* Flecha curva que se dibuja */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      >
        <path
          d="M40 40 C 58 34, 66 52, 72 66"
          stroke={arrowColor}
          strokeWidth={1.6}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={dash}
          strokeDashoffset={drawP}
          style={{ filter: `drop-shadow(0 0 4px ${arrowColor})` }}
        />
        <polygon points="72,66 65,63 69,59" fill={arrowColor} opacity={headOpacity} />
      </svg>
    </AbsoluteFill>
  );
};
