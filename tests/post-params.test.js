import { describe, it, expect } from 'vitest';
import { mergePostParams } from '../src/engine/core/postParams.js';

describe('mergePostParams', () => {
  it('traduce el bloom de escena a bloomStrength', () => {
    const merged = mergePostParams(
      { bloomStrength: 0.7, exposure: 0.9, feedbackCap: 0.12 },
      { bloom: 1.05, exposure: 1.1, grain: 0.04 }
    );
    expect(merged.bloomStrength).toBe(1.05);
    expect(merged.bloom).toBe(1.05);
    expect(merged.exposure).toBe(1.1);
    expect(merged.grain).toBe(0.04);
    expect(merged.feedbackCap).toBe(0.12);
  });

  it('conserva el post del efecto sin estilo de escena', () => {
    const effectPost = { bloomStrength: 0.8, exposure: 1.0 };
    expect(mergePostParams(effectPost, null)).toEqual(effectPost);
  });

  it('ignora un bloom de escena no numérico', () => {
    const merged = mergePostParams({ bloomStrength: 0.8 }, { bloom: 'nope' });
    expect(merged.bloomStrength).toBe(0.8);
  });
});
