/**
 * ObjectHero — objeto/héroe central con zoom-out cinematográfico
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 04 (After Effects), escena "corazón / Biomarker",
 *   doc 04 §2 y §3, pack-disenos.html `.s-obj`.
 * CUÁNDO USARLO: presentar el "concepto físico" (producto, órgano, objeto).
 *   El mapper lo asigna a líneas que presentan un producto/objeto tangible.
 *   ⚠ NECESITA 1 ASSET: un PNG con alpha del objeto (`objectSrc`). Si no se
 *   pasa, cae a un ORB CSS de respaldo (como en el pack) para no romper.
 *
 * RECETA LITERAL (doc 04 §2, §6):
 *   Fondo "silk" linear-gradient(#F5EEE1→#E7D8BE) + grano. Sombra proyectada
 *   larga y suave. Zoom-out con lente: scale 1.4→1.0 con Easing.bezier(.16,1,.3,1)
 *   (easeOutExpo, ~45f) + blur 8→0 + lens-flare que cruza y se va. Texto:
 *   "Try This" serif italic + palabra clave en naranja #E8A24C.
 */
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BEZIER, COLORS, FONTS, scaleFor } from '../theme';
import { resolveAsset } from '../assets';

export interface ObjectHeroProps {
  /** PNG con alpha del objeto. Si falta, se usa un orb CSS de respaldo. */
  objectSrc?: string;
  /** Texto pequeño arriba (serif italic), p.ej. "tu". */
  captionSmall?: string;
  /** Palabra clave grande naranja, p.ej. "descanso". */
  captionKeyword?: string;
  bgFrom?: string;
  bgTo?: string;
  keywordColor?: string;
  /** Frames del pull-back (doc 04 §2: ~45). */
  zoomFrames?: number;
}

export const ObjectHero: React.FC<ObjectHeroProps> = ({
  objectSrc,
  captionSmall,
  captionKeyword,
  bgFrom = COLORS.creamHi,
  bgTo = COLORS.creamLo,
  keywordColor = COLORS.goldBright,
  zoomFrames = 45,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = scaleFor(width);
  const easeOutExpo = Easing.bezier(...BEZIER.easeOutExpo);

  // Pull-back: scale 1.4 → 1.0 + blur 8 → 0 (doc 04 §2).
  const scale = interpolate(frame, [0, zoomFrames], [1.4, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOutExpo,
  });
  const blur = interpolate(frame, [0, zoomFrames - 5], [8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Lens-flare que cruza y se va.
  const flare = interpolate(frame, [0, 20, 42], [0, 0.6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbSize = 34 * (width / 100); // 34cqw del pack

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(80% 60% at 30% 20%, rgba(255,255,255,.6), transparent 60%),
          radial-gradient(70% 80% at 80% 90%, rgba(180,120,70,.4), transparent 60%),
          linear-gradient(160deg, ${bgFrom}, ${bgTo})`,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          filter: `blur(${blur}px)`,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        {objectSrc ? (
          <Img
            src={resolveAsset(objectSrc)}
            style={{
              width: orbSize * 1.2,
              height: 'auto',
              filter: `drop-shadow(0 ${14 * k}px ${10 * k}px rgba(60,20,10,.45))`,
            }}
          />
        ) : (
          <div
            style={{
              width: orbSize,
              height: orbSize,
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 38% 32%, #8a3a2a, #5c1e14 70%)',
              boxShadow: `0 ${14 * k}px ${40 * k}px rgba(60,20,10,.45),
                inset ${-3 * k}px ${-3 * k}px ${8 * k}px rgba(0,0,0,.4),
                inset ${3 * k}px ${3 * k}px ${8 * k}px rgba(255,170,120,.35)`,
            }}
          />
        )}
        {(captionSmall || captionKeyword) && (
          <div
            style={{
              fontFamily: FONTS.black,
              color: COLORS.inkWarm,
              fontSize: 54 * k,
              marginTop: 30 * k,
              letterSpacing: '.02em',
            }}
          >
            {captionSmall && <span>{captionSmall} </span>}
            {captionKeyword && (
              <em
                style={{
                  fontFamily: FONTS.serifItalic,
                  fontStyle: 'italic',
                  color: keywordColor,
                  fontWeight: 600,
                }}
              >
                {captionKeyword}
              </em>
            )}
          </div>
        )}
      </AbsoluteFill>

      {/* Lens flare */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 68% 30%, rgba(255,240,200,.9), transparent 22%)',
          mixBlendMode: 'screen',
          opacity: flare,
          pointerEvents: 'none',
        }}
      />
      {/* Grano + viñeta globales */}
      <AbsoluteFill
        style={{
          boxShadow: 'inset 0 0 60px rgba(0,0,0,.35), inset 0 0 140px rgba(0,0,0,.25)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
