# Proposal

## Why

El historial de escenas ya guarda genomas y los persiste, pero hoy se muestra como una lista de texto y no captura thumbnails. El store de IndexedDB existe, pero queda sin usar: al recargar no hay imágenes y el usuario no reconoce visualmente sus hallazgos. projectM/MilkDrop se apoya mucho en previsualizaciones; sin thumbnails, la memoria de escenas pierde buena parte de su valor.

## What Changes

- Capturar automáticamente un thumbnail de la escena visible después de que el cambio se estabiliza (transición terminada o timeout corto).
- Guardar el thumbnail en IndexedDB y asociarlo a la entrada del historial.
- Hidratar thumbnails desde IndexedDB al recargar la aplicación.
- Mostrar thumbnail en cada fila del historial, con placeholder cuando no hay imagen.
- Si la captura falla (canvas no disponible, tainted, cuota llena), la escena debe seguir guardándose sin thumbnail.
- Capturar también al guardar manualmente una escena.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `scene-memory`: agrega captura automática, hidratación y visualización de thumbnails del historial.

## Impact

- `src/scene/history.js`: `attachThumbnail()`, `hydrateThumbnails()`.
- `src/ui/sceneThumbnails.js` (nuevo): detección de canvas visible, downscale y data URL.
- `src/ui/studio.js`: captura programada después de aplicar/guardar una escena.
- `src/ui/sceneControls.js` y `docs/assets/css/scene-controls.css`: thumbnail en las filas del historial.
- Tests: utilidad de thumbnails, historia con thumbnails, UI de historial.
- `docs/ENGINE.md` y `CHANGELOG.md`: documentación del comportamiento.
