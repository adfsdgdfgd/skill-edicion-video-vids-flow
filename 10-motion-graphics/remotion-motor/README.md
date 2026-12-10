# MOTOR-REMOTION

> **Nota de esta skill:** los comentarios del código citan «doc 02–05» y `pack-disenos.html`: son los estudios internos de 4 videos virales de los que salieron los valores (colores, springs, tiempos). Esos documentos no se incluyen; el resumen útil está en `../catalogo-componentes.md`, `../estilo-vox.md` y `../editor-dopaminico.md`. `node_modules/` y `out/` no se suben a git.


Motor de video **por código** que convierte el *Pack de Diseños* (11–12 overlays
recreados 1:1 en `PACK-DISENOS/pad-disenos.html`) en **componentes React
parametrizados de Remotion** + un **mapper** que lee el transcript de un avatar y
arma el plan de escenas automáticamente — como haría un editor de alto nivel.

```
transcript.json ──planFromTranscript()──▶ ScenePlan (JSON) ──Root.tsx/<Sequence>──▶ MP4
   voz+timecodes        mapper.ts            plan.ejemplo.json      REGISTRY name→React
```

Todo el estilo (hex, tamaños, springs, easings) sale **literal** de los docs
`02`–`05` y del pack HTML. Cero imágenes generadas salvo dos casos marcados.

---

## Estructura

```
MOTOR-REMOTION/
├─ components/          # 12 componentes .tsx (uno por diseño del pack)
│  ├─ CaptionKelly.tsx      TimerBadge.tsx     HookCaption.tsx    ObjectHero.tsx
│  ├─ NumberChapter.tsx     ChecklistPills.tsx NumberedStepChips.tsx VsCompare.tsx
│  ├─ NumberRevealGlow.tsx  HighlightBox.tsx   ArrowCallout.tsx   BigWordBeat.tsx
│  └─ index.ts             # barrel + REGISTRY (component-name → React component)
├─ theme.ts             # tokens compartidos: COLORS, FONTS, SPRINGS, BEZIER (hex/timings exactos)
├─ assets.ts            # resolveAsset() (URLs / rutas absolutas / public/)
├─ types.ts             # ScenePlan, SceneClip, TranscriptWord, MusicNote
├─ mapper.ts            # planFromTranscript(transcript, opts) + classifyLine()
├─ Root.tsx             # Composition "MotorPlan": mapea ScenePlan → <Sequence>
├─ index.ts             # registerRoot(RemotionRoot)  (entry de Remotion)
├─ transcript.ejemplo.json  # 15 palabras con timecodes
├─ plan.ejemplo.json        # el ScenePlan que produce el mapper con ese input (generado, no a mano)
├─ package.json / tsconfig.json
└─ README.md
```

---

## Instalación

### A) Standalone (esta carpeta)

```bash
cd MOTOR-REMOTION
npm install                 # remotion 4.0.484, react 18, @remotion/cli, tsx, typescript
npm run studio              # abre Remotion Studio con la composición "MotorPlan"
npm run render              # renderiza plan.ejemplo.json → out/video.mp4
npm run plan                # (regenera plan.ejemplo.json desde transcript.ejemplo.json)
npm run typecheck           # tsc --noEmit
```

### B) Dentro de `OpenMontage/remotion-composer`

El motor está escrito con las **mismas convenciones** que ese repo (Remotion
4.0.484, interfaces TS + `defaultProps`, `useCurrentFrame`/`spring`/`interpolate`,
`resolveAsset`, sin CSS transitions). Para integrarlo:

1. Copia `MOTOR-REMOTION/components/*` a `src/components/` (o déjalo como subcarpeta).
2. Copia `theme.ts`, `assets.ts` (o reusa el `resolveAsset` que ya existe en
   `Explainer.tsx`), `types.ts`, `mapper.ts`.
3. En el `Root.tsx` del repo añade la `<Composition id="MotorPlan" …>` de este
   `Root.tsx` (mismo patrón `calculateMetadata` que ya usan).
4. `npm run studio` del repo la mostrará junto a las demás.

> No toca ni rompe nada del repo existente: son archivos nuevos.

---

## Cómo funciona el mapper (heurísticas)

`planFromTranscript(transcript, opts)` en `mapper.ts`:

1. **Agrupa palabras en líneas** por pausa (`gap > lineGapSeconds`, default 0.35 s)
   o al llegar a `maxWordsPerLine` (4, como el preset Submagic "Kelly 2").
2. **Clasifica cada línea** (`classifyLine`). El orden de los `if` **es** la
   prioridad; la primera que hace match gana.
3. **Fusiona respiros** consecutivos (`captionKelly`) hasta `maxSceneSeconds`
   (6 s) para acercarse a la cadencia "cambio de elemento cada 4–6 s".
4. **Duración por gap-fill**: cada escena aguanta hasta que empieza la siguiente
   (las pausas = "return to face"). El último clip suma `tailSeconds` (1 s).
5. **Reglas duras del sistema**: alterna VALOR/RESPIRO, **un solo acento por
   escena** (`clip.accent`), y anota **música a −20 dB** en `plan.music`.

### Tabla: línea de transcript → componente

| Si la línea… (prioridad ↓) | Detección (keywords/regex) | Componente | Acento |
|---|---|---|---|
| nombra **tiempo / urgencia** | `mm:ss`, `minutos`, `horas`, `segundos`, `reloj` | **timerBadge** | `#F5A623` |
| **compara dos lados** | `vs`, `versus`, o `antes`+`después` juntos | **vsCompare** | `#3A6BFF` |
| trae **cifra de prueba social** | `500M`, `5k`, `millones`, `views`, `subs`, `seguidores` | **numberRevealGlow** | `#F5C518` |
| **enumera ≥2 ítems** con proceso | comas/`y` + `paso`,`luego`,`primero`,`etapa` | **numberedStepChips** | `#4A90E2` |
| **enumera ≥2 ítems** (beneficios) | comas/`y` (sin marcadores de proceso) | **checklistPills** | `#27C46B` |
| **señala un dato exacto** | `este número`, `exacto`, `esta cifra`, `justo aquí` | **highlightBox** | `#E01010` |
| trae **un número** (paso/capítulo) | dígito o `uno..diez`, `capítulo`, `parte` | **numberChapter** | `#F5A623` |
| es un **beat before/after** | `antes`, `después`, `before`, `after` (un lado) | **bigWordBeat** | `#7CFC00` |
| es **deíctica** ("show don't tell") | `mira`, `aquí`, `fíjate`, `observa`, `look`, `here` | **arrowCallout** | `#FF2D2D` |
| presenta un **objeto/producto** | `producto`, `presento`, `conoce` | **objectHero** ⚠asset | `#E8A24C` |
| tiene **carga emocional** | `imagina`, `secreto`, `nunca`, `increíble`, `brutal`, `error`, `transforma`, `cambia` | **hookCaption** | `#E8A24C` |
| **nada de lo anterior** (respiro) | — | **captionKelly** | `#2B4FE0` |

Opciones (`PlanOptions`): `fps` (30), `width` (1080), `height` (1920),
`lineGapSeconds` (0.35), `maxWordsPerLine` (4), `wordsPerPage` (4),
`mergeBreaths` (true), `maxSceneSeconds` (6), `tailSeconds` (1), `musicGainDb` (−20).

### Ejemplo verificado

`transcript.ejemplo.json` (15 palabras) produce `plan.ejemplo.json` (**generado
corriendo el mapper**, no a mano): 4 clips, 238 frames (7.93 s) —
`captionKelly` (respiro, L1+L2 fusionadas) → `hookCaption` ("secreto") →
`captionKelly` (respiro) → `numberChapter` (1 / "paso", `timeLeftProgress` 0.71).

---

## Catálogo de componentes

| Componente | Video | Cuándo usarlo | Acento | Asset |
|---|---|---|---|---|
| `CaptionKelly` | 02 | Base que nunca se apaga; sobre el avatar todo el video | `#2B4FE0` | — |
| `TimerBadge` | 03 | Urgencia/tiempo o contador de reto (lower-third) | `#F5A623` | — |
| `HookCaption` | 04 | Hook de apertura y frases de alto impacto emocional | `#E8A24C` | — |
| `ObjectHero` | 04 | Presentar concepto físico (producto/objeto) con zoom-out | `#E8A24C` | **PNG** |
| `NumberChapter` | 03 | Abrir capítulo/paso numerado | `#F5A623` | — |
| `ChecklistPills` | 03 | Enumerar beneficios/features; rematar con "todo" | `#27C46B` | — |
| `NumberedStepChips` | 03 | Proceso de 3–5 pasos en una toma | `#4A90E2` | — |
| `VsCompare` | 03 | Contraste "viejo vs nuevo" / antes-después espacial | `#3A6BFF` | — |
| `NumberRevealGlow` | 05 | Dato-gancho con curiosity gap ("?") → cifra con glow | `#F5C518` | opcional |
| `HighlightBox` | 05 | Señalar el número/palabra exacta en una captura | `#E01010` | opcional |
| `ArrowCallout` | 05 | Flecha que apunta a un ejemplo real en pantalla | `#FF2D2D` | — |
| `BigWordBeat` | 05 | Marcar cada golpe narrativo (BEFORE/AFTER, TRUCO…) | `#7CFC00` | — |

Todos usan `useCurrentFrame` + `interpolate`/`spring`/`Easing` con las configs de
los docs (p.ej. captions `spring{damping:15,stiffness:140,mass:0.7}`; zoom-out
`Easing.bezier(0.16,1,0.3,1)`), props tipadas y **re-coloreables por JSON**.

---

## Fuentes (tipografías)

`theme.ts` define **font-stacks CSS con fallback**, no carga fuentes. Para
fidelidad exacta instala y carga las familias reales con `@remotion/google-fonts`
(ya está en el repo OpenMontage), por ejemplo:

```ts
import { loadFont as loadPoppins } from '@remotion/google-fonts/Poppins';
import { loadFont as loadGaramond } from '@remotion/google-fonts/EBGaramond';
```

Familias objetivo: **Poppins** (captions Kelly), **Archivo Black** (números/
titulares), **Creato Display** (palabras AE; fallback Poppins), **EB/Apple
Garamond *Italic*** (keyword naranja), **JetBrains Mono** (timers), **Press
Start 2P** (card VS). Si no están instaladas, Chromium cae al fallback y el
render **no se rompe** (solo cambia la tipografía).

## Validación (opcional, recomendado)

El `REGISTRY` usa `React.FC<any>` a propósito: el `ScenePlan` llega como JSON. Si
lo vas a recibir de una fuente no confiable, valida cada `clip.props` con **zod**
en el borde (una schema por componente) antes de renderizar. No se incluye para
no añadir dependencia; el patrón encaja en `classifyLine`/`Root`.

---

## ✅ Verificado vs. ⚠ PENDIENTE-VERIFICAR

**Verificado en esta entrega:**
- `tsc --noEmit` pasa **sin errores** contra `remotion@4.0.484` + `react@18`
  (imports correctos, APIs reales de Remotion, componentes cerrados, tipos
  coherentes). No se inventó ninguna API.
- `mapper.ts` **corre** y es **determinista**: `transcript.ejemplo.json` →
  `plan.ejemplo.json` (238 frames) regenera **idéntico** (`npm run plan`).

**⚠ PENDIENTE-VERIFICAR (no ejecutado aquí):**
1. **Render real a MP4** (`remotion render`). Requiere `@remotion/cli` +
   descarga de Chromium headless; **no se corrió**. El look de cada componente
   (springs/keyframes) está calibrado a los docs pero **no se validó
   visualmente** frame a frame en Studio.
2. **Fuentes exactas**: sin instalar `@remotion/google-fonts` se usa el
   fallback CSS (ver "Fuentes"). Verificar que las familias carguen y midan
   como en la referencia.
3. **Assets externos**: `ObjectHero` necesita un **PNG con alpha** del objeto
   (si falta, cae a un orb CSS). El "texto detrás del sujeto" del doc 04 y los
   fondos de `NumberRevealGlow`/`HighlightBox` (capturas) requieren imágenes
   reales; con placeholders funcionan pero no son la pieza final.
4. **Simplificación de una sola pista**: el `ScenePlan` es **lineal** — cada
   línea del transcript = una escena secuencial. En la edición real de
   referencia, los *inserts* de VALOR **se superponen** sobre el caption/rostro
   continuo (dos pistas). Aquí, mientras una escena de VALOR está en pantalla,
   no se renderiza el caption encima. Un render de **dos pistas** (avatar +
   captions siempre visibles, inserts como overlay con z-index) queda como
   siguiente paso.
5. **Sincronía audio**: el mapper posiciona por los timecodes del transcript,
   pero **no mezcla audio** (voz/música). La nota `−20 dB` es informativa; la
   mezcla se hace en el render (capa `<Audio>`) o en el DAW.
6. **Heurísticas del clasificador**: afinadas con listas de keywords ES/EN;
   textos reales pueden necesitar ampliar los regex de `classifyLine`
   (especialmente listas, que exigen comas/`y` para no fabricar ítems).
