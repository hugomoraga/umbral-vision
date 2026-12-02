# Tasks

## 1. Fase 1 — Nocturne style

- [x] 1.1 Agregar `duotone`, `duotoneShadow`, `duotoneMid`, `duotoneHighlight` a `DEFAULT_POST` y a la normalización de `Scene.js`; verificar que escenas viejas migran con `duotone: 0`.
- [x] 1.2 Implementar el ramp duotono en `PostPipeline`/`post.js` y pasar los uniforms; verificar que `duotone=0` no altera el look y `duotone=1` usa las tres paradas.
- [x] 1.3 Crear `src/scene/styles.js` con Natural/Nocturne y `applyStyleToScene`; verificar que conserva efecto, variante, seed y params y que Natural limpia el duotono.
- [x] 1.4 Mergear `scene.post` sobre `getPostParams()` en `UmbralEngine`; verificar que el bloom/duotone de la escena gana y que el audio sigue modulando.
- [x] 1.5 Agregar selector de estilo a `sceneControls` y persistirlo en `studio`; verificar que cambia la escena activa y las nuevas.

## 2. Fase 1 — Vortex

- [x] 2.1 Agregar la variante `vortex` a `FluidFields` (geometría espiral) y al schema; verificar con firma estructural distinta de las otras variantes.
- [x] 2.2 Declarar `vortex` implementada en `families.js` y en el sampler; verificar que el sampler puede generarla.
- [x] 2.3 Verificar en navegador que Nocturne + vortex se acerca a la referencia del túnel y que el feedback/estelas funcionan.

## 3. Roadmap declarado

- [x] 3.1 Declarar la variante pendiente (`bioweb`) como planificadas (`implemented:false`) en las familias correspondientes; verificar que la UI las muestra deshabilitadas y el sampler no las elige.
- [x] 3.2 Documentar el roadmap y las fases en `docs/ENGINE.md` y `CHANGELOG.md`.

## 4. Deploy

- [x] 4.1 Ejecutar lint, tests, `build` y `build:site`; verificar el sitio local con Nocturne + vortex.
- [x] 4.2 Commit, push y verificar GitHub Pages.

## 5. Roadmap Nocturne

- [x] 5.1 `lineLattice`: mandalas/geometría de líneas aditivas finas.
- [x] 5.2 `lightning`: ramas recursivas con ruido y glow.
- [x] 5.3 `datamosh`: desplazamiento de bloques sobre feedback.
- [x] 5.4 `bioweb`: red celular/Voronoi con filamentos.
- [x] 5.5 Pack curado Nocturne con presets de todas las variantes; catálogo de UI filtrado y presets viejos archivados.
- [x] 5.6 `burst`: estallido radial inspirado en el thumbnail de Mathematical Forms.
- [x] 5.7 `arcs`: arcos espirales inspirados en el thumbnail temporal.
- [x] 5.8 `nebula`: nebulosa difusa inspirada en el thumbnail de Fluid Fields.
