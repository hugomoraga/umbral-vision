# Design

## Context

Ver `proposal.md`. El historial ya tiene `push`, `promote`, persistencia de genomas y un `thumbnailStore` en IndexedDB con LRU. Falta conectar la captura y la UI.

## Goals / Non-Goals

**Goals**

- Capturar thumbnails sin afectar el frame rate.
- No bloquear la UI ni el render si la captura falla.
- Hidratar imágenes al recargar.
- Mantener el historial liviano: `localStorage` solo con genomas; imágenes en IndexedDB.

**Non-Goals**

- No se capturan videos ni GIFs.
- No se agrega detección automática de “escena interesante”.
- No se persisten thumbnails dentro de `localStorage` ni de los packs por defecto.
- No se cambia el límite de 30 escenas.

## Decisions

### 1. Captura desde el canvas visible

`src/ui/sceneThumbnails.js` busca el canvas activo:

1. `.uv-engine-canvas` visible (GPU).
2. `.p5Canvas` visible.
3. el canvas más grande que no sea un thumbnail de 80×80.

Dibuja el canvas en un canvas offscreen de 160 px de ancho máximo (100 px de alto máximo), preservando aspecto, y exporta `image/jpeg` con calidad 0.6. Devuelve `null` ante cualquier error.

**Alternativa descartada:** `toBlob` + FileReader. Data URL es más simple para IndexedDB y el tamaño ya es chico.

### 2. Espera de estabilización

La captura no debe ocurrir mientras el motor hace cross-fade. `studio.js`:

- Si el efecto es GPU, consulta `getEngineStats().transitioning` cada ~150 ms hasta que termine, con timeout de ~4 s.
- Si es p5, espera ~900 ms (la transición es un overlay).
- Luego espera dos `requestAnimationFrame` y captura.
- Si llega otra escena antes, cancela la captura pendiente y agenda la nueva.

### 3. Persistencia e hidratación

`history.attachThumbnail(id, dataUrl)` actualiza la entrada en memoria, persiste los genomas (sin la imagen) y guarda la imagen en `thumbnailStore`.

`history.hydrateThumbnails()` recorre las entradas con `hasThumbnail` y pide las imágenes al store; no bloquea el arranque. La UI refresca al terminar.

### 4. UI

`sceneControls.renderHistory()` muestra `<img class="uv-scene-history-thumb">` si hay thumbnail o un placeholder. La fila pasa de grid a flex con una miniatura de 34×22 px y el texto en una columna.

## Risks / Trade-offs

- **Canvas tainted / WebGL sin preserveDrawingBuffer** → devolver `null`; la escena sigue sin thumbnail.
- **Captura durante transición** → esperar `transitioning`; si el timeout expira, capturar igual.
- **Costo de `drawImage` + `toDataURL`** → thumbnail chico, una vez por escena; cancelar capturas obsoletas.
- **Cuota de IndexedDB** → el store ya tiene LRU y fallback; si falla, no se rompe el historial.
- **Thumbnails de p5** → el canvas 2D se puede dibujar directamente; no hay taint porque no hay imágenes externas.

## Migration Plan

No hay migración de datos: las entradas existentes sin thumbnail se hidratan si el store las tiene; si no, se muestran con placeholder. Rollback: quitar la captura programada; los genomas y presets no cambian.
