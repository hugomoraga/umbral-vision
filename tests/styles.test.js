import { describe, it, expect } from 'vitest';
import { createScene, DEFAULT_POST } from '../src/scene/Scene.js';
import {
  STYLE_IDS,
  STYLES,
  applyStyleToScene,
  styleFromScene,
  getStyle
} from '../src/scene/styles.js';

describe('visual styles', () => {
  it('declara Natural y Nocturne', () => {
    expect(STYLE_IDS).toEqual(['natural', 'nocturne']);
    expect(STYLES.nocturne.post.duotone).toBeGreaterThan(0.8);
    expect(getStyle('nope').id).toBe('natural');
  });

  it('una escena nueva es Natural por defecto', () => {
    const scene = createScene({ effect: 'fluidFields', variant: 'vortex', seed: 5 });
    expect(scene.post.duotone).toBe(DEFAULT_POST.duotone);
    expect(styleFromScene(scene)).toBe('natural');
  });

  it('aplica Nocturne sin perder genoma', () => {
    const scene = createScene({
      effect: 'fluidFields',
      variant: 'vortex',
      seed: 42,
      params: { density: 0.7 },
      name: 'Vórtice'
    });
    const styled = applyStyleToScene(scene, 'nocturne');
    expect(styled.effect).toBe('fluidFields');
    expect(styled.variant).toBe('vortex');
    expect(styled.seed).toBe(42);
    expect(styled.params).toEqual(scene.params);
    expect(styled.name).toBe('Vórtice');
    expect(styled.palette.mode).toBe('nocturne');
    expect(styled.post.duotone).toBe(1);
    expect(styled.post.duotoneMid).toEqual(STYLES.nocturne.post.duotoneMid);
    expect(styleFromScene(styled)).toBe('nocturne');
  });

  it('volver a Natural limpia el duotono', () => {
    const scene = applyStyleToScene(
      createScene({ effect: 'fluidFields', variant: 'vortex', seed: 1 }),
      'nocturne'
    );
    const natural = applyStyleToScene(scene, 'natural');
    expect(natural.palette.mode).toBe('procedural');
    expect(natural.post.duotone).toBe(0);
    expect(styleFromScene(natural)).toBe('natural');
  });
});
