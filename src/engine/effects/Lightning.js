/**
 * Lightning — árbol fractal de ramas eléctricas.
 *
 * Familia: Fractal Growth.
 * Geometría recursiva determinista (raíces, zigzag, bifurcaciones) dibujada con
 * quads instanciados, grosor por profundidad, jitter coherente y un pulso de
 * energía que recorre las ramas. El Nocturne lo tiñe de lila/blanco.
 */

import { Effect } from './Effect.js';
import { Program } from '../core/Program.js';
import { RenderTarget, supportsRenderFormat } from '../core/RenderTarget.js';
import { LIGHTNING_VERT, LIGHTNING_FRAG } from '../shaders/lightning.js';
import { createLightningGeometry } from '../math/lightningGeometry.js';
import { getAudioMap } from '../../audio/audioConfig.js';
import { AudioMotion } from '../../audio/motion.js';

export const LIGHTNING_SCHEMA = {
  branches: { type: 'int', default: 6, min: 2, max: 8, label: 'Ramas', group: 'Forma' },
  depth: { type: 'int', default: 7, min: 2, max: 8, label: 'Profundidad', group: 'Forma' },
  spread: { type: 'number', default: 0.8, min: 0.1, max: 2.0, label: 'Apertura', group: 'Forma' },
  complexity: { type: 'number', default: 0.7, min: 0.0, max: 1.0, label: 'Complejidad', group: 'Forma' },
  speed: { type: 'number', default: 1.0, min: 0.1, max: 3.0, label: 'Velocidad', group: 'Movimiento' },
  lineWidth: { type: 'number', default: 1.0, min: 0.5, max: 3.0, label: 'Grosor', group: 'Apariencia' },
  hue: { type: 'number', default: 0.72, min: 0.0, max: 1.0, label: 'Tono', group: 'Apariencia' },
  saturation: { type: 'number', default: 0.65, min: 0.0, max: 1.0, label: 'Saturación', group: 'Apariencia' },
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

export class Lightning extends Effect {
  static schema = LIGHTNING_SCHEMA;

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
    this.program = new Program(this.gl, LIGHTNING_VERT, LIGHTNING_FRAG, 'lightning:render');
    this.motion = new AudioMotion();
    this.signals = { body: 0, mid: 0, high: 0, rms: 0, kickPos: 0 };
    this.rotation = 0;
    this.crackle = 0.005;
    this.reveal = 0;
    this.lineCount = 0;
    this.vao = null;
    this.cornerBuffer = null;
    this.instanceBuffer = null;
    this._buildGeometry();
    this.ready = true;
  }

  _buildGeometry() {
    const gl = this.gl;
    const p = this.params;
    const data = createLightningGeometry({
      branches: p.branches,
      depth: p.depth,
      spread: p.spread,
      complexity: p.complexity,
      seed: p.seed
    });
    this.lineCount = data.lineCount;

    const instances = new Float32Array(data.lineCount * 6);
    for (let i = 0; i < data.lineCount; i++) {
      const o = i * 6;
      instances[o] = data.positions[i * 4];
      instances[o + 1] = data.positions[i * 4 + 1];
      instances[o + 2] = data.positions[i * 4 + 2];
      instances[o + 3] = data.positions[i * 4 + 3];
      instances[o + 4] = data.params[i];
      instances[o + 5] = data.orders[i];
    }

    if (!this.vao) this.vao = gl.createVertexArray();
    gl.bindVertexArray(this.vao);

    if (!this.cornerBuffer) this.cornerBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.cornerBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, 0,
       1, 0,
      -1, 1,
       1, 1
    ]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(0, 0);

    if (!this.instanceBuffer) this.instanceBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, instances, gl.DYNAMIC_DRAW);

    const stride = 24;
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, stride, 0);
    gl.vertexAttribDivisor(1, 1);

    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, stride, 8);
    gl.vertexAttribDivisor(2, 1);

    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 1, gl.FLOAT, false, stride, 16);
    gl.vertexAttribDivisor(3, 1);

    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 1, gl.FLOAT, false, stride, 20);
    gl.vertexAttribDivisor(4, 1);

    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
  }

  setParameters(patch) {
    const changed = super.setParameters(patch);
    if (this.ready && (changed.includes('branches') || changed.includes('depth')
        || changed.includes('spread') || changed.includes('complexity')
        || changed.includes('seed'))) {
      this._buildGeometry();
    }
    return changed;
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
    const gains = map.effects?.lightning || {};
    const motion = this.motion.update(dt, audio, map, 'lightning', amount);

    this.signals = {
      body: (audio.bassBody || 0) * amount * Number(gains.body ?? 1),
      mid: (audio.midFlow || 0) * amount * Number(gains.mid ?? 1),
      high: (audio.highShimmer || 0) * amount * Number(gains.high ?? 1),
      rms: (audio.rms || 0) * amount,
      kickPos: motion.kickPos * Number(gains.kick ?? 1)
    };

    const sig = this.signals;
    this.rotation = Math.sin(this.time * 0.08 * p.speed) * 0.055 + sig.mid * 0.03;
    this.crackle = 0.004 + sig.high * 0.012 + sig.kickPos * 0.012;
    this.reveal = Math.min(1, this.time / 0.9);
  }

  render() {
    const gl = this.gl;
    const target = this.sceneTarget;
    const p = this.params;
    const sig = this.signals;
    const res = [target.width, target.height];

    target.bind();
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.enable(gl.BLEND);
    // MAX evita que las bifurcaciones se sumen hasta formar un blob blanco.
    gl.blendEquation(gl.MAX);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    const scale = 1.08 + sig.body * 0.035 + sig.kickPos * 0.025;
    const width = p.lineWidth * (1 + sig.high * 0.2);

    this.program.use()
      .set('uResolution', res)
      .set('uTime', this.time)
      .set('uRotation', this.rotation)
      .set('uScale', scale)
      .set('uLineWidth', width)
      .set('uCrackle', this.crackle)
      .set('uReveal', this.reveal)
      .set('uIntensity', p.glow * (0.95 + sig.rms * 0.5 + sig.kickPos * 0.3))
      .set('uHue', p.hue)
      .set('uSaturation', p.saturation)
      .set('uAudioHigh', sig.high)
      .set('uAudioRms', sig.rms)
      .set('uKick', sig.kickPos)
      .set('uAudioAmount', 1);

    gl.bindVertexArray(this.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.max(1, this.lineCount));
    gl.bindVertexArray(null);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  getPostParams() {
    const p = this.params;
    return {
      bloomStrength: p.bloom,
      bloomThreshold: 0.78,
      bloomKnee: 0.22,
      exposure: p.exposure,
      vignette: 0.62,
      grain: 0.02,
      aberration: 0.008,
      feedbackCap: 0.1,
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
    const gl = this.gl;
    if (this.program) this.program.dispose();
    if (this.vao) gl.deleteVertexArray(this.vao);
    if (this.cornerBuffer) gl.deleteBuffer(this.cornerBuffer);
    if (this.instanceBuffer) gl.deleteBuffer(this.instanceBuffer);
    if (this.sceneTarget) this.sceneTarget.dispose();
    this.program = null;
    this.vao = null;
    this.cornerBuffer = null;
    this.instanceBuffer = null;
    this.sceneTarget = null;
  }
}
