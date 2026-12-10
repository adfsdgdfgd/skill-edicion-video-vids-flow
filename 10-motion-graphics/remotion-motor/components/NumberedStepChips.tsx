/**
 * NumberedStepChips — chips numerados en cascada (proceso de 3-5 pasos)
 * ===========================================================================
 * DE QUÉ VIDEO SALIÓ: video 03 ("Manual vs IA"), frame t_015,
 *   doc 03 §2.2 y plantilla 6.4, pack-disenos.html `.s-chips`.
 * CUÁNDO USARLO: mostrar un proceso de 3-5 pasos en una sola toma. El mapper
 *   lo asigna a líneas que enumeran ≥2 ítems CON marcadores de proceso
 *   (paso/luego/después/primero/etapa).
 *
 * RECETA LITERAL (doc 03 §2.2, §6.4):
 *   Fondo radial blanco→#DDE2E8. Chips blancos redondeados con sombra suave;
 *   tile de número con color ROTATIVO por índice [#4A90E2,#E24A6A,#FF9A5A,#A67CF0];
 *   label gris #3A3A3A itálico bold. Entrada: slide-in desde la derecha + pop,
 *   stagger ~8f.
 */
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS, SPRINGS, scaleFor } from '../theme';

const TILE_COLORS = [COLORS.chip1, COLORS.chip2, COLORS.chip3, COLORS.chip4];

export interface StepChip {
  /** Número mostrado en el tile. Si se omite, se usa el índice+1. */
  num?: number;
  label: string;
  /** Color del tile; si se omite, rota por índice. */
  tileColor?: string;
}

export interface NumberedStepChipsProps {
  steps: StepChip[];
  chipColor?: string;
  labelColor?: string;
  /** Frames entre chips (doc 03: ~8). */
  staggerFrames?: number;
  itemFontSize?: number;
  numberFontSize?: number;
  /** vertical = columna (mejor para 9:16); horizontal = fila. */
  layout?: 'horizontal' | 'vertical';
}

const Chip: React.FC<{
  step: StepChip;
  index: number;
  delay: number;
  chipColor: string;
  labelColor: string;
  itemFontSize: number;
  numberFontSize: number;
  k: number;
}> = ({ step, index, delay, chipColor, labelColor, itemFontSize, numberFontSize, k }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: SPRINGS.chip });
  const opacity = interpolate(p, [0, 1], [0, 1]);
  const translateX = interpolate(p, [0, 1], [90 * k, 0]);
  const scale = interpolate(p, [0, 1], [0.9, 1]);
  const tile = step.tileColor ?? TILE_COLORS[index % TILE_COLORS.length];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24 * k,
        background: chipColor,
        borderRadius: 32 * k,
        padding: `${24 * k}px ${32 * k}px`,
        boxShadow: `0 ${16 * k}px ${30 * k}px rgba(30,40,60,.16)`,
        opacity,
        transform: `translateX(${translateX}px) scale(${scale})`,
      }}
    >
      <div
        style={{
          width: 90 * k,
          height: 90 * k,
          borderRadius: 22 * k,
          background: tile,
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          fontFamily: FONTS.black,
          fontSize: numberFontSize * k,
          flexShrink: 0,
        }}
      >
        {step.num ?? index + 1}
      </div>
      <div
        style={{
          fontFamily: FONTS.poppins,
          fontStyle: 'italic',
          fontWeight: 700,
          color: labelColor,
          fontSize: itemFontSize * k,
        }}
      >
        {step.label}
      </div>
    </div>
  );
};

export const NumberedStepChips: React.FC<NumberedStepChipsProps> = ({
  steps,
  chipColor = '#FFFFFF',
  labelColor = '#3A3A3A',
  staggerFrames = 8,
  itemFontSize = 40,
  numberFontSize = 50,
  layout = 'vertical',
}) => {
  const { width } = useVideoConfig();
  const k = scaleFor(width);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #ffffff, #DDE2E8)',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: layout === 'vertical' ? 'column' : 'row',
        gap: 28 * k,
        padding: `0 ${width * 0.08}px`,
      }}
    >
      {steps.map((step, i) => (
        <Chip
          key={i}
          step={step}
          index={i}
          delay={i * staggerFrames}
          chipColor={chipColor}
          labelColor={labelColor}
          itemFontSize={itemFontSize}
          numberFontSize={numberFontSize}
          k={k}
        />
      ))}
    </AbsoluteFill>
  );
};
