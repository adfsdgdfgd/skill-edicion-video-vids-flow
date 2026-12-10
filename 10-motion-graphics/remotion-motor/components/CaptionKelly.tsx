/**
 * CaptionKelly — captions de retención estilo Submagic "Kelly 2"
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 02 (reel talking-head con subtítulos).
 *   Preset Submagic "Kelly 2" — doc 02 §1.1 y §6, pack-disenos.html `.s-cap-kelly`.
 * CUÁNDO USARLO: es la BASE que nunca se apaga. Va sobre el avatar durante todo
 *   el video, sincronizada a la voz. En el mapper es el componente de "RESPIRO":
 *   cuando una línea no es crucial, solo se muestra este caption.
 *
 * RECETA LITERAL (doc 02 §7 regla 1-3):
 *   Poppins · 3-4 palabras/página · minúsculas · Position Y = 54% ·
 *   palabra activa #FFFFFF, contexto rgba(255,255,255,.6) · keyword en bloque
 *   azul royal #2B4FE0 · sin stroke · sombra 0 3px 10px rgba(0,0,0,.55) ·
 *   fade-in por palabra (sin rebote), stagger ~3 frames.
 */
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SPRINGS, STOPWORDS, TEXT_SHADOW, scaleFor } from '../theme';

export interface CaptionKellyProps {
  /** Palabras de la línea/párrafo. Se pagina de a `wordsPerPage`. */
  words: string[];
  /** Palabras por página (doc 02: 4). */
  wordsPerPage?: number;
  /** Tamaño de fuente en px @1080w (doc 02 §7: 48-58, default 52). */
  fontSize?: number;
  /** Posición vertical del bloque (0-1). Doc 02: 0.54. */
  positionY?: number;
  /** Color de la palabra activa. */
  activeColor?: string;
  /** Color de las palabras de contexto (aún no habladas). */
  contextColor?: string;
  /** Color del texto de la keyword (sobre el bloque). */
  keywordColor?: string;
  /** Fondo del bloque de la keyword (azul royal del reel). */
  keywordBg?: string;
  /** Frames de desfase entre palabras al entrar. */
  staggerFrames?: number;
  /** Forzar minúsculas (doc 02: sí). */
  lowercase?: boolean;
  fontFamily?: string;
}

interface Page {
  words: string[];
  keywordIndex: number;
}

/** Elige la keyword de una página: la palabra de contenido más larga. */
function pickKeyword(words: string[]): number {
  let best = -1;
  let bestLen = 0;
  words.forEach((w, i) => {
    const clean = w.toLowerCase().replace(/[.,!?¿¡:;"']/g, '');
    if (STOPWORDS.has(clean)) return;
    if (clean.length > bestLen) {
      bestLen = clean.length;
      best = i;
    }
  });
  return best;
}

function paginate(words: string[], per: number): Page[] {
  const pages: Page[] = [];
  for (let i = 0; i < words.length; i += per) {
    const slice = words.slice(i, i + per);
    if (slice.length === 0) continue;
    pages.push({ words: slice, keywordIndex: pickKeyword(slice) });
  }
  return pages;
}

const PageView: React.FC<{
  page: Page;
  fontSize: number;
  positionY: number;
  activeColor: string;
  contextColor: string;
  keywordColor: string;
  keywordBg: string;
  staggerFrames: number;
  lowercase: boolean;
  fontFamily: string;
}> = ({
  page,
  fontSize,
  positionY,
  activeColor,
  contextColor,
  keywordColor,
  keywordBg,
  staggerFrames,
  lowercase,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const k = scaleFor(width);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: `${positionY * 100}%`,
          left: 0,
          right: 0,
          transform: 'translateY(-50%)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: `${0.28 * fontSize * k}px`,
          padding: `0 ${height * 0.06}px`,
          textAlign: 'center',
        }}
      >
        {page.words.map((w, i) => {
          // Fade-in por palabra (sin rebote): opacity + micro-rise.
          const p = spring({
            frame: frame - i * staggerFrames,
            fps,
            config: SPRINGS.caption,
          });
          const opacity = interpolate(p, [0, 1], [0, 1]);
          const translateY = interpolate(p, [0, 1], [16 * k, 0]);
          const isKeyword = i === page.keywordIndex;
          const label = lowercase ? w.toLowerCase() : w;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                opacity,
                transform: `translateY(${translateY}px)`,
                fontFamily,
                fontWeight: 800,
                fontSize: fontSize * k,
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                // keyword resaltada; el resto atenuado (contexto), como en el
                // pack (.kelly span opacity .34). Sin keyword → todo activo.
                color: isKeyword
                  ? keywordColor
                  : page.keywordIndex >= 0
                    ? contextColor
                    : activeColor,
                background: isKeyword ? keywordBg : 'transparent',
                padding: isKeyword ? `${0.02 * fontSize * k}px ${0.16 * fontSize * k}px` : 0,
                borderRadius: isKeyword ? `${0.1 * fontSize * k}px` : 0,
                boxShadow: isKeyword
                  ? `0 4px 14px ${keywordBg}80`
                  : 'none',
                textShadow: isKeyword ? 'none' : TEXT_SHADOW,
              }}
            >
              {label}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const CaptionKelly: React.FC<CaptionKellyProps> = ({
  words,
  wordsPerPage = 4,
  fontSize = 52,
  positionY = 0.54,
  activeColor = COLORS.captionWhite,
  contextColor = COLORS.captionCtx,
  keywordColor = COLORS.captionWhite,
  keywordBg = COLORS.royalBlue,
  staggerFrames = 3,
  lowercase = true,
  fontFamily = FONTS.poppins,
}) => {
  const { durationInFrames } = useVideoConfig();
  const pages = paginate(words, wordsPerPage);
  if (pages.length === 0) return <AbsoluteFill />;

  // Reparte las páginas de forma pareja sobre la duración del clip (gap-free).
  const per = Math.max(1, Math.floor(durationInFrames / pages.length));

  return (
    <AbsoluteFill>
      {pages.map((page, i) => {
        const from = i * per;
        const dur = i === pages.length - 1 ? durationInFrames - from : per;
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, dur)}>
            <PageView
              page={page}
              fontSize={fontSize}
              positionY={positionY}
              activeColor={activeColor}
              contextColor={contextColor}
              keywordColor={keywordColor}
              keywordBg={keywordBg}
              staggerFrames={staggerFrames}
              lowercase={lowercase}
              fontFamily={fontFamily}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
