/**
 * Nebula — nebulosa volumétrica de gas y partículas.
 *
 * Familia: Fluid Fields.
 * Fullscreen shader con fbm 3D, domain warping, filamentos y estrellas.
 * La composición viene del thumbnail difuso de Fluid Fields.
 */

import { FRAG_HEADER, HASH, SIMPLEX, PALETTE } from './common.js';
import { FULLSCREEN_VERT } from './post.js';

export const NEBULA_VERT = FULLSCREEN_VERT;

export const NEBULA_FRAG = `${FRAG_HEADER}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uDensity;
uniform float uScale;
uniform float uWarp;
uniform float uSpeed;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uSeed;

uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${HASH}
${SIMPLEX}
${PALETTE}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.0;
  float t = uTime * (0.08 + uSpeed * 0.15);

  vec2 q = p * uScale;
  vec2 warp = vec2(
    snoise(vec3(q * 1.6, t * 0.2 + uSeed)),
    snoise(vec3(q * 1.6 + 17.3, t * 0.2))
  );
  q += uWarp * 0.45 * warp;

  // Gas en dos octavas: volumen grande + detalle.
  float gas = fbm3(vec3(q * 1.2, t * 0.12), 5);
  float gas2 = fbm3(vec3(q * 2.6 + 7.0, t * 0.18), 4);
  float cloud = smoothstep(-0.2, 0.5, gas + gas2 * 0.35);
  float filaments = smoothstep(0.3, 0.75, abs(gas2)) * cloud;

  vec2 centered = p + 0.15 * warp;
  float radial = smoothstep(1.6, 0.12, length(centered));
  float mask = cloud * radial;
  float core = exp(-length(centered) * 3.5) * 0.5;

  float starSeed = hash12(floor(vUv * uResolution * 0.5) + floor(t * 3.0) * 7.1);
  float stars = step(0.988 - uDensity * 0.01, starSeed) * mask;

  float intensity = (mask * 0.5 + filaments * 0.75 + core * 1.1 + stars * 1.7) * uGlow;
  intensity *= 0.8 + (uAudioRms * 0.35 + uKick * 0.5) * uAudioAmount;

  vec3 color = mix(vec3(1.0), fluidColor(fract(uHue + gas * 0.15 + length(centered) * 0.08), uSaturation), 0.45);
  vec3 deep = fluidColor(fract(uHue + 0.12 + gas2 * 0.1), uSaturation * 0.8);
  color = mix(color, deep, 0.28);
  color += vec3(0.04, 0.02, 0.08) * filaments * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity, 1.0);
}
`;
