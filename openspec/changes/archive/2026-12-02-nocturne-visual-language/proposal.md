# Proposal

## Why

Las imágenes de referencia de Cenizas (`/dispositivos/umbral-vision/`) muestran una estética muy distinta a los efectos actuales: monocromo lila/blanco, línea y partícula ultrafina, glow, feedback y alto detalle. No son capturas literales del generador p5: el `tunnel` actual dibuja elipses simples, el `mandala` hexágonos rellenos y el `fractal` ramas básicas. La brecha es de **lenguaje visual**, no de parámetros.

Para acercarnos hay que agregar una capa de estilo global (duotono Nocturne + post) y variantes con técnicas de línea/partícula fina. Este change define el roadmap completo y arranca por la fase de mayor impacto: Nocturne + `vortex`.

## What Changes

- **Fase 1 — Nocturne + Vortex**
  - Grade duotono por escena (sombra, medio, highlight) aplicado en el composite.
  - Estilo Nocturne con bloom, grano, viñeta, aberración y feedback más altos.
  - Selector de estilo (`Natural` / `Nocturne`) persistente.
  - El `post` de la escena se aplica por encima del post del efecto, y viaja en presets/share.
  - Nueva variante `vortex` de Fluid Fields: disco espiral de partículas finas con estelas.
- **Fase 2 — Line Lattice**
  - Efecto GPU `lineLattice` en Kinetic Geometry: flor de la vida, retícula
    hexagonal y mándala de líneas finas aditivas con antialias y glow.
  - Techo de feedback por efecto para que Nocturne no disuelva la geometría.
- **Fase 3 — Lightning**
  - Efecto GPU `lightning` en Fractal Growth: árbol recursivo con ramas
    laterales, jitter coherente y pulso de energía.
  - Blending MAX para que las bifurcaciones no se saturen en blanco.
- **Fase 4 — Datamosh**
  - Variante `datamosh` de Temporal Veil: UV cuantizada en bloques, filas
    desplazadas, feedback pixelado y scanlines.
- **Fase 5 — Bioweb**
  - Efecto GPU `bioweb` en Organic Structures: Voronoi doble, filamentos y
    máscara orgánica.
- **Fase 6 — Pack curado y catálogo Nocturne**
  - Diez escenas curadas para preset.
  - UI filtrada al catálogo Nocturne; los efectos p5 viejos quedan en código.
  - Archivo y limpieza de presets viejos al primer arranque.
- **Fase 7 — Burst**
  - Efecto GPU `burst` de Kinetic Geometry: estallido radial de rayos, anillo
    y partículas polares.
  - Preset curado y thumbnail real.
- **Fase 8 — Arcs**
  - Efecto GPU `arcs` de Kinetic Geometry: arcos espirales en dos escalas.
  - Preset curado y thumbnail real.
- **Fase 9 — Nebula**
  - Efecto GPU `nebula` de Fluid Fields: gas fbm, filamentos y estrellas.
  - Preset curado y thumbnail real.
- **No BREAKING**: escenas y presets sin estilo siguen en `Natural`.

## Capabilities

### New Capabilities

- `visual-style`: estilos visuales por escena, grade duotono, post y persistencia/share.

### Modified Capabilities

- `visual-families`: agrega `vortex` y declara las variantes Nocturne planificadas como no disponibles hasta su implementación.

## Impact

- `src/scene/Scene.js`: post duotono por defecto y normalización.
- `src/scene/styles.js` (nuevo): presets Natural/Nocturne y aplicación a escenas.
- `src/engine/core/PostPipeline.js` y `shaders/post.js`: uniforms y ramp duotono.
- `src/engine/UmbralEngine.js`: merge del `scene.post` con el post del efecto.
- `src/engine/effects/FluidFields.js`: variante `vortex`.
- `src/engine/effects/LineLattice.js`, `src/engine/math/latticeGeometry.js`,
  `src/engine/shaders/lattice.js`: efecto `lineLattice`.
- `src/engine/effects/Lightning.js`, `src/engine/math/lightningGeometry.js`,
  `src/engine/shaders/lightning.js`: efecto `lightning`.
- `src/engine/shaders/temporal.js`: branch `uVariant == 4` para datamosh.
- `src/engine/effects/Bioweb.js`, `src/engine/shaders/bioweb.js`: efecto
  `bioweb`.
- `src/engine/effects/Burst.js`, `src/engine/shaders/burst.js`: efecto `burst`.
- `src/engine/effects/Arcs.js`, `src/engine/shaders/arcs.js`: efecto `arcs`.
- `src/engine/effects/Nebula.js`, `src/engine/shaders/nebula.js`: efecto
  `nebula`.
- `src/scene/families.js`: variantes `vortex`, `lineLattice`, `lightning`,
  `datamosh`, `bioweb` y catálogo `NOCTURNE_CATALOG`.
- `src/scene/curated.js`: pack curado de diez escenas Nocturne.
- `src/ui/presets.js` y `src/ui/studio.js`: instalación idempotente, archivo y
  limpieza de presets viejos; catálogo de UI filtrado.
- `src/ui/sceneControls.js` y `src/ui/studio.js`: selector de estilo.
- Tests y `docs/ENGINE.md`, `CHANGELOG.md`.
