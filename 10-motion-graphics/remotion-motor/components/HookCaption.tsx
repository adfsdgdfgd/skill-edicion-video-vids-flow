/**
 * HookCaption — caption cinematográfico (palabra emocional en serif naranja)
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 04 (After Effects, short "Perfect Sleep"),
 *   doc 04 §1 y §5, pack-disenos.html `.s-hook`.
 * CUÁNDO USARLO: el hook de apertura y cada frase de ALTO IMPACTO emocional.
 *   El mapper lo asigna a líneas con carga emocional (imagina, secreto, nunca,
 *   increíble, brutal, error, transforma, cambia…).
 *
 * RECETA LITERAL (doc 04 §1 y §5):
 *   Palabras normales en Creato Display BLANCO; la KEYWORD en Apple/EB Garamond
 *   *Italic* naranja #E8A24C, más grande (~1.4x). Sombra 0 3px 10px rgba(0,0,0,.55).
 *   Entrada por palabra: spring damping:16 stiffness:120 mass:0.9 + translateY 38→0
 *   + blur 14→0 + opacity, stagger 3 frames. La keyword: scale 0.86→1, blur 6→0.
 */
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SPRINGS, TEXT_SHADOW, scaleFor } from '../theme';

export interface HookCaptionProps {
  /** Línea normal antes de la keyword (blanco). */
  line1?: string;
  /** Palabra/frase emocional resaltada (serif itálica naranja). */
  keyword: string;
  /** Línea normal después de la keyword (blanco). */
  line3?: string;
  /** Tamaño base de las líneas normales, px @1080w. */
  fontSize?: number;
  /** Tamaño de la keyword, px @1080w (default 1.55x del normal). */
  keywordFontSize?: number;
  normalColor?: string;
  keywordColor?: string;
  /** Frames de desfase entre palabras. */
  staggerFrames?: number;
  fontFamily?: string;
  keywordFontFamily?: string;
}

const Word: React.FC<{
  text: string;
  delay: number;
  style: React.CSSProperties;
}> = ({ text, delay, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: SPRINGS.hookWord });
  const opacity = interpolate(p, [0, 1], [0, 1]);
  const translateY = interpolate(p, [0, 1], [38, 0]);
  const blur = interpolate(p, [0, 1], [14, 0]);
  return (
    <span
      style={{
        display: 'inline-block',
        opacity,
        transform: `translateY(${translateY}px)`,
        filter: `blur(${blur}px)`,
        ...style,
      }}
    >
      {text}
    </span>
  );
};

export const HookCaption: React.FC<HookCaptionProps> = ({
  line1,
  keyword,
  line3,
  fontSize = 64,
  keywordFontSize,
  normalColor = COLORS.captionWhite,
  keywordColor = COLORS.goldBright,
  staggerFrames = 3,
  fontFamily = FONTS.display,
  keywordFontFamily = FONTS.serifItalic,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const k = scaleFor(width);
  const normalPx = fontSize * k;
  const keyPx = (keywordFontSize ?? fontSize * 1.55) * k;

  const line1Words = (line1 ?? '').trim().split(/\s+/).filter(Boolean);
  const line3Words = (line3 ?? '').trim().split(/\s+/).filter(Boolean);

  // La keyword entra con su propia curva (scale 0.86→1, blur 6→0) tras line1.
  const keyDelay = line1Words.length * staggerFrames;
  const kp = spring({ frame: frame - keyDelay, fps, config: SPRINGS.caption });
  const keyOpacity = interpolate(kp, [0, 1], [0, 1]);
  const keyScale = interpolate(kp, [0, 1], [0.86, 1]);
  const keyBlur = interpolate(kp, [0, 1], [6, 0]);

  const normalStyle: React.CSSProperties = {
    fontFamily,
    fontWeight: 800,
    fontSize: normalPx,
    color: normalColor,
    lineHeight: 1.04,
    textShadow: TEXT_SHADOW,
    marginRight: normalPx * 0.28,
  };

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        textAlign: 'center',
        padding: `0 ${width * 0.08}px`,
        pointerEvents: 'none',
      }}
    >
      {line1Words.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
          {line1Words.map((w, i) => (
            <Word key={i} text={w} delay={i * staggerFrames} style={normalStyle} />
          ))}
        </div>
      )}

      <div
        style={{
          opacity: keyOpacity,
          transform: `scale(${keyScale})`,
          filter: `blur(${keyBlur}px)`,
          fontFamily: keywordFontFamily,
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: keyPx,
          color: keywordColor,
          lineHeight: 1.02,
          margin: `${0.06 * keyPx}px 0`,
          textShadow: `0 4px 30px ${keywordColor}59`,
        }}
      >
        {keyword}
      </div>

      {line3Words.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
          {line3Words.map((w, i) => (
            <Word
              key={i}
              text={w}
              delay={(line1Words.length + 1 + i) * staggerFrames}
              style={normalStyle}
            />
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
