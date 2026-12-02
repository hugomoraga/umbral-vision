# Umbral Vision — Generative Visual Engine (v0.9)

Estado: **Slices 1–7 + studio UI + motor de audio con kick/tempo (v0.9)**.
Cuatro familias GPU (**Fluid Fields**, **Organic Structures**, **Mathematical Forms**,
**Temporal Systems**) más **Line Lattice**, **Burst** y **Arcs** en Kinetic
Geometry, **Lightning** en Fractal Growth, **Bioweb** en Organic Structures y
**Nebula** en Fluid Fields. Los 15 efectos p5 siguen
funcionando sin cambios.

![Studio](media/studio.png)

---

## 1. Decisiones arquitectónicas

| Decisión | Por qué |
|---|---|
| **WebGL 2 + GLSL ES 3.00, sin Three.js** | El primer efecto necesita un renderer mínimo (fullscreen quad, instancing, FBOs). Three.js sumaría ~150 KB y un modelo de escena que todavía no usamos. Se puede adoptar después si aparecen escenas/cámaras complejas. |
| **Motor paralelo, no reescritura** | Los 15 efectos p5 y la UI están estables y testeados. El motor nuevo se activa solo para efectos GPU; cero regresiones. |
| **JS + JSDoc, esbuild** | El paquete publica ESM/CJS con esbuild. Migrar a TS/Vite ahora obligaría a tocar build, tests y consumidores. El contrato está tipado con JSDoc y es migrable sin cambiar APIs. |
| **Efectos con scene target propio + post compartido** | Cada efecto controla su dibujo; bloom/tonemap/grano son responsabilidad del engine. Evita duplicar pipelines. |
| **Simulación de partículas en GPU (MRT ping-pong)** | Posición y velocidad viven en texturas `RGBA32F` (fallback `RGBA16F`); la CPU solo inicializa una vez. |
| **Canvas separado del de p5** | p5 no puede ceder su contexto 2D. Se oculta el canvas inactivo y la captura PNG elige el visible. |
| **Sin WebGPU todavía** | WebGL 2 cubre el objetivo y tiene soporte universal. La interfaz `Renderer`/`Effect` permite un backend WebGPU futuro. |

## 2. Arquitectura

```
src/audio/
  audio-map.json           configuración de reacción musical
  audioConfig.js           fetch + merge + overrides
  motion.js                spring-damper compartido + fase de flujo

src/engine/
  UmbralEngine.js          loop, ciclo de vida, audio, métricas, calidad
  registry.js              catálogo GPU + preview 2D para thumbnails
  core/
    Renderer.js            WebGL2, canvas, DPR, resize, resolución adaptativa
    Program.js             compile/link + uniformes tipados
    Geometry.js            fullscreen quad + sprite instanciado
    RenderTarget.js        FBO/color texture (rgba8/16f/32f) + soporte
    PostPipeline.js        bright pass → bloom multi-mip → composite
    Quality.js             perfiles lite/high/ultra + adaptativo
  shaders/
    common.js              simplex 3D, curl noise, paletas, ACES
    fluid.js               update (sim) + vertex/fragment de partículas
    post.js                bright/blur/copy/composite/mix (cross-fade)
  effects/
    Effect.js              contrato + schema de parámetros
    FluidFields.js         membrana de partículas GPU
    OrganicStructures.js   mesh orgánico con displacement
    MathematicalForms.js   Mandelbulb raymarched
    TemporalVeil.js        feedback de framebuffer
    LineLattice.js         líneas finas instanciadas (flor/retícula/mándala)
    Lightning.js           árbol fractal de ramas eléctricas
    Bioweb.js              red celular Voronoi con filamentos
    Burst.js               estallido radial de partículas y rayos
    Arcs.js                arcos espirales concéntricos
    Nebula.js              nebulosa de gas y partículas
  shaders/
    organic.js             vertex displacement + Fresnel/venas
    mathematical.js        SDF + ray marching
    temporal.js            acumulación / estelas
    lattice.js             quads de línea + núcleo/halo + antialias
    lightning.js           jitter coherente + pulso de energía
    bioweb.js              Voronoi doble + máscara orgánica
    burst.js               rayos radiales + anillo + partículas
    arcs.js                arcos espirales en dos escalas
    nebula.js              gas fbm + filamentos + estrellas
  math/
    mat4.js                perspective/lookAt/multiply
    organicGeometry.js     torus knot procedural (testeable)
    latticeGeometry.js     segmentos de flor/retícula/mándala (testeable)
    lightningGeometry.js   árbol fractal recursivo (testeable)
    random.js              mulberry32 + hash determinista
  core/Mesh.js             VAO/VBO indexado
```

### Contrato de efecto

```js
class Effect {
  static schema = { /* { type, default, min, max, label } */ };
  initialize();
  update(dt, audioFeatures);
  render(renderer);          // dibuja en this.sceneTarget
  setParameters(patch);      // valida/clampea, devuelve cambiados
  getParameters();           // copia serializable
  getPostParams();           // bloom/exposure/…
  onResize(width, height);
  dispose();
}
```

Cualquier efecto nuevo (Organic Structures, Mathematical Forms, Temporal) implementa
esto y se registra en `ENGINE_EFFECTS`; la UI no necesita cambios.

### Flujo por frame

```
rAF
 └─ UmbralEngine.frame(now)
     ├─ tickAudio() → AudioReactive (FFT, bandas, RMS, beat, smoothing)
     ├─ effect.update(dt, features)
     │    └─ FluidFields: simulación GPU (MRT ping-pong) + cámara
     ├─ effect.render(renderer)
     │    └─ sceneTarget (RGBA16F): partículas aditivas con motion stretch
     ├─ PostPipeline.render(scene, canvas)
     │    ├─ bright pass (½ res)
     │    ├─ blur separable multi-mip (½, ¼, ⅛)
     │    └─ composite: HDR + bloom + ACES + gamma + viñeta + grano + aberración
     └─ métricas + resolución adaptativa
```

## 3. Fluid Fields

### Técnica

1. **Distribución sobre una membrana paramétrica**: cada texel es una partícula con
   posición inicial sobre un cilindro abierto plegado (`radius = f(v) + sin(3θ+2v)…`),
   con `u` desplazada por fila (golden-ratio) para romper la costura.
2. **Curl noise de 2 octavas** (potencial 3D por diferencias finitas): campo sin
   divergencia; el tejido fluye sin colapsar.
3. **Domain warping**: el punto donde se evalúa el ruido se deforma con el tiempo y
   con los medios del audio.
4. **Spring hacia el home**: `accel += (home - pos) * spring`. Esto es lo que evita
   "partículas aleatorias flotando": la superficie se mantiene y respira.
5. **Beat**: impulso radial que atraviesa la membrana.
6. **Vida cíclica** con fade-in/out y respawn sobre el home → sin saltos.
7. **Render instanciado** (un quad por partícula, `gl_InstanceID` + `texelFetch`),
   estirado según la velocidad proyectada + tangente de la membrana, color por
   profundidad/parámetro, blending aditivo HDR.
8. **Bloom** sobre umbral suave + tonemap ACES; la atmósfera y la viñeta dan volumen.

### Parámetros (runtime, serializables)

`density`, `speed`, `amplitude`, `complexity`, `turbulence`, `hue`, `saturation`,
`glow`, `particleSize`, `bloom`, `exposure`, `audio`, `seed`.

```js
import { startVisualizer, setEffectParameters, getEffectParameters } from '@kndl/umbral-vision';
startVisualizer('fluidFields');
setEffectParameters({ speed: 1.4, hue: 0.03, density: 0.7 });
console.log(getEffectParameters());
```

Cambiar `seed` reconstruye la membrana (reproducibilidad). El resto es live.

### Variación cromática

El mismo efecto con `hue: 0.035`, `seed: 47`:

![Fluid Fields ámbar](media/fluid-fields-amber.png)

## 4. Las familias GPU

| Efecto | Familia | Técnica matemática / gráfica |
|---|---|---|
| `fluidFields` | Fluid Fields | partículas GPU, curl noise, domain warping, spring-to-surface |
| `organicStructures` | Organic Structures | superficie paramétrica (torus knot), displacement, Fresnel |
| `mathematicalForms` | Mathematical Forms | Mandelbulb raymarched, SDF, gradiente, oclusión |
| `temporalVeil` | Temporal Systems | ping-pong de framebuffer, acumulación, estelas |
| `lineLattice` | Kinetic Geometry | segmentos instanciados, antialias analítico, glow aditivo |
| `lightning` | Fractal Growth | árbol fractal recursivo, jitter coherente, MAX blending |
| `bioweb` | Organic Structures | Voronoi doble, filamentos, máscara orgánica |
| `burst` | Kinetic Geometry | rayos radiales, anillo y partículas polares |
| `arcs` | Kinetic Geometry | arcos espirales en dos escalas |
| `nebula` | Fluid Fields | gas fbm, filamentos y estrellas |

### Organic Structures

Mesh generado en CPU (`src/engine/math/organicGeometry.js`): trefoil knot con tubo
orgánico, torsión y pliegues deterministas por seed. El vertex shader desplaza cada
vértice por la normal con fbm 3D + audio; el fragment shader compone venas, Fresnel,
diffuse/backlight y capas translúcidas aditivas. No usa partículas ni ray marching.

![Organic Structures](media/organic-structures.png)

### Mathematical Forms

Mandelbulb en un fragment shader: SDF iterativo, ray marching con presupuesto de
pasos según perfil/detalle, normales por gradiente tetraédrico, oclusión aproximada
por número de pasos de marcha y acumulación de aura volumétrica. La potencia del
fractal y el warp responden al audio.

![Mathematical Forms](media/mathematical-forms.png)

### Temporal Systems

Dos render targets HDR en ping-pong. Cada frame muestrea el anterior con zoom,
rotación, aberración y distorsión por ruido, lo atenúa (`decay`) y le suma emisores
de filamentos radiales. El resultado expone el target recién escrito como escena
para el post-proceso compartido.

![Temporal Veil](media/temporal-veil.png)

## 5. Transiciones (cross-fade GPU)

`PostPipeline` incluye un pase `mix` que combina dos scene targets antes del bright
pass/bloom. El engine mantiene el efecto saliente vivo durante la transición,
actualiza y renderiza ambos, y aplica smoothstep al `uMix`.

```js
engine.setEffect('organicStructures', undefined, { transitionMs: 1000 });
```

- Cambio entre efectos GPU: 1 s por defecto.
- GPU → p5 y p5 → GPU: instantáneo (no comparten pipeline).
- La UI/auto-transición lo usan automáticamente.
- `transitioning` y progreso visibles en `getEngineStats()`.

![Cross-fade Fluid → Organic](media/crossfade.png)

## 6. Audio → visual (v0.8)

### Detector y sincronía

- Kick: spectral flux en **35–120 Hz**, umbral adaptativo, refractario configurable
  (mínimo adaptativo de 0.85 × negra para evitar dobles onsets).
- Tempo: intervalos entre kicks plegados al rango 80–180 BPM, mediana + MAD para
  confianza. BPM manual posible.
- Modos: `grid` (4/4), `kick` (onset real), `off`.
- Trigger visual con **latencia configurable** (28 ms por defecto).
- Un onset no mueve la geometría: genera una señal `kickTrigger` que el efecto
  convierte en **impulso físico** (spring-damper).

### Features

| Feature | Uso |
|---|---|
| `bassBody` | respiración lenta, escala y cuerpo |
| `midFlow` | ondulación/torsión continua, fase viajera |
| `highShimmer` | porosidad, shimmer y micro-desplazamiento |
| `kick` | envelope lento del golpe (cuerpo / retumbe) |
| `kickFlash` | transiente rápido para bloom/exposición |
| `kickTrigger` / `kickStrength` | evento de golpe |
| `bpm` / `beatPhase` / `tempoConfidence` | grilla e indicadores UI |
| `rms` | volumen absoluto |

### Configuración: `src/audio/audio-map.json`

Todos los valores abstractos viven en el JSON:

```json
{
  "sync": { "mode": "grid", "bpm": "auto", "fallbackBpm": 128,
            "minBpm": 80, "maxBpm": 180, "visualLatencyMs": 28 },
  "kick": { "rangeHz": [35, 120], "refractoryMs": 180, "threshold": 1.55,
            "minFlux": 0.006, "sensitivity": 1, "depth": 0.7,
            "decaySec": 1.5, "spring": 18, "damping": 4.5,
            "cameraDolly": 0.03, "bloomPulse": 0.18 },
  "bassBody": { "attackMs": 80, "releaseMs": 800, "scale": 0.05 },
  "midFlow": { "attackMs": 120, "releaseMs": 600, "twist": 0.22,
               "waveSpeed": 0.8, "waveAmp": 0.12 },
  "highShimmer": { "attackMs": 15, "releaseMs": 180,
                   "porosity": 0.5, "microDisplace": 0.012 },
  "volume": { "exposure": 0.2, "bloom": 0.15 },
  "dynamics": { "autoGain": 0.6, "floor": 0.04 },
  "effects": {
    "fluidFields": { "kick": 1, "body": 0.7, "mid": 0.9, "high": 1 },
    "organicStructures": { "kick": 1, "body": 0.8, "mid": 1, "high": 1 },
    "mathematicalForms": { "kick": 1, "body": 0.5, "mid": 0.8, "high": 0.8 },
    "temporalVeil": { "kick": 1, "body": 0.6, "mid": 0.9, "high": 0.8 },
    "lineLattice": { "kick": 0.8, "body": 0.6, "mid": 0.9, "high": 1.2 },
    "lightning": { "kick": 1.2, "body": 0.5, "mid": 1.0, "high": 1.3 },
    "bioweb": { "kick": 1.0, "body": 0.7, "mid": 0.9, "high": 1.1 }
  }
}
```

Prioridad: defaults embebidos → `audio-map.json` → `window.UV_AUDIO_MAP` → overrides
de la UI en localStorage. El JSON se puede editar sin tocar código.

### Las familias GPU

| Familia | Kick | Graves | Medios | Agudos |
|---|---|---|---|---|
| Fluid Fields | impulso radial en la simulación + dolly de cámara | velocidad/flujo lento | turbulencia del campo | tamaño/brillo/detalle de partículas |
| Organic Structures | spring de escala + onda viajera + dolly | respiración | torsión + onda lateral | porosidad + shimmer |
| Mathematical Forms | dolly + potencia/warp | potencia fractal | roll de cámara + warp | warp de alta frecuencia |
| Temporal Veil | zoom del feedback + emisión | zoom/persistencia | rotación de estelas | aberración/detalle |

Todas comparten `AudioMotion` (spring + fase) y los gains por efecto de
`audio-map.json → effects.<efecto>`. Ninguna usa bandas crudas frame a frame.

La UI expone sincronía, BPM auto/manual, kick, retumbe, sensibilidad, torsión,
shimmer, volumen y dinámica, más BPM/fase/confianza en vivo.

![Controles de audio](media/audio-controls.png)

## 7. Studio UI (v0.7)

## 8. Escenas, familias y generación (v0.10)

### Genoma de escena

Un preset es una escena guardada; una escena generada es una escena efímera que
puede promoverse a preset. El genoma vive en `src/scene/Scene.js`:

```js
{
  schemaVersion: 2,
  id, name, createdAt, updatedAt,
  origin: 'manual' | 'generated' | 'mutated' | 'curated',
  parentId,
  effect: 'fluidFields',
  variant: 'torus',
  seed: 84721,
  params: { /* validado por el efecto */ },
  palette: { mode, hue, saturation },
  post: { bloom, exposure, vignette, grain, aberration, feedback, feedbackDecay },
  drift: { enabled, rates: { hue, warp } },
  moment: { timeOffset } | null,
  tags, favorite
}
```

- `seed` es de primer nivel: la reproducibilidad depende de ella.
- `variant` es explícita para que una escena no cambie de composición si la
  familia agrega variantes.
- `drift` separa el genoma de la evolución en vivo; `moment.timeOffset` congela
  un instante.
- Los presets anteriores (`{ effect, interval, audioEnabled, params }`) se
  migran en lectura a `schemaVersion: 2` sin perder id, nombre, fecha ni
  parámetros. La migración es idempotente (`src/ui/presets.js`).
- `setScene()`/`getScene()` están disponibles en el engine y en `Visualizer`.
  `setEffect()` sigue funcionando y construye una escena compatible.

### Familias y variantes

La familia es la identidad estable; la variante es la gramática; la escena es
la instancia. Catálogo en `src/scene/families.js`.

| Familia | Variantes |
|---|---|
| Fluid Fields | `membrane`, `torus`, `ribbon`, `smoke`, `swarm`, `vortex`, `nebula` |
| Organic Structures | `knot`, `cell`, `coral`, `biomech`, `bioweb` |
| Mathematical Forms | `mandelbulb`, `knot`, `lattice`, `orb` |
| Temporal Systems | `veil`, `echo`, `smear`, `tunnel`, `datamosh` |
| Kinetic Geometry | `tunnel`, `spiral`, `mandala`, `sacred`, `flower`, `lineLattice`, `burst`, `arcs` |
| Waves & Fields | `waves`, `glitch`, `dunes`, `interference` |
| Fractal Growth | `tree`, `glitch`, `coral`, `tendril`, `lightning` |
| Clásicos | `matrix`, `glitch`, `melt`, `yinYang` |

Todas las variantes declaradas están implementadas y disponibles en el sampler:
el roadmap Nocturne (`vortex`, `lineLattice`, `lightning`, `datamosh`,
`bioweb`) está completo.
En GPU, Fluid cambia la geometría inicial de partículas, Organic cambia el
mesh, Math y Temporal cambian branches del shader. En p5, la variante viaja en
`config.variant` y cada efecto ajusta composición, paleta y movimiento.

### Estilo Nocturne (v0.11)

La escena puede declarar un estilo visual en `palette.mode` y `post`:

- `natural`: conserva el post propio del efecto.
- `nocturne`: ramp duotono de tres paradas (sombra, medio, highlight), bloom y
  feedback altos, grano/viñeta marcados, pensado para el look monocromo
  lila/blanco de las referencias de Cenizas.

`PostPipeline` aplica el ramp sobre la luminancia final; `UmbralEngine` sólo usa
el `post` de la escena cuando hay un estilo explícito (así no pisa el post de
cada efecto en Natural). En p5, que no pasa por el post del engine, se usa un
filtro CSS monocromo aproximado.

La variante `vortex` es un disco de 9 brazos espirales dibujado desde su
geometría de `home`; el audio rota/pulsa la estructura sin que el flujo disuelva
los brazos. El estilo Nocturne + vortex es la aproximación de Fase 1 al túnel de
la referencia.

### Line Lattice (Fase 2)

`lineLattice` es un efecto GPU propio dentro de Kinetic Geometry. Genera
segmentos 2D deterministas en `src/engine/math/latticeGeometry.js` con tres
patrones: flor de la vida (`flower`), retícula hexagonal (`geometry`) y mándala
(`mandala`). Cada segmento se dibuja como un quad instanciado; el vertex shader
lo expande en píxeles y el fragment usa un núcleo con antialias analítico más un
halo gaussiano. El bloom del post convierte el conjunto en filamentos.

El efecto declara `feedbackCap: 0.12`: aunque la escena Nocturne pida más
feedback, el engine limita el arrastre para que la geometría no se disuelva en
una nube. El reveal inicial dibuja las líneas en orden; `density` descarta
líneas al azar para conservar el círculo exterior.

### Lightning (Fase 3)

`lightning` es un efecto GPU de Fractal Growth. `lightningGeometry.js` genera un
árbol recursivo: varias raíces, tronco con zigzag y ramas laterales irregulares
que se subdividen hasta la profundidad elegida. Cada segmento se dibuja como un
quad instanciado, con grosor decreciente hacia las puntas. El vertex shader
aplica un jitter coherente por posición (los extremos compartidos se mueven
juntos, las ramas no se cortan) y el fragment suma un pulso de energía que
recorre el árbol.

El render usa `gl.MAX` en vez de blending aditivo: así las bifurcaciones no se
suman hasta formar un blob blanco. El Nocturne lo tiñe de lila/blanco y el
`feedbackCap: 0.1` evita que el arrastre lo convierta en humo.

### Datamosh (Fase 4)

`datamosh` es una variante de Temporal Veil. Sobre el ping-pong de feedback,
cuantiza la UV en una grilla de bloques, desplaza filas y muestrea el frame
anterior en píxeles enteros (sin interpolación) para conservar bordes duros.
Las bandas activas, los bloques y las scanlines se generan con hashes
deterministas por seed; el audio modula el desplazamiento, el brillo y el
ruido. El contraste posterior deja el fondo negro y los bloques lila/blanco.

El bloom usa un umbral más alto que las otras variantes temporales para que
los bloques no se conviertan en manchas.

### Bioweb (Fase 5)

`bioweb` es un efecto fullscreen de Organic Structures. Calcula dos escalas de
Voronoi animadas (células grandes + filamentos finos), deforma el dominio con
simplex noise y aplica una máscara orgánica de baja frecuencia para abrir
huecos negros. Los bordes de celda se dibujan con `F2 - F1` y un halo
exponencial; los filamentos suman ruido de alta frecuencia. El audio expande la
red, mueve el warp y pulsa el glow.

### Nebula (Fase 9)

`nebula` nace del thumbnail difuso de Fluid Fields. Es un fullscreen shader en
Fluid Fields: gas fbm en dos octavas, domain warping, filamentos, núcleo y
estrellas. El audio respira la escala, mueve el warp y pulsa el glow.

### Arcs (Fase 8)

`arcs` nace del thumbnail temporal de arcos. Es un fullscreen shader en Kinetic
Geometry: anillos finos cortados por una fase que gira con el radio, en dos
escalas, más núcleo. La torsión y el audio abren o cierran la espiral.

### Burst (Fase 7)

`burst` nace del thumbnail radial de Mathematical Forms. Es un fullscreen
shader en Kinetic Geometry: rayos finos, anillo de partículas, puntos polares y
núcleo brillante. El warp angular y la rotación lenta lo mantienen vivo sin
perder el centro; el audio abre la estructura y pulsa el glow.

### Roadmap Nocturne

- Fase 2 (implementada): `lineLattice` (mandalas/geometría de líneas aditivas).
- Fase 3 (implementada): `lightning` (ramas recursivas con glow).
- Fase 4 (implementada): `datamosh` (bloques desplazados sobre feedback).
- Fase 5 (implementada): `bioweb` (red celular/Voronoi con filamentos).
- Fase 6 (implementada): pack curado Nocturne.
- Fase 7 (implementada): `burst`, estallido radial inspirado en el thumbnail.
- Fase 8 (implementada): `arcs`, arcos espirales inspirados en el thumbnail.
- Fase 9 (implementada): `nebula`, nebulosa difusa inspirada en el thumbnail.

### Catálogo Nocturne y pack curado (Fase 6)

La UI de Nocturne no muestra el catálogo p5 completo. El selector de efectos y
de familias usa `NOCTURNE_CATALOG` (`src/scene/families.js`), que deja visibles
solo las familias y variantes del lenguaje nuevo:

- Fluid Fields, Organic Structures, Mathematical Forms y Temporal Systems
  completas.
- Kinetic Geometry solo `lineLattice`.
- Fractal Growth solo `lightning`.

Waves & Fields y Clásicos quedan fuera de la UI, pero **el código sigue
existiendo** y las URLs viejas siguen resolviendo el efecto. El sampler
generativo también elige solo variantes del catálogo Nocturne.

`src/scene/curated.js` define el pack curado: diez escenas Nocturne (vórtice,
retícula, mándala, relámpago, datamosh, bioweb, membrana, nudo, mandelbulb y
velo). En el primer arranque del pack, `studio.js` archiva los presets que no
sean Nocturne o que usen efectos fuera del catálogo en
`umbral-vision:presets:backup`, los quita de la lista y instala las escenas
curadas de forma idempotente. Así los presets viejos no vuelven a aparecer,
pero no se pierden: quedan en la copia de seguridad.

Los thumbnails del strip son capturas reales de 160×100 en
`docs/assets/thumbs/` (una por efecto Nocturne). Si una imagen falta o falla,
el componente cae al sketch 2D de respaldo. El estilo inicial para usuarios
nuevos es Nocturne; Natural sigue disponible como experimento.

Los 15 efectos p5 históricos siguen accesibles. Los marcados como `retire` o
`merge` salen de la taxonomía principal y quedan bajo **Clásicos**; no se borra
código ni se rompen presets o enlaces.

### Generación y linaje

`src/scene/sampler.js` muestrea parámetros dentro de la gramática de cada
familia, con restricciones estéticas y PRNG determinista (`mulberry32`).
`mutateScene()` cambia 1–3 genes y conserva familia/variante por defecto;
`crossoverScenes()` combina geometría de A con paleta de B. Toda escena
generada o mutada registra `origin` y `parentId`.

### Playlist y transiciones

`src/scene/playlist.js` implementa los modos `curated`, `generative` e
`hybrid`, con ventana de no repetición, peso de favoritos y cuantización al
próximo compás/frase (`quantizeDelay`). `createSceneScheduler()` agenda los
cambios sin `setInterval` fijo: consulta BPM/fase y cae al intervalo de
respaldo si no hay audio confiable.

El cambio de escena pasa por `src/scene/transitionDirector.js`, que elige
**tipo, duración, easing y dirección** según la familia de origen/destino, el
backend y la energía musical:

- Tipos: `dissolve`, `luma`, `zoom`, `wipe`, `feedback`.
- Duraciones variables (~0.9–3.8 s); un kick o mucha energía acorta la transición.
- Evita repetir el último tipo cuando hay alternativas.
- En GPU la mezcla se resuelve en el shader de `PostPipeline`; `zoom` acerca A
  mientras B aterriza, `wipe` barre con borde suave y ruido, y `feedback` empuja
  el buffer global.
- Cambiar de variante dentro de la misma familia GPU también hace cross-fade:
  el engine recrea el efecto con el nuevo estado y mantiene la instancia
  anterior como saliente.
- Entre p5 ↔ GPU, y también p5 ↔ p5, se congela el canvas visible en un overlay
  2D (`src/ui/backendTransition.js`) que se desvanece/zoomea/barre sobre el nuevo
  backend. Nunca hay un corte seco.

La UI expone un selector **Transición**: `Auto` o un tipo fijo. En la pestaña
Presets también se pueden **exportar/importar packs** JSON de escenas.

### Memoria de escenas

`src/scene/history.js` mantiene las últimas 30 escenas con genoma y thumbnail.
La captura es retroactiva: guarda la escena visible. Los thumbnails viven en
IndexedDB (`src/scene/storage.js`) con LRU y fallback a memoria; los genomas
viven en localStorage. `src/scene/packs.js` exporta e importa packs JSON con
merge por id y resumen de agregadas/omitidas/fallidas.

Al aplicar o guardar una escena, `src/ui/sceneThumbnails.js` captura el canvas
visible en un JPEG de 160×100 máximo. La captura espera a que termine la
transición GPU (o un timeout corto en p5), se asocia a la entrada con
`attachThumbnail()` y se guarda en IndexedDB. Al recargar, `hydrateThumbnails()`
recupera las imágenes sin bloquear el arranque; el historial muestra la
miniatura o un placeholder si no existe.

### Audio fast/slow y feedback

`AudioReactive` expone ahora, por banda:

| Señal | Uso |
|---|---|
| `bassFast` / `midFast` / `highFast` | transientes y golpes |
| `bassSlow` / `midSlow` / `highSlow` | gestos y respiración |
| `waveRms` / `transient` | forma de onda temporal |
| `bassOnset` / `midOnset` / `highOnset` | onsets por banda con refractario |

La normalización es independiente por banda (`agc`) y se mezcla con una
referencia global para no aplanar la relación entre bandas. El `FeedbackStage`
de `PostPipeline` aplica zoom, rotación, warp y decay al frame anterior; el
audio modula esos parámetros desde `audio-map.json → feedback`.

El feedback corre a **media resolución** y usa un warp trigonométrico barato en
lugar de simplex noise. En el benchmark de software (SwiftShader) el overhead
medido fue ~1% en `high` y ~3.5% en `lite`, manteniendo el efecto de arrastre.
En `webglcontextrestored` las extensiones se re-adquieren y la reconstrucción se
reintenta en el siguiente frame, porque algunos drivers tardan en exponer
`EXT_color_buffer_float`.

```json
{
  "agc": { "autoGain": 0.6, "floor": 0.03, "decay": 0.996,
           "onsetThreshold": 1.6, "onsetMinFlux": 0.0015, "refractoryMs": 140 },
  "feedback": { "amount": 0.25, "decay": 0.92, "zoom": 0.5, "rotation": 0.3,
                "warp": 0.5, "bassZoom": 0.35, "midRotation": 0.4,
                "kickDecay": 0.035, "highWarp": 0.25 }
}
```
