import { describe, it, expect } from 'vitest';
import {
  AUDIT_DECISIONS,
  EFFECT_AUDIT,
  FAMILIES,
  FAMILY_LIST,
  validateFamilyCatalog,
  listFamilies,
  listNocturneFamilies,
  NOCTURNE_CATALOG,
  getFamily,
  getFamilyForScene,
  getVariant,
  getDefaultVariant,
  getDefaultVariantForEffect,
  resolveVariant,
  getClassicEffects,
  isClassicEffect,
  getAudit
} from '../src/scene/families.js';

describe('family catalog', () => {
  it('es coherente y no tiene familias sin variantes', () => {
    expect(validateFamilyCatalog()).toEqual([]);
    expect(FAMILY_LIST).toHaveLength(8);
    for (const family of Object.values(FAMILIES)) {
      expect(Object.keys(family.variants).length).toBeGreaterThan(0);
      expect(family.variants[family.defaultVariant]).toBeTruthy();
    }
  });

  it('audita los 25 efectos con una decisión válida', () => {
    const effects = Object.keys(EFFECT_AUDIT);
    expect(effects).toHaveLength(25);
    for (const effect of effects) {
      const audit = getAudit(effect);
      expect(AUDIT_DECISIONS).toContain(audit.decision);
      expect(getFamily(audit.family)).toBeTruthy();
    }
  });

  it('expone 7 familias principales y Clásicos aparte', () => {
    expect(listFamilies({ includeClassics: false })).toHaveLength(7);
    expect(listFamilies()).toHaveLength(8);
    for (const family of listFamilies({ includeClassics: false })) {
      const implemented = Object.values(family.variants).filter((v) => v.implemented !== false);
      expect(implemented.length).toBeGreaterThan(0);
    }
    const planned = new Set();
    for (const family of listFamilies({ includeClassics: false })) {
      const pending = Object.entries(family.variants)
        .filter(([, v]) => v.implemented === false)
        .map(([id]) => id);
      for (const id of pending) {
        expect(planned.has(id), `${family.id}/${id} no está en el roadmap`).toBe(true);
      }
    }
  });

  it('expone un catálogo Nocturne sin familias ni variantes básicas', () => {
    const families = listNocturneFamilies();
    expect(families.map((family) => family.id)).toEqual([
      'fluidFields', 'organicStructures', 'mathematicalForms',
      'temporalSystems', 'kineticGeometry', 'fractalGrowth'
    ]);
    expect(families.some((family) => family.id === 'wavesAndFields')).toBe(false);
    expect(families.some((family) => family.id === 'classics')).toBe(false);
    expect(Object.keys(NOCTURNE_CATALOG.fluidFields.variants)).toContain('nebula');
    expect(Object.keys(NOCTURNE_CATALOG.kineticGeometry.variants)).toEqual(['lineLattice', 'burst', 'arcs']);
    expect(Object.keys(NOCTURNE_CATALOG.fractalGrowth.variants)).toEqual(['lightning']);
    expect(NOCTURNE_CATALOG.kineticGeometry.defaultVariant).toBe('lineLattice');
    expect(NOCTURNE_CATALOG.fractalGrowth.defaultVariant).toBe('lightning');
  });

  it('resuelve variantes al efecto real', () => {
    expect(resolveVariant('fluidFields', 'torus').effect).toBe('fluidFields');
    expect(resolveVariant('fluidFields', 'ribbon').effect).toBe('fluidFields');
    expect(resolveVariant('kineticGeometry', 'spiral').effect).toBe('spiral');
    expect(resolveVariant('kineticGeometry', 'sacred').effect).toBe('sacredGeometry');
    expect(resolveVariant('fluidFields', 'nope').variantId).toBe('membrane');
  });

  it('mantiene los clásicos accesibles', () => {
    expect(isClassicEffect('matrix')).toBe(true);
    expect(isClassicEffect('melt')).toBe(true);
    expect(isClassicEffect('fluidFields')).toBe(false);
    expect(getClassicEffects()).toContain('yinYang');
    expect(getClassicEffects()).toContain('particles');
  });

  it('asigna variante por defecto a un efecto', () => {
    expect(getDefaultVariantForEffect('tunnel')).toBe('tunnel');
    expect(getDefaultVariantForEffect('lineLattice')).toBe('lineLattice');
    expect(getDefaultVariantForEffect('lightning')).toBe('lightning');
    expect(getDefaultVariantForEffect('bioweb')).toBe('bioweb');
    expect(getDefaultVariant('fluidFields')).toBe('membrane');
    expect(getVariant('fluidFields', 'torus').structural.topology).toBe('torus');
  });

  it('resuelve la familia con efecto + variante cuando hay ambigüedad', () => {
    expect(getFamilyForScene({ effect: 'biomech', variant: 'coral' })).toBe('fractalGrowth');
    expect(getFamilyForScene({ effect: 'biomech', variant: 'tendril' })).toBe('fractalGrowth');
    expect(getFamilyForScene({ effect: 'mandala', variant: 'flower' })).toBe('kineticGeometry');
    expect(getFamilyForScene({ effect: 'waves', variant: 'interference' })).toBe('wavesAndFields');
    expect(getFamilyForScene({ effect: 'fluidFields', variant: 'smoke' })).toBe('fluidFields');
  });
});
