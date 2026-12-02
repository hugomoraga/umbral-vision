/**
 * Geometría de rayos para Lightning.
 *
 * Genera un árbol fractal radial: varias raíces salen del centro, se subdividen
 * en pasos con zigzag y se ramifican en dos o tres hijos. Es determinista por
 * seed y devuelve segmentos con profundidad normalizada (0 tronco → 1 punta).
 */

import { mulberry32 } from './random.js';

const TAU = Math.PI * 2;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * @param {{branches?:number, depth?:number, spread?:number, complexity?:number, seed?:number}} [options]
 */
export function createLightningGeometry(options = {}) {
  const branches = clamp(options.branches | 0 || 5, 2, 10);
  const maxDepth = clamp(options.depth | 0 || 7, 2, 10);
  const spread = clamp(Number(options.spread) || 0.75, 0.1, 2.0);
  const complexity = clamp(Number(options.complexity) || 0.65, 0, 1);
  const seed = (options.seed | 0) || 1;
  const rng = mulberry32(seed);

  const positions = [];
  const params = [];
  const orders = [];
  let maxRadius = 0;

  function addLine(x1, y1, x2, y2, t, order) {
    positions.push(x1, y1, x2, y2);
    params.push(clamp(t, 0, 1));
    orders.push(clamp(order, 0, 1));
    const r1 = Math.hypot(x1, y1);
    const r2 = Math.hypot(x2, y2);
    if (r1 > maxRadius) maxRadius = r1;
    if (r2 > maxRadius) maxRadius = r2;
  }

  function grow(x, y, angle, length, remaining) {
    const steps = 5;
    let px = x;
    let py = y;
    let a = angle;
    const zigzag = (0.25 + complexity * 0.9) * spread;
    const sideChance = 0.35 + complexity * 0.35;

    for (let s = 0; s < steps; s++) {
      const stepLen = length / steps;
      a += (rng() - 0.5) * zigzag;
      const nx = px + Math.cos(a) * stepLen;
      const ny = py + Math.sin(a) * stepLen;
      const t = 1 - remaining / maxDepth;
      addLine(px, py, nx, ny, t, t + (rng() - 0.5) * 0.05);
      px = nx;
      py = ny;

      // Ramas laterales irregulares: el rayo crece sobre todo por su tronco
      // y suelta ramificaciones cortas, en vez de duplicarse en cada nivel.
      if (remaining > 2 && rng() < sideChance) {
        const sideAngle = a + (rng() < 0.5 ? -1 : 1) * (0.45 + rng() * 0.9);
        grow(px, py, sideAngle, length * (0.42 + rng() * 0.22), remaining - 2);
      }
    }

    if (remaining <= 0) return;
    grow(px, py, a + (rng() - 0.5) * 0.5, length * (0.76 + rng() * 0.08), remaining - 1);
  }

  // Las raíces arrancan sobre un anillo mínimo, no todas en el mismo píxel:
  // así el centro no se satura y la estructura se lee mejor.
  const startRadius = 0.004;
  for (let i = 0; i < branches; i++) {
    const angle = ((i + 0.5) / branches) * TAU + (rng() - 0.5) * 0.95;
    const rootLength = 0.36 * (0.8 + rng() * 0.45);
    grow(
      Math.cos(angle) * startRadius,
      Math.sin(angle) * startRadius,
      angle,
      rootLength,
      maxDepth
    );
  }

  // Normaliza el alcance para que el árbol llene el cuadro sin recortarse.
  const scale = 0.94 / Math.max(0.0001, maxRadius);
  for (let i = 0; i < positions.length; i++) positions[i] *= scale;

  const lineCount = params.length;
  return {
    positions: new Float32Array(positions),
    params: new Float32Array(params),
    orders: new Float32Array(orders),
    count: positions.length / 2,
    lineCount,
    radius: maxRadius * scale
  };
}
