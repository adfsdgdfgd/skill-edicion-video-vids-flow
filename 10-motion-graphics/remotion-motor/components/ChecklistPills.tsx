/**
 * ChecklistPills — lista de pills negros con checks verdes en cascada
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 03 ("Manual vs IA"), frame sc_002,
 *   doc 03 §2.3 y plantilla 6.2, pack-disenos.html `.s-pills`.
 * CUÁNDO USARLO: enumerar beneficios/features o rematar con un "todo". El
 *   mapper lo asigna a líneas que enumeran ≥2 ítems (comas/"y") sin marcadores
 *   de proceso (paso/luego) — esos van a NumberedStepChips.
 *
 * RECETA LITERAL (doc 03 §2.3, §6.2):
 *   Título negro bold arriba. Pills rounded-full relleno #161616, check verde
 *   #27C46B, texto blanco. La ÚLTIMA fila puede llevar gradiente = énfasis.
 *   Entrada: filas revelan de arriba abajo con spring-pop, stagger ~6f; la
 *   destacada hace pop extra.
 */
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SPRINGS, scaleFor } from '../theme';

export interface ChecklistItem {
  label: string;
  /** Fila destacada (gradiente, remate "todo"). */
  highlight?: boolean;
}

export interface ChecklistPillsProps {
  title?: string;
  items: ChecklistItem[];
  pillColor?: string;
  pillHighlightColor?: string;
  checkColor?: string;
  textColor?: string;
  titleColor?: string;
  /** Frames entre cada fila (doc 03: ~6). */
  revealDelay?: number;
  /** Frame de arranque de la cascada. */
  startFrame?: number;
  itemFontSize?: number;
  titleFontSize?: number;
}

const Pill: React.FC<{
  item: ChecklistItem;
  delay: number;
  pillColor: string;
  pillHighlightColor: string;
  checkColor: string;
  textColor: string;
  itemFontSize: number;
  k: number;
}> = ({ item, delay, pillColor, pillHighlightColor, checkColor, textColor, itemFontSize, k }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: SPRINGS.pop });
  const opacity = interpolate(p, [0, 1], [0, 1]);
  const translateY = interpolate(p, [0, 1], [26 * k, 0]);
  // La fila destacada hace pop extra (peak 1.05).
  const scale = item.highlight
    ? interpolate(p, [0, 0.7, 1], [0.96, 1.05, 1])
    : interpolate(p, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 22 * k,
        background: item.highlight
          ? `linear-gradient(90deg, ${pillHighlightColor}, ${pillColor})`
          : pillColor,
        color: textColor,
        borderRadius: 999,
        padding: `${24 * k}px ${44 * k}px`,
        fontFamily: FONTS.poppins,
        fontWeight: 800,
        fontSize: itemFontSize * k,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        boxShadow: `0 ${14 * k}px ${24 * k}px rgba(0,0,0,.14)`,
      }}
    >
      <span
        style={{
          width: 48 * k,
          height: 48 * k,
          borderRadius: '50%',
          background: checkColor,
          color: '#04351d',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 900,
          fontSize: 30 * k,
          flexShrink: 0,
        }}
      >
        ✓
      </span>
      {item.label}
    </div>
  );
};

export const ChecklistPills: React.FC<ChecklistPillsProps> = ({
  title,
  items,
  pillColor = COLORS.pillDark,
  pillHighlightColor = COLORS.pillDark2,
  checkColor = COLORS.checkGreen,
  textColor = '#FFFFFF',
  titleColor = COLORS.ink,
  revealDelay = 6,
  startFrame = 10,
  itemFontSize = 40,
  titleFontSize = 66,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = scaleFor(width);
  const titleOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#FFFFFF' }}>
      {title && (
        <div
          style={{
            position: 'absolute',
            top: '9%',
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONTS.black,
            color: titleColor,
            fontSize: titleFontSize * k,
            opacity: titleOpacity,
            transform: `translateY(${interpolate(titleOpacity, [0, 1], [-10 * k, 0])}px)`,
            padding: `0 ${width * 0.08}px`,
          }}
        >
          {title}
        </div>
      )}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'stretch',
          flexDirection: 'column',
          gap: 22 * k,
          padding: `0 ${12 * (width / 100)}px`,
          marginTop: title ? '6%' : 0,
        }}
      >
        {items.map((item, i) => (
          <Pill
            key={i}
            item={item}
            delay={startFrame + i * revealDelay}
            pillColor={pillColor}
            pillHighlightColor={pillHighlightColor}
            checkColor={checkColor}
            textColor={textColor}
            itemFontSize={itemFontSize}
            k={k}
          />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
