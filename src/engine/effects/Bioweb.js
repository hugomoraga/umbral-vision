/**
 * Bioweb — red celular Voronoi con filamentos.
 *
 * Familia: Organic Structures.
 * Efecto fullscreen de dos escalas Voronoi animadas, máscara orgánica y
 * filamentos de alta frecuencia. No usa malla: es una red de células con
 * bordes luminosos sobre negro.
 */

import { Effect } from './Effect.js';
import { Program } from '../core/Program.js';
import { RenderTarget, supportsRenderFormat } from '../core/RenderTarget.js';
import { createFullscreenQuad } from '../core/Geometry.js';
import { BIOWEB_VERT, BIOWEB_FRAG } from '../shaders/bioweb.js';
import { getAudioMap } from '../../audio/audioConfig.js';
import { AudioMotion } from '../../audio/motion.js';

export const BIOWEB_SCHEMA = {
  scale: { type: 'number', default: 6.5, min: 2.0, max: 12.0, label: 'Escala', group: 'Forma' },
  warp: { type: 'number', default: 0.35, min: 0.0, max: 1.2, label: 'Distorsión', group: 'Forma' },
  filament: { type: 'number', default: 0.65, min: 0.0, max: 1.0, label: 'Filamentos', group: 'Forma' },
  speed: { type: 'number', default: 0.8, min: 0.1, max: 3.0, label: 'Velocidad', group: 'Movimiento' },
  hue: { type: 'number', default: 0.6, min: 0.0, max: 1.0, label: 'Tono', group: 'Apariencia' },
  saturation: { type: 'number', default: 0.8, min: 0.0, max: 1.0, label: 'Saturación', group: 'Apariencia' },
  glow: { type: 'number', default: 1.2, min: 0.2, max: 4.0, label: 'Glow', group: 'Apariencia' },
  bloom: { type: 'number', default: 0.9, min: 0.0, max: 3.0, label: 'Bloom', group: 'Apariencia' },
  exposure: { type: 'number', default: 1.0, min: 0.2, max: 3.0, label: 'Exposición', group: 'Apariencia' },
  audio: { type: 'number', default: 1.0, min: 0.0, max: 1.0, label: 'Audio', group: 'Comportamiento' },
  variant: { type: 'int', default: 4, min: 0, max: 4, label: 'Variante', group: 'Comportamiento' },
  seed: { type: 'int', default: 1, min: 0, max: 2147483647, label: 'Seed', group: 'Comportamiento' }
};

const FALLBACK_AUDIO = Object.freeze({
  enabled: false, level: 0, rms: 0, bass: 0, mid: 0, high: 0, beat: 0, energy: 0
});

export class Bioweb extends Effect {
  static schema = BIOWEB_SCHEMA;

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
    this.program = new Program(this.gl, BIOWEB_VERT, BIOWEB_FRAG, 'bioweb:render');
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
    const gains = map.effects?.bioweb || {};
    const motion = this.motion.update(dt, audio, map, 'bioweb', amount);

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
      .set('uScale', p.scale * (1 + sig.body * 0.05))
      .set('uWarp', p.warp * (1 + sig.mid * 0.3))
      .set('uFilament', p.filament)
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
      vignette: 0.56,
      grain: 0.025,
      aberration: 0.01,
      feedbackCap: 0.12,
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
