import { describe, it, expect } from 'vitest';
import { CURATED_NOCTURNE_SCENES, CURATED_NOCTURNE_IDS } from '../src/scene/curated.js';
import { validateSample, familyIdForScene } from '../src/scene/sampler.js';
import { NOCTURNE_CATALOG, listNocturneFamilies } from '../src/scene/families.js';

describe('curated Nocturne pack', () => {
  it('tiene escenas únicas y todas en Nocturne', () => {
    expect(CURATED_NOCTURNE_SCENES).toHaveLength(13);
    expect(new Set(CURATED_NOCTURNE_IDS).size).toBe(13);
    for (const scene of CURATED_NOCTURNE_SCENES) {
      expect(scene.palette.mode).toBe('nocturne');
      expect(scene.post.duotone).toBe(1);
      expect(scene.origin).toBe('curated');
    }
  });

  it('todas sus variantes pertenecen al catálogo Nocturne', () => {
    const effects = new Set(listNocturneFamilies().flatMap((family) => Object.values(family.variants).map((entry) => entry.effect)));
    for (const scene of CURATED_NOCTURNE_SCENES) {
      const familyId = familyIdForScene(scene);
      expect(NOCTURNE_CATALOG[familyId], scene.name).toBeTruthy();
      expect(NOCTURNE_CATALOG[familyId].variants[scene.variant], scene.name).toBeTruthy();
      expect(effects.has(scene.effect), scene.name).toBe(true);
    }
  });

  it('genera escenas válidas para el sampler', () => {
    for (const scene of CURATED_NOCTURNE_SCENES) {
      expect(validateSample(scene), scene.name).toEqual([]);
    }
  });

  it('cubre las variantes nuevas del roadmap', () => {
    const variants = new Set(CURATED_NOCTURNE_SCENES.map((scene) => scene.variant));
    for (const variant of ['vortex', 'lineLattice', 'lightning', 'datamosh', 'bioweb']) {
      expect(variants.has(variant), variant).toBe(true);
    }
  });
});
