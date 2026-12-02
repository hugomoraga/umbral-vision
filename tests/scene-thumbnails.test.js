import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  fitThumbnailSize,
  findVisibleCanvas,
  captureThumbnail
} from '../src/ui/sceneThumbnails.js';

afterEach(() => {
  document.body.replaceChildren();
});

describe('thumbnail sizing', () => {
  it('preserva aspecto y respeta máximos', () => {
    expect(fitThumbnailSize(640, 360)).toEqual({ width: 160, height: 90 });
    expect(fitThumbnailSize(100, 100)).toEqual({ width: 100, height: 100 });
    expect(fitThumbnailSize(1000, 200)).toEqual({ width: 160, height: 32 });
    expect(fitThumbnailSize(0, 100)).toEqual({ width: 0, height: 0 });
  });
});

describe('visible canvas', () => {
  it('prefiere el canvas del engine e ignora thumbnails chicos', () => {
    const engine = document.createElement('canvas');
    engine.width = 640;
    engine.height = 360;
    engine.className = 'uv-engine-canvas';
    const small = document.createElement('canvas');
    small.width = 80;
    small.height = 80;
    const hidden = document.createElement('canvas');
    hidden.width = 640;
    hidden.height = 360;
    hidden.style.display = 'none';
    document.body.append(engine, small, hidden);
    expect(findVisibleCanvas(document)).toBe(engine);
  });

  it('devuelve null si no hay canvas de escena', () => {
    expect(findVisibleCanvas(document)).toBeNull();
  });
});

describe('captureThumbnail', () => {
  it('dibuja el canvas en el tamaño reducido y devuelve un data URL', () => {
    const source = { width: 640, height: 360 };
    const drawImage = vi.fn();
    const toDataURL = vi.fn(() => 'data:image/jpeg;base64,thumb');
    const result = captureThumbnail({
      canvas: source,
      createCanvas: () => ({ width: 0, height: 0, toDataURL }),
      contextFactory: () => ({ drawImage })
    });
    expect(result).toBe('data:image/jpeg;base64,thumb');
    expect(drawImage).toHaveBeenCalledWith(source, 0, 0, 160, 90);
    expect(toDataURL).toHaveBeenCalledWith('image/jpeg', 0.6);
  });

  it('devuelve null sin canvas, sin contexto o si toDataURL falla', () => {
    expect(captureThumbnail({})).toBeNull();
    expect(captureThumbnail({ canvas: { width: 10, height: 10 }, contextFactory: () => null })).toBeNull();
    expect(captureThumbnail({
      canvas: { width: 10, height: 10 },
      createCanvas: () => ({ width: 0, height: 0, toDataURL: () => { throw new Error('tainted'); } }),
      contextFactory: () => ({ drawImage: () => {} })
    })).toBeNull();
  });
});
