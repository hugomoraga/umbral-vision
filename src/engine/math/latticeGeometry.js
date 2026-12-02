/**
 * Geometría de líneas para Line Lattice.
 *
 * Genera segmentos 2D (pares de endpoints) para tres patrones:
 *  0 flower   → flor de la vida / círculos superpuestos
 *  1 geometry → retícula geométrica con polígonos, cuerdas y estrellas
 *  2 mandala  → capas radiales de polígonos conectadas
 *
 * Es pura y determinista para poder testearla sin WebGL.
 */

export const LATTICE_PATTERNS = Object.freeze(['flower', 'geometry', 'mandala']);

const TAU = Math.PI * 2;

function segmentCountFor(radius) {
  return Math.max(36, Math.min(220, Math.round(radius * 240)));
}

function createBuilder() {
  const positions = [];
  const params = [];

  return {
    line(x1, y1, x2, y2, t = 0.5) {
      positions.push(x1, y1, x2, y2);
      params.push(t);
    },

    circle(cx, cy, radius, t = 0.5, segments = segmentCountFor(radius)) {
      const count = Math.max(3, segments | 0);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * TAU;
        const b = ((i + 1) / count) * TAU;
        this.line(
          cx + Math.cos(a) * radius,
          cy + Math.sin(a) * radius,
          cx + Math.cos(b) * radius,
          cy + Math.sin(b) * radius,
          t
        );
      }
    },

    polygon(cx, cy, radius, sides, rotation, t = 0.5) {
      const count = Math.max(3, sides | 0);
      const points = [];
      for (let i = 0; i < count; i++) {
        const a = (i / count) * TAU + rotation;
        points.push([cx + Math.cos(a) * radius, cy + Math.sin(a) * radius]);
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];
        this.line(a[0], a[1], b[0], b[1], t);
      }
      return points;
    },

    result() {
      const lineCount = params.length;
      const orders = new Float32Array(lineCount);
      for (let i = 0; i < lineCount; i++) {
        orders[i] = lineCount <= 1 ? 0 : i / (lineCount - 1);
      }
      return {
        positions: new Float32Array(positions),
        params: new Float32Array(params),
        orders,
        count: positions.length / 2,
        lineCount
      };
    }
  };
}

function flower(b, { layers, points, radius, phase }) {
  // Círculo maestro y pétalos concéntricos: cada capa coloca círculos del
  // mismo radio sobre un anillo, todos pasando por el centro.
  b.circle(0, 0, radius, 0.12, 192);

  for (let layer = 0; layer < layers; layer++) {
    const r = radius * (0.30 + layer * 0.16);
    const offset = phase * 0.12 + layer * 0.11;
    for (let i = 0; i < points; i++) {
      const a = offset + (i / points) * TAU;
      b.circle(
        Math.cos(a) * r,
        Math.sin(a) * r,
        r,
        0.24 + layer * 0.035,
        segmentCountFor(r)
      );
    }
  }

  // Radios suaves que ordenan la lectura radial del mandala.
  for (let i = 0; i < points; i++) {
    const a = phase + (i / points) * TAU;
    b.line(0, 0, Math.cos(a) * radius, Math.sin(a) * radius, 0.72);
  }

  // Pequeños círculos en la corona exterior.
  for (let i = 0; i < points; i++) {
    const a = phase + (i / points) * TAU;
    b.circle(
      Math.cos(a) * radius,
      Math.sin(a) * radius,
      radius * 0.075,
      0.82,
      36
    );
  }
}

function geometry(b, { layers, points, radius, phase }) {
  // Retícula hexagonal/triangular: capas de polígonos rotados entre sí,
  // cuerdas internas y conexiones cruzadas que forman triángulos.
  const sides = Math.max(3, points);
  const count = Math.max(3, Math.min(6, layers + 1));
  const rings = [];

  for (let layer = 0; layer < count; layer++) {
    const r = radius * (0.16 + (layer / (count - 1)) * 0.84);
    const rotation = phase + layer * (TAU / sides) * 0.18;
    rings.push(b.polygon(0, 0, r, sides, rotation, 0.15 + layer * 0.03));
  }

  // Cuerdas dentro de cada anillo: la corona es la más densa.
  rings.forEach((ring, layer) => {
    for (let i = 0; i < ring.length; i++) {
      for (let j = i + 1; j < ring.length; j++) {
        const isOuter = layer === rings.length - 1;
        if (isOuter || (j - i) % 2 === 1) {
          b.line(ring[i][0], ring[i][1], ring[j][0], ring[j][1], 0.48 + layer * 0.045);
        }
      }
    }
  });

  // Tejido triangular entre anillos: cada vértice se une a tres vértices
  // del anillo siguiente, generando la retícula de triángulos de la referencia.
  for (let layer = 1; layer < rings.length; layer++) {
    const inner = rings[layer - 1];
    const outer = rings[layer];
    for (let i = 0; i < inner.length; i++) {
      const p = inner[i];
      for (const offset of [-1, 0, 1]) {
        const q = outer[(i + offset + outer.length) % outer.length];
        b.line(p[0], p[1], q[0], q[1], 0.58 + layer * 0.04);
      }
    }
  }

  // Radios y diagonales largas de la corona.
  const outer = rings[rings.length - 1] || [];
  const step = Math.max(2, Math.floor(sides / 2));
  for (let i = 0; i < outer.length; i++) {
    const p = outer[i];
    const q = outer[(i + step) % outer.length];
    b.line(0, 0, p[0], p[1], 0.7);
    b.line(p[0], p[1], q[0], q[1], 0.62);
  }
  b.circle(0, 0, radius * 1.015, 0.1, 192);
}

function mandala(b, { layers, points, radius, phase }) {
  const sides = Math.max(4, points);
  const rings = [];

  for (let layer = 0; layer < layers; layer++) {
    const r = radius * (0.24 + layer * 0.17);
    const rotation = phase + layer * (TAU / sides) * 0.34;
    rings.push(b.polygon(0, 0, r, sides, rotation, 0.14 + layer * 0.03));
  }

  // Conexiones entre anillos: prismas retorcidos que dibujan el volumen.
  for (let layer = 1; layer < rings.length; layer++) {
    const prev = rings[layer - 1];
    const curr = rings[layer];
    const n = Math.min(prev.length, curr.length);
    for (let i = 0; i < n; i++) {
      b.line(prev[i][0], prev[i][1], curr[i][0], curr[i][1], 0.52 + layer * 0.04);
    }
  }

  const outer = rings[rings.length - 1] || [];
  for (let i = 0; i < outer.length; i++) {
    b.line(0, 0, outer[i][0], outer[i][1], 0.68);
  }

  // Pétalos exteriores: círculos pequeños que cierran la corona.
  for (let i = 0; i < outer.length; i++) {
    const a = phase + (i / sides) * TAU + (sides % 2 ? 0 : Math.PI / sides);
    b.circle(
      Math.cos(a) * radius,
      Math.sin(a) * radius,
      radius * 0.09,
      0.82,
      40
    );
  }

  b.circle(0, 0, radius, 0.1, 160);
}

/**
 * @param {{pattern?:number, layers?:number, points?:number, radius?:number, seed?:number}} [options]
 */
export function createLatticeGeometry(options = {}) {
  const pattern = Math.max(0, Math.min(LATTICE_PATTERNS.length - 1, options.pattern | 0));
  const layers = Math.max(1, Math.min(6, (options.layers | 0) || 3));
  const points = Math.max(4, Math.min(32, (options.points | 0) || 12));
  const radius = Math.max(0.2, Number(options.radius) || 1);
  const seed = (options.seed | 0) || 1;
  const phase = (((seed >>> 0) % 1000) / 1000) * TAU;
  const b = createBuilder();

  if (pattern === 0) flower(b, { layers, points, radius, phase });
  else if (pattern === 1) geometry(b, { layers, points, radius, phase });
  else mandala(b, { layers, points, radius, phase });

  return b.result();
}
