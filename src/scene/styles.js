/**
 * Estilos visuales de escena.
 *
 * Un estilo ajusta la paleta declarativa y el post-proceso de una escena
 * completa. `natural` conserva el look del efecto; `nocturne` aplica el ramp
 * duotono lila/blanco, más bloom, grano y feedback.
 */

import { createScene, DEFAULT_POST } from './Scene.js';

export const STYLE_IDS = Object.freeze(['natural', 'nocturne']);

export const STYLE_LABELS = Object.freeze({
  natural: 'Natural',
  nocturne: 'Nocturne'
});

export const STYLES = Object.freeze({
  natural: Object.freeze({
    id: 'natural',
    palette: { mode: 'procedural' },
    post: Object.freeze({
      duotone: 0,
      bloom: DEFAULT_POST.bloom,
      grain: DEFAULT_POST.grain,
      vignette: DEFAULT_POST.vignette,
      aberration: DEFAULT_POST.aberration,
      feedback: DEFAULT_POST.feedback,
      feedbackDecay: DEFAULT_POST.feedbackDecay
    })
  }),
  nocturne: Object.freeze({
    id: 'nocturne',
    palette: { mode: 'nocturne' },
    post: Object.freeze({
      duotone: 1,
      duotoneShadow: [0.010, 0.008, 0.020],
      duotoneMid: [0.40, 0.34, 0.58],
      duotoneHighlight: [0.98, 0.97, 1.0],
      bloom: 1.15,
      grain: 0.04,
      vignette: 0.66,
      aberration: 0.012,
      feedback: 0.38,
      feedbackDecay: 0.94
    })
  })
});

export function getStyle(id) {
  return Object.prototype.hasOwnProperty.call(STYLES, id) ? STYLES[id] : STYLES.natural;
}

export function isStyleId(id) {
  return STYLE_IDS.includes(id);
}

/**
 * Devuelve una escena nueva con el estilo aplicado, conservando efecto,
 * variante, seed, params y linaje.
 */
export function applyStyleToScene(scene, styleId) {
  const base = createScene(scene);
  const style = getStyle(styleId);
  if (style.id === 'natural') {
    return createScene({
      ...base,
      palette: { ...base.palette, mode: 'procedural' },
      post: { ...DEFAULT_POST }
    });
  }
  return createScene({
    ...base,
    palette: { ...base.palette, mode: style.id },
    post: { ...base.post, ...style.post }
  });
}

export function styleFromScene(scene) {
  const mode = scene?.palette?.mode;
  return isStyleId(mode) ? mode : 'natural';
}
