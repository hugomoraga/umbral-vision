# Tasks

## 1. Utilidad de captura

- [x] 1.1 Crear `src/ui/sceneThumbnails.js` con detección de canvas visible, cálculo de tamaño y captura JPEG; verificar con tests de `fitThumbnailSize`, captura exitosa y fallo controlado.

## 2. Historial

- [x] 2.1 Agregar `attachThumbnail(id, dataUrl)` y `hydrateThumbnails()` a `src/scene/history.js`; verificar que la entrada se actualiza, persiste sin imagen en localStorage y se hidrata desde el store.
- [x] 2.2 Actualizar `list({withThumbnails:true})` y los tests de historial para cubrir thumbnails en memoria y tras recarga.

## 3. Studio

- [x] 3.1 Programar la captura automática después de `applyScene` y al guardar una escena, esperando el fin de la transición GPU o un timeout p5; verificar que una escena nueva obtiene thumbnail y que una captura fallida no bloquea.
- [x] 3.2 Hidratar thumbnails al montar la Studio UI y refrescar el historial cuando llegan; verificar que no bloquea el arranque.

## 4. UI

- [x] 4.1 Mostrar thumbnail o placeholder en cada fila del historial de `sceneControls`; verificar con test de DOM que una entrada con thumbnail renderiza `<img>`.
- [x] 4.2 Agregar estilos `.uv-scene-history-thumb` y ajustar la fila a flex; verificar que el layout no se rompe en el sitio.

## 5. Integración y deploy

- [x] 5.1 Ejecutar tests, lint y `build:site`; verificar el historial con thumbnails en el navegador local.
- [x] 5.2 Actualizar `docs/ENGINE.md` y `CHANGELOG.md`; commit, push y verificar GitHub Pages.
