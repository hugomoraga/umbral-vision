/**
 * Nebula — nebulosa difusa Nocturne.
 *
 * Familia: Fluid Fields.
 * Fullscreen shader con gas fbm, domain warping, filamentos y estrellas.
 */

import { Effect } from './Effect.js';
import { Program } from '../core/Program.js';
import { RenderTarget, supportsRenderFormat } from '../core/RenderTarget.js';
import { createFullscreenQuad } from '../core/Geometry.js';
import { NEBULA_VERT, NEBULA_FRAG } from '../shaders/nebula.js';
import { getAudioMap } from '../../audio/audioConfig.js';
import { AudioMotion } from '../../audio/motion.js';

export const NEBULA_SCHEMA = {
  density: { type: 'number', default: 0.55, min: 0.1, max: 1.0, label: 'Densidad', group: 'Forma' },
  scale: { type: 'number', default: 1.4, min: 0.4, max: 4.0, label: 'Escala', group: 'Forma' },
  warp: { type: 'number', default: 0.5, min: 0.0, max: 1.5, label: 'Distorsión', group: 'Forma' },
  speed: { type: 'number', default: 0.6, min: 0.1, max: 3.0, label: 'Velocidad', group: 'Movimiento' },
  hue: { type: 'number', default: 0.6, min: 0.0, max: 1.0, label: 'Tono', group: 'Apariencia' },
  saturation: { type: 'number', default: 0.75, min: 0.0, max: 1.0, label: 'Saturación', group: 'Apariencia' },
  glow: { type: 'number', default: 1.35, min: 0.2, max: 4.0, label: 'Glow', group: 'Apariencia' },
  bloom: { type: 'number', default: 0.95, min: 0.0, max: 3.0, label: 'Bloom', group: 'Apariencia' },
  exposure: { type: 'number', default: 1.0, min: 0.2, max: 3.0, label: 'Exposición', group: 'Apariencia' },
  audio: { type: 'number', default: 1.0, min: 0.0, max: 1.0, label: 'Audio', group: 'Comportamiento' },
  variant: { type: 'int', default: 6, min: 0, max: 6, label: 'Variante', group: 'Comportamiento' },
  seed: { type: 'int', default: 1, min: 0, max: 2147483647, label: 'Seed', group: 'Comportamiento' }
};

const FALLBACK_AUDIO = Object.freeze({
  enabled: false, level: 0, rms: 0, bass: 0, mid: 0, high: 0, beat: 0, energy: 0
});

export class Nebula extends Effect {
  static schema = NEBULA_SCHEMA;

  constructor(renderer, params = {}) {
    super(params);
    this.renderer = renderer;
    this.gl = renderer.gl;
    const format = supportsRenderFormat(this.gl, 'rgba16f') ? 'rgba16f' : 'rgba8';
    this.format = format;
    this.sceneTarget = new RenderTarget(this.gl, {
      width: renderer.width,
      height: renderer.height,
      format
    });
    this.quad = createFullscreenQuad(this.gl);
    this.program = new Program(this.gl, NEBULA_VERT, NEBULA_FRAG, 'nebula:render');
    this.motion = new AudioMotion();
    this.signals = { body: 0, mid: 0, high: 0, rms: 0, kickPos: 0 };
  }

  setAudioFeatures(audio) {
    this.lastAudio = audio;
  }

  update(dt, audio = FALLBACK_AUDIO) {
    super.update(dt, audio);
    this.lastAudio = audio;
    const p = this.params;
    const amount = p.audio > 0 && audio.enabled ? p.audio : 0;
    const map = getAudioMap();
    const gains = map.effects?.nebula || {};
    const motion = this.motion.update(dt, audio, map, 'nebula', amount);

    this.signals = {
      body: (audio.bassBody || 0) * amount * Number(gains.body ?? 1),
      mid: (audio.midFlow || 0) * amount * Number(gains.mid ?? 1),
      high: (audio.highShimmer || 0) * amount * Number(gains.high ?? 1),
      rms: (audio.rms || 0) * amount,
      kickPos: motion.kickPos * Number(gains.kick ?? 1)
    };
  }

  render() {
    const gl = this.gl;
    const target = this.sceneTarget;
    const p = this.params;
    const sig = this.signals;

    target.bind();
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    this.program.use()
      .set('uResolution', [target.width, target.height])
      .set('uTime', this.time)
      .set('uDensity', p.density)
      .set('uScale', p.scale * (1 + sig.body * 0.05))
      .set('uWarp', p.warp * (1 + sig.mid * 0.25))
      .set('uSpeed', p.speed)
      .set('uHue', p.hue)
      .set('uSaturation', p.saturation)
      .set('uGlow', p.glow)
      .set('uSeed', (p.seed | 0) % 997)
      .set('uAudioHigh', sig.high)
      .set('uAudioRms', sig.rms)
      .set('uKick', sig.kickPos)
      .set('uAudioAmount', 1);

    this.quad.draw();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  getPostParams() {
    const p = this.params;
    return {
      bloomStrength: p.bloom,
      bloomThreshold: 0.42,
      bloomKnee: 0.24,
      exposure: p.exposure,
      vignette: 0.58,
      grain: 0.028,
      aberration: 0.01,
      feedbackCap: 0.14,
      time: this.time
    };
  }

  getSceneTarget() {
    return this.sceneTarget;
  }

  onResize(width, height) {
    if (this.sceneTarget) this.sceneTarget.resize(width, height);
  }

  dispose() {
    if (this.program) this.program.dispose();
    if (this.quad) this.quad.dispose();
    if (this.sceneTarget) this.sceneTarget.dispose();
    this.program = null;
    this.quad = null;
    this.sceneTarget = null;
  }
}
