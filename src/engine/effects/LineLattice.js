/**
 * LineLattice — mandalas y retículas de líneas finas aditivas.
 *
 * Familia: Kinetic Geometry.
 * Técnica: geometría determinista de segmentos (flor de la vida, retícula o
 * mándala) dibujada como quads instanciados con núcleo nítido y halo. El post
 * Nocturne convierte el conjunto en filamentos lilas/blancos.
 */

import { Effect } from './Effect.js';
import { Program } from '../core/Program.js';
import { RenderTarget, supportsRenderFormat } from '../core/RenderTarget.js';
import { LATTICE_VERT, LATTICE_FRAG } from '../shaders/lattice.js';
import { createLatticeGeometry, LATTICE_PATTERNS } from '../math/latticeGeometry.js';
import { getAudioMap } from '../../audio/audioConfig.js';
import { AudioMotion } from '../../audio/motion.js';

export const LINE_LATTICE_SCHEMA = {
  pattern: {
    type: 'int',
    default: 1,
    min: 0,
    max: 2,
    label: 'Patrón (flor · retícula · mándala)',
    group: 'Forma'
  },
  layers: { type: 'int', default: 4, min: 1, max: 6, label: 'Capas', group: 'Forma' },
  points: { type: 'int', default: 6, min: 4, max: 32, label: 'Puntos', group: 'Forma' },
  density: { type: 'number', default: 0.92, min: 0.2, max: 1.0, label: 'Densidad', group: 'Forma' },
  speed: { type: 'number', default: 1.0, min: 0.1, max: 3.0, label: 'Velocidad', group: 'Movimiento' },
  complexity: { type: 'number', default: 0.55, min: 0.0, max: 1.0, label: 'Complejidad', group: 'Movimiento' },
  lineWidth: { type: 'number', default: 1.45, min: 0.4, max: 3.0, label: 'Grosor', group: 'Apariencia' },
  hue: { type: 'number', default: 0.56, min: 0.0, max: 1.0, label: 'Tono', group: 'Apariencia' },
  saturation: { type: 'number', default: 0.55, min: 0.0, max: 1.0, label: 'Saturación', group: 'Apariencia' },
  glow: { type: 'number', default: 1.25, min: 0.2, max: 4.0, label: 'Glow', group: 'Apariencia' },
  bloom: { type: 'number', default: 0.92, min: 0.0, max: 3.0, label: 'Bloom', group: 'Apariencia' },
  exposure: { type: 'number', default: 1.0, min: 0.2, max: 3.0, label: 'Exposición', group: 'Apariencia' },
  audio: { type: 'number', default: 1.0, min: 0.0, max: 1.0, label: 'Audio', group: 'Comportamiento' },
  variant: { type: 'int', default: 5, min: 0, max: 5, label: 'Variante', group: 'Comportamiento' },
  seed: { type: 'int', default: 1, min: 0, max: 2147483647, label: 'Seed', group: 'Comportamiento' }
};

export const LATTICE_VARIANTS = LATTICE_PATTERNS;

const FALLBACK_AUDIO = Object.freeze({
  enabled: false, level: 0, rms: 0, bass: 0, mid: 0, high: 0, beat: 0, energy: 0
});

export class LineLattice extends Effect {
  static schema = LINE_LATTICE_SCHEMA;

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
    this.program = new Program(this.gl, LATTICE_VERT, LATTICE_FRAG, 'lineLattice:render');
    this.motion = new AudioMotion();
    this.signals = { body: 0, mid: 0, high: 0, rms: 0, kickPos: 0 };
    this.rotation = 0;
    this.layerTwist = 0;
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
    const data = createLatticeGeometry({
      pattern: p.pattern,
      layers: p.layers,
      points: p.points,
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
    // El constructor base llama a setParameters antes de que exista el
    // contexto GL; la geometría se construye al final del constructor.
    if (this.ready && (changed.includes('pattern') || changed.includes('layers')
        || changed.includes('points') || changed.includes('seed'))) {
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
    const gains = map.effects?.lineLattice || {};
    const motion = this.motion.update(dt, audio, map, 'lineLattice', amount);

    this.signals = {
      body: (audio.bassBody || 0) * amount * Number(gains.body ?? 1),
      mid: (audio.midFlow || 0) * amount * Number(gains.mid ?? 1),
      high: (audio.highShimmer || 0) * amount * Number(gains.high ?? 1),
      rms: (audio.rms || 0) * amount,
      kickPos: motion.kickPos * Number(gains.kick ?? 1)
    };

    const sig = this.signals;
    this.rotation = this.time * 0.045 * p.speed + sig.mid * 0.28 + sig.kickPos * 0.035;
    this.layerTwist = Math.sin(this.time * 0.11) * 0.035 * (0.35 + p.complexity)
      + sig.mid * 0.09 * (0.4 + p.complexity);
    this.reveal = Math.min(1, this.time / 1.4);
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
    gl.blendEquation(gl.FUNC_ADD);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    const instances = Math.max(1, this.lineCount);
    const scale = 0.96 + sig.body * 0.06 + sig.kickPos * 0.035;
    const width = p.lineWidth * (1 + sig.high * 0.18);

    this.program.use()
      .set('uResolution', res)
      .set('uAspect', target.width / Math.max(1, target.height))
      .set('uTime', this.time)
      .set('uRotation', this.rotation)
      .set('uScale', scale)
      .set('uLineWidth', width)
      .set('uLayerTwist', this.layerTwist)
      .set('uReveal', this.reveal)
      .set('uDensity', p.density)
      .set('uIntensity', p.glow * (0.9 + sig.rms * 0.55 + sig.kickPos * 0.25))
      .set('uHue', p.hue)
      .set('uSaturation', p.saturation)
      .set('uAudioHigh', sig.high)
      .set('uAudioRms', sig.rms)
      .set('uKick', sig.kickPos)
      .set('uAudioAmount', 1);

    gl.bindVertexArray(this.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, instances);
    gl.bindVertexArray(null);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  getPostParams() {
    const p = this.params;
    return {
      bloomStrength: p.bloom,
      bloomThreshold: 0.52,
      bloomKnee: 0.24,
      exposure: p.exposure,
      vignette: 0.6,
      grain: 0.02,
      aberration: 0.008,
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
