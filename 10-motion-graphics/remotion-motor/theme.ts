/**
 * theme.ts — tokens compartidos del MOTOR-REMOTION
 * ---------------------------------------------------------------------------
 * Fuente de verdad de colores, tipografías, springs y easings, extraídos
 * LITERALMENTE de los docs 02–05 y del pack-disenos.html. Cada componente
 * importa de aquí para no repetir hex/timings y quedar 1:1 con la referencia.
 *
 * IMPORTANTE sobre fuentes: aquí solo definimos *font-stacks* CSS con fallbacks.
 * Para fidelidad exacta instala y carga las familias reales con
 * `@remotion/google-fonts` (ver README → "Fuentes"). Si no están instaladas,
 * el navegador/Chromium de Remotion cae al primer fallback disponible y el
 * render NO se rompe.
 */

// --- Escala responsiva -----------------------------------------------------
// Todos los tamaños en px de los docs están calibrados para un lienzo de
// 1080 px de ancho (9:16). Multiplica por scaleFor(width) para que cualquier
// resolución (720, 1080, 1440…) conserve las proporciones.
export const BASE_WIDTH = 1080;
export const scaleFor = (width: number): number => width / BASE_WIDTH;

// --- Tipografías (stacks con fallback) -------------------------------------
export const FONTS = {
  /** Archivo Black / Arial Black — números y titulares macizos (docs 02,03,05) */
  black: '"Archivo Black","Arial Black",Impact,system-ui,sans-serif',
  /** Poppins — captions Kelly del reel (doc 02, preset Submagic "Kelly 2") */
  poppins: 'Poppins,"Segoe UI",Roboto,system-ui,sans-serif',
  /** Creato Display — palabras normales del look AE (doc 04) */
  display: '"Creato Display",Poppins,"Segoe UI",system-ui,sans-serif',
  /** EB / Apple Garamond *Italic* — la palabra emocional en naranja (doc 04) */
  serifItalic: '"EB Garamond","Apple Garamond",Garamond,"Iowan Old Style",Georgia,serif',
  /** JetBrains Mono — dígitos de timers (docs 02,03) */
  mono: '"JetBrains Mono","Cascadia Code",Consolas,ui-monospace,monospace',
  /** Press Start 2P — card retro "VS" (doc 03) */
  pixel: '"Press Start 2P","VT323",monospace',
} as const;

// --- Springs (config exacta de los docs) -----------------------------------
// Remotion spring config: { damping, stiffness, mass }.
export const SPRINGS = {
  /** Captions AE: doc 04 §5 → damping:15 stiffness:140 mass:0.7 (pop suave) */
  caption: { damping: 15, stiffness: 140, mass: 0.7 },
  /** Palabra del hook: doc 04 §1 → damping:16 stiffness:120 mass:0.9 */
  hookWord: { damping: 16, stiffness: 120, mass: 0.9 },
  /** Out-of-screen / encoger a tarjeta: doc 04 §3 → damping:18 stiffness:90 mass:1 */
  outOfScreen: { damping: 18, stiffness: 90, mass: 1 },
  /** Línea que se dibuja / underline: doc 04 §4 → damping:20 stiffness:100 */
  lineDraw: { damping: 20, stiffness: 100 },
  /** Cards del carrusel / chips slide-in: doc 04 §6 → damping:20 */
  chip: { damping: 20, stiffness: 120, mass: 1 },
  /** Pop con overshoot para números/pills (doc 03 §7 "0.8→1.06→1.0") */
  pop: { damping: 12, stiffness: 200, mass: 1 },
} as const;

// --- Easings (bezier exactos de los docs) ----------------------------------
// Se pasan a interpolate({ easing }). Los valores van en los comentarios
// porque Easing.bezier se construye dentro de cada componente (necesita el
// import de 'remotion'). Aquí quedan como referencia central:
//   easeOutExpo (zoom-out corazón, doc 04 §2)  → Easing.bezier(0.16, 1, 0.3, 1)
//   micro-zoom del hook (doc 04 §1)            → Easing.bezier(0.33, 0, 0.67, 1)
export const BEZIER = {
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  microZoom: [0.33, 0, 0.67, 1] as const,
} as const;

// --- Paleta por mundo (hex LITERALES de los docs) --------------------------
export const COLORS = {
  // Mundo A · Talking-head / Vox (doc 02)
  royalBlue: '#2B4FE0', // keyword sobre bloque azul (captionKelly)
  captionWhite: '#FFFFFF',
  captionCtx: 'rgba(255,255,255,0.6)', // palabras de contexto (doc 02 §1.1)

  // Mundo B · Caption cinematográfico AE (doc 04)
  goldBright: '#E8A24C', // keyword serif naranja (brillante)
  goldMuted: '#D9A46E', // "gris-naranja" del hook "Perfect Sleep"
  creamHi: '#F5EEE1', // silk arriba
  creamLo: '#E7D8BE', // silk abajo
  inkWarm: '#2B2118', // tinta cálida oscura

  // Mundo C · SaaS claro (doc 03)
  ink: '#0B0B0C', // negro casi puro (números/titulares)
  inkNavy: '#14243F', // azul-tinta (labels de chapter)
  inkSoft: '#55606E', // gris medio
  bgBlueTop: '#EAF3FF',
  bgBlueBot: '#B9D6FF',
  halftone: '#D9DEE6',
  accentBlue: '#2E7BFF', // keyword resaltada
  checkGreen: '#27C46B',
  amber: '#F5A623', // anillo "Time left"
  gold: '#FFC400', // loaders / dígitos de reloj
  pillDark: '#161616',
  pillDark2: '#2A2A2E',
  chip1: '#4A90E2',
  chip2: '#E24A6A',
  chip3: '#FF9A5A',
  chip4: '#A67CF0',
  neonCyan: '#31E0F0',
  neonBlue: '#3A6BFF',
  neonRed: '#FF2D2D',
  splitLight: '#DCEBFF',
  splitDark: '#05070E',

  // Mundo D · All-in-one cine (doc 05)
  glowYellow: '#F5C518', // views
  glowRed: '#E01010', // subs / caja de resalte
  lime: '#7CFC00', // silueta "?", BEFORE, glow
  cyan: '#00BFD8',
  arrowRed: '#FF2D2D',
  demoGreen: '#16C46A',
} as const;

/** Sombra de texto estándar de los captions (doc 02 §7, doc 04 §5). */
export const TEXT_SHADOW = '0 3px 10px rgba(0,0,0,0.55)';

/** Lista corta de stopwords ES/EN para elegir la keyword de un caption. */
export const STOPWORDS = new Set([
  'a', 'e', 'o', 'u', 'y', 'de', 'la', 'el', 'en', 'que', 'un', 'una', 'unos',
  'unas', 'lo', 'los', 'las', 'mi', 'tu', 'su', 'con', 'por', 'para', 'se',
  'al', 'del', 'te', 'me', 'le', 'les', 'es', 'ya', 'no', 'si', 'sí', 'the',
  'a', 'an', 'of', 'to', 'in', 'on', 'and', 'is', 'it', 'you', 'your',
]);
