/**
 * mapper.ts — planFromTranscript(): transcript → ScenePlan
 * ===========================================================================
 * Convierte un transcript (palabras + timecodes) en un plan de escenas, igual
 * que haría un editor de alto nivel: recorre línea por línea y decide qué
 * componente del pack va sobre cada frase.
 *
 * HEURÍSTICAS (documentadas también en README):
 *   1. Agrupa palabras en LÍNEAS por pausas (> lineGapSeconds) o al llegar a
 *      maxWordsPerLine (4, como Submagic).
 *   2. Clasifica cada línea: ¿es CRUCIAL (dato/beneficio/paso/número/comparación)?
 *      → componente que la EXPLICA.  ¿es RESPIRO? → solo captionKelly.
 *   3. Prioridad de detección (primera que hace match gana):
 *        timer → vs → cifra-social → lista → dato-señalado → número →
 *        beat(before/after) → deixis(mira/aquí) → objeto → emocional → caption.
 *   4. Reglas duras del sistema:
 *        · Alterna VALOR / RESPIRO (los RESPIRO consecutivos se fusionan hasta
 *          ~maxSceneSeconds → cadencia de "cambio de elemento cada 4-6 s").
 *        · Un solo acento por escena (campo `accent`).
 *        · Música a −20 dB bajo la voz (se anota en `plan.music`).
 */
import type { ComponentName } from './components';
import type { MusicNote, ScenePlan, SceneClip, TranscriptWord } from './types';
import { STOPWORDS } from './theme';

// --- Acentos canónicos por componente (hex literales de los docs) ----------
const ACCENTS: Record<ComponentName, string> = {
  captionKelly: '#2B4FE0',
  timerBadge: '#F5A623',
  hookCaption: '#E8A24C',
  objectHero: '#E8A24C',
  numberChapter: '#F5A623',
  checklistPills: '#27C46B',
  numberedStepChips: '#4A90E2',
  vsCompare: '#3A6BFF',
  numberRevealGlow: '#F5C518',
  highlightBox: '#E01010',
  arrowCallout: '#FF2D2D',
  bigWordBeat: '#7CFC00',
};

// --- Palabras-número ES ----------------------------------------------------
const NUM_WORDS: Record<string, number> = {
  cero: 0, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6,
  siete: 7, ocho: 8, nueve: 9, diez: 10, primero: 1, segundo: 2, tercero: 3,
  cuarto: 4, quinto: 5,
};
const NUM_MARKERS = new Set(['número', 'numero', 'nº', 'n°', '#', 'capítulo', 'capitulo', 'parte']);

// --- Regex de detección ----------------------------------------------------
const RE_TIME_CLOCK = /\b\d{1,2}:\d{2}\b/;
const RE_TIME_UNIT = /\b(minutos?|horas?|segundos?|reloj|cronómetro|cronometro)\b/i;
const RE_VS = /\b(vs|versus)\b/i;
const RE_ANTES = /\bantes\b/i;
const RE_DESPUES = /\b(despu[eé]s|after)\b/i;
const RE_BEFORE = /\b(before|antes)\b/i;
const RE_SOCIAL = /\b(\d+[.,]?\d*\s?(m|k|millones|mill[oó]n|mil))\b|\b(views?|vistas|subs|suscriptores|seguidores|reproducciones)\b/i;
const RE_PROCESS = /\b(paso|pasos|primero|segundo|tercero|luego|despu[eé]s|etapa|fase|entonces)\b/i;
const RE_BENEFIT = /\b(beneficios?|incluye|gratis|ventajas?|caracter[ií]sticas?|features?)\b/i;
const RE_DATA_DEIXIS = /\b(exacto|exactamente|este n[uú]mero|esta cifra|justo aqu[ií])\b/i;
const RE_DEIXIS = /\b(mira|aqu[ií]|ac[aá]|f[ií]jate|observa|apunta|look|here)\b/i;
const RE_OBJECT = /\b(producto|presento|presentamos|conoce|te presento)\b/i;
const RE_EMOTION = /\b(imagina|secreto|nunca|jam[aá]s|incre[ií]ble|brutal|magia|error|descubr[ií]|transforma|cambi[oó]|cambia|impresionante|alucinante)\b/i;
const RE_HAS_DIGIT = /\d/;

function tokens(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}
function normalize(w: string): string {
  return w.toLowerCase().replace(/[.,!?¿¡:;"'()]/g, '');
}

/** ¿La línea enumera ≥2 ítems? (comas, " y ", o ≥2 tokens-número). */
function isList(text: string): boolean {
  const commaItems = text.split(/,|\by\b/i).map((s) => s.trim()).filter(Boolean);
  if (commaItems.length >= 2 && text.includes(',')) return true;
  const numHits = tokens(text).filter((t) => normalize(t) in NUM_WORDS || RE_HAS_DIGIT.test(t)).length;
  return numHits >= 2;
}

function firstNumber(text: string): { value: number; token: string } | null {
  const digit = text.match(/\b(\d+)\b/);
  if (digit) return { value: parseInt(digit[1], 10), token: digit[1] };
  for (const t of tokens(text)) {
    const n = normalize(t);
    if (n in NUM_WORDS) return { value: NUM_WORDS[n], token: t };
  }
  return null;
}

/** Palabra de contenido más larga (para keyword de caption / objeto). */
function longestContentWord(text: string): string {
  let best = '';
  for (const t of tokens(text)) {
    const n = normalize(t);
    if (STOPWORDS.has(n) || n in NUM_WORDS) continue;
    if (n.length > best.length) best = t;
  }
  return best || tokens(text)[0] || '';
}

/** Label de un chapter: quita stopwords, número y marcadores. */
function chapterLabel(text: string, numberToken?: string): string {
  return tokens(text)
    .filter((t) => {
      const n = normalize(t);
      if (STOPWORDS.has(n)) return false;
      if (n in NUM_WORDS) return false;
      if (NUM_MARKERS.has(n)) return false;
      if (numberToken && t === numberToken) return false;
      return true;
    })
    .join(' ')
    .toLowerCase();
}

interface Classification {
  crucial: boolean;
  component: ComponentName;
  accent: string;
  props: Record<string, unknown>;
}

/**
 * Clasifica UNA línea. Devuelve el componente que la explica (o captionKelly
 * como respiro). El orden de los `if` ES la prioridad.
 */
export function classifyLine(text: string): Classification {
  const val = (component: ComponentName, props: Record<string, unknown>): Classification => ({
    crucial: true,
    component,
    accent: ACCENTS[component],
    props,
  });

  // 1) Timer / urgencia
  if (RE_TIME_CLOCK.test(text) || RE_TIME_UNIT.test(text)) {
    const clock = text.match(RE_TIME_CLOCK);
    if (clock) {
      const [mm, ss] = clock[0].split(':').map((n) => parseInt(n, 10));
      const fromSeconds = mm * 60 + ss;
      return val('timerBadge', { label: text, fromSeconds, toSeconds: Math.max(0, fromSeconds - 60) });
    }
    return val('timerBadge', { label: text });
  }

  // 2) Comparación de dos lados
  if (RE_VS.test(text) || (RE_ANTES.test(text) && RE_DESPUES.test(text))) {
    const parts = text.split(RE_VS).map((s) => s.trim()).filter(Boolean);
    const left = parts[0] || 'A';
    const right = parts[1] || 'B';
    return val('vsCompare', { left: { title: left.toUpperCase() }, right: { title: right.toUpperCase() } });
  }

  // 3) Cifra de prueba social
  if (RE_SOCIAL.test(text)) {
    const m = text.match(/\b(\d+[.,]?\d*\s?(m|k|millones|mill[oó]n|mil)?)\b/i);
    return val('numberRevealGlow', { primaryValue: (m ? m[0] : longestContentWord(text)).toUpperCase() });
  }

  // 4) Lista (≥2 ítems)
  if (isList(text)) {
    const items = text
      .split(/,|\by\b/i)
      .map((s) => s.trim())
      .filter(Boolean);
    if (RE_PROCESS.test(text)) {
      return val('numberedStepChips', { steps: items.map((label, i) => ({ num: i + 1, label })) });
    }
    return val('checklistPills', { items: items.map((label) => ({ label })) });
  }

  // 5) Dato señalado ("este número exacto")
  if (RE_DATA_DEIXIS.test(text)) {
    const num = firstNumber(text);
    return val('highlightBox', { targetText: (num ? num.token : longestContentWord(text)).toUpperCase() });
  }

  // 6) Número → chapter
  if (firstNumber(text)) {
    const num = firstNumber(text)!;
    return val('numberChapter', { number: num.value, label: chapterLabel(text, num.token), showTimeLeft: true });
  }

  // 7) Beat before/after (un solo lado)
  if (RE_BEFORE.test(text) || RE_DESPUES.test(text)) {
    const w = RE_BEFORE.test(text) ? 'antes' : 'después';
    return val('bigWordBeat', { word: w.toUpperCase(), sublabel: RE_BEFORE.test(text) ? 'before' : 'after' });
  }

  // 8) Deixis "show don't tell"
  if (RE_DEIXIS.test(text)) {
    const rest = tokens(text)
      .filter((t) => !RE_DEIXIS.test(t))
      .join(' ')
      .toUpperCase();
    return val('arrowCallout', { text: rest || text.toUpperCase() });
  }

  // 9) Objeto / producto (necesita asset)
  if (RE_OBJECT.test(text)) {
    return val('objectHero', { captionKeyword: longestContentWord(text) });
  }

  // 10) Emocional / hook
  if (RE_EMOTION.test(text)) {
    const toks = tokens(text);
    let ki = toks.findIndex((t) => RE_EMOTION.test(normalize(t)));
    if (ki < 0) ki = 0;
    return val('hookCaption', {
      line1: toks.slice(0, ki).join(' '),
      keyword: toks[ki],
      line3: toks.slice(ki + 1).join(' '),
    });
  }

  // 11) Respiro → captionKelly (props se completan en el ensamblaje)
  return { crucial: false, component: 'captionKelly', accent: ACCENTS.captionKelly, props: {} };
}

// --- Agrupado en líneas ----------------------------------------------------
interface Line {
  words: TranscriptWord[];
  text: string;
  start: number;
  end: number;
}

function groupIntoLines(transcript: TranscriptWord[], lineGap: number, maxWords: number): Line[] {
  const lines: Line[] = [];
  let cur: TranscriptWord[] = [];
  for (let i = 0; i < transcript.length; i++) {
    const w = transcript[i];
    const prev = transcript[i - 1];
    const gap = prev ? w.start - prev.end : 0;
    if (cur.length > 0 && (gap > lineGap || cur.length >= maxWords)) {
      lines.push(makeLine(cur));
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length > 0) lines.push(makeLine(cur));
  return lines;
}
function makeLine(words: TranscriptWord[]): Line {
  return {
    words,
    text: words.map((w) => w.word).join(' '),
    start: words[0].start,
    end: words[words.length - 1].end,
  };
}

// --- Opciones --------------------------------------------------------------
export interface PlanOptions {
  fps?: number;
  width?: number;
  height?: number;
  /** Pausa (s) que separa líneas. Default 0.35. */
  lineGapSeconds?: number;
  /** Palabras máx por línea (Submagic = 4). */
  maxWordsPerLine?: number;
  /** Palabras por página del captionKelly. Default 4. */
  wordsPerPage?: number;
  /** Fusionar respiros consecutivos hasta maxSceneSeconds. Default true. */
  mergeBreaths?: boolean;
  /** Ventana objetivo de escena (regla 4-6 s). Default 6. */
  maxSceneSeconds?: number;
  /** Cola de hold del último clip (s). Default 1.0. */
  tailSeconds?: number;
  /** Ganancia de música relativa a la voz. Default −20 dB. */
  musicGainDb?: number;
}

interface Scene {
  role: 'value' | 'breath';
  component: ComponentName;
  accent: string;
  props: Record<string, unknown>;
  startSec: number;
  endSec: number;
  words?: string[];
  sourceText: string;
}

/**
 * planFromTranscript — corazón del motor.
 */
export function planFromTranscript(transcript: TranscriptWord[], opts: PlanOptions = {}): ScenePlan {
  const fps = opts.fps ?? 30;
  const width = opts.width ?? 1080;
  const height = opts.height ?? 1920;
  const lineGap = opts.lineGapSeconds ?? 0.35;
  const maxWords = opts.maxWordsPerLine ?? 4;
  const wordsPerPage = opts.wordsPerPage ?? 4;
  const mergeBreaths = opts.mergeBreaths ?? true;
  const maxSceneSeconds = opts.maxSceneSeconds ?? 6;
  const tailSeconds = opts.tailSeconds ?? 1.0;
  const musicGainDb = opts.musicGainDb ?? -20;

  // 1) líneas
  const lines = groupIntoLines(transcript, lineGap, maxWords);

  // 2+3) clasificar y ensamblar escenas (fusionando respiros consecutivos)
  const scenes: Scene[] = [];
  for (const line of lines) {
    const cls = classifyLine(line.text);
    if (!cls.crucial) {
      const prev = scenes[scenes.length - 1];
      const canMerge =
        mergeBreaths &&
        prev &&
        prev.role === 'breath' &&
        line.end - prev.startSec <= maxSceneSeconds &&
        (prev.words!.length + line.words.length) <= wordsPerPage * 2;
      if (canMerge) {
        prev.words = prev.words!.concat(line.words.map((w) => w.word));
        prev.endSec = line.end;
        prev.sourceText = `${prev.sourceText} ${line.text}`.trim();
      } else {
        scenes.push({
          role: 'breath',
          component: 'captionKelly',
          accent: cls.accent,
          props: {},
          startSec: line.start,
          endSec: line.end,
          words: line.words.map((w) => w.word),
          sourceText: line.text,
        });
      }
    } else {
      scenes.push({
        role: 'value',
        component: cls.component,
        accent: cls.accent,
        props: cls.props,
        startSec: line.start,
        endSec: line.end,
        sourceText: line.text,
      });
    }
  }

  // 4) duraciones por gap-fill (cada escena aguanta hasta el inicio de la siguiente)
  const clips: SceneClip[] = scenes.map((s, i) => {
    const fromFrame = Math.round(s.startSec * fps);
    const nextStart = i < scenes.length - 1 ? scenes[i + 1].startSec : s.endSec + tailSeconds;
    const durationInFrames = Math.max(1, Math.round((nextStart - s.startSec) * fps));
    const props: Record<string, unknown> =
      s.component === 'captionKelly' ? { words: s.words ?? [], wordsPerPage } : { ...s.props };
    return {
      component: s.component,
      props,
      fromFrame,
      durationInFrames,
      accent: s.accent,
      role: s.role,
      sourceText: s.sourceText,
    };
  });

  const last = clips[clips.length - 1];
  const totalDurationInFrames = last ? last.fromFrame + last.durationInFrames : 0;

  // Segunda pasada: progreso del anillo "Time left" de numberChapter.
  for (const c of clips) {
    if (c.component === 'numberChapter' && totalDurationInFrames > 0) {
      c.props.timeLeftProgress = Math.round((c.fromFrame / totalDurationInFrames) * 100) / 100;
      c.props.showTimeLeft = true;
    }
  }

  const music: MusicNote = {
    gainDb: musicGainDb,
    note: `música de fondo a ${musicGainDb} dB bajo la voz (mezcla el track en el render/DAW)`,
  };

  return { fps, width, height, totalDurationInFrames, music, clips };
}

export default planFromTranscript;
