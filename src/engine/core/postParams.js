/**
 * Normalización del post de escena sobre el post del efecto.
 *
 * Los efectos GPU exponen `bloomStrength` (nombre del uniform), mientras que
 * el genoma de escena guarda `bloom`. Este merge mantiene ambos mundos
 * coherentes para que el estilo de la escena realmente gane.
 */

export function mergePostParams(effectPost = {}, scenePost = null) {
  const merged = { ...effectPost, ...(scenePost || {}) };
  if (scenePost && Number.isFinite(Number(scenePost.bloom))) {
    merged.bloomStrength = Number(scenePost.bloom);
  }
  return merged;
}
