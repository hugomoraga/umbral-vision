/**
 * Pack curado Nocturne.
 *
 * Escenas listas para preset, una por cada variante del lenguaje visual
 * Nocturne más algunas piezas GPU que funcionan bien con el grade. Todas usan
 * `applyStyleToScene(..., 'nocturne')` para quedar reproducibles.
 */

import { createScene } from './Scene.js';
import { applyStyleToScene } from './styles.js';
import { ensureConstraints } from './sampler.js';

function curated(id, name, effect, variant, seed, params) {
  const scene = applyStyleToScene(createScene({
    id: `cur_${id}`,
    name,
    origin: 'curated',
    effect,
    variant,
    seed,
    params,
    tags: ['nocturne', variant]
  }), 'nocturne');
  return ensureConstraints(scene);
}

export const CURATED_NOCTURNE_SCENES = Object.freeze([
  curated('vortex', 'Vórtice Nocturne', 'fluidFields', 'vortex', 7, {
    density: 0.95, speed: 0.9, amplitude: 0.45, complexity: 0.55,
    turbulence: 0.35, hue: 0.55, saturation: 0.7, glow: 0.75,
    particleSize: 0.55, bloom: 0.85, exposure: 0.95, audio: 1
  }),
  curated('nebula', 'Nebulosa Nocturne', 'nebula', 'nebula', 14, {
    density: 0.55, scale: 1.4, warp: 0.5, speed: 0.6, hue: 0.6,
    saturation: 0.75, glow: 1.2, bloom: 0.95, exposure: 1, audio: 1
  }),
  curated('lattice', 'Retícula Nocturne', 'lineLattice', 'lineLattice', 3, {
    pattern: 1, layers: 4, points: 6, density: 0.92, speed: 0.8,
    complexity: 0.45, lineWidth: 1.35, hue: 0.58, saturation: 0.55,
    glow: 1.1, bloom: 0.85, exposure: 1, audio: 1
  }),
  curated('mandala', 'Mándala de líneas', 'lineLattice', 'lineLattice', 11, {
    pattern: 2, layers: 5, points: 9, density: 0.88, speed: 0.5,
    complexity: 0.7, lineWidth: 1.2, hue: 0.62, saturation: 0.5,
    glow: 1.2, bloom: 0.9, exposure: 1, audio: 1
  }),
  curated('burst', 'Estallido Nocturne', 'burst', 'burst', 12, {
    density: 0.7, spread: 0.6, speed: 0.8, hue: 0.66, saturation: 0.7,
    glow: 1.3, bloom: 0.9, exposure: 1, audio: 1
  }),
  curated('arcs', 'Arcos Nocturne', 'arcs', 'arcs', 13, {
    density: 0.7, twist: 0.8, speed: 0.7, hue: 0.66, saturation: 0.7,
    glow: 1.25, bloom: 0.9, exposure: 1, audio: 1
  }),
  curated('lightning', 'Relámpago', 'lightning', 'lightning', 4, {
    branches: 6, depth: 7, spread: 0.8, complexity: 0.7, speed: 0.8,
    lineWidth: 1, hue: 0.72, saturation: 0.65, glow: 1.2,
    bloom: 0.9, exposure: 1, audio: 1
  }),
  curated('datamosh', 'Datamosh', 'temporalVeil', 'datamosh', 5, {
    speed: 0.9, decay: 0.93, zoom: 0.55, rotation: 0.45, warp: 0.65,
    density: 0.3, hue: 0.62, saturation: 0.9, glow: 0.9,
    bloom: 0.7, exposure: 0.95, audio: 1
  }),
  curated('bioweb', 'Bioweb', 'bioweb', 'bioweb', 2, {
    scale: 6.5, warp: 0.35, filament: 0.65, speed: 0.7,
    hue: 0.6, saturation: 0.8, glow: 1.15, bloom: 0.9,
    exposure: 1, audio: 1
  }),
  curated('membrane', 'Membrana Nocturne', 'fluidFields', 'membrane', 21, {
    density: 0.9, speed: 0.9, amplitude: 0.55, complexity: 0.6,
    turbulence: 0.45, hue: 0.56, saturation: 0.75, glow: 0.7,
    particleSize: 1, bloom: 0.85, exposure: 0.98, audio: 1
  }),
  curated('knot', 'Nudo translúcido', 'organicStructures', 'knot', 6, {
    speed: 0.8, amplitude: 0.22, frequency: 1.2, twist: 0.15,
    hue: 0.55, saturation: 0.85, glow: 0.9, opacity: 0.8,
    bloom: 0.85, exposure: 0.95, audio: 1
  }),
  curated('mandelbulb', 'Mandelbulb Nocturne', 'mathematicalForms', 'mandelbulb', 9, {
    speed: 0.8, power: 7.2, warp: 0.3, detail: 0.55,
    hue: 0.6, saturation: 0.75, glow: 0.9, bloom: 0.65,
    exposure: 0.9, audio: 1
  }),
  curated('veil', 'Velo Nocturne', 'temporalVeil', 'veil', 8, {
    speed: 0.9, decay: 0.94, zoom: 0.4, rotation: 0.35, warp: 0.5,
    density: 0.3, hue: 0.6, saturation: 0.85, glow: 0.9,
    bloom: 0.75, exposure: 0.95, audio: 1
  })
]);

export const CURATED_NOCTURNE_IDS = Object.freeze(CURATED_NOCTURNE_SCENES.map((scene) => scene.id));
