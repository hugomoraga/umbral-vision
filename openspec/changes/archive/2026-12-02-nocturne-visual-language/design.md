# Design

## Context

Las referencias de Cenizas son arte monocromo con línea/partícula ultrafina, glow y feedback. El generador actual usa paletas HSB multicolor y formas rellenas; no alcanza con subir parámetros. La solución es una capa de estilo + variantes con técnicas específicas.

## Goals / Non-Goals

**Goals**

- Grade Nocturne global por escena, reproducible y compartible.
- Selector Natural/Nocturne en la Studio UI.
- Variante `vortex` para el túnel de partículas.
- Roadmap declarado para line lattice, lightning, datamosh y bioweb.

**Non-Goals**

- No se replica exactamente el arte de Cenizas (puede ser arte conceptual).
- No se reescribe p5 ni se agrega un lenguaje de presets tipo MilkDrop.
- No se implementan las cuatro variantes restantes en esta fase.

## Decisions

### 1. Grade duotono en el composite

`PostPipeline` recibe `duotone`, `duotoneShadow`, `duotoneMid`, `duotoneHighlight`. En el shader, después de tonemap/gamma:

```glsl
float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
vec3 ramp = mix(shadow, mid, smoothstep(0.0, 0.5, lum));
ramp = mix(ramp, highlight, smoothstep(0.5, 1.0, lum));
col = mix(col, ramp, duotone);
```

`duotone=0` deja el look original. Se aplica antes de viñeta/grano para que el grano y la viñeta también sean monocromos.

### 2. Estilos por escena

`src/scene/styles.js` define `natural` y `nocturne`:

```js
nocturne = {
  palette: { mode: 'nocturne' },
  post: {
    duotone: 0.9,
    duotoneShadow: [0.012, 0.010, 0.028],
    duotoneMid: [0.32, 0.20, 0.62],
    duotoneHighlight: [0.95, 0.93, 1.0],
    bloom: 0.92,
    grain: 0.035,
    vignette: 0.62,
    aberration: 0.012,
    feedback: 0.2,
    feedbackDecay: 0.9
  }
}
```

`applyStyleToScene(scene, styleId)` devuelve una escena nueva con `palette.mode` y `post` mergeados, conservando efecto, variante, seed y params. `natural` limpia `duotone` y deja el post del efecto.

El genoma ya tiene `post`; se agregan defaults `duotone:0` y las tres paradas al schema. Escenas viejas migran con duotone 0.

### 3. Engine: post de escena

En `renderFrame`, `basePost = { ...effect.getPostParams(), ...(currentScene?.post || {}) }`. Luego se aplica audio y `postOverrides` como hoy. Esto permite que una escena guardada reproduzca su estilo y que el estilo gane sobre el efecto.

### 4. Vortex

`createFluidHomeData` agrega el kind 5:

- `u` = ángulo espiral, `v` = radio/altura.
- Radio `0.35 + (v*0.5+0.5)*1.15`.
- Altura fina `v*0.32 + sin(angle*2)*0.06`.
- Pliegues y jitter para que no sea un anillo perfecto.

La variante se marca implementada y se agrega a la familia. El look fino se completa con `duotone` + feedback alto + bloom.

### 5. Roadmap

- **Fase 2 — lineLattice (implementada)**: geometría pura de segmentos por patrón
  (flor, retícula, mándala); cada segmento es un quad instanciado expandido en
  píxeles. El fragment usa núcleo con antialias analítico + halo; el post
  Nocturne aporta bloom y duotono. `feedbackCap` limita el arrastre para no
  perder la línea.
- **Fase 3 — lightning (implementada)**: árbol recursivo con raíces, zigzag y
  ramas laterales; grosor por profundidad; jitter coherente por posición en el
  vertex shader y pulso de energía en el fragment. Blending `MAX` para que las
  bifurcaciones no sumen blancos.
- **Fase 4 — datamosh (implementada)**: branch de Temporal Veil con UV
  cuantizada en bloques, desplazamiento de filas, muestreo pixelado del frame
  anterior y contraste duro para conservar negros y bloques lila/blanco.
- **Fase 5 — bioweb (implementada)**: fullscreen shader con dos escalas de
  Voronoi, distancia `F2 - F1` para los bordes, máscara orgánica y filamentos
  de alta frecuencia. El audio mueve el warp y el glow.
- **Fase 6 — pack Nocturne (implementada)**: once escenas curadas en
  `src/scene/curated.js`, catálogo de UI filtrado (`NOCTURNE_CATALOG`) y
  migración que archiva presets viejos en `umbral-vision:presets:backup`.
- **Fase 7 — burst (implementada)**: fullscreen shader con rayos radiales,
  anillo de partículas, puntos polares y núcleo; composición tomada del
  thumbnail de Mathematical Forms.
- **Fase 8 — arcs (implementada)**: anillos finos cortados por una fase
  espiral, en dos escalas; composición tomada del thumbnail temporal.
- **Fase 9 — nebula (implementada)**: gas fbm en dos octavas, domain warping,
  filamentos y estrellas; composición tomada del thumbnail de Fluid Fields.

Las variantes futuras se declaran en `families.js` con `implemented:false` para que la UI las muestre deshabilitadas y el sampler no las elija.

## Risks / Trade-offs

- **Duotono aplana la paleta** → `duotone` graduable; Natural disponible.
- **Feedback alto puede lavar** → clamp existente y `feedbackDecay` acotado.
- **Estilos en escenas viejas** → defaults `duotone:0` y migración sin pérdida.
- **Vortex con partículas finas** → la densidad efectiva depende del perfil; usar `particleSize` y bloom.
- **Líneas finas + feedback** → `lineLattice` declara `feedbackCap` y usa
  antialias analítico; sin eso, Nocturne disuelve la retícula.
- **Blending aditivo en ramas densas** → `lightning` usa `gl.MAX`; con `FUNC_ADD`
  las bifurcaciones se convierten en blobs blancos.
- **Feedback que lava el datamosh** → decay reducido, muestreo pixelado y
  umbral de bloom más alto para conservar el contraste.
- **Voronoi demasiado blando** → dos escalas + filamentos de alta frecuencia y
  máscara de baja frecuencia para abrir huecos negros.
- **Presets viejos que no encajan** → se archivan en una copia de seguridad y
  se filtran de la lista; el código de los efectos p5 sigue intacto.
- **Roadmap no implementado** → variantes planificadas deshabilitadas y specs/tareas pendientes.
