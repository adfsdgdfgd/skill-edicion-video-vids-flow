/**
 * BigWordBeat — palabra gigante con glow, un backdrop por golpe narrativo
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 05 ("all-in-one"), frames sc_030-034,
 *   doc 05 §5 (reglas 1-2) y pack-disenos.html `.s-reveal` variante bigWordBeat.
 * CUÁNDO USARLO: marcar cada golpe narrativo (BEFORE/AFTER, TRUCO, ERROR…).
 *   El mapper lo asigna a líneas con beat único fuerte (antes/después/before/
 *   after) o palabra-punchline aislada.
 *
 * RECETA LITERAL (doc 05 reglas 1-3):
 *   Palabra condensada ultra-bold con GLOW (verde lima #7CFC00 por defecto)
 *   sobre fondo texturizado que cambia por beat (rota entre 4-5 texturas).
 *   Entrada: scale 0.9→1.0 (o 0.6→1 con overshoot) + opacity en 4-6 frames.
 *   Un backdrop distinto por frase → `backdropVariant` rota la textura.
 */
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, scaleFor } from '../theme';

// 5 texturas rotativas (doc 05 regla 1: "un backdrop por beat, nunca repetir").
const BACKDROPS = [
  'repeating-linear-gradient(0deg,#171717 0 8px,#0e0e0e 8px 16px)', // carbón rayado
  'linear-gradient(135deg,#2a0d0d,#0a0a0c 60%)', // split rojo-negro
  'radial-gradient(circle at 50% 40%,#0a2230,#050d12)', // cian VR-glow
  'repeating-linear-gradient(90deg,#1a1a1a 0 3px,#141414 3px 26px)', // grunge gris
  'linear-gradient(180deg,#1a1a1f,#0a0a0c)', // papel oscuro
];

export interface BigWordBeatProps {
  word: string;
  /** Etiqueta pequeña debajo (p.ej. "before"). */
  sublabel?: string;
  glowColor?: string;
  /** Índice de textura de fondo (rota 0-4). */
  backdropVariant?: number;
  /** Fondo custom (pisa backdropVariant). */
  backdrop?: string;
  fontSize?: number;
}

export const BigWordBeat: React.FC<BigWordBeatProps> = ({
  word,
  sublabel,
  glowColor = COLORS.lime,
  backdropVariant = 0,
  backdrop,
  fontSize = 200,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const k = scaleFor(width);

  // Entrada con overshoot (scale 0.6→1) + opacity rápida.
  const p = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const scale = interpolate(p, [0, 0.6, 1], [0.6, 1.06, 1]);
  const opacity = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });

  const bg = backdrop ?? BACKDROPS[backdropVariant % BACKDROPS.length];

  return (
    <AbsoluteFill style={{ background: bg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div
        style={{
          fontFamily: FONTS.black,
          fontWeight: 900,
          color: glowColor,
          fontSize: fontSize * k,
          lineHeight: 0.9,
          letterSpacing: '-.02em',
          textTransform: 'uppercase',
          textShadow: `0 0 ${3 * (width / 100)}px ${glowColor}, 0 0 ${1 * (width / 100)}px ${glowColor}`,
          opacity,
          transform: `scale(${scale})`,
          textAlign: 'center',
          padding: `0 ${width * 0.05}px`,
        }}
      >
        {word}
        {sublabel && (
          <small
            style={{
              display: 'block',
              fontSize: 28 * k,
              color: '#c8ffb0',
              letterSpacing: '.15em',
              marginTop: 10 * k,
            }}
          >
            {sublabel}
          </small>
        )}
      </div>

      {/* Viñeta + grano ligero */}
      <AbsoluteFill
        style={{
          boxShadow: 'inset 0 0 60px rgba(0,0,0,.55), inset 0 0 140px rgba(0,0,0,.35)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
