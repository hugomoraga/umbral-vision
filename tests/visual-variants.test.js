import { describe, it, expect } from 'vitest';
import { createFluidHomeData, FLUID_VARIANTS } from '../src/engine/effects/FluidFields.js';
import { sampleScene, validateSample } from '../src/scene/sampler.js';
import { resolveVariant } from '../src/scene/families.js';
import { MATH_FRAG } from '../src/engine/shaders/mathematical.js';
import { TEMPORAL_FRAG } from '../src/engine/shaders/temporal.js';
import { LATTICE_FRAG, LATTICE_VERT } from '../src/engine/shaders/lattice.js';
import { createLatticeGeometry, LATTICE_PATTERNS } from '../src/engine/math/latticeGeometry.js';
import { createLightningGeometry } from '../src/engine/math/lightningGeometry.js';
import { BIOWEB_FRAG } from '../src/engine/shaders/bioweb.js';
import { BURST_FRAG } from '../src/engine/shaders/burst.js';
import { ARCS_FRAG } from '../src/engine/shaders/arcs.js';
import { NEBULA_FRAG } from '../src/engine/shaders/nebula.js';
import { LIGHTNING_FRAG, LIGHTNING_VERT } from '../src/engine/shaders/lightning.js';

function signature(data) {
  let sum = 0;
  let weighted = 0;
  for (let i = 0; i < data.length; i++) {
    sum += Math.abs(data[i]);
    weighted += data[i] * ((i % 7) + 1);
  }
  return { sum: Math.round(sum * 1e4), weighted: Math.round(weighted * 1e4) };
}

describe('Fluid Fields variants', () => {
  it('expone las variantes declaradas', () => {
    expect(FLUID_VARIANTS).toEqual(['membrane', 'torus', 'ribbon', 'smoke', 'swarm', 'vortex']);
  });

  it('membrane, torus, ribbon, smoke, swarm y vortex son estructuralmente distintas', () => {
    const signatures = [0, 1, 2, 3, 4, 5].map((variant) => signature(createFluidHomeData(variant, 12, 42).home));
    for (let i = 0; i < signatures.length; i++) {
      for (let j = i + 1; j < signatures.length; j++) {
        expect(signatures[i], `variantes ${i}/${j}`).not.toEqual(signatures[j]);
      }
    }
  });

  it('la misma variante y seed produce la misma geometría', () => {
    const a = createFluidHomeData(1, 8, 7);
    const b = createFluidHomeData(1, 8, 7);
    expect(a.home).toEqual(b.home);
    expect(a.pos).toEqual(b.pos);
  });

  it('el sampler puede generar todas las variantes de Fluid Fields', () => {
    for (const variant of ['membrane', 'torus', 'ribbon', 'smoke', 'swarm', 'vortex']) {
      const scene = sampleScene({ familyId: 'fluidFields', variantId: variant, seed: 5 });
      expect(scene.variant).toBe(variant);
      expect(scene.effect).toBe('fluidFields');
      expect(validateSample(scene)).toEqual([]);
      expect(resolveVariant('fluidFields', variant).entry.structural.topology).toBeTruthy();
    }
  });
});

describe('GPU variant coverage', () => {
  const gpuVariants = {
    fluidFields: ['membrane', 'torus', 'ribbon', 'smoke', 'swarm', 'vortex'],
    organicStructures: ['knot', 'cell', 'coral', 'biomech', 'bioweb'],
    mathematicalForms: ['mandelbulb', 'knot', 'lattice', 'orb'],
    temporalSystems: ['veil', 'echo', 'smear', 'tunnel', 'datamosh']
  };

  it('el sampler puede generar todas las variantes GPU', () => {
    for (const [familyId, variants] of Object.entries(gpuVariants)) {
      for (const variantId of variants) {
        const scene = sampleScene({ familyId, variantId, seed: 11 });
        expect(scene.variant).toBe(variantId);
        expect(validateSample(scene), `${familyId}/${variantId}`).toEqual([]);
      }
    }
  });

  it('el sampler puede generar lineLattice', () => {
    const scene = sampleScene({ familyId: 'kineticGeometry', variantId: 'lineLattice', seed: 17 });
    expect(scene.variant).toBe('lineLattice');
    expect(scene.effect).toBe('lineLattice');
    expect(validateSample(scene), 'kineticGeometry/lineLattice').toEqual([]);
  });

  it('el sampler puede generar nebula', () => {
    const scene = sampleScene({ familyId: 'fluidFields', variantId: 'nebula', seed: 47 });
    expect(scene.variant).toBe('nebula');
    expect(scene.effect).toBe('nebula');
    expect(validateSample(scene), 'fluidFields/nebula').toEqual([]);
  });

  it('el sampler puede generar arcs', () => {
    const scene = sampleScene({ familyId: 'kineticGeometry', variantId: 'arcs', seed: 43 });
    expect(scene.variant).toBe('arcs');
    expect(scene.effect).toBe('arcs');
    expect(validateSample(scene), 'kineticGeometry/arcs').toEqual([]);
  });

  it('el sampler puede generar burst', () => {
    const scene = sampleScene({ familyId: 'kineticGeometry', variantId: 'burst', seed: 41 });
    expect(scene.variant).toBe('burst');
    expect(scene.effect).toBe('burst');
    expect(validateSample(scene), 'kineticGeometry/burst').toEqual([]);
  });

  it('el sampler puede generar lightning', () => {
    const scene = sampleScene({ familyId: 'fractalGrowth', variantId: 'lightning', seed: 23 });
    expect(scene.variant).toBe('lightning');
    expect(scene.effect).toBe('lightning');
    expect(validateSample(scene), 'fractalGrowth/lightning').toEqual([]);
  });

  it('el sampler puede generar datamosh', () => {
    const scene = sampleScene({ familyId: 'temporalSystems', variantId: 'datamosh', seed: 31 });
    expect(scene.variant).toBe('datamosh');
    expect(scene.effect).toBe('temporalVeil');
    expect(validateSample(scene), 'temporalSystems/datamosh').toEqual([]);
  });

  it('el sampler puede generar bioweb', () => {
    const scene = sampleScene({ familyId: 'organicStructures', variantId: 'bioweb', seed: 37 });
    expect(scene.variant).toBe('bioweb');
    expect(scene.effect).toBe('bioweb');
    expect(validateSample(scene), 'organicStructures/bioweb').toEqual([]);
  });

  it('el sampler no elige variantes planificadas', () => {
    const planned = new Set();
    for (let seed = 0; seed < 80; seed++) {
      const scene = sampleScene({ seed });
      expect(planned.has(scene.variant), `seed ${seed}: ${scene.variant}`).toBe(false);
    }
  });

  it('los shaders exponen los branches de variantes', () => {
    expect(MATH_FRAG).toContain('uniform int uVariant');
    expect(MATH_FRAG).toContain('sdTorus');
    expect(MATH_FRAG).toContain('sdBox');
    expect(MATH_FRAG).toContain('uVariant == 3');
    expect(TEMPORAL_FRAG).toContain('uniform int uVariant');
    expect(TEMPORAL_FRAG).toContain('uVariant == 1');
    expect(TEMPORAL_FRAG).toContain('uVariant == 2');
    expect(TEMPORAL_FRAG).toContain('uVariant == 3');
    expect(TEMPORAL_FRAG).toContain('uVariant == 4');
    expect(TEMPORAL_FRAG).toContain('Datamosh');
  });
});

describe('Line Lattice geometry', () => {
  it('expone los patrones flower, geometry y mandala', () => {
    expect(LATTICE_PATTERNS).toEqual(['flower', 'geometry', 'mandala']);
  });

  it('genera segmentos finitos y deterministas por seed', () => {
    for (const pattern of [0, 1, 2]) {
      const a = createLatticeGeometry({ pattern, layers: 3, points: 12, seed: 7 });
      const b = createLatticeGeometry({ pattern, layers: 3, points: 12, seed: 7 });
      expect(a.lineCount).toBeGreaterThan(20);
      expect(a.positions).toEqual(b.positions);
      expect(a.params.length).toBe(a.lineCount);
      expect(a.orders[a.lineCount - 1]).toBeCloseTo(1, 6);
      for (let i = 0; i < a.positions.length; i++) {
        expect(Number.isFinite(a.positions[i])).toBe(true);
      }
    }
  });

  it('los tres patrones tienen firmas distintas', () => {
    const signatures = [0, 1, 2].map((pattern) => {
      const data = createLatticeGeometry({ pattern, layers: 3, points: 12, seed: 1 });
      let sum = 0;
      for (let i = 0; i < data.positions.length; i++) {
        sum += Math.abs(data.positions[i]) * ((i % 5) + 1);
      }
      return Math.round(sum * 1e3);
    });
    expect(new Set(signatures).size).toBe(3);
  });

  it('el shader usa líneas instanciadas con halo y reveal', () => {
    expect(LATTICE_VERT).toContain('aStart');
    expect(LATTICE_VERT).toContain('uLineWidth');
    expect(LATTICE_FRAG).toContain('uReveal');
    expect(LATTICE_FRAG).toContain('halo');
    expect(LATTICE_FRAG).toContain('uIntensity');
  });
});


describe('Lightning geometry', () => {
  it('genera un árbol determinista y finito', () => {
    const a = createLightningGeometry({ branches: 5, depth: 7, spread: 0.75, complexity: 0.65, seed: 9 });
    const b = createLightningGeometry({ branches: 5, depth: 7, spread: 0.75, complexity: 0.65, seed: 9 });
    expect(a.lineCount).toBeGreaterThan(1000);
    expect(a.positions).toEqual(b.positions);
    expect(a.params.length).toBe(a.lineCount);
    expect(a.orders[a.lineCount - 1]).toBeLessThanOrEqual(1);
    expect(a.radius).toBeCloseTo(0.94, 3);
    for (let i = 0; i < a.positions.length; i++) {
      expect(Number.isFinite(a.positions[i])).toBe(true);
    }
  });

  it('más profundidad produce más ramas', () => {
    const shallow = createLightningGeometry({ depth: 4, seed: 3 });
    const deep = createLightningGeometry({ depth: 8, seed: 3 });
    expect(deep.lineCount).toBeGreaterThan(shallow.lineCount);
  });

  it('el shader usa jitter coherente y pulso de energía', () => {
    expect(LIGHTNING_VERT).toContain('crackle');
    expect(LIGHTNING_VERT).toContain('aParam');
    expect(LIGHTNING_FRAG).toContain('pulse');
    expect(LIGHTNING_FRAG).toContain('uReveal');
    expect(LIGHTNING_FRAG).toContain('uIntensity');
  });
});


describe('Bioweb shader', () => {
  it('usa dos escalas de Voronoi, máscara y filamentos', () => {
    expect(BIOWEB_FRAG).toContain('voronoiDist');
    expect(BIOWEB_FRAG).toContain('cellA');
    expect(BIOWEB_FRAG).toContain('filaments');
    expect(BIOWEB_FRAG).toContain('uFilament');
    expect(BIOWEB_FRAG).toContain('fbm3');
  });
});


describe('Burst shader', () => {
  it('usa rayos radiales, anillo y partículas', () => {
    expect(BURST_FRAG).toContain('rays');
    expect(BURST_FRAG).toContain('ring');
    expect(BURST_FRAG).toContain('dots');
    expect(BURST_FRAG).toContain('uDensity');
    expect(BURST_FRAG).toContain('uSpread');
  });
});


describe('Arcs shader', () => {
  it('usa dos escalas de arcos y fase espiral', () => {
    expect(ARCS_FRAG).toContain('rings');
    expect(ARCS_FRAG).toContain('arcs');
    expect(ARCS_FRAG).toContain('uTwist');
    expect(ARCS_FRAG).toContain('phase2');
  });
});


describe('Nebula shader', () => {
  it('usa gas fbm, warp, filamentos y estrellas', () => {
    expect(NEBULA_FRAG).toContain('fbm3');
    expect(NEBULA_FRAG).toContain('filaments');
    expect(NEBULA_FRAG).toContain('stars');
    expect(NEBULA_FRAG).toContain('uWarp');
  });
});
